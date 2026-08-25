import { PalmGuidePage } from "../components/PalmGuidePage";
import { palmGuideMetadata, palmGuides } from "../palm-jebel-ali-guide-data";

const guide = palmGuides["palm-jebel-ali-market-report-2026"];
export const metadata = palmGuideMetadata(guide);
export default function Page() { return <PalmGuidePage guide={guide} />; }
