import type { OpportunityWithRelations } from "@/lib/types";

/**
 * Data-access contract for Opportunity Radar.
 *
 * The UI only ever talks to this interface. V0 is backed by
 * `mock-repository.ts` (static in-memory data shaped like the eventual
 * Postgres schema); a later `supabase-repository.ts` implementing the same
 * interface is a drop-in replacement — see `index.ts`.
 */
export interface OpportunityRepository {
  listOpportunities(): Promise<OpportunityWithRelations[]>;
  getOpportunity(id: string): Promise<OpportunityWithRelations | null>;
}
