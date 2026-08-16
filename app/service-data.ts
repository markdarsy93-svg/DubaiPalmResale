export const WHATSAPP = "https://wa.me/971585414999";

export type ServiceSlug =
  | "buy"
  | "sell"
  | "rent"
  | "mortgage"
  | "property-management"
  | "snagging";

export type ServiceConfig = {
  slug: ServiceSlug;
  index: string;
  eyebrow: string;
  title: string;
  emphasis: string;
  lede: string;
  cta: string;
  whatsapp: string;
  introTitle: string;
  introCopy: string;
  benefits: Array<[string, string, string]>;
  focusLabel: string;
  focusTitle: string;
  focusIntro: string;
  focusItems: string[];
  process: Array<[string, string, string]>;
  notice?: string;
};

export const serviceNav: Array<{ slug: ServiceSlug; label: string; summary: string }> = [
  { slug: "buy", label: "Buy", summary: "Curated property acquisition" },
  { slug: "sell", label: "Sell", summary: "Confidential sales strategy" },
  { slug: "rent", label: "Rent", summary: "Tenant and landlord advisory" },
  { slug: "mortgage", label: "Mortgage", summary: "Finance-process coordination" },
  { slug: "property-management", label: "Property management", summary: "Owner care and oversight" },
  { slug: "snagging", label: "Snagging", summary: "Independent inspection coordination" },
];

