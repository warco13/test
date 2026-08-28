import type { OpportunityRepository } from "@/lib/data/repository";
import { opportunities, opportunityById } from "@/lib/data/mock/opportunities";
import { evidenceById } from "@/lib/data/mock/evidence";
import { sourceById } from "@/lib/data/mock/sources";
import { competitorsByOpportunity } from "@/lib/data/mock/competitors";
import { marketEstimateByOpportunity } from "@/lib/data/mock/market-estimates";
import { computeConfidenceScore, computeHighestConviction, computeOpportunityScore } from "@/lib/scoring";
import type { Opportunity, OpportunityWithRelations } from "@/lib/types";

function hydrate(opportunity: Opportunity): OpportunityWithRelations {
  const oppEvidence = opportunity.evidenceIds
    .map((id) => evidenceById[id])
    .filter(Boolean);

  const sourcesById = Object.fromEntries(
    oppEvidence.map((e) => [e.sourceId, sourceById[e.sourceId]]).filter(([, s]) => s),
  );

  const scoreTotal = computeOpportunityScore(opportunity.score);
  const confidenceTotal = computeConfidenceScore(opportunity.confidence);

  return {
    ...opportunity,
    evidence: oppEvidence,
    sourcesById,
    competitors: competitorsByOpportunity[opportunity.id] ?? [],
    marketEstimate: marketEstimateByOpportunity[opportunity.id] ?? null,
    scoreTotal,
    confidenceTotal,
    highestConviction: computeHighestConviction(scoreTotal, confidenceTotal),
  };
}

/** Simulates network latency so loading states are real, not instant. */
function delay<T>(value: T, ms = 120): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export class MockOpportunityRepository implements OpportunityRepository {
  async listOpportunities(): Promise<OpportunityWithRelations[]> {
    return delay(opportunities.map(hydrate));
  }

  async getOpportunity(id: string): Promise<OpportunityWithRelations | null> {
    const opportunity = opportunityById[id];
    return delay(opportunity ? hydrate(opportunity) : null);
  }
}
