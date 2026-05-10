import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { metadata } from "@/lib/seo";
import { images } from "@/lib/site";

export const generateMetadata = (): Metadata =>
  metadata(
    "About EcoWeb Agency | Sustainable Digital Growth Agency",
    "EcoWeb Agency is a sustainable digital growth agency helping brands grow with modern SEO, AI visibility and premium web experiences.",
    "/about"
  );

export default function AboutPage() {
  return (
    <main>
      <section className="px-5 pb-16 pt-36 md:pt-44">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="eyebrow">About</p>
            <h1 className="page-title">A sustainable digital growth agency for the AI era.</h1>
            <p className="soft-text mt-7 text-xl leading-9">
              EcoWeb Agency helps sustainable brands, Shopify stores and premium service businesses grow with modern SEO, AI visibility and refined digital experiences.
            </p>
          </div>
          <div className="premium-border relative overflow-hidden rounded-[2.4rem]">
            <Image src={images.strategy} alt="Premium strategy session for sustainable digital growth" width={1200} height={1000} className="h-[520px] w-full object-cover opacity-72 saturate-75" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
          </div>
        </div>
      </section>
      <section className="section grid gap-4 md:grid-cols-3">
        {[
          ["Modern search", "We plan for Google, AI search, ChatGPT style answers and the way buyers now discover brands."],
          ["Premium execution", "We care about design, performance, structure, copy, conversion and technical quality."],
          ["Long term thinking", "We do not build cheap one-off patches. We build systems that can compound over time."]
        ].map(([title, body]) => (
          <article key={title} className="glass card-hover rounded-[2rem] p-8">
            <h2 className="text-3xl font-black tracking-[-0.04em]">{title}</h2>
            <p className="soft-text mt-5 leading-8">{body}</p>
          </article>
        ))}
      </section>
      <section className="section-tight text-center">
        <Link href="/contact" className="rounded-full bg-gradient-to-r from-emeraldSoft to-emeraldHot px-7 py-4 font-extrabold text-black shadow-glow">
          Start a Conversation
        </Link>
      </section>
    </main>
  );
}
