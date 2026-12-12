import { topicMetadata, TopicDocPage } from "@/lib/topicDocs";

const PATH = "/paint/water-solvent/";

export const metadata = topicMetadata(PATH);

export default function Page() {
  return <TopicDocPage path={PATH} />;
}
