import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { metadata } from "@/lib/seo";
import { pages } from "@/lib/site";

const content = pages["ai-visibility"];

export const generateMetadata = (): Metadata => metadata(content.title, content.description, "/ai-visibility");

export default function AiVisibilityPage() {
  return <ServicePage content={content} path="/ai-visibility" />;
}
