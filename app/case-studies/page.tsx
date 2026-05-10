import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { metadata } from "@/lib/seo";
import { caseStudies } from "@/lib/site";

export const generateMetadata = (): Metadata =>
  metadata(
    "Case Studies | AI Visibility, Shopify SEO and Digital Growth",
    "Premium case study examples from EcoWeb Agency covering ecommerce SEO, Shopify optimisation, AI visibility and conversion improvements.",
    "/case-studies"
  );

export default function CaseStudiesPage() {
  return (
    <main>
      <section className="px-5 pb-12 pt-36 md:pt-44">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow">Case Studies</p>
          <h1 className="page-title max-w-5xl">Growth work without fake numbers.</h1>
          <p className="soft-text mt-7 max-w-2xl text-xl leading-9">
            We use honest case study language. No invented revenue charts, fake awards or inflated metrics. Just clear strategic work connected to execution.
          </p>
        </div>
      </section>
      <section className="section grid gap-5 md:grid-cols-2">
        {caseStudies.map((study) => (
          <article key={study.title} className="glass premium-border overflow-hidden rounded-[2.2rem]">
            <div className="relative h-72">
              <Image src={study.image} alt={study.title} width={1200} height={800} className="h-full w-full object-cover opacity-70 saturate-75" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
            </div>
            <div className="p-8">
              <p className="text-sm font-black text-emeraldSoft">{study.metric}</p>
              <h2 className="mt-4 text-3xl font-black tracking-[-0.04em]">{study.title}</h2>
              <p className="soft-text mt-4 leading-8">{study.description}</p>
            </div>
          </article>
        ))}
      </section>
      <section className="section-tight text-center">
        <SectionHeading eyebrow="Next" title="Want work like this for your brand?" center />
        <Link href="/contact" className="rounded-full bg-gradient-to-r from-emeraldSoft to-emeraldHot px-7 py-4 font-extrabold text-black shadow-glow">
          Book a Strategy Call
        </Link>
      </section>
    </main>
  );
}
