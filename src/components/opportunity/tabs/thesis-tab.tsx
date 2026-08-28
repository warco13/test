import { CONFIDENCE_LABELS, CONFIDENCE_WEIGHTS, SCORE_LABELS, SCORE_WEIGHTS } from "@/lib/scoring";
import type { OpportunityWithRelations } from "@/lib/types";

export function ThesisTab({ opportunity: o }: { opportunity: OpportunityWithRelations }) {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-3">
        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          Why this opportunity
        </h3>
        <ul className="flex flex-col gap-2.5">
          {o.thesis.map((point, i) => (
            <li key={i} className="flex gap-2.5 text-[13px] leading-relaxed text-foreground/90">
              <span className="mt-1 size-1 shrink-0 rounded-full bg-accent" />
              {point}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-5 rounded-md border border-border bg-card p-4">
        <div>
          <h3 className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            Opportunity score breakdown
          </h3>
          <div className="flex flex-col gap-1.5">
            {(Object.keys(SCORE_WEIGHTS) as (keyof typeof SCORE_WEIGHTS)[]).map((key) => (
              <ScoreRow key={key} label={SCORE_LABELS[key]} value={o.score[key]} max={SCORE_WEIGHTS[key]} />
            ))}
            <div className="mt-1 flex items-center justify-between border-t border-border pt-1.5 text-xs font-semibold">
              <span>Total</span>
              <span className="font-mono-tab text-accent">{o.scoreTotal}/100</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            Confidence factors
          </h3>
          <div className="flex flex-col gap-1.5">
            {(Object.keys(CONFIDENCE_WEIGHTS) as (keyof typeof CONFIDENCE_WEIGHTS)[]).map((key) => (
              <ScoreRow
                key={key}
                label={CONFIDENCE_LABELS[key]}
                value={o.confidence[key]}
                max={100}
                weight={CONFIDENCE_WEIGHTS[key]}
              />
            ))}
            <div className="mt-1 flex items-center justify-between border-t border-border pt-1.5 text-xs font-semibold">
              <span>Total</span>
              <span className="font-mono-tab text-accent">{o.confidenceTotal}/100</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ScoreRow({
  label,
  value,
  max,
  weight,
}: {
  label: string;
  value: number;
  max: number;
  weight?: number;
}) {
  const pct = (value / max) * 100;
  return (
    <div className="flex items-center gap-2 text-[11px]">
      <span className="w-32 shrink-0 truncate text-muted-foreground">{label}</span>
      <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
      </div>
      <span className="w-16 shrink-0 text-right font-mono-tab text-foreground">
        {value}
        {weight === undefined ? `/${max}` : ""}
      </span>
    </div>
  );
}
