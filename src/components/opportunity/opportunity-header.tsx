import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { ScoreMeter } from "@/components/opportunity/score-meter";
import { FieldBlock } from "@/components/opportunity/field-block";
import { OpportunityActions } from "@/components/opportunity/opportunity-actions";
import { formatGBP, formatGBPRange } from "@/lib/utils";
import type { OpportunityWithRelations } from "@/lib/types";

export function OpportunityHeader({ opportunity: o }: { opportunity: OpportunityWithRelations }) {
  const sourceCount = Object.keys(o.sourcesById).length;

  return (
    <div className="border-b border-border bg-panel/40">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6">
        <Link
          href="/discover"
          className="mb-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" /> Back to Discover
        </Link>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-wide text-muted-foreground">
              <Badge variant="outline">{o.industry}</Badge>
              <Badge variant="outline">{o.customerSize}</Badge>
              <span>{o.customerType}</span>
            </div>
            <h1 className="mt-1.5 text-xl font-semibold leading-tight text-foreground sm:text-2xl">
              {o.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{o.shortWhy}</p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:w-72">
            <div className="grid grid-cols-2 gap-3 rounded-md border border-border bg-card p-3">
              <ScoreMeter label="Fit for you" value={o.personalFit.score} size="lg" />
              <ScoreMeter label="Opportunity" value={o.scoreTotal} size="lg" />
              <ScoreMeter label="Confidence" value={o.confidenceTotal} size="lg" />
              <ScoreMeter label="Speed to revenue" value={o.speedToRevenue} size="lg" />
              <div className="col-span-2 flex items-center justify-between border-t border-border pt-2 text-[11px]">
                <span className="text-muted-foreground">Highest conviction</span>
                <Badge variant="accent">{o.highestConviction} / 100</Badge>
              </div>
              <div className="col-span-2 flex items-center justify-between text-[11px]">
                <span className="text-muted-foreground">Agent launch potential</span>
                <span className="font-mono-tab text-foreground">{o.autonomyPotential.score} / 100</span>
              </div>
              <div className="col-span-2 flex items-center justify-between text-[11px]">
                <span className="text-muted-foreground">Revenue ceiling</span>
                <span className="font-mono-tab text-foreground">{formatGBP(o.revenueCeiling, true)} TAM</span>
              </div>
              <div className="col-span-2 flex items-center justify-between text-[11px]">
                <span className="text-muted-foreground">Evidence</span>
                <span className="font-mono-tab text-foreground">
                  {o.evidence.length} obs · {sourceCount} sources
                </span>
              </div>
            </div>
            <OpportunityActions opportunityId={o.id} />
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-border pt-5 sm:grid-cols-2 lg:grid-cols-3">
          <FieldBlock label="Problem">{o.problem}</FieldBlock>
          <FieldBlock label="Who experiences it">{o.whoExperiencesIt}</FieldBlock>
          <FieldBlock label="Economic buyer">{o.economicBuyer}</FieldBlock>
          <FieldBlock label="Why it is painful">{o.whyPainful}</FieldBlock>
          <FieldBlock label="How often it happens">{o.howOftenItHappens}</FieldBlock>
          <FieldBlock label="Current workaround">{o.currentWorkaround}</FieldBlock>
          <FieldBlock label="Estimated current cost">
            {formatGBPRange(o.estimatedCurrentCostMin, o.estimatedCurrentCostMax)} / year
          </FieldBlock>
          <FieldBlock label="Likely pricing">
            {formatGBPRange(o.likelyPricingMin, o.likelyPricingMax)} ACV
          </FieldBlock>
          <FieldBlock label="Solution gap">{o.solutionGap}</FieldBlock>
          <FieldBlock label="Potential product wedge">{o.productWedge}</FieldBlock>
          <FieldBlock label="UK market estimate">{o.ukMarketEstimate}</FieldBlock>
          <FieldBlock label="Biggest risks">
            <ul className="list-disc space-y-1 pl-4">
              {o.biggestRisks.map((risk, i) => (
                <li key={i}>{risk}</li>
              ))}
            </ul>
          </FieldBlock>
          <FieldBlock label={`Why AI, why now`}>{o.aiWhyNow}</FieldBlock>
          <FieldBlock label={`Personal fit — ${o.personalFit.score}/100`}>{o.personalFit.reason}</FieldBlock>
          <FieldBlock label={`Agent launch potential — ${o.autonomyPotential.score}/100`}>
            {o.autonomyPotential.reason}
          </FieldBlock>
        </dl>
      </div>
    </div>
  );
}
