import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { metadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const generateMetadata = (): Metadata =>
  metadata(
    "Contact EcoWeb Agency | Book a Strategy Call",
    "Contact EcoWeb Agency for AI visibility, Shopify SEO, sustainable web design, technical SEO and premium website development.",
    "/contact"
  );

export default function ContactPage() {
  return (
    <main>
      <section className="px-5 pb-20 pt-36 md:pt-44">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">Contact</p>
            <h1 className="page-title">Book a Strategy Call</h1>
            <p className="soft-text mt-7 text-xl leading-9">
              Tell us what you want to improve: AI visibility, Shopify SEO, technical SEO, sustainable design or premium website development.
            </p>
            <div className="mt-10 grid gap-3 text-white/68">
              <a className="text-emeraldSoft" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <span>{site.location}</span>
              <span>Serving clients across Europe, UK and USA</span>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
