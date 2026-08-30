/**
 * Domain types for Opportunity Radar.
 *
 * These mirror the Postgres schema in supabase/migrations/0001_init.sql so the
 * mock-data layer and a future Supabase-backed repository can share the same
 * shapes. `CountryCode` is a first-class field throughout (not hardcoded to
 * the UK) so a second market can be added without reshaping anything.
 */

export type CountryCode = "GB" | "IT";

export type Industry =
  | "Accounting & Bookkeeping"
  | "Construction"
  | "Logistics & Freight"
  | "Property & Facilities Management"
  | "Recruitment"
  | "Manufacturing"
  | "Professional Services"
  | "Veterinary"
  | "Laboratories & Testing"
  | "Wholesale & Distribution"
  | "Life Sciences & Biotech"
  | "Local & Community Services";

export type CustomerSize = "Micro (1-9)" | "Small (10-49)" | "Medium (50-249)" | "Large SME (250+)";

export type SolutionGapType =
  | "No existing solution"
  | "Manual / spreadsheet workaround"
  | "Fragmented point solutions"
  | "Dominant incumbent, poorly loved"
  | "Generic tool mis-used for the job";

export type MvpDifficulty = "Low" | "Medium" | "High";

export type SourceType =
  | "reddit"
  | "industry_forum"
  | "software_review"
  | "job_ad"
  | "trade_publication"
  | "company_website"
  | "social_media"
  | "survey_report";

export type EvidenceSeverity = "low" | "medium" | "high" | "critical";

export type EvidenceQuality = "anecdotal" | "corroborated" | "quantified";

export type OpportunityUserStatus = "none" | "saved" | "investigating" | "dismissed";

export type CompetitorType = "incumbent_software" | "point_solution" | "manual_process" | "none";

/** Weighted components of the /100 Opportunity Score. Weights are fixed constants — see scoring.ts */
export interface OpportunityScoreBreakdown {
  painSeverity: number; // /15
  frequency: number; // /10
  existingEconomicCost: number; // /15
  willingnessToPay: number; // /10
  evidenceStrength: number; // /10
  solutionGap: number; // /10
  marketSize: number; // /10
  buildability: number; // /10
  distributionAccessibility: number; // /5
  whyNowGrowth: number; // /5
}

/** Inputs used to derive the /100 Confidence Score. Each is stored 0-100. */
export interface ConfidenceFactors {
  evidenceVolume: number;
  sourceDiversity: number;
  userDiversity: number;
  recency: number;
  specificity: number;
  quantifiedEconomicEvidence: number;
}

export interface Source {
  id: string;
  type: SourceType;
  name: string;
  url: string;
  credibilityScore: number; // 0-100
}

export interface RawEvidence {
  id: string;
  sourceId: string;
  countryCode: CountryCode;
  title: string;
  excerpt: string;
  url: string;
  publishedAt: string; // ISO date
  authorRole: string;
  severity: EvidenceSeverity;
  quality: EvidenceQuality;
}

export interface Competitor {
  id: string;
  opportunityId: string;
  name: string;
  type: CompetitorType;
  url?: string;
  strengths: string;
  weaknesses: string;
  pricingNotes: string;
}

export interface MarketEstimate {
  id: string;
  opportunityId: string;
  countryCode: CountryCode;
  addressableBusinessCount: number;
  methodology: string;
  samNotes: string;
}

/**
 * How well this opportunity matches a specific operator's network, domain
 * credibility and unfair advantage — deliberately separate from Opportunity
 * Score (which is market-general) so "good for anyone" and "good for you"
 * never get silently collapsed into one number.
 */
export interface PersonalFit {
  score: number; // 0-100
  reason: string;
}

/**
 * Could an AI agent plausibly build, launch, market and sell this with
 * minimal human involvement — as opposed to needing trust-based,
 * relationship-driven enterprise sales? Deliberately separate from
 * Personal Fit: "can you sell it" and "can an agent sell it with no human
 * in the loop" favor different kinds of opportunities (low-touch/self-serve
 * vs. compliance-critical/high-ACV/relationship-sold).
 */
export interface AutonomyPotential {
  score: number; // 0-100
  reason: string;
}

export interface Opportunity {
  id: string;
  countryCode: CountryCode;
  title: string;
  industry: Industry;
  customerSize: CustomerSize;
  customerType: string; // economic buyer / job role
  shortWhy: string;

  // Detail page header fields
  problem: string;
  whoExperiencesIt: string;
  economicBuyer: string;
  whyPainful: string;
  howOftenItHappens: string;
  currentWorkaround: string;
  estimatedCurrentCostMin: number; // GBP / year
  estimatedCurrentCostMax: number;
  likelyPricingMin: number; // GBP / year ACV
  likelyPricingMax: number;
  solutionGap: SolutionGapType;
  mvpDifficulty: MvpDifficulty;
  productWedge: string;
  ukMarketEstimate: string;
  biggestRisks: string[];
  /** Specifically how LLM/agent orchestration changes what's buildable now vs. 2-3 years ago. */
  aiWhyNow: string;
  personalFit: PersonalFit;
  autonomyPotential: AutonomyPotential;

  // Tab content
  thesis: string[];
  customerNotes: string;
  mvpScope: string[];
  mvpTimeEstimateWeeks: string;
  mvpTechApproach: string;
  mvpBuildRisks: string[];

  score: OpportunityScoreBreakdown;
  confidence: ConfidenceFactors;

  evidenceIds: string[];
  competitorIds: string[];
  marketEstimateId: string;

  createdAt: string;
  updatedAt: string;
}

export interface OpportunityWithRelations extends Opportunity {
  evidence: RawEvidence[];
  sourcesById: Record<string, Source>;
  competitors: Competitor[];
  marketEstimate: MarketEstimate | null;
  scoreTotal: number;
  confidenceTotal: number;
  highestConviction: number;
  /** Illustrative TAM: addressable UK business count x mid-point ACV. The revenue ceiling if this fully wins its market. */
  revenueCeiling: number;
  /** 0-100: how quickly a first paying customer is realistically reachable (willingness to pay + buildability + distribution ease). */
  speedToRevenue: number;
}

export interface SavedOpportunityState {
  opportunityId: string;
  status: OpportunityUserStatus;
  savedAt: string;
}

export type SortKey =
  | "personalFit"
  | "opportunityScore"
  | "confidence"
  | "highestConviction"
  | "evidenceCount"
  | "economicPain"
  | "revenueCeiling"
  | "speedToRevenue"
  | "autonomyPotential";

export interface OpportunityFilters {
  industries: Industry[];
  customerSizes: CustomerSize[];
  minOpportunityScore: number;
  minConfidence: number;
  minAcv: number;
  minPersonalFit: number;
  minAutonomyPotential: number;
  mvpDifficulties: MvpDifficulty[];
  solutionGaps: SolutionGapType[];
}
