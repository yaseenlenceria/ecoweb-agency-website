import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { metadata } from "@/lib/seo";
import { pages } from "@/lib/site";

const content = pages["sustainable-web-design"];

export const generateMetadata = (): Metadata => metadata(content.title, content.description, "/sustainable-web-design");

export default function SustainableWebDesignPage() {
  return <ServicePage content={content} path="/sustainable-web-design" />;
}
