import { topicMetadata, TopicDocPage } from "@/lib/topicDocs";

const PATH = "/cost/gaiheki-shuri/";

export const metadata = topicMetadata(PATH);

export default function Page() {
  return <TopicDocPage path={PATH} />;
}
