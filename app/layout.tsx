import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { GoogleAnalyticsEvents } from "./components/GoogleAnalytics";
import { languageAlternates } from "./i18n";
import { SITE_NAME, SITE_URL } from "./seo";

const GOOGLE_ANALYTICS_ID = "G-SX0TWE0JS4";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dubai Luxury Villas & Property Advisory | Mark & Alice",
    template: "%s | Mark & Alice",
  },
  description: "Buy, sell and manage Dubai luxury villas and waterfront property with Mark & Alice, specialists in Palm Jumeirah, Palm Jebel Ali and leading villa communities.",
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
  openGraph: {
    title: "Dubai Luxury Villas & Property Advisory | Mark & Alice",
    description: "Private access to Dubai villas, waterfront homes and the communities shaping the city's next chapter.",
    url: "/",
    siteName: SITE_NAME,
    type: "website",
    locale: "en_AE",
    images: [{ url: "/hero-dubai-villa.png", alt: "Luxury villa in Dubai" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dubai Luxury Villas & Property Advisory | Mark & Alice",
    description: "Private access to Dubai villas, waterfront homes and landmark communities.",
    images: ["/hero-dubai-villa.png"],
  },
  alternates: { canonical: "/", languages: languageAlternates() },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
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
        <meta name="codex-preview" content="development" />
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
              "@type": "RealEstateAgent",
              name: SITE_NAME,
              url: SITE_URL,
              logo: `${SITE_URL}/favicon.svg`,
              image: `${SITE_URL}/hero-dubai-villa.png`,
              telephone: "+971585414999",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Dubai",
                addressCountry: "AE",
              },
              areaServed: { "@type": "City", name: "Dubai" },
              sameAs: ["https://www.instagram.com/markdarsy_therealtor/"],
              knowsAbout: [
                "Dubai luxury villas",
                "Palm Jumeirah property",
                "Palm Jebel Ali villas",
                "Dubai Hills Estate",
                "Emirates Hills",
                "Dubai waterfront property",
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
            }).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <GoogleAnalyticsEvents />
        {children}
      </body>
    </html>
  );
}
