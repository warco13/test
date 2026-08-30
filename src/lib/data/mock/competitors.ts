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

  // opp-08
  { id: "comp-08-1", opportunityId: "opp-08", name: "Enterprise LIMS", type: "incumbent_software", strengths: "Comprehensive, audit-grade traceability.", weaknesses: "Priced and architected for large reference labs; multi-month implementation, out of reach for independent labs.", pricingNotes: "£20,000-100,000+ implementation, priced per lab not per sample." },
  { id: "comp-08-2", opportunityId: "opp-08", name: "Paper log + spreadsheet backup", type: "manual_process", strengths: "No cost, familiar to staff.", weaknesses: "Fails audit traceability checks; error-prone cross-referencing.", pricingNotes: "£0 direct cost, audit-finding risk." },

  // opp-10
  { id: "comp-10-1", opportunityId: "opp-10", name: "Legacy manufacturing ERP", type: "incumbent_software", strengths: "System of record for stock, orders, production.", weaknesses: "Update lag from paper travelers means shop-floor reality and ERP figures diverge within days.", pricingNotes: "Sunk cost — reconciliation gap not addressed." },
  { id: "comp-10-2", opportunityId: "opp-10", name: "Shadow spreadsheet stock count", type: "manual_process", strengths: "More current than the ERP in practice.", weaknesses: "Undermines the ERP as source of truth; manual, not shared in real time.", pricingNotes: "£0 direct cost, high reconciliation labour." },

  // opp-11
  { id: "comp-11-1", opportunityId: "opp-11", name: "Practice management / time-billing software", type: "incumbent_software", strengths: "Purpose-built for time capture and WIP.", weaknesses: "Widely disliked by fee-earners for data entry friction; firms often revert to Excel WIP reports alongside it.", pricingNotes: "£30-60/user/month, adoption inconsistent." },
  { id: "comp-11-2", opportunityId: "opp-11", name: "Excel WIP report + email chasing", type: "manual_process", strengths: "Flexible, matches firm-specific billing rules.", weaknesses: "Always at least a week stale; chasing is manual and inconsistent.", pricingNotes: "£0 direct cost, high finance-team labour." },

  // opp-12
  { id: "comp-12-1", opportunityId: "opp-12", name: "Enterprise contract management platform", type: "incumbent_software", strengths: "Rigorous variation and cost control workflows.", weaknesses: "Priced per seat, assumes a dedicated QS department — out of reach for contractors under ~£10m turnover.", pricingNotes: "£150-300/seat/month." },
  { id: "comp-12-2", opportunityId: "opp-12", name: "Shared spreadsheet + site notes", type: "manual_process", strengths: "No cost, works with existing habits.", weaknesses: "Site and QS records diverge; verbal agreements go unlogged, driving disputes.", pricingNotes: "£0 direct cost, high dispute/write-off risk." },

  // opp-15
  { id: "comp-15-1", opportunityId: "opp-15", name: "Enterprise facilities/compliance platform", type: "incumbent_software", strengths: "Comprehensive certificate and asset tracking.", weaknesses: "Priced and scoped for large portfolios (1,000+ units); poor fit and support for small agents.", pricingNotes: "£500-1,500/month minimum." },
  { id: "comp-15-2", opportunityId: "opp-15", name: "Spreadsheet tracker + calendar reminders", type: "manual_process", strengths: "Free, simple to start.", weaknesses: "No automated renewal chasing of contractors, easy for a certificate to lapse unnoticed.", pricingNotes: "£0 direct cost, high compliance risk." },

  // opp-16
  { id: "comp-16-1", opportunityId: "opp-16", name: "Generic meeting-room booking software", type: "point_solution", strengths: "Cheap, familiar, quick to set up.", weaknesses: "Not instrument-aware — no concept of calibration status, usage logging or cost recharge per resident company.", pricingNotes: "~£2-5/room/month, wrong shape for lab equipment." },
  { id: "comp-16-2", opportunityId: "opp-16", name: "Shared Google Sheet + WhatsApp group", type: "manual_process", strengths: "Free, zero setup.", weaknesses: "No conflict prevention, no calibration tracking, breaks down past a handful of resident companies.", pricingNotes: "£0 direct cost, high site-ops labour and downtime risk." },

  // opp-17
  { id: "comp-17-1", opportunityId: "opp-17", name: "R&D tax credit consultancy (service-based)", type: "point_solution", strengths: "Expert knowledge of current HMRC rules; handles submission.", weaknesses: "Still requires the founder to manually reconstruct evidence for the consultant to write up — doesn't solve the underlying capture problem.", pricingNotes: "Contingency fee (~15-25% of claim value) or fixed fee £3,000-8,000/claim." },
  { id: "comp-17-2", opportunityId: "opp-17", name: "Founder memory + lab notebooks + Slack search", type: "manual_process", strengths: "No cost, no new tool.", weaknesses: "Weeks of founder time per claim cycle, weak contemporaneous evidence, rising rejection/reduction risk under tightened HMRC scrutiny.", pricingNotes: "£0 direct cost, very high founder-time cost." },

  // opp-18
  { id: "comp-18-1", opportunityId: "opp-18", name: "Generic procurement/spend-management software", type: "point_solution", strengths: "Handles POs and invoices in general.", weaknesses: "Not aware of CRO-specific concepts like experimental deliverables and milestone-linked payments; built for goods procurement, not R&D services.", pricingNotes: "~£50-150/user/month, poor fit for a 5-person COO function." },
  { id: "comp-18-2", opportunityId: "opp-18", name: "Spreadsheet + email tracking", type: "manual_process", strengths: "Flexible, no cost.", weaknesses: "Always stale by the time it's reconciled; no proactive deliverable-at-risk flagging.", pricingNotes: "£0 direct cost, high budget-overrun risk." },

  // opp-19
  { id: "comp-19-1", opportunityId: "opp-19", name: "Generic board-deck/reporting template tools", type: "point_solution", strengths: "Nice formatting, easy to use.", weaknesses: "Not R&D-milestone-aware and still requires the founder to manually pull and write every number and update by hand.", pricingNotes: "~£20-50/month, saves formatting time only, not assembly time." },
  { id: "comp-19-2", opportunityId: "opp-19", name: "Founder manually assembling from source systems", type: "manual_process", strengths: "Full control over tone and content.", weaknesses: "Two or more days of founder time every reporting cycle, always the last thing done before a deadline.", pricingNotes: "£0 direct cost, very high founder-time cost at the worst possible moment (pre-fundraise)." },

  // opp-20
  { id: "comp-20-1", opportunityId: "opp-20", name: "General HR/onboarding platform", type: "incumbent_software", strengths: "Handles standard office-based onboarding well.", weaknesses: "No concept of sponsor-licence reporting duties or lab-specific safety onboarding (COSHH, biosafety); built for office hiring, not scientific hiring.", pricingNotes: "£4-8/employee/month, wrong shape for the compliance-heavy parts." },
  { id: "comp-20-2", opportunityId: "opp-20", name: "Spreadsheet + founder memory", type: "manual_process", strengths: "No cost, no new tool to learn.", weaknesses: "Real risk of missed sponsor-duty deadlines and delayed lab access for new hires; no dedicated HR function to catch errors.", pricingNotes: "£0 direct cost, high compliance and onboarding-delay risk." },

  // opp-21
  { id: "comp-21-1", opportunityId: "opp-21", name: "Generic call-answering service", type: "point_solution", strengths: "Ensures calls are picked up, cheap entry price.", weaknesses: "Just takes a message — doesn't quote, chase or book the job, so the tradesperson still has to do the actual conversion work themselves.", pricingNotes: "~£30-60/month, low value beyond call pickup." },
  { id: "comp-21-2", opportunityId: "opp-21", name: "Personal mobile phone + voicemail", type: "manual_process", strengths: "Free, already how most sole traders operate.", weaknesses: "Missed calls while on a job go to voicemail and are frequently never followed up before the customer books elsewhere.", pricingNotes: "£0 direct cost, high lost-lead cost." },

  // opp-22
  { id: "comp-22-1", opportunityId: "opp-22", name: "Mainstream class-booking platform (generic)", type: "point_solution", strengths: "Full-featured booking, payments and waitlists.", weaknesses: "Percentage-based fees and per-class pricing make little sense for a single instructor running a handful of small classes.", pricingNotes: "~5-8% of booking value or £15-40/month, poor fit at small scale." },
  { id: "comp-22-2", opportunityId: "opp-22", name: "Paper sign-up sheet + WhatsApp + bank transfer", type: "manual_process", strengths: "Free, no new tool, familiar to instructor and parents alike.", weaknesses: "No reliable single record of who's booked, waitlisted or paid; double-bookings and payment confusion are routine.", pricingNotes: "£0 direct cost, high admin time and parent-trust risk." },

  // opp-23
  { id: "comp-23-1", opportunityId: "opp-23", name: "Generic venue-booking software", type: "point_solution", strengths: "Handles booking calendars well.", weaknesses: "Not built for membership-fee tracking or volunteer handover between treasurers/secretaries each year; priced for commercial venues, not volunteer budgets.", pricingNotes: "~£20-50/month, mismatched to a typical hall's near-zero budget." },
  { id: "comp-23-2", opportunityId: "opp-23", name: "Paper diary + personal notebook", type: "manual_process", strengths: "Free, zero technical barrier for volunteers.", weaknesses: "No shared visibility, breaks down entirely when the volunteer holding the notebook changes each year.", pricingNotes: "£0 direct cost, high double-booking and lost-subs risk." },
];

export const competitorsByOpportunity: Record<string, Competitor[]> = competitors.reduce(
  (acc, c) => {
    (acc[c.opportunityId] ??= []).push(c);
    return acc;
  },
  {} as Record<string, Competitor[]>,
);
