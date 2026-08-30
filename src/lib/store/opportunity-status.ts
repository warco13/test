"use client";

import { useSyncExternalStore } from "react";
import type { OpportunityUserStatus, SavedOpportunityState } from "@/lib/types";

/**
 * Client-side stand-in for the `saved_opportunities` table. Persists to
 * localStorage today; swapping to a Supabase-backed hook later means
 * replacing this file's internals, not any call site.
 */
const STORAGE_KEY = "opportunity-radar:saved-opportunities";

type StatusMap = Record<string, SavedOpportunityState>;

let cache: StatusMap | null = null;
const listeners = new Set<() => void>();

function readStorage(): StatusMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StatusMap) : {};
  } catch {
    return {};
  }
}

function getState(): StatusMap {
  if (cache === null) cache = readStorage();
  return cache;
}

function writeState(next: StatusMap) {
  cache = next;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  listeners.forEach((l) => l());
}

export function setOpportunityStatus(opportunityId: string, status: OpportunityUserStatus) {
  const next = { ...getState() };
  if (status === "none") {
    delete next[opportunityId];
  } else {
    next[opportunityId] = { opportunityId, status, savedAt: new Date().toISOString() };
  }
  writeState(next);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const EMPTY_STATE: StatusMap = {};

function getServerSnapshot(): StatusMap {
  return EMPTY_STATE;
}

export function useOpportunityStatuses(): StatusMap {
  return useSyncExternalStore(subscribe, getState, getServerSnapshot);
}

export function useOpportunityStatus(opportunityId: string): OpportunityUserStatus {
  const statuses = useOpportunityStatuses();
  return statuses[opportunityId]?.status ?? "none";
}
