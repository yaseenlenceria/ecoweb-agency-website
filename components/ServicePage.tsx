import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeading } from "@/components/SectionHeading";
import { faqSchema, serviceSchema } from "@/lib/seo";

type ServiceContent = {
  title: string;
  description: string;
  h1: string;
  label: string;
  image: string;
  cta: string;
  intro: string;
  sections: readonly { heading: string; body: string }[];
  faqs: readonly (readonly [string, string])[];
};

export function ServicePage({ content, path }: { content: ServiceContent; path: string }) {
  return (
    <main>
      <JsonLd data={serviceSchema(content.label, content.description, path)} />
      <JsonLd data={faqSchema(content.faqs)} />
      <section className="relative overflow-hidden px-5 pb-20 pt-36 md:pt-44">
        <div className="orb right-[12%] top-20 h-72 w-72 bg-emeraldHot/24" />
        <div className="mx-auto grid w-[min(100%,1200px)] gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow">{content.label}</p>
            <h1 className="page-title max-w-5xl">{content.h1}</h1>
            <p className="mt-7 max-w-2xl text-xl leading-9 text-white/72">{content.intro}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/contact" className="rounded-full bg-gradient-to-r from-emeraldSoft to-emeraldHot px-7 py-4 font-extrabold text-black shadow-glow">
                {content.cta}
              </Link>
              <Link href="/case-studies" className="rounded-full border border-white/14 bg-white/5 px-7 py-4 font-extrabold">
                View Case Studies
              </Link>
            </div>
          </div>
          <div className="premium-border relative overflow-hidden rounded-[2.4rem]">
            <Image src={content.image} alt={content.h1} width={1200} height={1000} className="h-[560px] w-full object-cover opacity-70 saturate-75" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(142,255,183,0.26),transparent_20rem),linear-gradient(180deg,rgba(2,6,4,0.05),rgba(2,6,4,0.85))]" />
          </div>
        </div>
      </section>

      <section className="section grid gap-4 lg:grid-cols-3">
        {content.sections.map((section, index) => (
          <article key={section.heading} className="glass card-hover rounded-[2rem] p-8">
            <span className="text-sm font-black text-emeraldSoft">0{index + 1}</span>
            <h2 className="mt-12 text-3xl font-black tracking-[-0.04em]">{section.heading}</h2>
            <p className="soft-text mt-5 leading-8">{section.body}</p>
          </article>
        ))}
      </section>

      <section className="section grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          eyebrow="Questions"
          title="Clear answers before we work together."
          copy="Search and AI visibility work should be understandable. These are the questions professional clients usually ask first."
        />
        <div className="grid gap-4">
          {content.faqs.map(([question, answer]) => (
            <article key={question} className="glass rounded-[1.6rem] p-6">
              <h2 className="text-xl font-black">{question}</h2>
              <p className="soft-text mt-3 leading-7">{answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="grid gap-10 rounded-[2.5rem] border border-white/10 bg-white/[0.025] p-6 md:p-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">Start here</p>
            <h2 className="section-title">Build a stronger digital growth system.</h2>
            <p className="soft-text mt-6 leading-8">
              Tell us where your website is now and what you want to improve. We will review the fit and respond with a practical next step.
            </p>
          </div>
          <ContactForm compact />
        </div>
      </section>
    </main>
  );
}
