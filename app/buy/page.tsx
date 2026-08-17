import { ServicePage } from "../components/ServicePage";
import { createPageMetadata } from "../seo";
import { serviceConfigs } from "../service-data";

export const metadata = createPageMetadata({
  title: "Buy Property in Dubai",
  description: "Private acquisition advisory for Dubai villas, waterfront homes, ready property and off-plan opportunities.",
  path: "/buy",
  keywords: ["buy property in Dubai", "Dubai villas for sale", "Palm Jumeirah property", "Palm Jebel Ali villas", "Dubai off-plan villas"],
});

export default function BuyPage() {
  return <ServicePage config={serviceConfigs.buy} />;
}