export const serviceConfigs: Record<ServiceSlug, ServiceConfig> = {
  buy: {
    slug: "buy",
    index: "01",
    eyebrow: "Buy property in Dubai",
    title: "Buy with clarity.",
    emphasis: "Own with confidence.",
    lede: "A private acquisition service for buyers who want fewer options, better evidence and a clear route from first brief to safe transfer.",
    cta: "Build my shortlist",
    whatsapp: "Hello Mark & Alice, I would like to buy a property in Dubai and build a focused shortlist.",
    introTitle: "The right property starts with the right questions.",
    introCopy: "We begin with how you want to live, what the asset must achieve and how long you intend to hold it. Only then do we compare ready homes, off-plan releases and discreet resale opportunities.",
    benefits: [
      ["01", "Private search", "Developer stock, verified resales and selected off-market opportunities compared around one clear brief."],
      ["02", "Evidence before emotion", "Entry price, price per square foot, service charges, payment structure, rent and resale depth reviewed together."],
      ["03", "Protected execution", "Offer strategy, documentation, negotiation, NOC and trustee-office coordination managed through completion."],
    ],
    focusLabel: "What we analyse",
    focusTitle: "A shortlist built on evidence.",
    focusIntro: "Every recommendation must make sense as a home, an investment or both. We explain what to buy, what to negotiate, what to avoid—and why.",
    focusItems: [
      "Price per square foot and recent comparables",
      "Registered rent and realistic yield potential",
      "Service charges and ownership costs",
      "Developer delivery and project quality",
      "Payment plan, assignment and resale rules",
      "Future competing supply and exit-buyer depth",
    ],
    process: [
      ["01", "Define the brief", "Lifestyle, investment objective, budget, timing and non-negotiables."],
      ["02", "Compare up to three", "A concise set of verified options with the differences made clear."],
      ["03", "View and negotiate", "Position, condition and value assessed before the offer is structured."],
      ["04", "Complete safely", "Documents, NOC, conveyancing and transfer coordinated to completion."],
    ],
    notice: "Property availability, pricing, payment plans and incentives are subject to confirmation. Final legal, technical and financial due diligence remains essential.",
  },
  sell: {
    slug: "sell",
    index: "02",
    eyebrow: "Sell property in Dubai",
    title: "Sell with strategy.",
    emphasis: "Move with confidence.",
    lede: "Confidential valuation, disciplined positioning and qualified-buyer management for owners who care about both price and certainty.",
    cta: "Request a valuation",
    whatsapp: "Hello Mark & Alice, I am considering selling my Dubai property and would like a confidential valuation.",
    introTitle: "A price is not a sales strategy.",
    introCopy: "Strong sales begin with the evidence behind the number, the reason a buyer should act and a clear plan for every stage of the campaign. We position the property to compete without sacrificing its value.",
    benefits: [
      ["01", "Confidential valuation", "Recent transactions, competing listings, property condition and buyer demand reviewed before launch."],
      ["02", "Three-price exit strategy", "A clear view of market value, target positioning and the level designed to create immediate activity."],
      ["03", "Serious-buyer management", "Enquiries qualified, viewings controlled and negotiations handled privately around your priorities."],
    ],
    focusLabel: "Your sales campaign",
    focusTitle: "Positioned to be chosen.",
    focusIntro: "Premium presentation matters, but so do access, response time, pricing discipline and the ability to defend value in negotiation.",
    focusItems: [
      "Market-backed pricing recommendation",
      "Buyer profile and campaign positioning",
      "Photography and property presentation",
      "Qualified enquiry and viewing management",
      "Offer comparison and negotiation",
      "NOC, conveyancing and trustee coordination",
    ],
    process: [
      ["01", "Inspect and value", "Understand the property, documents, condition and competitive position."],
      ["02", "Prepare the campaign", "Agree pricing, presentation, access and communication strategy."],
      ["03", "Qualify and negotiate", "Control viewings, compare offers and protect the strongest terms."],
      ["04", "Transfer from A–Z", "Coordinate the agreed sale through NOC and trustee-office completion."],
    ],
    notice: "Pricing opinions are indicative market assessments, not formal valuations. Final sale terms depend on property documents, condition, buyer qualification and current market demand.",
  },
  rent: {
    slug: "rent",
    index: "03",
    eyebrow: "Rent property in Dubai",
    title: "Rent the right home.",
    emphasis: "Not just the available one.",
    lede: "Focused rental representation for tenants seeking the right fit and owners seeking the right occupant, terms and tenancy process.",
    cta: "Discuss my rental",
    whatsapp: "Hello Mark & Alice, I would like support with renting a property in Dubai.",
    introTitle: "Good tenancies begin with the right match.",
    introCopy: "For tenants, we filter the market around lifestyle, commute, condition and real value. For owners, we position the property, manage access and focus on reliable applicants—not enquiry volume alone.",
    benefits: [
      ["01", "Tenant search", "A targeted shortlist, coordinated viewings and clear comparison of price, condition and terms."],
      ["02", "Landlord positioning", "Rental evidence, listing strategy, applicant qualification and controlled property access."],
      ["03", "Tenancy coordination", "Offer terms, contract, Ejari, move-in readiness and key handover kept organised."],
    ],
    focusLabel: "For tenants and owners",
    focusTitle: "Clarity on both sides of the tenancy.",
    focusIntro: "The objective is a fair agreement, a ready property and a documented process that starts the tenancy on the right footing.",
    focusItems: [
      "Rental comparables and pricing position",
      "Property condition and move-in readiness",
      "Applicant or landlord communication",
      "Viewing and building-access coordination",
      "Contract and Ejari coordination",
      "Keys, access cards and move-in handover",
    ],
    process: [
      ["01", "Set the rental brief", "Property, budget, timing, terms and practical requirements."],
      ["02", "Search or position", "Shortlist homes for a tenant or launch the owner's property correctly."],
      ["03", "Agree the terms", "Offer, payment structure and responsibilities documented clearly."],
      ["04", "Prepare the tenancy", "Contract, Ejari and move-in coordination brought together."],
    ],
    notice: "Tenancy terms, applicant approval, maintenance responsibilities and deposit treatment remain subject to the signed agreement and applicable Dubai requirements.",
  },
  mortgage: {
    slug: "mortgage",
    index: "04",
    eyebrow: "Dubai mortgage coordination",
    title: "Finance with clarity.",
    emphasis: "Move with confidence.",
    lede: "A coordinated route from early affordability questions to lender introduction, pre-approval, valuation and transaction timing.",
    cta: "Start the finance brief",
    whatsapp: "Hello Mark & Alice, I would like help coordinating mortgage options for a Dubai property purchase.",
    introTitle: "Understand the finance before selecting the property.",
    introCopy: "We help organise the property and transaction side of the mortgage journey, then connect you with appropriate independent mortgage or banking specialists for regulated advice, eligibility and lender products.",
    benefits: [
      ["01", "Finance readiness", "Clarify budget, deposit, purchase costs, residency status and the documents typically required."],
      ["02", "Specialist introduction", "Connect with independent mortgage professionals or banks suited to the client's profile."],
      ["03", "Transaction alignment", "Keep pre-approval, property selection, valuation and transfer timing moving together."],
    ],
    focusLabel: "The finance journey",
    focusTitle: "One purchase. Fewer disconnected steps.",
    focusIntro: "The property decision and finance process must support each other. We keep the moving parts visible while the lender and regulated specialist make the credit decisions.",
    focusItems: [
      "Budget and deposit planning",
      "Purchase-cost overview",
      "Document-readiness checklist",
      "Independent lender or broker introduction",
      "Bank valuation coordination",
      "Offer and transfer-timeline alignment",
    ],
    process: [
      ["01", "Define the finance brief", "Purchase goal, budget, deposit, residency and timing."],
      ["02", "Meet a specialist", "Independent advice and product comparison through an appropriate provider."],
      ["03", "Secure pre-approval", "Lender reviews eligibility and confirms the applicable terms."],
      ["04", "Align the purchase", "Valuation, offer milestones and completion timing coordinated."],
    ],
    notice: "Mark & Alice are not a bank, lender or mortgage provider and do not provide regulated mortgage advice. Financing is offered and approved solely by the relevant licensed provider, subject to its eligibility, valuation, rates, fees and final credit decision.",
  },
  "property-management": {
    slug: "property-management",
    index: "05",
    eyebrow: "Dubai property management",
    title: "Protect the asset.",
    emphasis: "Simplify the ownership.",
    lede: "Practical owner representation across leasing, tenancy administration, property readiness and day-to-day coordination.",
    cta: "Discuss my property",
    whatsapp: "Hello Mark & Alice, I would like to discuss property management for my Dubai property.",
    introTitle: "Ownership should feel informed—not distant.",
    introCopy: "We act as an organised point of contact for the owner, bringing together leasing strategy, tenant communication, property condition and the third-party services needed to keep the asset ready and performing.",
    benefits: [
      ["01", "Owner representation", "One clear point of contact for tenancy, building, tenant and property-readiness coordination."],
      ["02", "Tenancy oversight", "Renewals, Ejari, rent administration, move-in and move-out steps tracked and documented."],
      ["03", "Property care", "Inspections, cleaning, AC servicing, maintenance and repair quotations coordinated with specialists."],
    ],
    focusLabel: "Management scope",
    focusTitle: "The details owners should never have to chase.",
    focusIntro: "The exact service is agreed around the property and owner. Work requiring technical, maintenance or specialist expertise is completed by the appropriate independent provider.",
    focusItems: [
      "Rental strategy and tenant coordination",
      "Contracts, Ejari and renewal administration",
      "Rent and tenancy-record oversight",
      "Move-in and move-out coordination",
      "Inspection and maintenance scheduling",
      "Owner updates and issue escalation",
    ],
    process: [
      ["01", "Review the asset", "Property status, tenancy, documents, condition and owner priorities."],
      ["02", "Agree the scope", "Define responsibilities, reporting and specialist services required."],
      ["03", "Manage the tenancy", "Coordinate the tenant journey and keep records organised."],
      ["04", "Protect performance", "Monitor condition, leasing position and issues that need action."],
    ],
    notice: "Management scope, fees and responsibilities are agreed separately for each property. Technical inspections, maintenance and repairs are carried out by independent specialist providers where required.",
  },
  snagging: {
    slug: "snagging",
    index: "06",
    eyebrow: "Snagging coordination in Dubai",
    title: "See the defects.",
    emphasis: "Before they become your problem.",
    lede: "Independent technical inspection coordination, clear snag reporting and structured developer follow-up before or after handover.",
    cta: "Arrange an inspection",
    whatsapp: "Hello Mark & Alice, I would like to arrange snagging support for my Dubai property.",
    introTitle: "Handover is a milestone—not the end of the inspection.",
    introCopy: "We coordinate the process with independent inspection specialists, help organise access and documentation, then keep the report, developer submission and de-snag follow-up moving toward a ready property.",
    benefits: [
      ["01", "Independent inspection", "A qualified third-party specialist examines the property and documents visible defects."],
      ["02", "Structured reporting", "Snags organised clearly for submission, review and practical follow-up with the developer."],
      ["03", "Handover coordination", "Access, report delivery, de-snag checks and readiness steps kept connected."],
    ],
    focusLabel: "Inspection support",
    focusTitle: "Document first. Follow up properly.",
    focusIntro: "A useful snag list must be clear enough to act on. The technical inspector identifies defects; we help coordinate the people, documents and follow-up around the report.",
    focusItems: [
      "Pre-handover access coordination",
      "Independent technical inspection",
      "Photographic snag report",
      "Developer submission support",
      "De-snag verification coordination",
      "Cleaning and repair quotations if needed",
    ],
    process: [
      ["01", "Confirm the property", "Handover status, access, documents and inspection objective."],
      ["02", "Book the specialist", "Coordinate an appropriate independent inspection provider."],
      ["03", "Issue the report", "Receive and organise the technical findings for developer action."],
      ["04", "Verify readiness", "Coordinate de-snag review and the remaining handover steps."],
    ],
    notice: "Mark & Alice coordinate the snagging journey but do not perform the technical inspection. Inspection findings, scope and liability remain with the appointed independent inspection provider.",
  },
};

export function whatsappHref(message: string) {
  return `${WHATSAPP}?text=${encodeURIComponent(message)}`;
}
