# Opportunity Radar — V0

An evidence-led discovery tool for real UK B2B (SME-focused) business
problems. V0 tests the product concept end-to-end on **mock data** — no
crawling, no LLM calls, no scheduled agents yet. The goal is to answer one
question: *would a tool that looked like this actually help someone find a
business worth building?*

## Running it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 — it redirects to `/discover`.

Other useful commands:

```bash
npm run build   # production build + typecheck
npm run lint    # eslint
```

No environment variables or database are required for V0 — everything reads
from static mock data in `src/lib/data/mock/`.

## What's here

- **`/discover`** — the main dashboard: 18 realistic (fictional) UK B2B/local
  problems as opportunity cards, with filtering and sorting. 10 are general
  UK SME problems (construction, wholesale, accounting, logistics, property,
  laboratories, manufacturing, professional services); 5 are life-sciences/
  biotech operations problems and 3 are hyperlocal Saffron Walden services,
  since this build is tuned for an operator with a biotech ecosystem/BD
  background who lives there.
- **`/opportunities/[id]`** — a detail page per opportunity: a structured
  header (problem, buyer, cost, pricing, risks, AI why-now, personal fit, ...)
  plus six tabs — Thesis, Evidence, Customer, Competition, Economics, MVP.
- **Evidence tab** — every opportunity is traceable to individual mock
  observations (source type, title, date, excerpt, role, severity, quality),
  making the "evidence-first" premise concrete rather than asserted.
- **Personal Fit** — a score + reason, separate from Opportunity Score,
  for how well an opportunity matches a specific operator's network and
  credibility rather than the market in general. Sortable and filterable;
  it's the default sort on Discover.
- **Why AI, why now** — a field per opportunity explaining specifically how
  LLM/agent orchestration changes what's buildable by a small team today
  vs. 2-3 years ago, rather than asserting "AI" generically.
- **Revenue Ceiling vs. Speed to Revenue** — two explicit, separately
  sortable dimensions (illustrative TAM vs. willingness-to-pay + ease of
  build/distribution) so "biggest eventual market" and "fastest realistic
  first customer" can be compared instead of collapsed into one score.
- **Agent Launch Potential** — a score + reason, separate from Personal Fit,
  for whether an AI agent could plausibly build, launch, market and sell an
  opportunity end-to-end with no human sales step. Deliberately not
  correlated with Personal Fit: compliance-critical/high-ACV/relationship-
  sold opportunities score low here even when the operator's network is
  strong, and low-touch/self-serve opportunities score high even with no
  network at all — that split is what motivated the 3 Saffron Walden
  opportunities (`opp-21`-`opp-23`), each a single-decision-maker, low-price
  product an agent could plausibly market via local content and community
  groups without a human salesperson.
- **VIEW / INVESTIGATE / SAVE / DISMISS** — INVESTIGATE and SAVE/DISMISS
  persist to `localStorage` in the shape of the future `saved_opportunities`
  table (see `src/lib/store/opportunity-status.ts`); INVESTIGATE deep-links
  straight to the Evidence tab.

## Architecture

```
src/
  app/                          Next.js App Router pages
    discover/page.tsx
    opportunities/[id]/page.tsx
  components/
    ui/                         Hand-built Radix primitives (button, card,
                                 tabs, select, slider, sheet, ...) — same
                                 pattern shadcn/ui generates, written
                                 directly because the shadcn CLI couldn't
                                 complete init against this sandbox's network
                                 + Tailwind v4 combination. Fully standard
                                 Radix + Tailwind underneath.
    opportunity/                Discover + detail page components
  lib/
    types.ts                    Domain types, mirrors the DB schema below
    scoring.ts                  Opportunity Score / Confidence / Highest
                                 Conviction calculators (single source of
                                 truth for the weights)
    data/
      repository.ts             OpportunityRepository interface — the ONLY
                                 thing the UI depends on
      mock-repository.ts        V0 implementation, backed by mock/*
      mock/                     15 opportunities, evidence, sources,
                                 competitors, market estimates
    store/
      opportunity-status.ts     Client-side saved/investigating/dismissed
                                 state (localStorage), shaped like
                                 saved_opportunities
supabase/
  migrations/0001_init.sql      Full Postgres schema for the eventual
                                 real pipeline (see below) — defined now,
                                 not yet wired up to anything
```

**The one thing to know for V1**: the UI never touches mock data directly —
it only calls `opportunityRepository` (`src/lib/data/index.ts`). Swapping
mock data for a real Supabase-backed pipeline means writing a
`SupabaseOpportunityRepository` that implements the same interface and
changing one line in `src/lib/data/index.ts`. Nothing in `app/` or
`components/` needs to change.

## Scoring

**Opportunity Score** (/100, fixed weights, see `src/lib/scoring.ts`):

| Component | Weight |
|---|---|
| Pain severity | 15 |
| Existing economic cost | 15 |
| Frequency | 10 |
| Willingness to pay | 10 |
| Evidence strength | 10 |
| Solution gap | 10 |
| Market size | 10 |
| Buildability | 10 |
| Distribution accessibility | 5 |
| Why-now / growth | 5 |

**Confidence Score** (/100, separate from Opportunity Score) is a weighted
average of evidence volume, independent-source diversity, independent-user
diversity, recency, specificity, and quantified economic evidence.

**Highest Conviction** = `Opportunity Score × Confidence Score`, normalized
back to /100 for sorting.

## Database schema

`supabase/migrations/0001_init.sql` defines the full pipeline schema:
`sources → raw_evidence → pain_statements → problem_clusters →
cluster_evidence → opportunities → opportunity_scores`, plus
`investigations`, `competitors`, `market_estimates`, and
`saved_opportunities`. It is **not connected to anything yet** — V0 runs
entirely on mock data — but every table already carries `country_code` so a
second market (e.g. Italy) is new rows, not a redesign.

## Explicitly not in V0

Per the brief, none of the following are implemented yet: web
scraping/crawling, Reddit/search APIs, autonomous agents, LLM calls,
embeddings/pgvector, background workers, payments. All evidence, scores and
market estimates are hand-authored mock data behind the repository
abstraction described above, so they can be replaced without touching the
UI.
