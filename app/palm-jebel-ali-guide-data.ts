import type { Metadata } from "next";
import { SITE_NAME } from "./seo";

export const PALM_REVIEWED = "14 September 2026";
export const PALM_MODIFIED = "2026-09-14";

export type PalmGuideSlug =
  | "palm-jebel-ali-villas-for-sale"
  | "palm-jebel-ali-resale"
  | "palm-jebel-ali-villa-prices"
  | "palm-jebel-ali-beach-collection"
  | "palm-jebel-ali-coral-collection"
  | "palm-jebel-ali-vs-palm-jumeirah"
  | "sell-palm-jebel-ali-villa"
  | "palm-jebel-ali-market-report-2026"
  | "palm-central-private-residences"
  | "palm-springs-nakheel";

export type PalmGuide = {
  slug: PalmGuideSlug;
  eyebrow: string;
  title: string;
  emphasis: string;
  lede: string;
  description: string;
  keywords: string[];
  stats: Array<[string, string]>;
  summary: string[];
  sections: Array<{ title: string; copy: string[]; points?: string[] }>;
  comparison?: { headings: [string, string, string]; rows: Array<[string, string, string]> };
  advisorTitle: string;
  advisorPoints: string[];
  questions: Array<[string, string]>;
  ctaTitle: string;
  ctaCopy: string;
  whatsapp: string;
  article?: boolean;
  /** Optional overrides for guides that are not about the Frond F villas. */
  heroImage?: string;
  reviewed?: string;
  place?: string;
  parent?: { href: string; label: string };
  source?: { copy: string; label: string };
};

export const palmGuideSlugs: PalmGuideSlug[] = [
  "palm-jebel-ali-villas-for-sale",
  "palm-jebel-ali-resale",
  "palm-jebel-ali-villa-prices",
  "palm-jebel-ali-beach-collection",
  "palm-jebel-ali-coral-collection",
  "palm-jebel-ali-vs-palm-jumeirah",
  "sell-palm-jebel-ali-villa",
  "palm-jebel-ali-market-report-2026",
  "palm-central-private-residences",
  "palm-springs-nakheel",
];

