-- Opportunity Radar — initial schema
--
-- This mirrors the pipeline in the product brief:
--   internet evidence -> pain statements -> problem clusters -> opportunities
--   -> scores -> (later) investigations
--
-- V0 ships with this schema defined but UNUSED — the app reads mock data via
-- src/lib/data/repository.ts. Wiring a SupabaseOpportunityRepository against
-- these tables is the intended next step, not a redesign.
--
-- `country_code` is present on every geography-scoped table from day one so
-- a second market (e.g. Italy) can be added without a schema change — only
-- new rows.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- sources: where a piece of evidence was published (a subreddit, a forum, a
-- review site, a job board, a trade publication, a company website, ...)
-- ---------------------------------------------------------------------------
create table sources (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in (
    'reddit', 'industry_forum', 'software_review', 'job_ad',
    'trade_publication', 'company_website', 'social_media', 'survey_report'
  )),
  name text not null,
  url text not null,
  credibility_score smallint not null check (credibility_score between 0 and 100),
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- raw_evidence: a single observed piece of evidence captured from a source.
-- This is the atomic, immutable unit everything else is traceable back to.
-- ---------------------------------------------------------------------------
create table raw_evidence (
  id uuid primary key default gen_random_uuid(),
  source_id uuid not null references sources(id) on delete restrict,
  country_code text not null check (country_code ~ '^[A-Z]{2}$'),
  title text not null,
  url text not null,
  excerpt text not null,
  author_role text,
  published_at date not null,
  captured_at timestamptz not null default now(),
  raw_metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index raw_evidence_source_id_idx on raw_evidence(source_id);
create index raw_evidence_country_code_idx on raw_evidence(country_code);

-- ---------------------------------------------------------------------------
-- pain_statements: a normalized, extracted claim of pain derived from one
-- piece of raw evidence (e.g. an LLM extraction step, later). Many pain
-- statements can point at the same raw_evidence row if multiple distinct
-- claims are found in it.
-- ---------------------------------------------------------------------------
create table pain_statements (
  id uuid primary key default gen_random_uuid(),
  raw_evidence_id uuid not null references raw_evidence(id) on delete cascade,
  statement_text text not null,
  severity text not null check (severity in ('low', 'medium', 'high', 'critical')),
  specificity_score smallint not null check (specificity_score between 0 and 100),
  quantified_cost numeric(12, 2),
  quantified_cost_currency text check (quantified_cost_currency ~ '^[A-Z]{3}$'),
  created_at timestamptz not null default now()
);

create index pain_statements_raw_evidence_id_idx on pain_statements(raw_evidence_id);

-- ---------------------------------------------------------------------------
-- problem_clusters: a group of similar pain statements, i.e. "the same
-- underlying problem" observed across multiple pieces of evidence.
-- ---------------------------------------------------------------------------
create table problem_clusters (
  id uuid primary key default gen_random_uuid(),
  country_code text not null check (country_code ~ '^[A-Z]{2}$'),
  title text not null,
  description text,
  industry text not null,
  customer_size text not null check (customer_size in (
    'Micro (1-9)', 'Small (10-49)', 'Medium (50-249)', 'Large SME (250+)'
  )),
  customer_type text,
  status text not null default 'active' check (status in ('active', 'merged', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index problem_clusters_country_code_idx on problem_clusters(country_code);
create index problem_clusters_industry_idx on problem_clusters(industry);

-- ---------------------------------------------------------------------------
-- cluster_evidence: join table linking a problem cluster to the individual
-- pain statements (and therefore raw evidence) that support it.
-- ---------------------------------------------------------------------------
create table cluster_evidence (
  id uuid primary key default gen_random_uuid(),
  cluster_id uuid not null references problem_clusters(id) on delete cascade,
  pain_statement_id uuid not null references pain_statements(id) on delete cascade,
  weight real not null default 1.0,
  created_at timestamptz not null default now(),
  unique (cluster_id, pain_statement_id)
);

create index cluster_evidence_cluster_id_idx on cluster_evidence(cluster_id);
create index cluster_evidence_pain_statement_id_idx on cluster_evidence(pain_statement_id);

-- ---------------------------------------------------------------------------
-- opportunities: a business opportunity synthesized from a problem cluster —
-- this is the primary object the Discover UI renders.
-- ---------------------------------------------------------------------------
create table opportunities (
  id uuid primary key default gen_random_uuid(),
  cluster_id uuid references problem_clusters(id) on delete set null,
  country_code text not null check (country_code ~ '^[A-Z]{2}$'),
  title text not null,
  industry text not null,
  customer_size text not null check (customer_size in (
    'Micro (1-9)', 'Small (10-49)', 'Medium (50-249)', 'Large SME (250+)'
  )),
  customer_type text not null,
  short_why text not null,

  problem text not null,
  who_experiences_it text not null,
  economic_buyer text not null,
  why_painful text not null,
  how_often_it_happens text not null,
  current_workaround text not null,
  estimated_current_cost_min numeric(12, 2) not null,
  estimated_current_cost_max numeric(12, 2) not null,
  likely_pricing_min numeric(12, 2) not null,
  likely_pricing_max numeric(12, 2) not null,
  currency text not null default 'GBP' check (currency ~ '^[A-Z]{3}$'),
  solution_gap text not null check (solution_gap in (
    'No existing solution', 'Manual / spreadsheet workaround',
    'Fragmented point solutions', 'Dominant incumbent, poorly loved',
    'Generic tool mis-used for the job'
  )),
  mvp_difficulty text not null check (mvp_difficulty in ('Low', 'Medium', 'High')),
  product_wedge text not null,
  uk_market_estimate text,
  biggest_risks text[] not null default '{}',

  thesis text[] not null default '{}',
  customer_notes text,
  mvp_scope text[] not null default '{}',
  mvp_time_estimate_weeks text,
  mvp_tech_approach text,
  mvp_build_risks text[] not null default '{}',

  status text not null default 'active' check (status in ('active', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index opportunities_country_code_idx on opportunities(country_code);
create index opportunities_industry_idx on opportunities(industry);
create index opportunities_cluster_id_idx on opportunities(cluster_id);

-- ---------------------------------------------------------------------------
-- opportunity_scores: the weighted /100 opportunity score and the /100
-- confidence score, both broken into their component factors so the "why"
-- behind a number is always inspectable (see src/lib/scoring.ts for the
-- authoritative weights, kept in sync with the check constraints below).
-- ---------------------------------------------------------------------------
create table opportunity_scores (
  id uuid primary key default gen_random_uuid(),
  opportunity_id uuid not null unique references opportunities(id) on delete cascade,

  -- Opportunity Score components (weights fixed, sum to 100)
  pain_severity smallint not null check (pain_severity between 0 and 15),
  frequency smallint not null check (frequency between 0 and 10),
  existing_economic_cost smallint not null check (existing_economic_cost between 0 and 15),
  willingness_to_pay smallint not null check (willingness_to_pay between 0 and 10),
  evidence_strength smallint not null check (evidence_strength between 0 and 10),
  solution_gap_score smallint not null check (solution_gap_score between 0 and 10),
  market_size smallint not null check (market_size between 0 and 10),
  buildability smallint not null check (buildability between 0 and 10),
  distribution_accessibility smallint not null check (distribution_accessibility between 0 and 5),
  why_now_growth smallint not null check (why_now_growth between 0 and 5),
  total_score smallint generated always as (
    pain_severity + frequency + existing_economic_cost + willingness_to_pay +
    evidence_strength + solution_gap_score + market_size + buildability +
    distribution_accessibility + why_now_growth
  ) stored,

  -- Confidence factors (0-100 each; weighted average computed app-side, see scoring.ts)
  confidence_evidence_volume smallint not null check (confidence_evidence_volume between 0 and 100),
  confidence_source_diversity smallint not null check (confidence_source_diversity between 0 and 100),
  confidence_user_diversity smallint not null check (confidence_user_diversity between 0 and 100),
  confidence_recency smallint not null check (confidence_recency between 0 and 100),
  confidence_specificity smallint not null check (confidence_specificity between 0 and 100),
  confidence_quantified_evidence smallint not null check (confidence_quantified_evidence between 0 and 100),
  confidence_total smallint not null check (confidence_total between 0 and 100),

  computed_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- investigations: tracks a deeper research pass into an opportunity,
-- triggered by the INVESTIGATE action in the UI.
-- ---------------------------------------------------------------------------
create table investigations (
  id uuid primary key default gen_random_uuid(),
  opportunity_id uuid not null references opportunities(id) on delete cascade,
  user_id uuid,
  status text not null default 'queued' check (status in ('queued', 'in_progress', 'completed')),
  notes text,
  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);

create index investigations_opportunity_id_idx on investigations(opportunity_id);

-- ---------------------------------------------------------------------------
-- competitors: existing solutions (software or manual) competing for the
-- same problem, informing the solution-gap classification.
-- ---------------------------------------------------------------------------
create table competitors (
  id uuid primary key default gen_random_uuid(),
  opportunity_id uuid not null references opportunities(id) on delete cascade,
  name text not null,
  type text not null check (type in ('incumbent_software', 'point_solution', 'manual_process', 'none')),
  url text,
  strengths text,
  weaknesses text,
  pricing_notes text,
  created_at timestamptz not null default now()
);

create index competitors_opportunity_id_idx on competitors(opportunity_id);

-- ---------------------------------------------------------------------------
-- market_estimates: sizing for an opportunity in a given country, kept
-- separate from opportunities so the same opportunity can eventually carry
-- estimates for more than one market.
-- ---------------------------------------------------------------------------
create table market_estimates (
  id uuid primary key default gen_random_uuid(),
  opportunity_id uuid not null references opportunities(id) on delete cascade,
  country_code text not null check (country_code ~ '^[A-Z]{2}$'),
  addressable_business_count integer not null,
  methodology text not null,
  sam_notes text,
  created_at timestamptz not null default now(),
  unique (opportunity_id, country_code)
);

create index market_estimates_opportunity_id_idx on market_estimates(opportunity_id);

-- ---------------------------------------------------------------------------
-- saved_opportunities: per-user SAVE / INVESTIGATE / DISMISS state from the
-- Discover UI. V0 stores this client-side in localStorage in the same shape
-- as this table (see src/lib/store/opportunity-status.ts) so swapping to
-- this table later is a like-for-like replacement.
-- ---------------------------------------------------------------------------
create table saved_opportunities (
  id uuid primary key default gen_random_uuid(),
  opportunity_id uuid not null references opportunities(id) on delete cascade,
  user_id uuid not null,
  status text not null check (status in ('saved', 'investigating', 'dismissed')),
  notes text,
  saved_at timestamptz not null default now(),
  unique (opportunity_id, user_id)
);

create index saved_opportunities_user_id_idx on saved_opportunities(user_id);
