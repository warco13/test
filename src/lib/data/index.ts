import { MockOpportunityRepository } from "@/lib/data/mock-repository";
import type { OpportunityRepository } from "@/lib/data/repository";

/**
 * Single swap point: replace with a SupabaseOpportunityRepository (backed by
 * the schema in supabase/migrations/0001_init.sql) once real evidence
 * ingestion exists. Nothing in the UI depends on this being mock data.
 */
export const opportunityRepository: OpportunityRepository = new MockOpportunityRepository();