export const palmGuides: Record<PalmGuideSlug, PalmGuide> = {
  "palm-jebel-ali-villas-for-sale": {
    slug: "palm-jebel-ali-villas-for-sale",
    eyebrow: "Palm Jebel Ali buyer guide",
    title: "Palm Jebel Ali villas",
    emphasis: "for sale.",
    lede: "Palm Jebel Ali villas for sale can include developer releases, verified resales and private beachfront opportunities—compared here by position, design, payment status and long-term fit.",
    description: "Explore Palm Jebel Ali villas for sale with a specialist comparison of releases, resales, villa collections, plots, prices and buyer due diligence.",
    keywords: ["Palm Jebel Ali villas for sale", "buy Palm Jebel Ali villa", "Palm Jebel Ali property", "Palm Jebel Ali beachfront villa"],
    stats: [["120 km", "planned coastline"], ["90 km", "planned beachfront"], ["5–7", "bedrooms in Frond F"], ["44", "Frond F villas"]],
    summary: [
      "Palm Jebel Ali is a master-planned waterfront destination by Nakheel, designed around villa fronds, beaches and island neighbourhoods. Buying well requires more than choosing a façade: the plot, frond position, water outlook, built-up area, payment status and transfer rules can materially change both lifestyle and future marketability.",
      "We compare confirmed developer stock, assignable contracts and owner resales around one brief. Availability changes quickly, so this page explains the decision framework rather than presenting unverified inventory as live listings.",
    ],
    sections: [
      { title: "What can a buyer consider?", copy: ["Opportunities may include a new developer release, an original purchaser's resale before completion, or a completed villa when handovers begin. Each route has a different cash-flow profile, documentation process and level of choice."], points: ["Developer releases with official payment schedules", "Verified owner resales and assignment opportunities", "Beach and Coral villa collections", "Plot, orientation and frond-position comparisons", "Private opportunities shared after buyer qualification"] },
      { title: "The variables that create value", copy: ["Two villas with the same bedroom count can be very different assets. We assess the practical experience of the home alongside its market position.", "The strongest option is the one that fits the client's use, capital plan and holding period—not simply the lowest asking price."], points: ["Tip, mid-frond or inner-frond position", "Beach width, water outlook and orientation", "Built-up area, plot size and usable layout", "Design rarity and neighbouring villa context", "Amount paid, future instalments and transfer timing", "Exit-buyer depth at the expected completion stage"] },
      { title: "A safer acquisition process", copy: ["Before an offer or reservation, confirm the exact unit, owner or developer documentation, payment history, assignment eligibility, fees and the milestone calendar. Independent legal and technical advice remains important.", "We coordinate the property comparison, negotiation and transaction milestones while the appropriate licensed parties handle legal, banking and conveyancing work."] },
    ],
    advisorTitle: "Mark’s Palm Jebel Ali buyer lens",
    advisorPoints: ["Start with the exact plot and position—not the marketing render.", "Compare total cash required before completion, not only the current premium.", "Separate a rare design from a design with broad future resale appeal.", "Check the SPA, payment record and assignment conditions before committing.", "Keep at least two credible alternatives to protect your negotiating position."],
    questions: [["Are Palm Jebel Ali villas available now?", "Availability can exist through current developer releases and verified owner resales. Exact units, prices and payment status must be confirmed at the time of enquiry."], ["Can a buyer resell before handover?", "It depends on the signed SPA, payment threshold, developer rules and applicable approvals. The specific contract must be reviewed before an assignment is assumed."], ["Which collection is better?", "Beach villas generally offer a more compact coastal format; Coral villas offer substantially larger built-up and plot areas. The right answer depends on use, budget and preferred scale."]],
    ctaTitle: "Request the strongest current Palm Jebel Ali options.",
    ctaCopy: "Share your bedroom requirement, budget, cash-flow preference and ideal completion timing. We will return with a concise, verified comparison.",
    whatsapp: "Hello Mark, I am looking for a Palm Jebel Ali villa. Please send me the strongest current developer and verified resale options.",
  },
  "palm-jebel-ali-resale": {
    slug: "palm-jebel-ali-resale",
    eyebrow: "Palm Jebel Ali resale guide",
    title: "Palm Jebel Ali",
    emphasis: "resale villas.",
    lede: "How to compare premiums, payment status, assignment terms and exact plots before buying or selling a Palm Jebel Ali contract.",
    description: "Palm Jebel Ali resale guide covering villa premiums, payments, assignment checks, seller documents, buyer due diligence and transfer strategy.",
    keywords: ["Palm Jebel Ali resale", "Palm Jebel Ali resale villa", "sell Palm Jebel Ali villa", "Palm Jebel Ali assignment"],
    stats: [["Exact plot", "before premium"], ["SPA", "contract first"], ["Paid amount", "cash-flow check"], ["A–Z", "transfer support"]],
    summary: ["A Palm Jebel Ali resale is not judged on premium alone. The relevant comparison is the exact villa design and plot, original purchase price, amount already paid, remaining instalments, transfer eligibility and the buyer's total cash required at completion of the resale.", "Because project phases and contracts can differ, every opportunity should be verified individually. Asking prices are useful signals, but documented comparable evidence and current buyer demand are more important."],
    sections: [
      { title: "How a resale should be compared", copy: ["Begin with like-for-like evidence. A premium may be justified by a rare position, larger plot, preferred design or lower future cash burden. It may be weak if it relies only on a headline price from a different frond or collection."], points: ["Original purchase price and current asking price", "Amount paid and next instalment date", "Exact design, bedrooms, built-up and plot area", "Frond position, orientation and neighbouring context", "Transfer fee, NOC and other transaction costs", "Recent evidence from genuinely comparable contracts"] },
      { title: "Buyer due diligence", copy: ["Request the SPA, payment statement, owner identification and any developer correspondence relevant to transfer. Confirm that the person marketing the property is authorised and that the assignment can proceed under the applicable rules.", "A buyer should understand the total funds required now, the future payment calendar and the consequences of delay—not only the agreed premium."] },
      { title: "Seller positioning", copy: ["A credible resale package makes the decision easy for a qualified buyer. Present the exact unit details, payment status, upcoming instalments and the reason the plot deserves its asking position.", "Controlled access to documents and disciplined follow-up generally create more confidence than broad, duplicated advertising."] },
    ],
    advisorTitle: "The resale checks we prioritise",
    advisorPoints: ["Verify the payment statement before negotiating around a premium.", "Calculate the buyer's complete cash requirement on the intended transfer date.", "Compare exact design and plot—not only bedroom count.", "Confirm transfer eligibility and required developer process.", "Use a clear document room and one consistent price across the market."],
    questions: [["What is a Palm Jebel Ali resale premium?", "It is the amount negotiated above or below the seller's original purchase position, but the practical calculation must also account for paid instalments, remaining instalments and transaction costs."], ["Is every villa assignable?", "No assumption should be made. Eligibility depends on the SPA, developer requirements, payment progress and approvals applicable to that unit."], ["How long does a resale take?", "Timing depends on document readiness, payment clearance, developer procedures and the buyer's funds or finance. A unit-specific timeline should be built before signing."]],
    ctaTitle: "Compare a resale before you commit.",
    ctaCopy: "Send the unit number, collection, design, original price, amount paid and asking price. We will organise a direct market comparison.",
    whatsapp: "Hello Mark, I would like a Palm Jebel Ali resale comparison. I can share the unit, payment status and asking price.",
  },
  "palm-jebel-ali-villa-prices": {
    slug: "palm-jebel-ali-villa-prices",
    eyebrow: "Palm Jebel Ali pricing guide",
    title: "Palm Jebel Ali",
    emphasis: "villa prices.",
    lede: "A transparent framework for reading launch prices, resale premiums and total acquisition cost without confusing an asking price with market value.",
    description: "Understand Palm Jebel Ali villa prices, launch benchmarks, resale premiums, payment-plan cash flow and the factors that influence value.",
    keywords: ["Palm Jebel Ali villa prices", "Palm Jebel Ali price", "Palm Jebel Ali villa cost", "Frond F prices"],
    stats: [["AED 29.34M", "Frond F from*"], ["AED 47.90M", "Coral from*"], ["20%", "Frond F down payment*"], ["30%", "Frond F completion*"],
    ],
    summary: ["There is no single Palm Jebel Ali villa price. Value varies by launch phase, collection, bedroom count, design, plot size, frond position, amount paid and the timing of the next instalment.", "For Frond F, supplied launch material shows starting points from AED 29.34 million for Beach villas and AED 47.90 million for Coral villas. These are release benchmarks—not a promise of current availability—and exact unit pricing must be reconfirmed."],
    sections: [
      { title: "Price versus total acquisition cost", copy: ["The advertised number may represent the original developer price, the seller's desired premium or the total contract value. A buyer needs one calculation that separates the seller's position, amount already paid, transfer costs and all remaining instalments."], points: ["Original contract price", "Seller premium or discount", "Reimbursement of paid instalments", "Developer and transfer-related charges", "Remaining construction instalments", "Finance and independent professional costs where relevant"] },
      { title: "What makes one villa worth more?", copy: ["Waterfront property is highly position-sensitive. A better beach relationship, wider plot, preferred orientation or scarce architectural design can justify a difference—but only when buyers recognise that difference too."], points: ["Frond and plot position", "Beach and water outlook", "Plot and built-up area", "Bedroom count and internal planning", "Design scarcity and broad appeal", "Payment-plan advantage or near-term cash burden"] },
      { title: "How we prepare a pricing opinion", copy: ["We separate verified evidence from active asking prices, then adjust for the exact villa, payment position and buyer pool. A seller receives a recommended market position; a buyer receives a range and negotiation rationale.", "Pricing opinions are advisory and not formal valuations. They should be refreshed whenever availability, instalments or comparable transactions change."] },
    ],
    advisorTitle: "Never compare only the headline number",
    advisorPoints: ["Translate every opportunity into total cash required now and later.", "Use the original developer schedule to understand payment advantage.", "Remove incomparable plots and designs from the evidence set.", "Treat an asking price as a seller signal—not proof of value.", "Recheck live availability immediately before an offer."],
    questions: [["What is the cheapest Palm Jebel Ali villa?", "The answer changes with release and resale availability. Frond F launch material showed Beach villas from AED 29.34 million, subject to exact unit confirmation."], ["Why can a larger bedroom count cost less?", "Design, plot, orientation, release pricing and demand can outweigh bedroom count. This is why unit-level comparison matters."], ["Are prices negotiable?", "Developer releases may use fixed schedules, while resales can be negotiated depending on seller motivation, evidence and payment timing."]],
    ctaTitle: "Get a unit-specific price comparison.",
    ctaCopy: "Share the villa reference or your target budget. We will separate the original price, paid amount, premium, remaining schedule and relevant comparables.",
    whatsapp: "Hello Mark, please prepare a Palm Jebel Ali price comparison for my target villa or budget.",
  },
  "palm-jebel-ali-beach-collection": {
    slug: "palm-jebel-ali-beach-collection",
    eyebrow: "Frond F collection guide",
    title: "The Beach Collection",
    emphasis: "at Frond F.",
    lede: "A concise guide to the 22 five- and six-bedroom Beach villas in Palm Jebel Ali’s limited Frond F release.",
    description: "Explore Palm Jebel Ali Frond F Beach Collection villas: designs, 5- and 6-bedroom layouts, areas, launch prices and buyer considerations.",
    keywords: ["Palm Jebel Ali Beach Collection", "Frond F Beach villas", "Palm Jebel Ali 5 bedroom villa", "Palm Jebel Ali 6 bedroom villa"],
    stats: [["22", "Beach villas"], ["5–6", "bedrooms"], ["7,723–8,335", "sq ft built-up*"], ["AED 29.34M", "launch from*"]],
    summary: ["The Beach Collection is the more compact of Frond F's two villa families, while still offering substantial three-level beachfront homes. Supplied floor plans cover four expressions—Cyan Sky, Wave Crest, Ocean Whisper and Bluejay—with five- and six-bedroom arrangements.", "The collection suits buyers who want direct beach living with a more contained built-up area and plot commitment than the Coral Collection."],
    sections: [
      { title: "The four Beach expressions", copy: ["Each design changes the flow of family spaces, studies, terraces, roof lounges and service areas. The right choice depends on how the household uses formal and informal living rather than the façade alone."], points: ["Cyan Sky — six bedrooms", "Wave Crest — five bedrooms", "Ocean Whisper — six bedrooms", "Bluejay — six bedrooms"] },
      { title: "What to compare on the floor plan", copy: ["Review arrival, parking, staff circulation, kitchen relationship, guest privacy and the connection from living spaces to the beach. Roof areas and terraces should be assessed for practical use, privacy and outlook."], points: ["Ground-floor beach connection", "Formal versus family living", "Bedroom distribution and privacy", "Study or flexible-room provision", "Roof lounge and terrace usability", "Plot width and outdoor planning"] },
      { title: "Price and payment context", copy: ["Supplied launch information indicates starting prices of AED 30.81 million for five-bedroom Beach villas and AED 29.34 million for six-bedroom Beach villas. This difference demonstrates why design and unit position matter more than bedroom count alone.", "Current price and availability must be checked against the exact villa and payment schedule."] },
    ],
    advisorTitle: "Who should shortlist the Beach Collection?",
    advisorPoints: ["Buyers prioritising beachfront lifestyle over maximum internal scale.", "Families who prefer a five- or six-bedroom plan.", "Owners who want a potentially broader future buyer pool.", "Clients comparing lower total contract values within Frond F.", "Buyers willing to select carefully between design and exact plot."] ,
    questions: [["How many Beach villas are in Frond F?", "The limited Frond F release comprises 22 Beach Collection villas."], ["What sizes are shown?", "The supplied designs range from approximately 7,723 to 8,335 sq ft of built-up area, with exact areas and plots varying by villa."], ["Can I view every floor plan?", "Yes. The dedicated Frond F page presents the supplied plans for all four Beach designs and provides direct enquiry by design."]],
    ctaTitle: "Compare the four Beach designs side by side.",
    ctaCopy: "Request exact live plots, price, orientation and payment status for the Beach villas still available or offered for resale.",
    whatsapp: "Hello Mark, please send me the current Frond F Beach Collection availability and compare the four designs.",
  },
  "palm-jebel-ali-coral-collection": {
    slug: "palm-jebel-ali-coral-collection",
    eyebrow: "Frond F collection guide",
    title: "The Coral Collection",
    emphasis: "at Frond F.",
    lede: "A buyer’s guide to the 22 six- and seven-bedroom Coral villas—Frond F’s largest residences and plots.",
    description: "Explore Palm Jebel Ali Frond F Coral Collection villas: six designs, 6- and 7-bedroom layouts, areas, launch prices and buyer considerations.",
    keywords: ["Palm Jebel Ali Coral Collection", "Frond F Coral villas", "Palm Jebel Ali 7 bedroom villa", "Palm Jebel Ali luxury villa"],
    stats: [["22", "Coral villas"], ["6–7", "bedrooms"], ["11,519–12,430", "sq ft built-up*"], ["AED 47.90M", "launch from*"]],
    summary: ["The Coral Collection is Frond F's grander villa family, with six architectural expressions, larger built-up areas and plots intended for more expansive family and entertaining programmes.", "Supplied plans cover Coral Dune, Sunset Mirage, Amber Reef, Red Aurora, Redwood and Porcelain Roses. The decision is as much about circulation, privacy and land use as it is about total square footage."],
    sections: [
      { title: "Six signature residences", copy: ["The six- and seven-bedroom plans introduce combinations of formal lounges, family spaces, studies or offices, generous terraces and roof-level entertaining. Exact features vary by design."], points: ["Coral Dune — six bedrooms", "Sunset Mirage — six bedrooms", "Amber Reef — seven bedrooms", "Red Aurora — seven bedrooms", "Redwood — seven bedrooms", "Porcelain Roses — seven bedrooms"] },
      { title: "How to choose a large-format villa", copy: ["More area is useful only when the plan supports the household. Test guest arrival, family circulation, service access, vertical movement, bedroom privacy and the proportion of indoor to outdoor space."], points: ["Formal and family entertaining zones", "Primary-suite position and privacy", "Staff, kitchen and service circulation", "Study and flexible-room placement", "Plot shape, landscaping and beach approach", "Roof lounge outlook and neighbouring context"] },
      { title: "Price and plot context", copy: ["Supplied launch information indicates starting prices of AED 47.90 million for six-bedroom Coral villas and AED 49.39 million for seven-bedroom Coral villas.", "Exact plots in the supplied schedules vary materially. Compare the land, orientation and payment position before deciding whether a premium is justified."] },
    ],
    advisorTitle: "Who should shortlist the Coral Collection?",
    advisorPoints: ["Large or multi-generational households.", "Clients who entertain formally and require distinct family zones.", "Buyers who value a substantially larger plot and built-up programme.", "Collectors seeking the rarest Frond F design and position combinations.", "Owners comfortable with the operating requirements of a larger residence."],
    questions: [["How many Coral designs are there?", "The supplied Frond F materials show six Coral Collection designs."], ["How large are the villas?", "The supplied built-up areas range from approximately 11,519 to 12,430 sq ft, with plots varying by the exact villa."], ["What is the launch payment plan?", "The supplied Frond F schedule begins with 20%, stages 50% through construction and places 30% at the estimated January 2030 completion. Confirmation is required for each purchase."]],
    ctaTitle: "Request the strongest Coral plots and designs.",
    ctaCopy: "We will compare exact plot area, orientation, design, price and payment position across current release or resale opportunities.",
    whatsapp: "Hello Mark, please send me the current Frond F Coral Collection availability and compare the six designs.",
  },
  "palm-jebel-ali-vs-palm-jumeirah": {
    slug: "palm-jebel-ali-vs-palm-jumeirah",
    eyebrow: "Dubai palm comparison",
    title: "Palm Jebel Ali vs",
    emphasis: "Palm Jumeirah.",
    lede: "An evidence-led comparison for buyers deciding between an emerging master-planned coastline and Dubai’s established island address.",
    description: "Compare Palm Jebel Ali and Palm Jumeirah across completion, lifestyle, villa choice, pricing evidence, rental history, cash flow and buyer fit.",
    keywords: ["Palm Jebel Ali vs Palm Jumeirah", "Palm Jebel Ali or Palm Jumeirah", "Dubai Palm villas", "best Palm Dubai property"],
    stats: [["Emerging", "Palm Jebel Ali"], ["Established", "Palm Jumeirah"], ["Off-plan", "cash-flow planning"], ["Ready", "immediate use"]],
    summary: ["Palm Jebel Ali and Palm Jumeirah should not be treated as interchangeable substitutes. Palm Jumeirah offers an established lifestyle, mature resale evidence and immediate use. Palm Jebel Ali offers entry into a new, larger waterfront destination through phased development and off-plan or resale contracts.", "The correct choice depends on when the buyer wants to use the property, tolerance for development risk, cash-flow preference and whether the goal is proven utility or participation in a new destination's growth."],
    sections: [
      { title: "Choose around time horizon", copy: ["A buyer who needs a home now, proven rental evidence or a mature hospitality environment will usually begin with Palm Jumeirah. A buyer comfortable with construction milestones and a longer horizon may consider Palm Jebel Ali's future coastline and new villa stock."] },
      { title: "Compare the asset—not only the island", copy: ["Within both destinations, plot position, condition, renovation quality, beach relationship and road context matter. A strong villa on one island can be a better decision than a weak villa on the other, regardless of the broader narrative."] },
    ],
    comparison: { headings: ["Decision factor", "Palm Jebel Ali", "Palm Jumeirah"], rows: [["Status", "New destination in phased development", "Established, occupied island"], ["Typical decision", "Developer release or off-plan resale", "Ready resale, renovated or rental asset"], ["Cash flow", "Construction-linked payment exposure", "Larger immediate completion requirement"], ["Evidence", "Launch and emerging resale comparables", "Deeper transaction and rental history"], ["Lifestyle today", "Future master-plan proposition", "Mature beach, hotel, dining and retail ecosystem"], ["Best fit", "Longer-horizon, new-build buyer", "Immediate-use or proven-market buyer"]] },
    advisorTitle: "A practical selection rule",
    advisorPoints: ["Choose Palm Jumeirah when immediate lifestyle and proven evidence are essential.", "Choose Palm Jebel Ali when new-build specification and a longer horizon fit the brief.", "Model the full cash requirement for each option on the same timeline.", "Compare exact villas, not average island narratives.", "Retain independent legal and technical due diligence for either route."],
    questions: [["Is Palm Jebel Ali bigger than Palm Jumeirah?", "Palm Jebel Ali is planned as a major new waterfront destination with extensive coastline, but size alone does not determine the better individual investment."], ["Which Palm is better for rental income now?", "Palm Jumeirah has the established occupancy and rental history today. Palm Jebel Ali decisions are primarily based on future completion and destination development."], ["Which is cheaper?", "There is no reliable island-wide answer. Villa size, condition, plot, contract status and timing must be normalised before prices are compared."]],
    ctaTitle: "Compare two real options—not two headlines.",
    ctaCopy: "Tell us your use, time horizon and budget. We will shortlist comparable villas on both Palms with one decision framework.",
    whatsapp: "Hello Mark, I am comparing Palm Jebel Ali and Palm Jumeirah. Please help me compare suitable villas on the same basis.",
  },
  "sell-palm-jebel-ali-villa": {
    slug: "sell-palm-jebel-ali-villa",
    eyebrow: "Owner strategy",
    title: "Sell a Palm Jebel Ali",
    emphasis: "villa.",
    lede: "A confidential resale strategy built around the exact contract, paid amount, plot, design and qualified buyer demand.",
    description: "Sell a Palm Jebel Ali villa with confidential pricing, document preparation, qualified buyers, assignment checks and transfer coordination.",
    keywords: ["sell Palm Jebel Ali villa", "Palm Jebel Ali property valuation", "Palm Jebel Ali resale agent", "Palm Jebel Ali seller"],
    stats: [["AED 200M+", "Palm Jebel Ali sales"], ["Exact plot", "pricing basis"], ["Qualified", "buyer handling"], ["A–Z", "transfer guidance"]],
    summary: ["A Palm Jebel Ali owner is selling a specific contract and future home—not a generic bedroom count. The sales strategy should explain the design, plot, payment position and reason a qualified buyer should choose this villa over current alternatives.", "Mark's Palm Jebel Ali track record exceeds AED 200 million in sales. Every instruction begins with document and market review; no public campaign is recommended until price, positioning and transfer readiness are clear."],
    sections: [
      { title: "Prepare the sale before marketing", copy: ["A buyer's confidence depends on clean information. Assemble the SPA, payment statement, floor plan, unit reference, owner identification and relevant developer correspondence before inviting an offer."], points: ["Signed SPA and addenda", "Current developer payment statement", "Exact villa design and unit details", "Plot and built-up area schedule", "Next instalment dates", "Seller authority and contact protocol"] },
      { title: "Set a defensible asking position", copy: ["We review original launch pricing, paid amount, active competition and comparable resale evidence. Then we define the target price, a negotiation range and the conditions under which the owner would proceed.", "A duplicated listing at inconsistent prices weakens trust. Controlled distribution and one clear narrative are more appropriate for a high-value contract."] },
      { title: "Qualify and complete", copy: ["Prospective buyers should be qualified for the required immediate funds and future schedule before sensitive documents are shared. Once terms are agreed, the parties need a realistic sequence for contracts, clearances and the applicable developer transfer process."] },
    ],
    advisorTitle: "What creates a stronger sale",
    advisorPoints: ["One accurate price and one controlled information set.", "A clear calculation of what the buyer pays now and later.", "Visual explanation of the exact design and plot position.", "Evidence for the premium rather than a generic market claim.", "Fast, organised responses through every transfer milestone."],
    questions: [["How much is my Palm Jebel Ali villa worth?", "A useful opinion requires the exact unit, design, original price, amount paid, plot information, upcoming schedule and current comparable evidence."], ["Should I advertise publicly?", "Not always. Some owners benefit from a controlled private approach first, particularly when documentation and buyer qualification matter more than enquiry volume."], ["What documents do I need?", "Start with the SPA, payment statement, owner identification and exact unit details. Additional requirements depend on the contract and transfer route."]],
    ctaTitle: "Request a confidential Palm Jebel Ali valuation.",
    ctaCopy: "Send the unit, design, original price, amount paid and preferred timing. Your information will be reviewed privately before any marketing is discussed.",
    whatsapp: "Hello Mark, I own a Palm Jebel Ali villa and would like a confidential resale valuation and exit strategy.",
  },
  "palm-jebel-ali-market-report-2026": {
    slug: "palm-jebel-ali-market-report-2026",
    eyebrow: "Market intelligence · 2026",
    title: "Palm Jebel Ali",
    emphasis: "market report 2026.",
    lede: "What the limited Frond F release, ongoing infrastructure investment and emerging resale market mean for buyers and owners in 2026.",
    description: "Palm Jebel Ali market report 2026 covering Frond F, official development updates, buyer demand, resale pricing and owner strategy.",
    keywords: ["Palm Jebel Ali market report 2026", "Palm Jebel Ali market", "Palm Jebel Ali investment", "Palm Jebel Ali latest launch"],
    stats: [["44", "Frond F villas"], ["10", "Frond F designs"], ["AED 13B+", "contracts announced*"], ["2026–27", "phased early handovers*"]],
    summary: ["Palm Jebel Ali moved into a more evidence-rich phase in 2026. Nakheel's 20 August announcement introduced a limited collection of 44 beachfront villas on Frond F and reported more than AED 13 billion in awarded contracts across the destination.", "The market remains project- and unit-specific. Launch headlines create attention, but resale performance will be determined by exact plots, payment schedules, assignment supply, delivery progress and the depth of qualified end-user demand."],
    sections: [
      { title: "The 2026 signal", copy: ["Frond F adds ten villa designs across the Beach and Coral collections. Nakheel described approximately 7,500–8,500 sq ft for five- and six-bedroom Beach villas and approximately 11,500–12,500 sq ft for six- and seven-bedroom Coral villas.", "The official update also referenced architecture and design work by NAGA, SAOTA, LW Design and LOCI, as well as continuing infrastructure and community investment."] },
      { title: "What buyers should watch", copy: ["The most useful indicators are not search volume or asking-price growth in isolation. Watch the balance between new release stock and resales, the number of competing contracts with similar payment positions, visible infrastructure progress and the emergence of actual completion evidence."], points: ["Developer release and resale supply", "Upcoming instalment concentrations", "Transfer eligibility and assignment volume", "Construction and infrastructure milestones", "Buyer preference by collection and design", "Difference between asking and executable prices"] },
      { title: "What owners should do", copy: ["Owners should maintain complete documentation, track comparable evidence and review their hold-versus-sell decision before a large instalment approaches. A sale marketed too late may force the owner to negotiate under time pressure.", "A well-positioned villa with clean documents and realistic pricing should stand apart from duplicated or poorly explained listings."] },
    ],
    advisorTitle: "Our current view",
    advisorPoints: ["Scarcity matters only when the exact plot and design are genuinely differentiated.", "Payment timing will influence both seller motivation and buyer liquidity.", "Early handover evidence elsewhere in the destination can improve market confidence, but should not be confused with a unit-specific Frond F completion promise.", "Quality documentation will become more important as resale choice expands.", "End-user appeal is the strongest long-term test of any premium."],
    questions: [["Is Palm Jebel Ali a good investment in 2026?", "It can suit a buyer with the right horizon, cash-flow capacity and unit selection. The decision should be based on the exact villa and contract, not a destination-wide guarantee."], ["When will Palm Jebel Ali hand over?", "Nakheel has referenced phased early handovers across the project during late 2026 and 2027. Individual villas and releases follow their own official schedules; Frond F supplied material states estimated completion in January 2030."], ["Will prices rise?", "No responsible advisor can guarantee future prices. Supply, delivery, buyer demand, payment schedules and Dubai's broader market will determine outcomes."]],
    ctaTitle: "Request the current market brief.",
    ctaCopy: "Receive a focused update on live developer opportunities, verified resales, payment positions and the evidence relevant to your villa or budget.",
    whatsapp: "Hello Mark, please send me the current Palm Jebel Ali 2026 market brief and verified opportunities.",
    article: true,
  },
  "palm-central-private-residences": {
    slug: "palm-central-private-residences",
    eyebrow: "Palm Jebel Ali apartments & townhouses",
    title: "Palm Central",
    emphasis: "Private Residences.",
    lede: "Beachfront apartments, townhouses and penthouses on the spine of Palm Jebel Ali, between Fronds M and N. Compare release prices, payment status and resale contracts before you commit.",
    description: "Palm Central Private Residences on Palm Jebel Ali: 1 to 5 bedroom apartments, townhouses and penthouses by Nakheel. Launch prices, payment plan, amenities and resale guidance.",
    keywords: ["Palm Central Private Residences", "Palm Central Palm Jebel Ali", "Palm Jebel Ali apartments", "Palm Central resale", "Palm Jebel Ali townhouse"],
    stats: [["212", "homes in first release*"], ["222", "more homes, June 2026*"], ["AED 2.5M", "1 bedroom from*"], ["20 / 50 / 30", "launch payment plan*"]],
    summary: [
      "Palm Central Private Residences is Nakheel's collection of resort-style homes at the heart of Palm Jebel Ali, on the spine between Fronds M and N. The first release brought 212 homes across three stepped buildings, designed so the homes look out over the island, with direct beach access. A further 222 homes followed in June 2026.",
      "For buyers who want to live on Palm Jebel Ali without the cost of a frond villa, it is the most accessible way in. Because both releases have been taken up, many of today's opportunities are resale contracts from original buyers, so the exact unit, amount paid and transfer conditions matter as much as the launch price.",
    ],
    sections: [
      { title: "What Palm Central offers", copy: ["The mix runs from one-bedroom apartments to five-bedroom homes, with ground-floor duplex townhouses that open onto the amenities deck and beach, and penthouses with double-height living rooms, large private terraces and private pools. The three- and four-bedroom apartments have telescopic sliding doors onto private terraces."], points: ["1 to 4 bedroom apartments", "4 to 5 bedroom townhouses with private gardens", "5 bedroom penthouses with private pools", "Direct beach access and sea views from key units", "Next to a community centre and mosque, a sports and wellness centre, and a park"] },
      { title: "Resort amenities", copy: ["The project briefing describes a resort-style deck between the buildings and the beach, with indoor and outdoor amenities for residents."], points: ["Infinity pool with jacuzzi and beach lounge", "Beach cinema, beach volleyball and event lawn", "Padel court, gym and fitness studio", "Indoor and outdoor kids' play areas and a games room", "Outdoor co-working, club lounge and multi-purpose room", "Private garages"] },
      { title: "Launch prices and payment plan", copy: ["Nakheel's first-release price list showed starting prices of AED 2.5 million for one bedroom, AED 4.26 million for two bedrooms, AED 7.51 million for three bedrooms, AED 12.62 million for four bedrooms, AED 17.58 million for five bedrooms, AED 14.18 million for townhouses and AED 31.81 million for penthouses.", "The first-release schedule asked for 20% on booking, 50% in instalments during construction and 30% at estimated construction completion in August 2029. Later releases can carry different prices and dates, so every unit must be checked against its own SPA."] },
      { title: "Buying a Palm Central resale", copy: ["A resale is judged on more than the premium. Compare the original price, the amount already paid, the next instalments and the seller's asking position on the same exact unit, floor and view.", "We verify the contract and payment statement, confirm transfer eligibility with the developer process and build one clear calculation of the cash you need now and at completion."], points: ["Building, floor, view and terrace size", "Original price versus asking price", "Amount paid and remaining instalments", "Developer NOC and transfer costs", "Comparable resales in the same building"] },
    ],
    advisorTitle: "How I compare Palm Central units",
    advisorPoints: ["Start with the exact building, floor and view, not the brochure render.", "Translate every offer into cash needed now and at completion.", "Compare against other resales in the same release before agreeing a premium.", "Check the SPA, payment record and transfer conditions first.", "Keep a frond-villa alternative in view if your budget allows."],
    questions: [["Where is Palm Central on Palm Jebel Ali?", "It sits on the spine of the island between Fronds M and N, next to a community centre and mosque, a sports and wellness centre, and a park."], ["What is the starting price?", "Nakheel's first-release price list started at AED 2.5 million for a one-bedroom apartment. Current resale prices depend on the unit, amount paid and seller, and must be confirmed at the time of enquiry."], ["When is completion?", "The first-release payment plan showed estimated construction completion in August 2029. Developer timelines can change and later releases may differ."], ["Can I still buy at Palm Central?", "Yes, through resale contracts from original buyers or any new developer release. Each unit's transfer eligibility must be confirmed before you commit."]],
    ctaTitle: "Get the current Palm Central options.",
    ctaCopy: "Tell me the bedroom count, budget and preferred view. I will come back with verified resale and release options, side by side.",
    whatsapp: "Hello Mark, I am interested in Palm Central Private Residences on Palm Jebel Ali. Please send me the current resale and release options.",
    heroImage: "/pja/palm-central-beach.webp",
    reviewed: "13 December 2026",
    place: "Palm Jebel Ali",
    source: { copy: "Project facts come from Nakheel's Palm Central Private Residences brochure, project briefing and first-release price list and payment plan, and the 222-home release from Nakheel's June 2026 announcement. Market commentary is Mark Darsy's advisory view. Exact availability, price, area, schedule and transfer terms must be reconfirmed for each unit.", label: "Source: Nakheel, Palm Central Private Residences broker materials" },
  },
  "palm-springs-nakheel": {
    slug: "palm-springs-nakheel",
    eyebrow: "Nakheel townhouses & villas",
    title: "Palm Springs",
    emphasis: "by Nakheel.",
    lede: "Nakheel's latest launch, 14 minutes from Palm Jebel Ali. Phase 1's 977 homes sold out, and Phase 2 is now open for expressions of interest. Here is how to secure a townhouse or villa, new or resale.",
    description: "Palm Springs by Nakheel near Palm Jebel Ali: Phase 2 launch now open for EOIs. Aliso townhouses and Rancho villas, Phase 1 prices from AED 3.8M, 60/40 plan and resale guidance.",
    keywords: ["Palm Springs Nakheel", "Palm Springs Phase 2", "Palm Springs Dubai", "Palm Springs Jebel Ali", "Palm Springs townhouses", "Palm Springs resale"],
    stats: [["Phase 2", "now open for EOIs"], ["977", "Phase 1 homes sold out"], ["AED 3.8M", "Phase 1 townhouses from*"], ["14 min", "to Palm Jebel Ali"]],
    summary: [
      "Palm Springs is Nakheel's latest launch: a new master-planned community at Jebel Ali, 14 minutes from Palm Jebel Ali. It brings 3- and 4-bedroom Aliso townhouses and 4- and 5-bedroom Rancho villas around Canyon Park, a continuous green landscape with waterways, with more than 35 km of walking, jogging and cycling routes planned.",
      "All 977 homes in Phase 1 sold at launch, worth AED 5.5 billion, as Nakheel announced on 22 November 2026. Phase 2 is now open for expressions of interest, with new Aliso and Rancho clusters. You can register for Phase 2 through me, or buy a Phase 1 resale contract from an original purchaser.",
    ],
    sections: [
      { title: "Phase 2: the latest launch", copy: ["Nakheel's Phase 2 brochure adds new clusters around Canyon Park: Aliso Three to Aliso Seven townhouses and Rancho Three villas. Expressions of interest are open now, and Phase 2 prices and the payment plan are confirmed by Nakheel at release.", "Phase 1 sold out at launch, so early registration matters. Send me your preferred type, bedrooms and budget and I will register your interest and send the Phase 2 price list as soon as it is issued."], points: ["Aliso townhouses: 3 and 4 bedrooms, in 4-plex and 6-plex clusters", "Rancho villas: 4 and 5 bedrooms with private gardens and pools", "Thousand Palms Country Club: beach pool, kids' pool, restaurants and gym", "Silver Spur Racquet Club: courts, gym and pool", "Schools, parks and kids' play areas"] },
      { title: "The homes", copy: ["Palm Springs combines two home families. Aliso townhouses suit buyers who want a family home with a garden at a lower entry price, while Rancho villas offer more space and larger plots."], points: ["Aliso townhouses: 3 and 4 bedrooms", "Rancho villas: 4 and 5 bedrooms", "Private gardens and parking", "Parks, schools and community facilities planned", "35 km+ of walking, jogging and cycling routes"] },
      { title: "Phase 1 prices and payment plan", copy: ["Nakheel's Phase 1 launch material showed Aliso townhouses from AED 3.8 million. Published launch factsheets showed four-bedroom townhouses from AED 4.6 million, four-bedroom Rancho villas from AED 7.0 million and five-bedroom villas from AED 8.9 million.", "The launch plan was 60/40: 10% on booking, 50% in instalments during construction and 40% on handover, with construction completion estimated for October 2030. Treat these as launch references, not current prices."] },
      { title: "Buying a Palm Springs resale", copy: ["With Phase 1 sold out, resale contracts are where most early choice now sits. A fair comparison looks at the exact cluster, plot and type, the original price, how much has been paid and the next instalment dates.", "We verify the SPA and payment statement, confirm the developer's transfer rules for the unit and lay out the total cash needed before you agree a premium."], points: ["Cluster, plot size and position", "Original price versus asking premium", "Amount paid and remaining instalments", "Developer NOC and transfer costs", "Comparable resales of the same type"] },
      { title: "Palm Springs or Palm Jebel Ali?", copy: ["Palm Springs gives you a newer family community next to the Palm at a far lower entry point. A Palm Jebel Ali frond villa gives you private beachfront on the island itself. Many buyers compare both before deciding, and I can set them side by side on the same cash-flow basis."] },
    ],
    advisorTitle: "How I approach Palm Springs",
    advisorPoints: ["Decide townhouse or villa first, then compare clusters and plots.", "Price the premium against the amount already paid, not the headline.", "Check transfer eligibility before paying any deposit.", "Register early interest for the next release as a second route.", "Compare with Palm Jebel Ali and other Nakheel villa communities on one basis."],
    questions: [["Where is Palm Springs?", "At Jebel Ali, about 14 minutes from Palm Jebel Ali, 23 minutes from Al Maktoum International Airport and 25 minutes from Palm Jumeirah, according to Nakheel."], ["Is Palm Springs sold out?", "Phase 1's 977 homes sold at launch. Phase 2 is the latest launch and is open for expressions of interest, and Phase 1 resale contracts are another route in."], ["How do I register for Phase 2?", "Message me your preferred type, bedrooms and budget. I will register your expression of interest and send the Phase 2 prices and payment plan when Nakheel issues them."], ["What did Palm Springs cost at launch?", "Launch material showed Aliso townhouses from AED 3.8 million and five-bedroom Rancho villas from AED 8.9 million. Resale prices today depend on the unit and must be confirmed individually."], ["What was the payment plan?", "The launch plan was 60/40, with 10% on booking and construction completion estimated for October 2030. Each SPA must be checked, as terms can vary."]],
    ctaTitle: "Register for Palm Springs Phase 2.",
    ctaCopy: "Tell me townhouse or villa, bedrooms and budget. I will register your interest for Phase 2 and send verified Phase 1 resale options side by side.",
    whatsapp: "Hello Mark, I am interested in Palm Springs by Nakheel. Please register my interest for Phase 2 and send me any Phase 1 resale options.",
    heroImage: "/palm-springs/rancho-villas-pool.webp",
    reviewed: "13 December 2026",
    place: "Jebel Ali",
    parent: { href: "/new-launches", label: "New launches" },
    source: { copy: "Phase 2 clusters, amenities and travel times come from Nakheel's Palm Springs Phase 2 brochure and Palm Springs project page. Phase 1 sales figures come from Nakheel's announcement of 22 November 2026, as reported by Gulf News. Phase 1 launch prices and payment plan come from Nakheel launch material and published launch factsheets. Market commentary is Mark Darsy's advisory view. Exact availability, price, area, schedule and transfer terms must be reconfirmed for each unit.", label: "Source: Nakheel Palm Springs Phase 2 brochure · Nakheel announcement, 22 November 2026" },
  },
};

