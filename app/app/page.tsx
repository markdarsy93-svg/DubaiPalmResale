import type { Metadata } from "next";
import { appProperties } from "../app-data";
import PropertyApp from "../components/PropertyApp";

export const metadata: Metadata = {
  title: "The Private Collection App",
  description: "Explore Mark & Alice’s property collection, save your favourite homes and arrange a private consultation.",
  alternates: { canonical: "/app" },
  robots: { index: false, follow: true },
};

export default function AppPage() { return <PropertyApp properties={appProperties} />; }
