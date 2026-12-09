export type VillaCorridor = {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  communities: Array<{
    name: string;
    developer: string;
    status: "Established" | "Growing" | "New generation";
    fit: string;
    note: string;
  }>;
};

const allCorridors: VillaCorridor[] = [
  {
    id: "west-dubai",
    eyebrow: "Sheikh Zayed Road and the coast",
    title: "Established western Dubai",
    summary: "Mature villa neighbourhoods, established landscaping and direct access to Dubai Marina, JLT, Media City and the coast.",
    communities: [
      { name: "Jumeirah Park", developer: "Nakheel", status: "Established", fit: "Family villas and central west-Dubai access", note: "Low-density villa districts positioned between Jumeirah Islands, JLT and the main road network." },
      { name: "Jumeirah Islands", developer: "Nakheel", status: "Established", fit: "Lakefront privacy and upgraded villas", note: "A gated collection of island clusters where lake position, plot relationship and renovation quality drive value." },
      { name: "Palm Jumeirah", developer: "Nakheel", status: "Established", fit: "Ready beachfront villas", note: "A proven waterfront market with immediate lifestyle, deeper resale evidence and highly position-sensitive villas." },
      { name: "Jebel Ali Village", developer: "Nakheel", status: "New generation", fit: "Family villas off Sheikh Zayed Road", note: "A redeveloped villa community where phase, villa type, plot and handover stage should be compared unit by unit." },
      { name: "Al Furjan", developer: "Nakheel", status: "Established", fit: "Family townhouses and villas", note: "A mature community near the Metro where cluster, plot size and condition drive value." },
      { name: "Palm Jebel Ali", developer: "Nakheel", status: "New generation", fit: "New-build beachfront villas", note: "A developing waterfront destination where collection, frond, orientation, payment obligations and transfer terms are central." },
      { name: "Tilal Al Furjan", developer: "Nakheel", status: "Growing", fit: "Newer family villas", note: "Villas beside Al Furjan where plot size, phase and handover stage need direct comparison." },
      { name: "Murooj Al Furjan", developer: "Nakheel", status: "Growing", fit: "Newer villas and townhouses", note: "A newer Nakheel neighbourhood within the Al Furjan area, compared by phase, layout and park position." },
      { name: "Jumeirah Village Circle", developer: "Nakheel", status: "Established", fit: "Value villas and townhouses", note: "Nakheel-built villa and townhouse districts where district, plot and upgrades separate one home from the next." },
      { name: "Jumeirah Village Triangle", developer: "Nakheel", status: "Established", fit: "Gated villa clusters", note: "Nakheel villa clusters with private gardens, compared by cluster, plot size and renovation." },
      { name: "Veneto Villas", developer: "Nakheel", status: "Growing", fit: "Villas and townhouses near Jebel Ali", note: "A Nakheel villa and townhouse community in the Dubai Waterfront area, compared by type, plot and handover." },
      { name: "Asora Bay", developer: "Meraas", status: "New generation", fit: "Island villas on Jumeirah Bay", note: "A small collection of villas on Jumeirah Bay Island, where plot, sea frontage and specification decide value." },
      { name: "Sur La Mer", developer: "Meraas", status: "Growing", fit: "Beachside townhouses at La Mer", note: "Townhouses beside the La Mer beach, compared by row position, view and layout." },
    ],
  },
  {
    id: "al-khail-mbr",
    eyebrow: "Al Khail Road and Mohammed Bin Rashid City",
    title: "Central growth corridor",
    summary: "Communities linking Downtown Dubai, Meydan and Dubai Hills, ranging from mature family neighbourhoods to new low-density villa releases.",
    communities: [
      { name: "Nad Al Sheba Gardens", developer: "Meraas", status: "New generation", fit: "Family villas and townhouses near Meydan", note: "A multi-phase Meraas community where phase, park position, plot and handover stage drive value." },
      { name: "District One", developer: "Meydan", status: "Established", fit: "Large lagoon-side villas", note: "Contemporary villas beside the Crystal Lagoon, compared by lagoon frontage, plot and type." },
      { name: "District One West", developer: "Meydan", status: "New generation", fit: "New villas in MBR City", note: "A newer District One release where phase, plot, payment plan and handover need direct comparison." },
      { name: "Opal Gardens", developer: "Meydan", status: "New generation", fit: "Family villas and townhouses near Meydan", note: "A newer Meydan community, compared by phase, villa type, plot and handover." },
      { name: "Nad Al Sheba Villas", developer: "Nakheel", status: "Growing", fit: "Family villas near Meydan", note: "Nakheel villas in Nad Al Sheba, close to Meydan and Al Khail Road, compared by villa type, plot and position." },
    ],
  },
  {
    id: "golf-dubailand",
    eyebrow: "Golf communities and Dubailand",
    title: "Dubai's villa heartland",
    summary: "The broadest range of golf, park, lagoon and family communities, with both ready resales and major new master plans.",
    communities: [
      { name: "The Acres", developer: "Meraas", status: "New generation", fit: "Family villas in Dubailand", note: "A Meraas villa community where phase, villa type, plot and handover stage drive value." },
      { name: "The Acres Estates", developer: "Meraas", status: "New generation", fit: "Larger estate villas", note: "The larger-villa release at The Acres, compared collection by collection and plot by plot." },
      { name: "Cherrywoods", developer: "Meraas", status: "Growing", fit: "Townhouses on Al Qudra Road", note: "Meraas townhouses, compared by row position, layout and condition." },
      { name: "Villanova", developer: "Dubai Properties", status: "Growing", fit: "Family villas and townhouses in Dubailand", note: "Several sub-communities including La Tilia, where sub-community, plot and handover year decide value." },
      { name: "Serena", developer: "Dubai Properties", status: "Growing", fit: "Value townhouses and villas", note: "Dubai Properties homes in Dubailand, compared by cluster, type and condition." },
      { name: "Mudon", developer: "Dubai Properties", status: "Established", fit: "Family villas and townhouses", note: "A mature Dubai Properties community, compared by phase, plot and park position." },
      { name: "The Villa", developer: "Dubai Properties", status: "Established", fit: "Large-plot family villas", note: "Spanish-style villas on generous plots, where plot, cluster and upgrades decide value." },
    ],
  },
  {
    id: "islands-east",
    eyebrow: "Dubai Islands and the east",
    title: "Deira coast and eastern Dubai",
    summary: "Nakheel's newer island villas off the Deira coast and established townhouse neighbourhoods on the eastern side of the city.",
    communities: [
      { name: "Bay Villas Dubai Islands", developer: "Nakheel", status: "New generation", fit: "Island villas and townhouses", note: "Waterfront homes on Dubai Islands where phase, view, payment plan and handover date are central." },
      { name: "Shorooq Mirdif", developer: "Dubai Properties", status: "Established", fit: "Family villas in Mirdif", note: "Established Dubai Properties villas, compared by type, plot and condition." },
      { name: "Warsan Village", developer: "Nakheel", status: "Established", fit: "Value townhouses", note: "Nakheel townhouses near International City, compared by row position, plot and condition." },
    ],
  },
  {
    id: "dubai-south",
    eyebrow: "Dubai South and the airport corridor",
    title: "The southern expansion",
    summary: "Villa and townhouse communities positioned around Expo City, Emaar South and the long-term Al Maktoum International Airport growth corridor.",
    communities: [
    ],
  },
];


export const villaCorridors: VillaCorridor[] = allCorridors.filter(corridor => corridor.communities.length > 0);

export const villaCommunityCount = villaCorridors.reduce((total, corridor) => total + corridor.communities.length, 0);
