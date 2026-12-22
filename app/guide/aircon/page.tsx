import { topicMetadata, TopicDocPage } from "@/lib/topicDocs";

const PATH = "/guide/aircon/";

export const metadata = topicMetadata(PATH);

export default function Page() {
  return <TopicDocPage path={PATH} />;
}
