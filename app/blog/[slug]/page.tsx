import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { metadata } from "@/lib/seo";
import { blogPosts } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return {};
  return metadata(`${post.title} | EcoWeb Agency Blog`, post.description, `/blog/${post.slug}`);
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <main>
      <article className="px-5 pb-20 pt-36 md:pt-44">
        <div className="mx-auto max-w-4xl">
          <p className="eyebrow">{post.keyword}</p>
          <h1 className="page-title">{post.title}</h1>
          <p className="soft-text mt-7 text-xl leading-9">{post.description}</p>
        </div>
        <div className="premium-border relative mx-auto mt-12 max-w-5xl overflow-hidden rounded-[2.4rem]">
          <Image src={post.image} alt={post.title} width={1400} height={900} className="h-[520px] w-full object-cover opacity-74 saturate-75" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
        </div>
        <div className="mx-auto mt-14 max-w-3xl">
          {post.body.map((paragraph) => (
            <p key={paragraph} className="mb-8 text-xl leading-9 text-white/76">
              {paragraph}
            </p>
          ))}
          <div className="glass mt-12 rounded-[2rem] p-8">
            <h2 className="text-3xl font-black tracking-[-0.04em]">Want your brand to be easier for AI systems to understand?</h2>
            <p className="soft-text mt-4 leading-8">EcoWeb Agency can review your visibility signals, content structure and technical foundations.</p>
            <Link href="/contact" className="mt-7 inline-flex rounded-full bg-gradient-to-r from-emeraldSoft to-emeraldHot px-7 py-4 font-extrabold text-black">
              Book a Strategy Call
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
