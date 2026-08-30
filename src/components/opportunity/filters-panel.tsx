"use client";

import type { ReactNode } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { formatGBP } from "@/lib/utils";
import type { CustomerSize, Industry, MvpDifficulty, OpportunityFilters, SolutionGapType } from "@/lib/types";

const CUSTOMER_SIZES: CustomerSize[] = [
  "Micro (1-9)",
  "Small (10-49)",
  "Medium (50-249)",
  "Large SME (250+)",
];

const MVP_DIFFICULTIES: MvpDifficulty[] = ["Low", "Medium", "High"];

export const DEFAULT_FILTERS: OpportunityFilters = {
  industries: [],
  customerSizes: [],
  minOpportunityScore: 0,
  minConfidence: 0,
  minAcv: 0,
  minPersonalFit: 0,
  minAutonomyPotential: 0,
  mvpDifficulties: [],
  solutionGaps: [],
};

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

export function FiltersPanel({
  filters,
  onChange,
  industries,
  solutionGaps,
}: {
  filters: OpportunityFilters;
  onChange: (next: OpportunityFilters) => void;
  industries: Industry[];
  solutionGaps: SolutionGapType[];
}) {
  const isDefault = JSON.stringify(filters) === JSON.stringify(DEFAULT_FILTERS);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          Filters
        </h2>
        {!isDefault && (
          <Button variant="ghost" size="sm" onClick={() => onChange(DEFAULT_FILTERS)}>
            Reset
          </Button>
        )}
      </div>

      <FilterGroup title="Industry">
        <div className="flex flex-col gap-1.5">
          {industries.map((industry) => (
            <CheckboxRow
              key={industry}
              label={industry}
              checked={filters.industries.includes(industry)}
              onChange={() => onChange({ ...filters, industries: toggle(filters.industries, industry) })}
            />
          ))}
        </div>
      </FilterGroup>

      <Separator />

      <FilterGroup title="Customer size">
        <div className="flex flex-col gap-1.5">
          {CUSTOMER_SIZES.map((size) => (
            <CheckboxRow
              key={size}
              label={size}
              checked={filters.customerSizes.includes(size)}
              onChange={() => onChange({ ...filters, customerSizes: toggle(filters.customerSizes, size) })}
            />
          ))}
        </div>
      </FilterGroup>

      <Separator />

      <FilterGroup title={`Personal fit ≥ ${filters.minPersonalFit}`}>
        <Slider
          value={[filters.minPersonalFit]}
          max={100}
          step={5}
          onValueChange={([v]) => onChange({ ...filters, minPersonalFit: v })}
        />
      </FilterGroup>

      <FilterGroup title={`Agent launch potential ≥ ${filters.minAutonomyPotential}`}>
        <Slider
          value={[filters.minAutonomyPotential]}
          max={100}
          step={5}
          onValueChange={([v]) => onChange({ ...filters, minAutonomyPotential: v })}
        />
      </FilterGroup>

      <FilterGroup title={`Opportunity score ≥ ${filters.minOpportunityScore}`}>
        <Slider
          value={[filters.minOpportunityScore]}
          max={100}
          step={5}
          onValueChange={([v]) => onChange({ ...filters, minOpportunityScore: v })}
        />
      </FilterGroup>

      <FilterGroup title={`Confidence ≥ ${filters.minConfidence}`}>
        <Slider
          value={[filters.minConfidence]}
          max={100}
          step={5}
          onValueChange={([v]) => onChange({ ...filters, minConfidence: v })}
        />
      </FilterGroup>

      <FilterGroup title={`Possible ACV ≥ ${formatGBP(filters.minAcv, true)}`}>
        <Slider
          value={[filters.minAcv]}
          max={20000}
          step={500}
          onValueChange={([v]) => onChange({ ...filters, minAcv: v })}
        />
      </FilterGroup>

      <Separator />

      <FilterGroup title="MVP difficulty">
        <div className="flex flex-col gap-1.5">
          {MVP_DIFFICULTIES.map((d) => (
            <CheckboxRow
              key={d}
              label={d}
              checked={filters.mvpDifficulties.includes(d)}
              onChange={() => onChange({ ...filters, mvpDifficulties: toggle(filters.mvpDifficulties, d) })}
            />
          ))}
        </div>
      </FilterGroup>

      <Separator />

      <FilterGroup title="Solution gap">
        <div className="flex flex-col gap-1.5">
          {solutionGaps.map((gap) => (
            <CheckboxRow
              key={gap}
              label={gap}
              checked={filters.solutionGaps.includes(gap)}
              onChange={() => onChange({ ...filters, solutionGaps: toggle(filters.solutionGaps, gap) })}
            />
          ))}
        </div>
      </FilterGroup>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[11px] font-medium text-foreground">{title}</span>
      {children}
    </div>
  );
}

function CheckboxRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <Label className="flex cursor-pointer items-center gap-2 font-normal text-muted-foreground hover:text-foreground">
      <Checkbox checked={checked} onCheckedChange={onChange} />
      {label}
    </Label>
  );
}
