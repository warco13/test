import { Badge } from "@/components/ui/badge";
import { FieldBlock } from "@/components/opportunity/field-block";
import type { MvpDifficulty, OpportunityWithRelations } from "@/lib/types";

const mvpDifficultyVariant: Record<MvpDifficulty, "positive" | "warning" | "danger"> = {
  Low: "positive",
  Medium: "warning",
  High: "danger",
};

export function MvpTab({ opportunity: o }: { opportunity: OpportunityWithRelations }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <Badge variant={mvpDifficultyVariant[o.mvpDifficulty]}>{o.mvpDifficulty} difficulty</Badge>
          <span className="font-mono-tab text-xs text-muted-foreground">
            Est. {o.mvpTimeEstimateWeeks} to a testable MVP
          </span>
        </div>
        <FieldBlock label="Technical approach">{o.mvpTechApproach}</FieldBlock>
        <FieldBlock label="Build risks">
          <ul className="list-disc space-y-1 pl-4">
            {o.mvpBuildRisks.map((risk, i) => (
              <li key={i}>{risk}</li>
            ))}
          </ul>
        </FieldBlock>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <h3 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          Suggested MVP scope
        </h3>
        <ul className="flex flex-col gap-2">
          {o.mvpScope.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-[13px] text-foreground/90">
              <span className="mt-1 size-1 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
