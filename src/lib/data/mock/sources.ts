import type { Source } from "@/lib/types";

/**
 * Reusable evidence sources. Names are illustrative (not real named
 * platforms/publications) — the point is to demonstrate source-type
 * diversity, which is what the confidence score actually cares about.
 */
export const sources: Source[] = [
  { id: "src-reddit-smallbiz", type: "reddit", name: "r/UKSmallBusiness", url: "https://reddit.com/r/uksmallbusiness", credibilityScore: 58 },
  { id: "src-reddit-bookkeeping", type: "reddit", name: "r/UKBookkeeping", url: "https://reddit.com/r/ukbookkeeping", credibilityScore: 60 },
  { id: "src-reddit-construction", type: "reddit", name: "r/UKConstruction", url: "https://reddit.com/r/ukconstruction", credibilityScore: 57 },
  { id: "src-reddit-logistics", type: "reddit", name: "r/UKHaulage", url: "https://reddit.com/r/ukhaulage", credibilityScore: 56 },
  { id: "src-reddit-recruiting", type: "reddit", name: "r/RecruitmentUK", url: "https://reddit.com/r/recruitmentuk", credibilityScore: 55 },
  { id: "src-reddit-hr", type: "reddit", name: "r/HumanResourcesUK", url: "https://reddit.com/r/humanresourcesuk", credibilityScore: 58 },
  { id: "src-reddit-vet", type: "reddit", name: "r/VeterinaryUK", url: "https://reddit.com/r/veterinaryuk", credibilityScore: 59 },
  { id: "src-reddit-manufacturing", type: "reddit", name: "r/UKManufacturing", url: "https://reddit.com/r/ukmanufacturing", credibilityScore: 57 },

  { id: "src-forum-bookkeepers", type: "industry_forum", name: "Bookkeepers Network Forum", url: "https://bookkeepersnetwork.example/forum", credibilityScore: 70 },
  { id: "src-forum-siteops", type: "industry_forum", name: "SiteOps Construction Forum", url: "https://siteops.example/forum", credibilityScore: 68 },
  { id: "src-forum-freight", type: "industry_forum", name: "FreightConnect Community", url: "https://freightconnect.example/community", credibilityScore: 67 },
  { id: "src-forum-landlords", type: "industry_forum", name: "Property Managers Network Forum", url: "https://propertymanagersnetwork.example/forum", credibilityScore: 69 },
  { id: "src-forum-recruiters", type: "industry_forum", name: "Recruitment Ops Forum", url: "https://recruitmentops.example/forum", credibilityScore: 66 },
  { id: "src-forum-labquality", type: "industry_forum", name: "Lab Quality Managers Forum", url: "https://labqualitymanagers.example/forum", credibilityScore: 72 },
  { id: "src-forum-vetmanagers", type: "industry_forum", name: "Practice Managers Network (Veterinary)", url: "https://vetpracticemanagers.example/forum", credibilityScore: 71 },
  { id: "src-forum-wholesale", type: "industry_forum", name: "Trade Distributors Forum", url: "https://tradedistributors.example/forum", credibilityScore: 66 },

  { id: "src-review-vendorratings", type: "software_review", name: "VendorRatings.co.uk", url: "https://vendorratings.example", credibilityScore: 74 },
  { id: "src-review-techhub", type: "software_review", name: "TechReviewHub", url: "https://techreviewhub.example", credibilityScore: 73 },
  { id: "src-review-saascompare", type: "software_review", name: "SaaS Compare UK", url: "https://saascompare.example", credibilityScore: 75 },

  { id: "src-jobad-board", type: "job_ad", name: "Regional Job Board Listing", url: "https://regionaljobboard.example", credibilityScore: 62 },

  { id: "src-trade-construction", type: "trade_publication", name: "Construction Manager Weekly", url: "https://constructionmanagerweekly.example", credibilityScore: 84 },
  { id: "src-trade-logistics", type: "trade_publication", name: "Freight & Logistics Digest", url: "https://freightlogisticsdigest.example", credibilityScore: 83 },
  { id: "src-trade-property", type: "trade_publication", name: "UK Property Digest", url: "https://ukpropertydigest.example", credibilityScore: 82 },
  { id: "src-trade-accounting", type: "trade_publication", name: "Practice Business Monthly", url: "https://practicebusinessmonthly.example", credibilityScore: 85 },
  { id: "src-trade-manufacturing", type: "trade_publication", name: "Manufacturing Today UK", url: "https://manufacturingtodayuk.example", credibilityScore: 82 },
  { id: "src-trade-vet", type: "trade_publication", name: "Veterinary Business Journal", url: "https://vetbusinessjournal.example", credibilityScore: 86 },
  { id: "src-trade-lab", type: "trade_publication", name: "Laboratory News UK", url: "https://laboratorynewsuk.example", credibilityScore: 84 },
  { id: "src-trade-recruitment", type: "trade_publication", name: "Recruiter Insight", url: "https://recruiterinsight.example", credibilityScore: 81 },

  { id: "src-company-caseblog", type: "company_website", name: "Company case-study blog post", url: "https://example-vendor.example/case-studies", credibilityScore: 65 },
  { id: "src-company-supportdocs", type: "company_website", name: "Vendor support-forum thread", url: "https://example-vendor.example/support", credibilityScore: 60 },

  { id: "src-survey-fsb", type: "survey_report", name: "Small Business Confidence Survey", url: "https://smallbusinesssurvey.example/report", credibilityScore: 88 },
  { id: "src-survey-industry", type: "survey_report", name: "Industry Benchmark Report", url: "https://industrybenchmark.example/report", credibilityScore: 87 },

  { id: "src-reddit-biotech", type: "reddit", name: "r/UKBiotech", url: "https://reddit.com/r/ukbiotech", credibilityScore: 58 },
  { id: "src-forum-biotechops", type: "industry_forum", name: "Bioincubator Operators Forum", url: "https://bioincubatorops.example/forum", credibilityScore: 72 },
  { id: "src-forum-biofounders", type: "industry_forum", name: "BioFounders Network Forum", url: "https://biofoundersnetwork.example/forum", credibilityScore: 70 },
  { id: "src-trade-biotech", type: "trade_publication", name: "BioIndustry Bulletin", url: "https://bioindustrybulletin.example", credibilityScore: 85 },
  { id: "src-survey-bioindustry", type: "survey_report", name: "UK Bioscience Sector Survey", url: "https://ukbioscience.example/survey", credibilityScore: 88 },

  { id: "src-social-swfamilies", type: "social_media", name: "Saffron Walden Families Facebook Group", url: "https://facebook.com/groups/swfamilies.example", credibilityScore: 50 },
  { id: "src-forum-localtrades", type: "industry_forum", name: "Local Trades Network Forum", url: "https://localtradesnetwork.example/forum", credibilityScore: 65 },
  { id: "src-forum-activityproviders", type: "industry_forum", name: "Children's Activity Providers Network", url: "https://activityprovidersnetwork.example/forum", credibilityScore: 66 },
  { id: "src-forum-communitygroups", type: "industry_forum", name: "Village Halls & Community Groups Network", url: "https://villagehallsnetwork.example/forum", credibilityScore: 64 },
  { id: "src-trade-markettowns", type: "trade_publication", name: "Market Towns Business Review", url: "https://markettownsbusiness.example", credibilityScore: 78 },
  { id: "src-survey-localservices", type: "survey_report", name: "UK Local Services Sector Survey", url: "https://uklocalservices.example/survey", credibilityScore: 84 },
];

export const sourceById = Object.fromEntries(sources.map((s) => [s.id, s]));
