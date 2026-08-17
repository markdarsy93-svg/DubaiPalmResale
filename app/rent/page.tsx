import { ServicePage } from "../components/ServicePage";
import { createPageMetadata } from "../seo";
import { serviceConfigs } from "../service-data";

export const metadata = createPageMetadata({
  title: "Rent Property in Dubai",
  description: "Private Dubai rental search, tenancy negotiation and move-in coordination with Mark & Alice.",
  path: "/rent",
  keywords: ["rent property in Dubai", "Dubai villas for rent", "luxury villa rental Dubai", "Dubai landlord services", "Dubai tenancy coordination"],
});

export default function RentPage() {
  return <ServicePage config={serviceConfigs.rent} />;
}
