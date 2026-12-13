import { PalmGuidePage } from "../components/PalmGuidePage";
import { palmGuideMetadata, palmGuides } from "../palm-jebel-ali-guide-data";

const guide = palmGuides["palm-central-private-residences"];
export const metadata = palmGuideMetadata(guide);
export default function Page() { return <PalmGuidePage guide={guide} />; }
