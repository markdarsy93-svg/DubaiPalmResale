import type { Metadata } from "next";
import { ServicePage } from "../components/ServicePage";
import { serviceConfigs } from "../service-data";

export const metadata: Metadata = {
  title: "Snagging Coordination in Dubai | Mark & Alice",
  description: "Independent inspection introductions, defect reporting coordination and developer follow-up for Dubai property handovers.",
};

export default function SnaggingPage() {
  return <ServicePage config={serviceConfigs.snagging} />;
}
