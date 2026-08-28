import type { Competitor } from "@/lib/types";

/** Product names are illustrative composites, not real vendors. */
export const competitors: Competitor[] = [
  // opp-01
  { id: "comp-01-1", opportunityId: "opp-01", name: "SiteGuard Compliance", type: "point_solution", strengths: "Purpose-built for RAMS/insurance tracking; audit trail.", weaknesses: "Priced and scoped for principal contractors on large sites; heavy onboarding.", pricingNotes: "From ~£8,000/yr, enterprise sales process." },
  { id: "comp-01-2", opportunityId: "opp-01", name: "Spreadsheet + email/WhatsApp", type: "manual_process", strengths: "Free, flexible, no training needed.", weaknesses: "No reminders, no audit trail, breaks down past ~15 active subcontractors.", pricingNotes: "£0 direct cost, high labour cost." },

  // opp-02
  { id: "comp-02-1", opportunityId: "opp-02", name: "Legacy distribution ERP (accounts module)", type: "incumbent_software", strengths: "Already in use; holds the source data.", weaknesses: "No automated 3-way matching; reconciliation bolted on via spreadsheets.", pricingNotes: "Sunk cost — reconciliation gap not separately addressed." },
  { id: "comp-02-2", opportunityId: "opp-02", name: "Manual Excel matching", type: "manual_process", strengths: "Total flexibility per supplier quirks.", weaknesses: "Slow, error-prone, scales linearly with headcount.", pricingNotes: "£0 direct cost, ~0.5-1.5 FTE." },

  // opp-03
  { id: "comp-03-1", opportunityId: "opp-03", name: "DocuChase for Practices", type: "point_solution", strengths: "Client document request portals, some automated chasing.", weaknesses: "Per-client pricing makes it expensive for micro practices with many small clients; low adoption of chase automation by clients.", pricingNotes: "~£25-40/client/month." },
  { id: "comp-03-2", opportunityId: "opp-03", name: "Email + spreadsheet checklist", type: "manual_process", strengths: "No cost, practices already know the workflow.", weaknesses: "No escalation logic, easy for clients to ignore, no visibility across the team.", pricingNotes: "£0 direct cost, high partner/staff time." },

  // opp-04
  { id: "comp-04-1", opportunityId: "opp-04", name: "FleetOps Suite (e-POD module)", type: "incumbent_software", strengths: "Integrated with route planning and telematics.", weaknesses: "e-POD only works if driver AND customer are both on the app — rarely true for SME hauliers with mixed fleets and long-tail customers.", pricingNotes: "~£25-45/vehicle/month, module often unused." },
  { id: "comp-04-2", opportunityId: "opp-04", name: "Paper POD + filing", type: "manual_process", strengths: "Universally works regardless of customer/driver tech.", weaknesses: "Slow retrieval, illegible scans, no search, delays invoicing.", pricingNotes: "£0 direct cost, high dispute-resolution labour." },

  // opp-05
  { id: "comp-05-1", opportunityId: "opp-05", name: "Enterprise block management platform", type: "incumbent_software", strengths: "Full-featured, handles large portfolios well.", weaknesses: "Priced and configured for portfolios 5-10x the size of a small agency; still requires manual rent recs in practice.", pricingNotes: "£300-800/month minimum, annual contract." },
  { id: "comp-05-2", opportunityId: "opp-05", name: "Spreadsheet rent roll + bank statements", type: "manual_process", strengths: "Free, fully under the agent's control.", weaknesses: "Manual matching, no automated arrears escalation, error-prone at scale.", pricingNotes: "£0 direct cost." },

  // opp-06
  { id: "comp-06-1", opportunityId: "opp-06", name: "ATS-to-payroll connector (generic)", type: "point_solution", strengths: "Where implemented, removes re-keying entirely.", weaknesses: "Requires both systems to support the same integration standard; many SME agencies run mismatched, older systems.", pricingNotes: "Implementation cost often exceeds ongoing subscription." },
  { id: "comp-06-2", opportunityId: "opp-06", name: "Manual export/import between systems", type: "manual_process", strengths: "Works with any combination of tools.", weaknesses: "Weekly re-keying effort, transcription errors flow into pay.", pricingNotes: "£0 direct cost, ongoing labour + error cost." },

  // opp-07
  { id: "comp-07-1", opportunityId: "opp-07", name: "General HR platform (absence module)", type: "incumbent_software", strengths: "Well established category, many options.", weaknesses: "Shop-floor shift patterns often poorly supported out of the box; requires configuration SMEs don't have time for.", pricingNotes: "£3-6/employee/month, often abandoned mid-rollout." },
  { id: "comp-07-2", opportunityId: "opp-07", name: "Shared Excel tracker", type: "manual_process", strengths: "Free, everyone already knows how to use it.", weaknesses: "No single source of truth across supervisors; version conflicts.", pricingNotes: "£0 direct cost." },

  // opp-08
  { id: "comp-08-1", opportunityId: "opp-08", name: "Enterprise LIMS", type: "incumbent_software", strengths: "Comprehensive, audit-grade traceability.", weaknesses: "Priced and architected for large reference labs; multi-month implementation, out of reach for independent labs.", pricingNotes: "£20,000-100,000+ implementation, priced per lab not per sample." },
  { id: "comp-08-2", opportunityId: "opp-08", name: "Paper log + spreadsheet backup", type: "manual_process", strengths: "No cost, familiar to staff.", weaknesses: "Fails audit traceability checks; error-prone cross-referencing.", pricingNotes: "£0 direct cost, audit-finding risk." },

  // opp-09
  { id: "comp-09-1", opportunityId: "opp-09", name: "Practice management system (recall module)", type: "incumbent_software", strengths: "Already holds patient/client records.", weaknesses: "Recall feature widely reported as clunky and under-configured; low staff adoption.", pricingNotes: "Included in existing PMS cost, but effectively unused." },
  { id: "comp-09-2", opportunityId: "opp-09", name: "Reminder postcards / spreadsheet + phone", type: "manual_process", strengths: "Simple, no software dependency.", weaknesses: "Labour-intensive, easy to fall behind, no analytics on lapse rates.", pricingNotes: "Postage + nurse time." },

  // opp-10
  { id: "comp-10-1", opportunityId: "opp-10", name: "Legacy manufacturing ERP", type: "incumbent_software", strengths: "System of record for stock, orders, production.", weaknesses: "Update lag from paper travelers means shop-floor reality and ERP figures diverge within days.", pricingNotes: "Sunk cost — reconciliation gap not addressed." },
  { id: "comp-10-2", opportunityId: "opp-10", name: "Shadow spreadsheet stock count", type: "manual_process", strengths: "More current than the ERP in practice.", weaknesses: "Undermines the ERP as source of truth; manual, not shared in real time.", pricingNotes: "£0 direct cost, high reconciliation labour." },

  // opp-11
  { id: "comp-11-1", opportunityId: "opp-11", name: "Practice management / time-billing software", type: "incumbent_software", strengths: "Purpose-built for time capture and WIP.", weaknesses: "Widely disliked by fee-earners for data entry friction; firms often revert to Excel WIP reports alongside it.", pricingNotes: "£30-60/user/month, adoption inconsistent." },
  { id: "comp-11-2", opportunityId: "opp-11", name: "Excel WIP report + email chasing", type: "manual_process", strengths: "Flexible, matches firm-specific billing rules.", weaknesses: "Always at least a week stale; chasing is manual and inconsistent.", pricingNotes: "£0 direct cost, high finance-team labour." },

  // opp-12
  { id: "comp-12-1", opportunityId: "opp-12", name: "Enterprise contract management platform", type: "incumbent_software", strengths: "Rigorous variation and cost control workflows.", weaknesses: "Priced per seat, assumes a dedicated QS department — out of reach for contractors under ~£10m turnover.", pricingNotes: "£150-300/seat/month." },
  { id: "comp-12-2", opportunityId: "opp-12", name: "Shared spreadsheet + site notes", type: "manual_process", strengths: "No cost, works with existing habits.", weaknesses: "Site and QS records diverge; verbal agreements go unlogged, driving disputes.", pricingNotes: "£0 direct cost, high dispute/write-off risk." },

  // opp-13
  { id: "comp-13-1", opportunityId: "opp-13", name: "Customer-facing trade portal (generic)", type: "point_solution", strengths: "Always-current pricing when adopted.", weaknesses: "Requires customer behaviour change; many trade customers still order by phone/email off PDFs.", pricingNotes: "Setup cost plus ongoing hosting, uneven ROI for smaller wholesalers." },
  { id: "comp-13-2", opportunityId: "opp-13", name: "PDF price list + email blast", type: "manual_process", strengths: "Simple, universally receivable.", weaknesses: "Version control problems; customers order off stale copies.", pricingNotes: "£0 direct cost, ongoing dispute-handling labour." },

  // opp-14
  { id: "comp-14-1", opportunityId: "opp-14", name: "Digital reference-check tool (generic)", type: "point_solution", strengths: "Automates referee contact and chasing.", weaknesses: "Adoption low among smaller agencies unaware of the category or put off by per-check pricing.", pricingNotes: "~£3-6 per reference check." },
  { id: "comp-14-2", opportunityId: "opp-14", name: "Phone/email reference requests", type: "manual_process", strengths: "No new tool to learn.", weaknesses: "Slow, inconsistent chasing, delays start dates.", pricingNotes: "£0 direct cost, high compliance-staff time." },

  // opp-15
  { id: "comp-15-1", opportunityId: "opp-15", name: "Enterprise facilities/compliance platform", type: "incumbent_software", strengths: "Comprehensive certificate and asset tracking.", weaknesses: "Priced and scoped for large portfolios (1,000+ units); poor fit and support for small agents.", pricingNotes: "£500-1,500/month minimum." },
  { id: "comp-15-2", opportunityId: "opp-15", name: "Spreadsheet tracker + calendar reminders", type: "manual_process", strengths: "Free, simple to start.", weaknesses: "No automated renewal chasing of contractors, easy for a certificate to lapse unnoticed.", pricingNotes: "£0 direct cost, high compliance risk." },
];

export const competitorsByOpportunity: Record<string, Competitor[]> = competitors.reduce(
  (acc, c) => {
    (acc[c.opportunityId] ??= []).push(c);
    return acc;
  },
  {} as Record<string, Competitor[]>,
);
