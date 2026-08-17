import type { Metadata } from "next";

export const SITE_URL = "https://dubaipalmresale.com";
export const SITE_NAME = "Mark & Alice";

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  keywords: string[];
}): Metadata {
  const socialTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_AE",
      images: [{ url: "/hero-dubai-villa.png", alt: "Luxury villa in Dubai" }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/hero-dubai-villa.png"],
    },
  };
}
