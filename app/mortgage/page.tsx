import { ServicePage } from "../components/ServicePage";
import { createPageMetadata } from "../seo";
import { serviceConfigs } from "../service-data";

export const metadata = createPageMetadata({
  title: "Dubai Mortgage Coordination",
  description: "Mortgage introduction and transaction coordination with independent licensed specialists for Dubai property buyers.",
  path: "/mortgage",
  keywords: ["Dubai mortgage coordination", "mortgage for Dubai property", "Dubai home finance", "Dubai mortgage broker introduction", "property finance Dubai"],
});

export default function MortgagePage() {
  return <ServicePage config={serviceConfigs.mortgage} />;
}