/* Palm Jebel Ali hub = palmjebelali-resale.com (older, indexed). Guides that have a twin there
   point Google to it, so the two sites stop competing for the same searches. */
export const pjaHubTwins: Partial<Record<PalmGuideSlug, string>> = {
  "palm-jebel-ali-resale": "https://palmjebelali-resale.com/palm-jebel-ali-resale-guide/",
  "palm-jebel-ali-villa-prices": "https://palmjebelali-resale.com/palm-jebel-ali-villa-prices/",
  "palm-jebel-ali-beach-collection": "https://palmjebelali-resale.com/beach-collection-resale/",
  "palm-jebel-ali-coral-collection": "https://palmjebelali-resale.com/coral-collection-resale/",
  "palm-jebel-ali-vs-palm-jumeirah": "https://palmjebelali-resale.com/palm-jebel-ali-vs-palm-jumeirah/",
  "sell-palm-jebel-ali-villa": "https://palmjebelali-resale.com/sell-your-palm-jebel-ali-villa/",
};

export function palmGuideMetadata(guide: PalmGuide): Metadata {
  const path = `/${guide.slug}`;
  const pageTitle = `${guide.title} ${guide.emphasis}`.replace(/\.$/, "");
  return {
    title: pageTitle,
    description: guide.description,
    keywords: guide.keywords,
    alternates: { canonical: pjaHubTwins[guide.slug] ?? path },
    openGraph: {
      title: `${pageTitle} | ${SITE_NAME}`,
      description: guide.description,
      url: path,
      siteName: SITE_NAME,
      type: guide.article ? "article" : "website",
      locale: "en_AE",
      images: [{ url: guide.heroImage ?? "/frond-f-hero.jpg", alt: `${guide.title} ${guide.emphasis}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${pageTitle} | ${SITE_NAME}`,
      description: guide.description,
      images: [guide.heroImage ?? "/frond-f-hero.jpg"],
    },
  };
}
