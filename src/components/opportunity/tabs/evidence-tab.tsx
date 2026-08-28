import { EvidenceItem } from "@/components/opportunity/evidence-item";
import type { OpportunityWithRelations } from "@/lib/types";

export function EvidenceTab({ opportunity: o }: { opportunity: OpportunityWithRelations }) {
  const sorted = [...o.evidence].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );

  return (
    <div className="flex flex-col gap-4">
      <p className="max-w-2xl text-xs text-muted-foreground">
        Every field above is derived from the {o.evidence.length} observations below, drawn from{" "}
        {Object.keys(o.sourcesById).length} independent sources. This is the raw material — nothing here is
        inferred beyond what&rsquo;s directly stated in the source.
      </p>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {sorted.map((e) => (
          <EvidenceItem key={e.id} evidence={e} source={o.sourcesById[e.sourceId]} />
        ))}
      </div>
    </div>
  );
}
