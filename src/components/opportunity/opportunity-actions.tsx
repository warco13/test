"use client";

import { useRouter } from "next/navigation";
import { Bookmark, Eye, SearchCheck, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { setOpportunityStatus, useOpportunityStatus } from "@/lib/store/opportunity-status";

export function OpportunityActions({
  opportunityId,
  className,
  compact = false,
}: {
  opportunityId: string;
  className?: string;
  compact?: boolean;
}) {
  const router = useRouter();
  const status = useOpportunityStatus(opportunityId);

  return (
    <div className={cn("flex flex-wrap items-center gap-1.5", className)}>
      <Button
        variant="outline"
        size="sm"
        onClick={() => router.push(`/opportunities/${opportunityId}`)}
      >
        <Eye /> View
      </Button>
      <Button
        variant={status === "investigating" ? "default" : "subtle"}
        size="sm"
        onClick={() => {
          setOpportunityStatus(opportunityId, "investigating");
          router.push(`/opportunities/${opportunityId}?tab=evidence`);
        }}
      >
        <SearchCheck /> Investigate
      </Button>
      <Button
        variant={status === "saved" ? "default" : "subtle"}
        size="sm"
        onClick={() =>
          setOpportunityStatus(opportunityId, status === "saved" ? "none" : "saved")
        }
      >
        <Bookmark /> {compact ? "" : status === "saved" ? "Saved" : "Save"}
      </Button>
      <Button
        variant={status === "dismissed" ? "destructive" : "ghost"}
        size="sm"
        onClick={() =>
          setOpportunityStatus(opportunityId, status === "dismissed" ? "none" : "dismissed")
        }
      >
        <X /> {compact ? "" : "Dismiss"}
      </Button>
    </div>
  );
}
