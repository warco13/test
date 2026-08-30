"use client";

import { useSearchParams } from "next/navigation";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ThesisTab } from "@/components/opportunity/tabs/thesis-tab";
import { EvidenceTab } from "@/components/opportunity/tabs/evidence-tab";
import { CustomerTab } from "@/components/opportunity/tabs/customer-tab";
import { CompetitionTab } from "@/components/opportunity/tabs/competition-tab";
import { EconomicsTab } from "@/components/opportunity/tabs/economics-tab";
import { MvpTab } from "@/components/opportunity/tabs/mvp-tab";
import type { OpportunityWithRelations } from "@/lib/types";

const TABS = [
  { key: "thesis", label: "Thesis" },
  { key: "evidence", label: "Evidence" },
  { key: "customer", label: "Customer" },
  { key: "competition", label: "Competition" },
  { key: "economics", label: "Economics" },
  { key: "mvp", label: "MVP" },
] as const;

export function OpportunityTabs({ opportunity }: { opportunity: OpportunityWithRelations }) {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") ?? "thesis";
  const defaultTab = TABS.some((t) => t.key === initialTab) ? initialTab : "thesis";

  return (
    <Tabs defaultValue={defaultTab} className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6">
      <TabsList>
        {TABS.map((tab) => (
          <TabsTrigger key={tab.key} value={tab.key}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="thesis">
        <ThesisTab opportunity={opportunity} />
      </TabsContent>
      <TabsContent value="evidence">
        <EvidenceTab opportunity={opportunity} />
      </TabsContent>
      <TabsContent value="customer">
        <CustomerTab opportunity={opportunity} />
      </TabsContent>
      <TabsContent value="competition">
        <CompetitionTab opportunity={opportunity} />
      </TabsContent>
      <TabsContent value="economics">
        <EconomicsTab opportunity={opportunity} />
      </TabsContent>
      <TabsContent value="mvp">
        <MvpTab opportunity={opportunity} />
      </TabsContent>
    </Tabs>
  );
}
