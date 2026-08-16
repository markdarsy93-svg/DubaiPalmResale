import type { Metadata } from "next";
import { ServicePage } from "../components/ServicePage";
import { serviceConfigs } from "../service-data";

export const metadata: Metadata = {
  title: "Property Management in Dubai | Mark & Alice",
  description: "Personal property oversight, tenant coordination and owner reporting for selected Dubai homes.",
};

export default function PropertyManagementPage() {
  return <ServicePage config={serviceConfigs["property-management"]} />;
}
