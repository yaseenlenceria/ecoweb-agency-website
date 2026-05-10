import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { metadata } from "@/lib/seo";
import { pages } from "@/lib/site";

const content = pages["shopify-seo"];

export const generateMetadata = (): Metadata => metadata(content.title, content.description, "/shopify-seo");

export default function ShopifySeoPage() {
  return <ServicePage content={content} path="/shopify-seo" />;
}
