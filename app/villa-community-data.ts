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
    ],
  },
  {
    id: "al-khail-mbr",
    eyebrow: "Al Khail Road and Mohammed Bin Rashid City",
    title: "Central growth corridor",
    summary: "Communities linking Downtown Dubai, Meydan and Dubai Hills, ranging from mature family neighbourhoods to new low-density villa releases.",
    communities: [
    ],
  },
  {
    id: "golf-dubailand",
    eyebrow: "Golf communities and Dubailand",
    title: "Dubai's villa heartland",
    summary: "The broadest range of golf, park, lagoon and family communities, with both ready resales and major new master plans.",
    communities: [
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
