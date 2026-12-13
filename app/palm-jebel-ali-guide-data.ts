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
  /** New developer launches: swap the resale-advisory wording in the shared template. */
  launch?: { button: string; ctaEyebrow: string; footnote: string };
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
    eyebrow: "Nakheel new launch · Palm Jebel Ali",
    title: "Palm Central",
    emphasis: "Private Residences.",
    lede: "Nakheel's new release of Palm Central Private Residences on Frond D: beachfront apartments, townhouses and penthouses on Palm Jebel Ali. Paid EOIs are open now.",
    description: "Palm Central Private Residences Frond D by Nakheel on Palm Jebel Ali: 1 to 5 bedroom apartments, townhouses and penthouses from AED 2.5M, payment plan and paid EOI.",
    keywords: ["Palm Central Private Residences", "Palm Central Frond D", "Palm Central Palm Jebel Ali", "Palm Jebel Ali apartments", "Nakheel new launch"],
    stats: [["Frond D", "new release"], ["AED 2.5M", "1 bedroom from*"], ["20%", "on booking*"], ["Oct 2030", "est. completion*"]],
    summary: [
      "Palm Central Private Residences - Frond D is Nakheel's newest release of beachfront homes on Palm Jebel Ali. The buildings rise in graceful steps so each home looks out to the coast, with landscaped gardens leading straight onto the beach.",
      "The collection runs from one-bedroom apartments to five-bedroom residences, with four-bedroom townhouses at ground level and penthouses above. Nakheel has opened paid expressions of interest, and I can register yours and walk you through the price list and payment plan.",
    ],
    sections: [
      { title: "The residences", copy: ["Floor-to-ceiling glazing and broad private terraces open every home to the sea. Select residences also include private garages and a maid's room."], points: ["1 and 2 bedroom apartments, and 2 bedroom with maid's room", "3, 4 and 5 bedroom residences", "4 bedroom townhouses with double-height living and gardens leading to the beach", "Penthouses with expansive terraces and sea views"] },
      { title: "Amenities", copy: ["Residents share a resort-style deck between the buildings and the beach."], points: ["Infinity pool and private beach", "Padel court, beach volleyball and outdoor fitness zone", "Clubhouse, games room and gym with fitness studio", "Indoor and outdoor kids' play areas", "Outdoor BBQ, event lawn and lobby lounge"] },
      { title: "Starting prices", copy: ["Nakheel's Frond D price list starts at AED 2.5 million for one bedroom, AED 4.4 million for two bedrooms, AED 5.4 million for two bedrooms with maid's room, AED 7.8 million for three bedrooms, AED 13.5 million for four bedrooms and AED 18.8 million for five bedrooms. Townhouses start at AED 14.3 million and penthouses at AED 35.2 million."] },
      { title: "Payment plan", copy: ["All homes start with 20% on booking, and construction completion is estimated for October 2030.", "For one-bedroom to two-bedroom-with-maid apartments, 50% is paid in instalments from April 2027 to August 2029 and 30% at completion. For three-bedroom homes and larger, townhouses and penthouses, 40% is paid in instalments over the same period and 40% at completion."] },
      { title: "Location", copy: ["Palm Central sits at the heart of Palm Jebel Ali, close to the island's community centre and mosque, sports and wellness centre and park. Nakheel lists it at 23 minutes from Bluewaters Island, 25 minutes from DWC Airport, 27 minutes from Mall of the Emirates and 28 minutes from Palm Jumeirah."] },
    ],
    advisorTitle: "How I help you buy at Palm Central",
    advisorPoints: ["Choose the unit type and budget, then shortlist the best views and floors.", "Register your paid EOI early: Palm Jebel Ali releases move fast.", "Check the payment plan that applies to your unit type.", "Plan your cash flow to completion in October 2030.", "Compare with a Palm Jebel Ali villa if your budget allows."],
    questions: [["Where is Palm Central Frond D?", "On Palm Jebel Ali, at the heart of the island, close to the community centre and mosque, sports and wellness centre and park."], ["What is the starting price?", "Nakheel's Frond D price list starts at AED 2.5 million for a one-bedroom apartment, rising to AED 35.2 million for a penthouse."], ["What is the payment plan?", "20% on booking. Apartments up to two bedrooms with maid's room pay 50% during construction and 30% at completion; larger homes pay 40% and 40%. Completion is estimated for October 2030."], ["How do I book?", "Nakheel has opened paid expressions of interest. Message me your unit type and budget and I will register your EOI and send the floor plans."]],
    ctaTitle: "Register for Palm Central Frond D.",
    ctaCopy: "Tell me the unit type, bedrooms and budget. I will send the floor plans and price list and register your paid EOI with Nakheel.",
    whatsapp: "Hello Mark, I am interested in Palm Central Private Residences Frond D on Palm Jebel Ali. Please send me the floor plans, prices and EOI details.",
    heroImage: "/pja/palm-central-frond-d.webp",
    reviewed: "14 December 2026",
    place: "Palm Jebel Ali",
    parent: { href: "/new-launches", label: "New launches" },
    source: { copy: "All project facts come from Nakheel: the Palm Central Private Residences project page, the Frond D brochure and the Frond D price list and payment plan. Prices are starting prices and can change; availability and the payment plan are confirmed by Nakheel at booking.", label: "Source: Nakheel · Palm Central Private Residences - Frond D" },
    launch: { button: "Get prices & floor plans", ctaEyebrow: "Nakheel new launch", footnote: "*Starting prices and dates from Nakheel's current price list and payment plan. Subject to change and availability." },
  },
  "palm-springs-nakheel": {
    slug: "palm-springs-nakheel",
    eyebrow: "Nakheel new launch · Phase 2",
    title: "Palm Springs",
    emphasis: "by Nakheel.",
    lede: "Nakheel's latest launch, 14 minutes from Palm Jebel Ali. Phase 1 sold out, and Phase 2 is open now for paid EOIs on Aliso townhouses and Rancho villas.",
    description: "Palm Springs Phase 2 by Nakheel, 14 minutes from Palm Jebel Ali: 3 to 4 bed Aliso townhouses and 4 to 5 bed Rancho villas from AED 3.8M, 60/40 payment plan, paid EOI open.",
    keywords: ["Palm Springs Nakheel", "Palm Springs Phase 2", "Palm Springs Dubai", "Palm Springs Jebel Ali", "Palm Springs townhouses", "Palm Springs villas"],
    stats: [["Phase 2", "paid EOI open"], ["AED 3.8M", "townhouses from*"], ["60 / 40", "payment plan*"], ["14 min", "to Palm Jebel Ali"]],
    summary: [
      "Palm Springs is Nakheel's newest master community, 14 minutes from Palm Jebel Ali. Contemporary townhouses and villas sit around Canyon Park, a continuous green landscape of gardens, streams and waterways at the heart of the community.",
      "Phase 1's 977 homes sold out at launch, worth AED 5.5 billion, as Nakheel announced on 22 November 2026. Phase 2 is now open for paid expressions of interest, and I can register yours and send the full price list and payment plan.",
    ],
    sections: [
      { title: "The homes", copy: ["Two home families, both with private gardens."], points: ["Aliso townhouses: 3 and 4 bedrooms, with walkable streets to parks", "Rancho villas: 4 and 5 bedrooms, with gardens, courtyards and pools", "En-suite bedrooms in the villas", "Phase 2 clusters: Aliso Three to Aliso Seven and Rancho Three"] },
      { title: "Lifestyle and amenities", copy: ["Everyday life is built around three destinations inside the community."], points: ["Canyon Park: sensory gardens, streams, ponds and small sandy beaches", "Thousand Palms Country Club: beach pool, kids' pools, splash pad, restaurants and gym", "Silver Spur Racquet Club: courts, gym and pool", "Schools, kids' play areas and event lawns", "Cycling and jogging tracks"] },
      { title: "Starting prices", copy: ["Nakheel's Palm Springs price sheet starts at AED 3.8 million for a three-bedroom townhouse, AED 4.6 million for a four-bedroom townhouse (G+1) and AED 5.2 million for a four-bedroom townhouse (G+2). Villas start at AED 7.0 million for four bedrooms and AED 8.9 million for five bedrooms."] },
      { title: "Payment plan", copy: ["10% on booking, then six instalments totalling 50% from April 2027 to May 2029, and 40% on handover in October 2030 (estimated construction completion)."] },
      { title: "Location", copy: ["Nakheel lists Palm Springs at 14 minutes from Palm Jebel Ali, 20 minutes from Bluewaters Island, 23 minutes from Al Maktoum International Airport (DWC), 25 minutes from Palm Jumeirah and 30 minutes from Burj Al Arab."] },
    ],
    advisorTitle: "How I help you buy at Palm Springs",
    advisorPoints: ["Decide townhouse or villa first, then pick your cluster.", "Register your paid EOI early: Phase 1 sold out at launch.", "Plan your cash flow: 60% before handover, 40% on handover.", "Choose a preferred unit and a back-up before allocation.", "Compare with Palm Jebel Ali if you want beachfront living."],
    questions: [["Where is Palm Springs?", "In Jebel Ali, 14 minutes from Palm Jebel Ali and 23 minutes from Al Maktoum International Airport (DWC), according to Nakheel."], ["What is the starting price?", "Townhouses start at AED 3.8 million and villas at AED 7.0 million on Nakheel's price sheet."], ["What is the payment plan?", "10% on booking, 50% in instalments to May 2029 and 40% on handover, estimated for October 2030."], ["How do I book Phase 2?", "Nakheel has opened paid expressions of interest. Message me your preferred type, bedrooms and budget and I will register your EOI."]],
    ctaTitle: "Register for Palm Springs Phase 2.",
    ctaCopy: "Tell me townhouse or villa, bedrooms and budget. I will send the brochure and price list and register your paid EOI with Nakheel.",
    whatsapp: "Hello Mark, I am interested in Palm Springs Phase 2 by Nakheel. Please send me the brochure, prices and EOI details.",
    heroImage: "/palm-springs/rancho-villas-pool.webp",
    reviewed: "14 December 2026",
    place: "Jebel Ali",
    parent: { href: "/new-launches", label: "New launches" },
    source: { copy: "All project facts come from Nakheel: the Palm Springs project page and microsite, the Phase 2 brochure and the price list and payment plan. The Phase 1 sales figure is from Nakheel's announcement of 22 November 2026. Prices are starting prices and can change; availability is confirmed by Nakheel at booking.", label: "Source: Nakheel · Palm Springs Phase 2" },
    launch: { button: "Get prices & brochure", ctaEyebrow: "Nakheel new launch", footnote: "*Starting prices and dates from Nakheel's current price list and payment plan. Subject to change and availability." },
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
