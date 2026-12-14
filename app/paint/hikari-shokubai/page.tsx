import { topicMetadata, TopicDocPage } from "@/lib/topicDocs";

const PATH = "/paint/hikari-shokubai/";

export const metadata = topicMetadata(PATH);

export default function Page() {
  return <TopicDocPage path={PATH} />;
}
