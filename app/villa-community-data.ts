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

export const villaCorridors: VillaCorridor[] = [
  {
    id: "west-dubai",
    eyebrow: "Sheikh Zayed Road and the coast",
    title: "Established western Dubai",
    summary: "Mature villa neighbourhoods, established landscaping and direct access to Dubai Marina, JLT, Media City and the coast.",
    communities: [
      { name: "Jumeirah Park", developer: "Nakheel", status: "Established", fit: "Family villas and central west-Dubai access", note: "Low-density villa districts positioned between Jumeirah Islands, JLT and the main road network." },
      { name: "Jumeirah Islands", developer: "Nakheel", status: "Established", fit: "Lakefront privacy and upgraded villas", note: "A gated collection of island clusters where lake position, plot relationship and renovation quality drive value." },
      { name: "The Springs", developer: "Emaar", status: "Established", fit: "Townhouse living in Emirates Living", note: "A mature, landscaped community with smaller-format homes and strong access to schools and daily amenities." },
      { name: "The Meadows", developer: "Emaar", status: "Established", fit: "Detached family villas", note: "Established streets, lakes and larger family homes within the wider Emirates Living master plan." },
      { name: "The Lakes", developer: "Emaar", status: "Established", fit: "Central gated villa living", note: "A compact Emirates Living community valued for location, landscaping and access to golf and schools." },
      { name: "Emirates Hills", developer: "Emaar", status: "Established", fit: "Custom mansions and golf frontage", note: "An individually designed, ultra-prime enclave where plot, architecture, condition and golf position must be assessed separately." },
      { name: "Palm Jumeirah", developer: "Nakheel", status: "Established", fit: "Ready beachfront villas", note: "A proven waterfront market with immediate lifestyle, deeper resale evidence and highly position-sensitive villas." },
      { name: "Palm Jebel Ali", developer: "Nakheel", status: "New generation", fit: "New-build beachfront villas", note: "A developing waterfront destination where collection, frond, orientation, payment obligations and transfer terms are central." },
      { name: "Sur La Mer", developer: "Meraas", status: "Established", fit: "Coastal townhouses near Jumeirah", note: "A limited Mediterranean-style waterfront collection with direct access to the Jumeirah coastline." },
      { name: "Jumeirah Bay Island", developer: "Meraas", status: "Established", fit: "Ultra-prime island property", note: "A scarce island address associated with branded waterfront residences and a very limited villa market." },
    ],
  },
  {
    id: "al-khail-mbr",
    eyebrow: "Al Khail Road and Mohammed Bin Rashid City",
    title: "Central growth corridor",
    summary: "Communities linking Downtown Dubai, Meydan and Dubai Hills, ranging from mature family neighbourhoods to new low-density villa releases.",
    communities: [
      { name: "Dubai Hills Estate", developer: "Emaar", status: "Growing", fit: "Central parks, schools and golf", note: "A large mixed-use community where subcommunity, plot, golf position and distance to amenities materially change the decision." },
      { name: "District One", developer: "Meydan", status: "Growing", fit: "Central villas and lagoon living", note: "A low-density MBR City address combining large villas, landscaped space and proximity to Downtown Dubai." },
      { name: "District One West", developer: "Meydan", status: "New generation", fit: "Newer villas in a gated setting", note: "A newer District One phase requiring comparison by plot, specification, construction stage and payment structure." },
      { name: "Nad Al Sheba Gardens", developer: "Meraas", status: "New generation", fit: "Family villas near central Dubai", note: "A phased villa and townhouse community where release, product type and handover timing should be compared carefully." },
      { name: "Sobha Hartland", developer: "Sobha Realty", status: "Growing", fit: "Central luxury and school access", note: "A mixed residential community with a limited villa component, close to Downtown and major education options." },
      { name: "Sobha Hartland II", developer: "Sobha Realty", status: "New generation", fit: "Large new master plan", note: "A newer community where buyers should separate villa products from apartments and compare water, park and road positions." },
      { name: "Opal Gardens", developer: "Meydan", status: "New generation", fit: "Gated MBR City villas", note: "A villa-led community in District 11 with contemporary products and a location tied to the wider MBR City growth story." },
      { name: "Millennium Estates", developer: "G&Co", status: "Established", fit: "Large ready villas near Meydan", note: "A completed villa enclave where condition, plot, internal upgrades and road exposure shape resale value." },
      { name: "The Fields", developer: "G&Co", status: "Growing", fit: "Townhouses and family living", note: "A District 11 community with multiple phases and product names that must be verified at unit level." },
      { name: "Karl Lagerfeld Villas", developer: "Taraf", status: "New generation", fit: "Design-led branded villas", note: "A limited branded collection where specification, plot, delivery obligations and contractual inclusions require detailed review." },
    ],
  },
  {
    id: "golf-dubailand",
    eyebrow: "Golf communities and Dubailand",
    title: "Dubai's villa heartland",
    summary: "The broadest range of golf, park, lagoon and family communities, with both ready resales and major new master plans.",
    communities: [
      { name: "Jumeirah Golf Estates", developer: "Jumeirah Golf Estates", status: "Growing", fit: "Golf villas and estate homes", note: "A multi-neighbourhood golf destination where course frontage, phase, service charges and build quality vary significantly." },
      { name: "Victory Heights", developer: "Dubai Sports City", status: "Established", fit: "Mature golf community", note: "A settled villa community around the Els Club, with strong variation by village, golf position and renovation level." },
      { name: "Tilal Al Ghaf", developer: "Majid Al Futtaim", status: "Growing", fit: "Lagoon-led luxury community", note: "A master plan spanning townhouses, villas and mansions; neighbourhood and lagoon relationship are essential comparisons." },
      { name: "DAMAC Hills", developer: "DAMAC", status: "Established", fit: "Golf and family villas", note: "A large completed community where cluster, golf view, villa type and internal upgrades drive resale and rental performance." },
      { name: "Arabian Ranches III", developer: "Emaar", status: "Growing", fit: "Newer family townhouses and villas", note: "A multi-cluster Emaar community with different delivery stages, plot relationships and amenity access." },
      { name: "The Oasis", developer: "Emaar", status: "New generation", fit: "Waterfront villas and mansions", note: "A major low-density master plan where release, branded collection, water position and payment plan must be normalised." },
      { name: "The Acres", developer: "Meraas", status: "New generation", fit: "Nature-led standalone villas", note: "A new villa community designed around gardens and water, with phases and product sizes requiring direct comparison." },
      { name: "Athlon", developer: "Aldar", status: "New generation", fit: "Active family living", note: "A new Dubailand community positioned around movement, parks and connected neighbourhoods." },
      { name: "Villanova", developer: "Dubai Properties", status: "Growing", fit: "Family townhouses and villas", note: "A phased community where cluster maturity, landscaping, plot and road position influence buyer preference." },
      { name: "The Villa", developer: "Dubai Properties", status: "Established", fit: "Large plots and individual homes", note: "A mature Dubailand neighbourhood with meaningful variation in architecture, condition, location and renovation quality." },
      { name: "Haven", developer: "Aldar", status: "New generation", fit: "Wellness-led family community", note: "A developing master plan where product type, phase, park relationship and handover schedule matter." },
      { name: "Al Barari", developer: "Al Barari", status: "Established", fit: "Green ultra-prime estates", note: "A low-density, landscape-led community with distinct villa collections, custom homes and a broad range of condition and scale." },
      { name: "Living Legends", developer: "Tanmiyat", status: "Established", fit: "Value-oriented golf living", note: "A completed golf community where villa condition, exact location and community upkeep should be reviewed closely." },
      { name: "DAMAC Lagoons", developer: "DAMAC", status: "Growing", fit: "Lagoon-themed townhouses and villas", note: "A large themed development with multiple clusters, specifications and construction stages." },
      { name: "DAMAC Islands", developer: "DAMAC", status: "New generation", fit: "Water-led new community", note: "A newer master plan that should be assessed by release, product, payment schedule and delivery evidence rather than theme alone." },
      { name: "Town Square", developer: "Nshama", status: "Growing", fit: "Accessible family townhouses", note: "A large, increasingly mature community with townhouse clusters, central amenities and varied completion dates." },
      { name: "Mira Oasis", developer: "Emaar", status: "Established", fit: "Established townhouse community", note: "A settled Reem community where type, plot and road relationship are key resale comparisons." },
      { name: "DAMAC Hills 2", developer: "DAMAC", status: "Growing", fit: "Lower-entry villa and townhouse market", note: "A large outer-Dubai community where cluster maturity, access, amenities and total ownership cost need careful evaluation." },
    ],
  },
  {
    id: "dubai-south",
    eyebrow: "Dubai South and the airport corridor",
    title: "The southern expansion",
    summary: "Villa and townhouse communities positioned around Expo City, Emaar South and the long-term Al Maktoum International Airport growth corridor.",
    communities: [
      { name: "Emaar South", developer: "Emaar", status: "Growing", fit: "Golf, townhouses and airport corridor", note: "A multi-neighbourhood community where golf position, phase, handover and access to the wider district vary." },
      { name: "The Heights Country Club & Wellness", developer: "Emaar", status: "New generation", fit: "Wellness-led villas and townhouses", note: "A new Emaar master plan near Dubai South, requiring release-by-release comparison of product and payment terms." },
      { name: "Expo Valley", developer: "Expo City Dubai", status: "Growing", fit: "Sustainable connected villas", note: "A villa and townhouse neighbourhood within Expo City, linked to a walkable and future-focused urban district." },
      { name: "South Bay", developer: "Dubai South Properties", status: "Growing", fit: "Lagoon villas and mansions", note: "A residential-district community with townhouses, villas, waterfront mansions and a planned lagoon environment." },
      { name: "The Pulse Beachfront", developer: "Dubai South Properties", status: "Growing", fit: "Completed and maturing family homes", note: "A gated residential community with townhouses and villas in Dubai South's Residential District." },
      { name: "Hayat", developer: "Dubai South Properties", status: "New generation", fit: "New villa and townhouse master plan", note: "A large new community planned with townhouses, semi-detached and standalone villas, requiring phase-level verification." },
    ],
  },
];

export const villaCommunityCount = villaCorridors.reduce((total, corridor) => total + corridor.communities.length, 0);
