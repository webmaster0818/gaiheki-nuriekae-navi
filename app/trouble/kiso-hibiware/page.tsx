import { topicMetadata, TopicDocPage } from "@/lib/topicDocs";

const PATH = "/trouble/kiso-hibiware/";

export const metadata = topicMetadata(PATH);

export default function Page() {
  return <TopicDocPage path={PATH} />;
}
