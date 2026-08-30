import { FieldBlock } from "@/components/opportunity/field-block";
import { ScoreMeter } from "@/components/opportunity/score-meter";
import { formatGBP, formatGBPRange, formatNumber } from "@/lib/utils";
import type { OpportunityWithRelations } from "@/lib/types";

export function EconomicsTab({ opportunity: o }: { opportunity: OpportunityWithRelations }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-4">
        <FieldBlock label="Estimated current cost of the problem">
          {formatGBPRange(o.estimatedCurrentCostMin, o.estimatedCurrentCostMax)} / year, per business affected.
        </FieldBlock>
        <FieldBlock label="Likely pricing (annual contract value)">
          {formatGBPRange(o.likelyPricingMin, o.likelyPricingMax)} — set well below the current cost of the
          problem to make the ROI case straightforward.
        </FieldBlock>
        <FieldBlock label="Willingness-to-pay signal">
          Score component: {o.score.willingnessToPay}/10. Derived from evidence of active spend on adjacent
          tools, compliance-driven urgency, and quantified cost mentions in the underlying evidence.
        </FieldBlock>

        <div className="rounded-md border border-border bg-card p-4">
          <h3 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            Revenue ceiling vs. speed to revenue
          </h3>
          <p className="mb-3 text-[11px] leading-relaxed text-muted-foreground">
            Deliberately shown separately — the biggest eventual market and the fastest realistic route to a
            first paying customer are not always the same opportunity.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] text-muted-foreground">Revenue ceiling (illustrative TAM)</span>
              <span className="font-mono-tab text-xl font-semibold text-accent">
                {formatGBP(o.revenueCeiling, true)}
              </span>
              <span className="text-[10px] text-muted-foreground">addressable count × mid-point ACV</span>
            </div>
            <ScoreMeter label="Speed to revenue" value={o.speedToRevenue} size="lg" />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-md border border-border bg-card p-4">
        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          UK market sizing
        </h3>
        {o.marketEstimate ? (
          <>
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-muted-foreground">Addressable UK businesses</span>
              <span className="font-mono-tab text-lg font-semibold text-foreground">
                {formatNumber(o.marketEstimate.addressableBusinessCount)}
              </span>
            </div>
            <div className="flex items-baseline justify-between border-t border-border pt-2">
              <span className="text-xs text-muted-foreground">Illustrative TAM (count × mid ACV)</span>
              <span className="font-mono-tab text-lg font-semibold text-accent">
                {formatGBP(o.revenueCeiling, true)}
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">Methodology: </span>
              {o.marketEstimate.methodology}
            </p>
            <p className="border-t border-border pt-2 text-[11px] leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">Realistic reach: </span>
              {o.marketEstimate.samNotes}
            </p>
          </>
        ) : (
          <p className="text-xs text-muted-foreground">No market estimate on file yet.</p>
        )}
      </div>
    </div>
  );
}
