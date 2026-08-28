import { Suspense } from "react";
import { notFound } from "next/navigation";

import { OpportunityHeader } from "@/components/opportunity/opportunity-header";
import { OpportunityTabs } from "@/components/opportunity/opportunity-tabs";
import { opportunityRepository } from "@/lib/data";

export default async function OpportunityPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const opportunity = await opportunityRepository.getOpportunity(id);

  if (!opportunity) notFound();

  return (
    <div>
      <OpportunityHeader opportunity={opportunity} />
      <Suspense fallback={null}>
        <OpportunityTabs opportunity={opportunity} />
      </Suspense>
    </div>
  );
}
