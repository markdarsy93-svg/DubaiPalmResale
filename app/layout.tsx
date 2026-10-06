import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./luxury.css";
import "./inventory.css";
import "./collection.css";
import "./cinematic.css";
import "./rentals.css";
import "./signature-sales.css";
import { GoogleAnalyticsEvents } from "./components/GoogleAnalytics";
import "./mobile-luxury.css";
import AppRuntime from "./components/AppRuntime";
import "./property-app.css";
import "./audit-polish.css";
import "./villa-intelligence.css";
import { languageAlternates } from "./i18n";
import { SITE_NAME, SITE_URL } from "./seo";
import { FloatingWhatsapp } from "./components/SiteChrome";
import { ExchangeProvider } from "./components/CurrencyEstimate";

const GOOGLE_ANALYTICS_ID = "G-SX0TWE0JS4";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#12110e" };

export const metadata: Metadata = {
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Mark & Alice", statusBarStyle: "default" },
  applicationName: "Mark & Alice",
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dubai Luxury Villas & Private Property Advisory | Mark & Alice",
    template: "%s | Mark & Alice",
  },
  description: "Private property advisors for Dubai luxury villas, waterfront homes, resales and new developments, with specialist Palm Jebel Ali expertise.",
  keywords: [
    "Dubai luxury villas",
    "Palm Jumeirah property",
    "Palm Jebel Ali villas",
    "Dubai Hills villas",
    "Emirates Hills mansions",
    "The Oasis Emaar",
    "Sobha Sanctuary",
    "Dubai property advisor",
  ],
  authors: [{ name: "Mark Darsy" }, { name: "Alice Al Raheb" }],
  creator: "Mark & Alice Private Property Advisory",
  publisher: "Mark & Alice Private Property Advisory",
  openGraph: {
    title: "Dubai Luxury Villas & Private Property Advisory | Mark & Alice",
    description: "Independent, private-client guidance across Dubai villas, waterfront homes, resales and new developments.",
    url: "/",
    siteName: SITE_NAME,
    type: "website",
    locale: "en_AE",
    images: [{ url: "/hero-dubai-villa.png", alt: "Luxury villa in Dubai" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dubai Luxury Villas & Private Property Advisory | Mark & Alice",
    description: "Private-client property guidance across Dubai's leading villa and waterfront communities.",
    images: ["/hero-dubai-villa.png"],
  },
  alternates: { canonical: "/", languages: languageAlternates() },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/app-icons/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}`}
        />
        <script
          id="google-analytics"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GOOGLE_ANALYTICS_ID}');`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": `${SITE_URL}/#website`,
                  name: SITE_NAME,
                  url: SITE_URL,
                  inLanguage: ["en-AE", "ar-AE", "fr", "ru", "zh-CN", "tr"],
                  publisher: { "@id": `${SITE_URL}/#organization` },
                  about: [
                    { "@type": "Thing", name: "Dubai luxury villas" },
                    { "@type": "Place", name: "Palm Jebel Ali" },
                    { "@type": "Thing", name: "Dubai property advisory" },
                  ],
                },
                {
                  "@type": "RealEstateAgent",
                  "@id": `${SITE_URL}/#organization`,
                  name: "Mark & Alice Private Property Advisory",
                  alternateName: "Mark & Alice",
                  description: "Private-client property advisory for Dubai villas, waterfront homes, resales and new developments, with specialist Palm Jebel Ali expertise.",
                  url: SITE_URL,
                  logo: `${SITE_URL}/favicon.svg`,
                  image: `${SITE_URL}/hero-dubai-villa.png`,
                  telephone: "+971585414999",
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Dubai",
                    addressCountry: "AE",
                  },
                  areaServed: [
                    { "@type": "City", name: "Dubai" },
                    { "@type": "City", name: "Abu Dhabi" },
                    { "@type": "Country", name: "United Arab Emirates" },
                  ],
                  contactPoint: {
                    "@type": "ContactPoint",
                    telephone: "+971585414999",
                    contactType: "Private property enquiries",
                    availableLanguage: ["English", "Arabic", "French"],
                  },
                  sameAs: [
                    "https://www.instagram.com/markdarsy_therealtor/",
                    "https://www.facebook.com/61584814370427/",
                    "https://palmjebelali-resale.com/",
                  ],
                  employee: [{ "@id": `${SITE_URL}/#mark-darsy` }, { "@id": `${SITE_URL}/#alice-al-raheb` }],
                  knowsAbout: [
                    "Dubai luxury villas",
                    "Palm Jumeirah property",
                    "Palm Jebel Ali villas",
                    "Dubai Hills Estate",
                    "Emirates Hills",
                    "Dubai waterfront property",
                    "Dubai property resale",
                    "Dubai off-plan property",
                  ],
                  hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Dubai property services",
                    itemListElement: [
                      "Buy property",
                      "Sell property",
                      "Rent property",
                      "Mortgage coordination",
                      "Property management",
                      "Snagging coordination",
                    ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
                  },
                },
                {
                  "@type": "Person",
                  "@id": `${SITE_URL}/#mark-darsy`,
                  name: "Mark Darsy",
                  jobTitle: "Senior Property Consultant · Dubai Villa Specialist",
                  url: `${SITE_URL}/advisors/mark-darsy`,
                  mainEntityOfPage: `${SITE_URL}/advisors/mark-darsy`,
                  worksFor: { "@id": `${SITE_URL}/#organization` },
                  sameAs: [
                    "https://www.linkedin.com/in/markdarsy",
                    "https://www.instagram.com/markdarsy_therealtor/",
                    "https://www.facebook.com/61584814370427/",
                    "https://palmjebelali-resale.com/",
                  ],
                  knowsAbout: ["Palm Jebel Ali villas", "Dubai villa resales", "Dubai off-plan villas"],
                },
                {
                  "@type": "Person",
                  "@id": `${SITE_URL}/#alice-al-raheb`,
                  name: "Alice Al Raheb",
                  jobTitle: "Dubai Property Associate Director · Private Client Advisor",
                  url: `${SITE_URL}/advisors/alice-al-raheb`,
                  mainEntityOfPage: `${SITE_URL}/advisors/alice-al-raheb`,
                  worksFor: { "@id": `${SITE_URL}/#organization` },
                  knowsAbout: ["Dubai luxury property", "Dubai off-plan property", "Private client property advisory"],
                },
                {
                  "@type": "WebPage",
                  "@id": `${SITE_URL}/#webpage`,
                  url: SITE_URL,
                  name: "Dubai Luxury Villas & Private Property Advisory | Mark & Alice",
                  description: "Private-client guidance across Dubai villas, waterfront homes, resales and new developments.",
                  isPartOf: { "@id": `${SITE_URL}/#website` },
                  about: { "@id": `${SITE_URL}/#organization` },
                  inLanguage: "en-AE",
                },
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <GoogleAnalyticsEvents />
        <AppRuntime />
        <ExchangeProvider>{children}</ExchangeProvider>
        <FloatingWhatsapp />
      </body>
    </html>
  );
}
