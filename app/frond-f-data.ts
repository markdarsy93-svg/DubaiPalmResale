export type FrondVilla = {
  name: string;
  code: string;
  bedrooms: number;
  builtUp: string;
  plot: string;
  features: string;
  image: string;
};

export const beachVillas: FrondVilla[] = [
  {
    name: "Cyan Sky",
    code: "Beach Villa I",
    bedrooms: 6,
    builtUp: "7,723.31 sq ft",
    plot: "7,376.93 - 8,213.39 sq ft",
    features: "Show garage, family room, roof lounge and terrace",
    image: "/frond-f-floor-cyan-sky.jpg",
  },
  {
    name: "Wave Crest",
    code: "Beach Villa P",
    bedrooms: 5,
    builtUp: "8,335.25 sq ft",
    plot: "7,376.93 - 7,568.09 sq ft",
    features: "Family room, roof lounge and terrace",
    image: "/frond-f-floor-wave-crest.jpg",
  },
  {
    name: "Ocean Whisper",
    code: "Beach Villa Q",
    bedrooms: 6,
    builtUp: "8,320.17 sq ft",
    plot: "7,376.93 - 8,366.34 sq ft",
    features: "Family room, study, roof lounge and terrace",
    image: "/frond-f-floor-ocean-whisper.jpg",
  },
  {
    name: "Bluejay",
    code: "Beach Villa R",
    bedrooms: 6,
    builtUp: "8,289.40 sq ft",
    plot: "7,376.93 - 7,579.40 sq ft",
    features: "Family room, roof lounge and terrace",
    image: "/frond-f-floor-bluejay.jpg",
  },
];

export const coralVillas: FrondVilla[] = [
  {
    name: "Coral Dune",
    code: "Coral Villa I",
    bedrooms: 6,
    builtUp: "11,635.14 sq ft",
    plot: "18,908.40 - 21,245.67 sq ft",
    features: "Formal and family lounges, study, roof lounge and terrace",
    image: "/frond-f-floor-coral-dune.jpg",
  },
  {
    name: "Sunset Mirage",
    code: "Coral Villa M",
    bedrooms: 6,
    builtUp: "11,701.12 sq ft",
    plot: "17,621.90 - 21,666.86 sq ft",
    features: "Formal and family lounges, office, roof lounge and terrace",
    image: "/frond-f-floor-sunset-mirage.jpg",
  },
  {
    name: "Amber Reef",
    code: "Coral Villa R",
    bedrooms: 7,
    builtUp: "12,430.49 sq ft",
    plot: "18,065.26 - 20,859.71 sq ft",
    features: "Formal lounge, study, roof lounge and terrace",
    image: "/frond-f-floor-amber-reef.jpg",
  },
  {
    name: "Red Aurora",
    code: "Coral Villa C",
    bedrooms: 7,
    builtUp: "11,670.34 sq ft",
    plot: "18,246.31 - 21,943.82 sq ft",
    features: "Formal and family lounges, study, roof lounge and terrace",
    image: "/frond-f-floor-red-aurora.jpg",
  },
  {
    name: "Redwood",
    code: "Coral Villa G",
    bedrooms: 7,
    builtUp: "12,010.05 sq ft",
    plot: "18,553.30 - 20,607.80 sq ft",
    features: "Formal and family lounges, study, roof lounge and terrace",
    image: "/frond-f-floor-redwood.jpg",
  },
  {
    name: "Porcelain Roses",
    code: "Coral Villa D",
    bedrooms: 7,
    builtUp: "11,519.54 sq ft",
    plot: "19,255.97 - 21,380.54 sq ft",
    features: "Formal and family lounges, study, roof lounge and terrace",
    image: "/frond-f-floor-porcelain-roses.jpg",
  },
];

export const paymentPlan = [
  ["20%", "Down payment", "September 2026"],
  ["5%", "1st instalment", "February 2027"],
  ["5%", "2nd instalment", "June 2027"],
  ["10%", "3rd instalment", "October 2027"],
  ["5%", "4th instalment", "February 2028"],
  ["5%", "5th instalment", "June 2028"],
  ["5%", "6th instalment", "October 2028"],
  ["5%", "7th instalment", "February 2029"],
  ["5%", "8th instalment", "June 2029"],
  ["5%", "9th instalment", "October 2029"],
  ["30%", "Final instalment", "January 2030"],
] as const;

