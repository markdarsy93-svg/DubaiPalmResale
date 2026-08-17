import { ServicePage } from "../components/ServicePage";
import { createPageMetadata } from "../seo";
import { serviceConfigs } from "../service-data";

export const metadata = createPageMetadata({
  title: "Property Management in Dubai",
  description: "Personal property oversight, tenant coordination and owner reporting for selected Dubai homes.",
  path: "/property-management",
  keywords: ["property management Dubai", "villa management Dubai", "Dubai landlord services", "tenant management Dubai", "Dubai property oversight"],
});

export default function PropertyManagementPage() {
  return <ServicePage config={serviceConfigs["property-management"]} />;
}
