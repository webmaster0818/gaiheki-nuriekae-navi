import { topicMetadata, TopicDocPage } from "@/lib/topicDocs";

const PATH = "/paint/renga-cho/";

export const metadata = topicMetadata(PATH);

export default function Page() {
  return <TopicDocPage path={PATH} />;
}
