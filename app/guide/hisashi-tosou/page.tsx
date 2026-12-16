import { topicMetadata, TopicDocPage } from "@/lib/topicDocs";

const PATH = "/guide/hisashi-tosou/";

export const metadata = topicMetadata(PATH);

export default function Page() {
  return <TopicDocPage path={PATH} />;
}
