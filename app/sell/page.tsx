import type { Metadata } from "next";
import { ServicePage } from "../components/ServicePage";
import { serviceConfigs } from "../service-data";

export const metadata: Metadata = {
  title: "Sell Property in Dubai | Mark & Alice",
  description: "Confidential property valuation, sales strategy, qualified-buyer management and transfer coordination in Dubai.",
};

export default function SellPage() {
  return <ServicePage config={serviceConfigs.sell} />;
}
