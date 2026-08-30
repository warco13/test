import type { ConfidenceFactors, OpportunityScoreBreakdown } from "@/lib/types";

/**
 * Fixed weights for the /100 Opportunity Score. Each breakdown field is
 * stored on a 0-max scale (max = the weight below) so the total is a plain
 * sum — no normalization needed at read time.
 */
export const SCORE_WEIGHTS: Record<keyof OpportunityScoreBreakdown, number> = {
  painSeverity: 15,
  frequency: 10,
  existingEconomicCost: 15,
  willingnessToPay: 10,
  evidenceStrength: 10,
  solutionGap: 10,
  marketSize: 10,
  buildability: 10,
  distributionAccessibility: 5,
  whyNowGrowth: 5,
};

export const SCORE_LABELS: Record<keyof OpportunityScoreBreakdown, string> = {
  painSeverity: "Pain severity",
  frequency: "Frequency",
  existingEconomicCost: "Existing economic cost",
  willingnessToPay: "Willingness to pay",
  evidenceStrength: "Evidence strength",
  solutionGap: "Solution gap",
  marketSize: "Market size",
  buildability: "Buildability",
  distributionAccessibility: "Distribution accessibility",
  whyNowGrowth: "Why-now / growth",
};

/** Sum of the weighted components. Always 0-100 by construction. */
export function computeOpportunityScore(breakdown: OpportunityScoreBreakdown): number {
  return Object.values(breakdown).reduce((sum, v) => sum + v, 0);
}

/**
 * Confidence is conceptually driven by evidence volume, independent-source
 * diversity, independent-user diversity, recency, specificity, and
 * quantified economic evidence. Each factor is stored 0-100; the total is a
 * weighted average, weighted toward volume/diversity since those are the
 * strongest signal that a pattern is real rather than a single loud voice.
 */
export const CONFIDENCE_WEIGHTS: Record<keyof ConfidenceFactors, number> = {
  evidenceVolume: 0.2,
  sourceDiversity: 0.2,
  userDiversity: 0.2,
  recency: 0.15,
  specificity: 0.15,
  quantifiedEconomicEvidence: 0.1,
};

export const CONFIDENCE_LABELS: Record<keyof ConfidenceFactors, string> = {
  evidenceVolume: "Evidence volume",
  sourceDiversity: "Independent-source diversity",
  userDiversity: "Independent-user diversity",
  recency: "Recency",
  specificity: "Specificity",
  quantifiedEconomicEvidence: "Quantified economic evidence",
};

export function computeConfidenceScore(factors: ConfidenceFactors): number {
  const total = (Object.keys(CONFIDENCE_WEIGHTS) as (keyof ConfidenceFactors)[]).reduce(
    (sum, key) => sum + factors[key] * CONFIDENCE_WEIGHTS[key],
    0,
  );
  return Math.round(total);
}

/** Opportunity Score x Confidence Score, normalized back to a 0-100 index for sorting/display. */
export function computeHighestConviction(scoreTotal: number, confidenceTotal: number): number {
  return Math.round((scoreTotal * confidenceTotal) / 100);
}

/**
 * How quickly a first paying customer is realistically reachable: high
 * willingness to pay, an easy build, and accessible distribution all pull
 * this up, independent of how large the eventual market is. Deliberately
 * separate from Opportunity Score so "big ceiling" and "fast start" can be
 * compared rather than collapsed into one number.
 */
export function computeSpeedToRevenue(breakdown: OpportunityScoreBreakdown): number {
  const willingness = (breakdown.willingnessToPay / SCORE_WEIGHTS.willingnessToPay) * 40;
  const buildability = (breakdown.buildability / SCORE_WEIGHTS.buildability) * 35;
  const distribution =
    (breakdown.distributionAccessibility / SCORE_WEIGHTS.distributionAccessibility) * 25;
  return Math.round(willingness + buildability + distribution);
}

export function scoreTone(value: number): "positive" | "warning" | "danger" {
  if (value >= 70) return "positive";
  if (value >= 45) return "warning";
  return "danger";
}
