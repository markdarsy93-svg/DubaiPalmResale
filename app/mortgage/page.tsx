import type { Metadata } from "next";
import { ServicePage } from "../components/ServicePage";
import { serviceConfigs } from "../service-data";

export const metadata: Metadata = {
  title: "Dubai Mortgage Coordination | Mark & Alice",
  description: "Mortgage introduction and transaction coordination with independent licensed specialists for Dubai property buyers.",
};

export default function MortgagePage() {
  return <ServicePage config={serviceConfigs.mortgage} />;
}
