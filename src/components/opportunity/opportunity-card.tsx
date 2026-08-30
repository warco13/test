import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ScoreMeter } from "@/components/opportunity/score-meter";
import { OpportunityActions } from "@/components/opportunity/opportunity-actions";
import { formatGBP, formatGBPRange, formatNumber } from "@/lib/utils";
import { scoreTone } from "@/lib/scoring";
import type { MvpDifficulty, OpportunityWithRelations } from "@/lib/types";

const mvpDifficultyVariant: Record<MvpDifficulty, "positive" | "warning" | "danger"> = {
  Low: "positive",
  Medium: "warning",
  High: "danger",
};

const toneVariant = {
  positive: "positive",
  warning: "warning",
  danger: "danger",
} as const;

export function OpportunityCard({ opportunity }: { opportunity: OpportunityWithRelations }) {
  const sourceCount = Object.keys(opportunity.sourcesById).length;

  return (
    <Card className="flex h-full flex-col transition-colors hover:border-border-strong">
      <CardContent className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 text-[10px] uppercase tracking-wide text-muted-foreground">
              <span>{opportunity.industry}</span>
              <span aria-hidden>·</span>
              <span>{opportunity.customerSize}</span>
            </div>
            <Link href={`/opportunities/${opportunity.id}`} className="group">
              <h3 className="mt-0.5 text-sm font-semibold leading-snug text-foreground group-hover:text-accent">
                {opportunity.title}
              </h3>
            </Link>
          </div>
          <Badge variant="accent" className="shrink-0" title="Opportunity Score x Confidence, normalized /100">
            {opportunity.highestConviction} CI
          </Badge>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <ScoreMeter label="Fit for you" value={opportunity.personalFit.score} />
          <ScoreMeter label="Opportunity" value={opportunity.scoreTotal} />
          <ScoreMeter label="Confidence" value={opportunity.confidenceTotal} />
        </div>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-border pt-2.5 font-mono-tab text-[11px]">
          <div className="flex items-center justify-between gap-2">
            <dt className="text-muted-foreground">Evidence</dt>
            <dd className="text-foreground">
              {formatNumber(opportunity.evidence.length)} obs · {sourceCount} src
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-muted-foreground">MVP difficulty</dt>
            <dd className="text-foreground">{opportunity.mvpDifficulty}</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-muted-foreground">Current cost</dt>
            <dd className="text-foreground">
              {formatGBPRange(opportunity.estimatedCurrentCostMin, opportunity.estimatedCurrentCostMax)}/yr
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-muted-foreground">Possible ACV</dt>
            <dd className="text-foreground">
              {formatGBPRange(opportunity.likelyPricingMin, opportunity.likelyPricingMax)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-muted-foreground">Revenue ceiling</dt>
            <dd className="text-foreground">{formatGBP(opportunity.revenueCeiling, true)} TAM</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-muted-foreground">Speed to revenue</dt>
            <dd className="text-foreground">{opportunity.speedToRevenue}/100</dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-1.5">
          <Badge variant="outline">{opportunity.solutionGap}</Badge>
          <Badge variant={mvpDifficultyVariant[opportunity.mvpDifficulty]}>
            {opportunity.mvpDifficulty} build
          </Badge>
          <Badge
            variant={toneVariant[scoreTone(opportunity.autonomyPotential.score)]}
            title="Could an agent plausibly build, launch, market and sell this with no human sales step?"
          >
            Agent GTM {opportunity.autonomyPotential.score}/100
          </Badge>
        </div>

        <p className="line-clamp-2 flex-1 text-xs leading-relaxed text-muted-foreground">
          {opportunity.shortWhy}
        </p>

        <OpportunityActions opportunityId={opportunity.id} className="border-t border-border pt-3" />
      </CardContent>
    </Card>
  );
}
