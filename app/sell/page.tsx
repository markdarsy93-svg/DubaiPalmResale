import { ServicePage } from "../components/ServicePage";
import { createPageMetadata } from "../seo";
import { serviceConfigs } from "../service-data";

export const metadata = createPageMetadata({
  title: "Sell Property in Dubai",
  description: "Confidential property valuation, sales strategy, qualified-buyer management and transfer coordination in Dubai.",
  path: "/sell",
  keywords: ["sell property in Dubai", "Dubai property valuation", "sell villa Dubai", "Palm Jebel Ali resale", "Dubai luxury property agent"],
});

export default function SellPage() {
  return <ServicePage config={serviceConfigs.sell} />;
}
