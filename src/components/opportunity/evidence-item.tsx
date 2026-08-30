import { Newspaper, MessageSquare, Star, Briefcase, FileText, Globe } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import type { EvidenceQuality, EvidenceSeverity, RawEvidence, Source } from "@/lib/types";

const SOURCE_TYPE_LABEL: Record<Source["type"], string> = {
  reddit: "Reddit",
  industry_forum: "Industry forum",
  software_review: "Software review",
  job_ad: "Job advertisement",
  trade_publication: "Trade publication",
  company_website: "Company website",
  social_media: "Social media",
  survey_report: "Survey / report",
};

const SOURCE_TYPE_ICON: Record<Source["type"], typeof MessageSquare> = {
  reddit: MessageSquare,
  industry_forum: MessageSquare,
  software_review: Star,
  job_ad: Briefcase,
  trade_publication: Newspaper,
  company_website: Globe,
  social_media: MessageSquare,
  survey_report: FileText,
};

const SEVERITY_VARIANT: Record<EvidenceSeverity, "default" | "warning" | "danger"> = {
  low: "default",
  medium: "default",
  high: "warning",
  critical: "danger",
};

const QUALITY_LABEL: Record<EvidenceQuality, string> = {
  anecdotal: "Anecdotal",
  corroborated: "Corroborated",
  quantified: "Quantified",
};

export function EvidenceItem({ evidence, source }: { evidence: RawEvidence; source?: Source }) {
  const Icon = source ? SOURCE_TYPE_ICON[source.type] : Globe;

  return (
    <div className="flex flex-col gap-2 rounded-md border border-border bg-card p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <Icon className="size-3.5 text-accent" />
          <span className="font-medium text-foreground">
            {source ? SOURCE_TYPE_LABEL[source.type] : "Source"}
          </span>
          <span aria-hidden>·</span>
          <span>{source?.name}</span>
          <span aria-hidden>·</span>
          <span className="font-mono-tab">{formatDate(evidence.publishedAt)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Badge variant={SEVERITY_VARIANT[evidence.severity]}>{evidence.severity}</Badge>
          <Badge variant="outline">{QUALITY_LABEL[evidence.quality]}</Badge>
        </div>
      </div>

      <p className="text-sm font-medium text-foreground">{evidence.title}</p>
      <blockquote className="border-l-2 border-border-strong pl-3 text-[13px] italic leading-relaxed text-muted-foreground">
        &ldquo;{evidence.excerpt}&rdquo;
      </blockquote>

      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
        <span>{evidence.authorRole}</span>
        {source && (
          <span className="font-mono-tab">Source credibility {source.credibilityScore}/100</span>
        )}
      </div>
    </div>
  );
}
