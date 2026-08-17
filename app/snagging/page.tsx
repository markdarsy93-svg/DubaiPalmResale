import { ServicePage } from "../components/ServicePage";
import { createPageMetadata } from "../seo";
import { serviceConfigs } from "../service-data";

export const metadata = createPageMetadata({
  title: "Snagging Coordination in Dubai",
  description: "Independent inspection introductions, defect reporting coordination and developer follow-up for Dubai property handovers.",
  path: "/snagging",
  keywords: ["snagging Dubai", "property inspection Dubai", "villa snagging Dubai", "handover inspection Dubai", "Dubai property defects report"],
});

export default function SnaggingPage() {
  return <ServicePage config={serviceConfigs.snagging} />;
}
