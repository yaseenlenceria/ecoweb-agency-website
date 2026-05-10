import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { metadata } from "@/lib/seo";
import { blogPosts } from "@/lib/site";

export const generateMetadata = (): Metadata =>
  metadata(
    "Blog | AI Visibility, Shopify SEO and Sustainable Web Design",
    "EcoWeb Agency blog covering how to get found on AI, AI visibility, Shopify SEO, ChatGPT SEO and sustainable website design.",
    "/blog"
  );

export default function BlogPage() {
  return (
    <main>
      <section className="px-5 pb-14 pt-36 md:pt-44">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow">Blog</p>
          <h1 className="page-title max-w-5xl">Insights for getting found on AI and Google.</h1>
          <p className="soft-text mt-7 max-w-2xl text-xl leading-9">
            Practical guides for AI visibility, ChatGPT SEO, Shopify growth and sustainable website design.
          </p>
        </div>
      </section>
      <section className="section grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="glass card-hover overflow-hidden rounded-[2rem]">
            <div className="relative h-56">
              <Image src={post.image} alt={post.title} width={900} height={650} className="h-full w-full object-cover opacity-70 saturate-75" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
            </div>
            <div className="p-7">
              <p className="text-sm font-black text-emeraldSoft">{post.keyword}</p>
              <h2 className="mt-4 text-2xl font-black tracking-[-0.04em]">{post.title}</h2>
              <p className="soft-text mt-4 leading-7">{post.description}</p>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
