import { DiscoverView } from "@/components/opportunity/discover-view";
import { opportunityRepository } from "@/lib/data";

export const metadata = {
  title: "Discover · Opportunity Radar",
};

export default async function DiscoverPage() {
  const opportunities = await opportunityRepository.listOpportunities();
  return <DiscoverView opportunities={opportunities} />;
}
