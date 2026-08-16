import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mark-and-alice.markdarsy93.chatgpt.site"),
  title: "Mark & Alice | Dubai Luxury Villa & Property Advisory",
  description: "Private access to Dubai's exceptional villas, waterfront homes and new communities, including Palm Jumeirah, Palm Jebel Ali, The Oasis, Dubai Hills and Sobha Sanctuary.",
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
    title: "Mark & Alice | Dubai Private Property Advisory",
    description: "A private route to landmark villas, waterfront homes and the communities shaping Dubai's next chapter.",
    type: "website",
    locale: "en_AE",
  },
  other: {
    "codex-preview": "development",
  },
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
