import type { Metadata } from "next";
import { ServicePage } from "../components/ServicePage";
import { serviceConfigs } from "../service-data";

export const metadata: Metadata = {
  title: "Rent Property in Dubai | Mark & Alice",
  description: "Private Dubai rental search, tenancy negotiation and move-in coordination with Mark & Alice.",
};

export default function RentPage() {
  return <ServicePage config={serviceConfigs.rent} />;
}
