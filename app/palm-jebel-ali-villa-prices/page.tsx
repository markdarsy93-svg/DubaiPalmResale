import { PalmGuidePage } from "../components/PalmGuidePage";
import { palmGuideMetadata, palmGuides } from "../palm-jebel-ali-guide-data";

const guide = palmGuides["palm-jebel-ali-villa-prices"];
export const metadata = palmGuideMetadata(guide);
export default function Page() { return <PalmGuidePage guide={guide} />; }
