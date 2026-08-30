"use client";

import { ArrowUpDown } from "lucide-react";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { SortKey } from "@/lib/types";

const SORT_LABELS: Record<SortKey, string> = {
  personalFit: "Personal fit",
  autonomyPotential: "Agent launch potential",
  highestConviction: "Highest conviction",
  opportunityScore: "Opportunity score",
  confidence: "Confidence",
  evidenceCount: "Evidence count",
  economicPain: "Economic pain",
  revenueCeiling: "Revenue ceiling",
  speedToRevenue: "Speed to revenue",
};

export function SortControl({
  value,
  onChange,
}: {
  value: SortKey;
  onChange: (key: SortKey) => void;
}) {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as SortKey)}>
      <SelectTrigger className="w-[200px]">
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <ArrowUpDown className="size-3.5" />
        </span>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {(Object.keys(SORT_LABELS) as SortKey[]).map((key) => (
          <SelectItem key={key} value={key}>
            {SORT_LABELS[key]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
