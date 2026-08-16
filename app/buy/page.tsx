import type { Metadata } from "next";
import { ServicePage } from "../components/ServicePage";
import { serviceConfigs } from "../service-data";

export const metadata: Metadata = {
  title: "Buy Property in Dubai | Mark & Alice",
  description: "Private acquisition advisory for Dubai villas, waterfront homes, ready property and off-plan opportunities.",
};

export default function BuyPage() {
  return <ServicePage config={serviceConfigs.buy} />;
}
