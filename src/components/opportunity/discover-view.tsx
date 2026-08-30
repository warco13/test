"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";

import { OpportunityCard } from "@/components/opportunity/opportunity-card";
import { FiltersPanel, DEFAULT_FILTERS } from "@/components/opportunity/filters-panel";
import { SortControl } from "@/components/opportunity/sort-control";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useOpportunityStatuses } from "@/lib/store/opportunity-status";
import type { Industry, OpportunityFilters, OpportunityUserStatus, OpportunityWithRelations, SolutionGapType, SortKey } from "@/lib/types";

type StatusView = "active" | "saved" | "investigating" | "dismissed" | "all";

const STATUS_VIEWS: { key: StatusView; label: string }[] = [
  { key: "active", label: "Active" },
  { key: "saved", label: "Saved" },
  { key: "investigating", label: "Investigating" },
  { key: "dismissed", label: "Dismissed" },
  { key: "all", label: "All" },
];

function matchesStatus(status: OpportunityUserStatus, view: StatusView): boolean {
  switch (view) {
    case "active":
      return status !== "dismissed";
    case "saved":
      return status === "saved";
    case "investigating":
      return status === "investigating";
    case "dismissed":
      return status === "dismissed";
    case "all":
      return true;
  }
}

export function DiscoverView({ opportunities }: { opportunities: OpportunityWithRelations[] }) {
  const [filters, setFilters] = useState<OpportunityFilters>(DEFAULT_FILTERS);
  const [sortKey, setSortKey] = useState<SortKey>("personalFit");
  const [statusView, setStatusView] = useState<StatusView>("active");
  const statuses = useOpportunityStatuses();

  const industries = useMemo(
    () => Array.from(new Set(opportunities.map((o) => o.industry))).sort() as Industry[],
    [opportunities],
  );
  const solutionGaps = useMemo(
    () => Array.from(new Set(opportunities.map((o) => o.solutionGap))) as SolutionGapType[],
    [opportunities],
  );

  const filtered = useMemo(() => {
    return opportunities.filter((o) => {
      const status = statuses[o.id]?.status ?? "none";
      if (!matchesStatus(status, statusView)) return false;
      if (filters.industries.length && !filters.industries.includes(o.industry)) return false;
      if (filters.customerSizes.length && !filters.customerSizes.includes(o.customerSize)) return false;
      if (o.scoreTotal < filters.minOpportunityScore) return false;
      if (o.confidenceTotal < filters.minConfidence) return false;
      if (o.likelyPricingMax < filters.minAcv) return false;
      if (o.personalFit.score < filters.minPersonalFit) return false;
      if (o.autonomyPotential.score < filters.minAutonomyPotential) return false;
      if (filters.mvpDifficulties.length && !filters.mvpDifficulties.includes(o.mvpDifficulty)) return false;
      if (filters.solutionGaps.length && !filters.solutionGaps.includes(o.solutionGap)) return false;
      return true;
    });
  }, [opportunities, filters, statusView, statuses]);

  const sorted = useMemo(() => {
    const list = [...filtered];
    list.sort((a, b) => {
      switch (sortKey) {
        case "personalFit":
          return b.personalFit.score - a.personalFit.score;
        case "autonomyPotential":
          return b.autonomyPotential.score - a.autonomyPotential.score;
        case "opportunityScore":
          return b.scoreTotal - a.scoreTotal;
        case "confidence":
          return b.confidenceTotal - a.confidenceTotal;
        case "evidenceCount":
          return b.evidence.length - a.evidence.length;
        case "economicPain":
          return (
            (b.estimatedCurrentCostMin + b.estimatedCurrentCostMax) / 2 -
            (a.estimatedCurrentCostMin + a.estimatedCurrentCostMax) / 2
          );
        case "revenueCeiling":
          return b.revenueCeiling - a.revenueCeiling;
        case "speedToRevenue":
          return b.speedToRevenue - a.speedToRevenue;
        case "highestConviction":
        default:
          return b.highestConviction - a.highestConviction;
      }
    });
    return list;
  }, [filtered, sortKey]);

  return (
    <div className="mx-auto flex max-w-[1600px] gap-6 px-4 py-6 sm:px-6">
      <aside className="hidden w-56 shrink-0 lg:block">
        <div className="sticky top-20">
          <FiltersPanel filters={filters} onChange={setFilters} industries={industries} solutionGaps={solutionGaps} />
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="mb-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h1 className="text-lg font-semibold text-foreground">Discover</h1>
              <p className="text-xs text-muted-foreground">
                {sorted.length} opportunit{sorted.length === 1 ? "y" : "ies"} · United Kingdom · B2B SME
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="lg:hidden">
                    <SlidersHorizontal /> Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="overflow-y-auto p-4">
                    <FiltersPanel filters={filters} onChange={setFilters} industries={industries} solutionGaps={solutionGaps} />
                  </div>
                </SheetContent>
              </Sheet>
              <SortControl value={sortKey} onChange={setSortKey} />
            </div>
          </div>

          <div className="flex items-center gap-1 border-b border-border">
            {STATUS_VIEWS.map((view) => (
              <button
                key={view.key}
                onClick={() => setStatusView(view.key)}
                className={cn(
                  "border-b-2 px-2.5 py-1.5 text-xs font-medium uppercase tracking-wide transition-colors",
                  statusView === view.key
                    ? "border-accent text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {view.label}
              </button>
            ))}
          </div>
        </div>

        {sorted.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-border py-24 text-center">
            <p className="text-sm text-muted-foreground">No opportunities match the current filters.</p>
            <Button variant="link" size="sm" onClick={() => setFilters(DEFAULT_FILTERS)}>
              Reset filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {sorted.map((opportunity) => (
              <OpportunityCard key={opportunity.id} opportunity={opportunity} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
