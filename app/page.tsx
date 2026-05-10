import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { FadeIn, Float } from "@/components/Motion";
import { SectionHeading } from "@/components/SectionHeading";
import { caseStudies, images, services } from "@/lib/site";

const badges = ["AI Visibility", "Shopify Growth", "Technical SEO", "UX Score", "Organic Growth", "LLM Optimised"];
const trust = ["Sustainable brands", "Shopify ecommerce", "AI search readiness", "Technical SEO", "Premium web design"];

export default function Home() {
  return (
    <main>
      <section className="relative min-h-screen overflow-hidden px-5 pb-16 pt-32 md:pt-40">
        <div className="orb right-[8%] top-24 h-72 w-72 bg-emeraldHot/30" />
        <div className="orb bottom-20 left-[8%] h-80 w-80 bg-tealSoft/12" />
        <div className="mx-auto grid w-[min(100%,1240px)] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow">AI era growth agency</p>
            <h1 className="hero-title max-w-5xl text-white">
              Get Found on Google, ChatGPT and AI Search
            </h1>
            <p className="mt-8 max-w-2xl text-xl leading-9 text-white/72">
              EcoWeb Agency helps sustainable brands, Shopify stores and modern businesses grow through SEO, AI visibility, LLM optimisation,
              website development and conversion focused digital strategy.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/contact" className="rounded-full bg-gradient-to-r from-emeraldSoft to-emeraldHot px-7 py-4 font-extrabold text-black shadow-glow">
                Book a Strategy Call
              </Link>
              <Link href="#services" className="rounded-full border border-white/14 bg-white/5 px-7 py-4 font-extrabold text-white hover:border-emeraldSoft/50">
                Explore Services
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {trust.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/62">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative min-h-[620px]">
            <Float className="absolute right-2 top-6 z-10 w-52 rounded-3xl glass p-4" delay={0.2}>
              <p className="text-xs uppercase tracking-[0.2em] text-emeraldSoft">AI surface</p>
              <p className="mt-3 text-3xl font-black">+LLM</p>
              <p className="soft-text mt-2 text-sm">Structured brand signals for modern search discovery.</p>
            </Float>
            <Float className="absolute bottom-20 left-0 z-10 w-56 rounded-3xl glass p-4" delay={1.1}>
              <p className="text-xs uppercase tracking-[0.2em] text-emeraldSoft">Organic growth</p>
              <div className="mt-4 h-24 rounded-2xl bg-[linear-gradient(135deg,rgba(142,255,183,0.25),rgba(112,244,229,0.04))]" />
            </Float>
            <div className="premium-border relative overflow-hidden rounded-[2.6rem]">
              <Image priority src={images.ai} alt="AI visibility and technology strategy interface" width={1200} height={1400} className="h-[620px] w-full object-cover opacity-78 saturate-75" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(142,255,183,0.25),transparent_20rem),linear-gradient(180deg,rgba(2,6,4,0.05),rgba(2,6,4,0.88))]" />
              <div className="absolute bottom-6 left-6 right-6 grid gap-3 sm:grid-cols-2">
                {badges.map((badge) => (
                  <span key={badge} className="rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-sm font-bold text-white/82 backdrop-blur-xl">
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <SectionHeading
          eyebrow="Services"
          title="Building a Better Digital Presence"
          copy="A premium growth system for brands that need stronger visibility, better technical foundations and a website experience that feels credible from the first click."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <FadeIn key={service.title} delay={index * 0.03}>
              <Link href={service.href} className="glass card-hover group block min-h-[280px] rounded-[2rem] p-7">
                <p className="text-sm font-extrabold text-emeraldSoft">{service.kicker}</p>
                <h3 className="mt-8 text-2xl font-black tracking-[-0.03em]">{service.title}</h3>
                <p className="soft-text mt-4 leading-7">{service.description}</p>
                <span className="mt-8 inline-flex text-sm font-bold text-white/60 group-hover:text-emeraldSoft">Explore service</span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="section grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <FadeIn>
          <p className="eyebrow">Why EcoWeb</p>
          <h2 className="section-title">Sustainable growth needs more than rankings.</h2>
        </FadeIn>
        <FadeIn className="glass premium-border rounded-[2rem] p-8 md:p-10">
          <p className="text-xl leading-9 text-white/78">
            We combine sustainable growth strategy, modern search visibility, AI readiness, clean digital experiences and technical execution.
            The result is a stronger system for being discovered, trusted and chosen.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {["Sustainable growth", "Long term strategy", "Modern search visibility", "AI readiness", "Clean digital experiences", "Conversion clarity"].map((item) => (
              <span key={item} className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white/78">
                {item}
              </span>
            ))}
          </div>
        </FadeIn>
      </section>

      <section className="section grid gap-5 lg:grid-cols-3">
        <div className="glass premium-border rounded-[2rem] p-8 lg:col-span-2">
          <p className="eyebrow">AI Visibility</p>
          <h2 className="section-title max-w-3xl">How to get found on AI starts with being understood.</h2>
          <p className="soft-text mt-6 max-w-3xl text-lg leading-8">
            We structure your website, brand language, schema and content so AI systems can identify what your business does, who it serves and why it should be trusted.
          </p>
          <Link href="/ai-visibility" className="mt-8 inline-flex rounded-full bg-white px-6 py-3 font-extrabold text-black">
            Learn AI visibility
          </Link>
        </div>
        <div className="relative overflow-hidden rounded-[2rem]">
          <Image src={images.analytics} alt="Analytics dashboard for AI visibility and SEO growth" width={900} height={1100} className="h-full min-h-[440px] w-full object-cover opacity-75 saturate-75" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
        </div>
      </section>

      <section className="section">
        <SectionHeading eyebrow="Case Studies" title="Strategy connected with execution." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {caseStudies.map((item) => (
            <Link href="/case-studies" key={item.title} className="group relative min-h-[430px] overflow-hidden rounded-[2rem] border border-white/10">
              <Image src={item.image} alt={item.title} width={900} height={1200} className="h-full w-full object-cover opacity-60 saturate-75 transition duration-300 group-hover:scale-105 group-hover:opacity-75" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-sm font-bold text-emeraldSoft">{item.metric}</p>
                <h3 className="mt-3 text-2xl font-black">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/68">{item.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeading eyebrow="Process" title="A calm, senior process for serious brands." />
        <div className="grid gap-4 md:grid-cols-4">
          {["Audit signals", "Build roadmap", "Implement cleanly", "Measure growth"].map((step, index) => (
            <div key={step} className="glass rounded-[2rem] p-7">
              <span className="text-sm font-black text-emeraldSoft">0{index + 1}</span>
              <h3 className="mt-12 text-2xl font-black">{step}</h3>
              <p className="soft-text mt-4 leading-7">
                {index === 0 && "Review SEO, AI readiness, Shopify, content, analytics and technical growth blockers."}
                {index === 1 && "Create a clear plan around visibility, trust, conversion and implementation priority."}
                {index === 2 && "Improve pages, structure, UX, schema, speed, content and measurement foundations."}
                {index === 3 && "Track what matters and keep improving the signals that support long term growth."}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeading eyebrow="Team" title="A focused senior team around your growth system." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {["Strategy Lead", "AI SEO Specialist", "Shopify Developer", "UX Designer", "Content Strategist", "Client Success"].map((role) => (
            <div key={role} className="glass card-hover rounded-[2rem] p-5">
              <span className="grid h-16 w-16 place-items-center rounded-full border border-emeraldSoft/20 bg-emeraldSoft/10 font-black text-emeraldSoft">
                {role.split(" ").map((word) => word[0]).join("").slice(0, 2)}
              </span>
              <p className="mt-10 font-extrabold">{role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="premium-border relative overflow-hidden rounded-[2.6rem] bg-[radial-gradient(circle_at_50%_0%,rgba(142,255,183,0.25),transparent_28rem),linear-gradient(180deg,rgba(12,55,35,0.82),rgba(2,6,4,0.94))] p-8 text-center md:p-16">
          <p className="eyebrow">Future proof growth</p>
          <h2 className="section-title mx-auto max-w-4xl">Ready to Build a Future-Proof Brand?</h2>
          <p className="soft-text mx-auto mt-6 max-w-2xl text-lg leading-8">Let’s create a stronger digital presence through SEO, Shopify and AI visibility.</p>
          <div className="mx-auto mt-10 max-w-3xl text-left">
            <ContactForm compact />
          </div>
        </div>
      </section>
    </main>
  );
}
