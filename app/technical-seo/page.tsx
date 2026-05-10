import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { metadata } from "@/lib/seo";
import { pages } from "@/lib/site";

const content = pages["technical-seo"];

export const generateMetadata = (): Metadata => metadata(content.title, content.description, "/technical-seo");

export default function TechnicalSeoPage() {
  return <ServicePage content={content} path="/technical-seo" />;
}
