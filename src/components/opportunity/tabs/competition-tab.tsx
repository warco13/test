import { Badge } from "@/components/ui/badge";
import type { CompetitorType, OpportunityWithRelations } from "@/lib/types";

const TYPE_LABEL: Record<CompetitorType, string> = {
  incumbent_software: "Incumbent software",
  point_solution: "Point solution",
  manual_process: "Manual process",
  none: "No solution",
};

export function CompetitionTab({ opportunity: o }: { opportunity: OpportunityWithRelations }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-xs">
        <span className="text-muted-foreground">Solution gap classification</span>
        <Badge variant="accent">{o.solutionGap}</Badge>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {o.competitors.map((c) => (
          <div key={c.id} className="flex flex-col gap-2 rounded-md border border-border bg-card p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-foreground">{c.name}</span>
              <Badge variant="outline">{TYPE_LABEL[c.type]}</Badge>
            </div>
            <div className="grid grid-cols-1 gap-2 text-[12px] leading-relaxed sm:grid-cols-2">
              <div>
                <p className="mb-0.5 font-mono text-[10px] uppercase tracking-wide text-positive">Strengths</p>
                <p className="text-foreground/90">{c.strengths}</p>
              </div>
              <div>
                <p className="mb-0.5 font-mono text-[10px] uppercase tracking-wide text-danger">Weaknesses</p>
                <p className="text-foreground/90">{c.weaknesses}</p>
              </div>
            </div>
            <p className="border-t border-border pt-2 text-[11px] text-muted-foreground">
              Pricing: {c.pricingNotes}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
