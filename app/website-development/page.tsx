import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { metadata } from "@/lib/seo";
import { pages } from "@/lib/site";

const content = pages["website-development"];

export const generateMetadata = (): Metadata => metadata(content.title, content.description, "/website-development");

export default function WebsiteDevelopmentPage() {
  return <ServicePage content={content} path="/website-development" />;
}
