import { CaseStudyPage, caseStudyMetadata } from "@/components/CaseStudyPage";

const slug = "shopify-ai-analyst";

export const metadata = caseStudyMetadata(slug);

export default function Page() {
  return <CaseStudyPage slug={slug} />;
}
