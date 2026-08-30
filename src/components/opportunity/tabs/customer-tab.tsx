import { FieldBlock } from "@/components/opportunity/field-block";
import type { OpportunityWithRelations } from "@/lib/types";

export function CustomerTab({ opportunity: o }: { opportunity: OpportunityWithRelations }) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
      <FieldBlock label="Industry">{o.industry}</FieldBlock>
      <FieldBlock label="Customer size">{o.customerSize}</FieldBlock>
      <FieldBlock label="Day-to-day user / buyer">{o.customerType}</FieldBlock>
      <FieldBlock label="Economic buyer">{o.economicBuyer}</FieldBlock>
      <FieldBlock label="Who experiences it" className="sm:col-span-2">
        {o.whoExperiencesIt}
      </FieldBlock>
      <FieldBlock label="Notes on buying dynamics" className="sm:col-span-2">
        {o.customerNotes}
      </FieldBlock>
    </div>
  );
}
