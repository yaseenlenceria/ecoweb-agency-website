import Link from "next/link";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="section-tight border-t border-white/10">
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <Link href="/" className="mb-5 flex items-center gap-3 font-extrabold">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-emeraldSoft/30 bg-emeraldSoft/10 text-emeraldSoft">E</span>
            <span>{site.name}</span>
          </Link>
          <p className="max-w-md text-sm leading-7 text-white/56">
            AI visibility, Shopify SEO and premium digital growth for sustainable brands and modern ecommerce businesses.
          </p>
        </div>
        <nav className="flex flex-wrap content-start justify-start gap-4 text-sm text-white/58 md:justify-end">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-emeraldSoft">
              {item.label}
            </Link>
          ))}
          <Link href="/website-development" className="hover:text-emeraldSoft">
            Development
          </Link>
        </nav>
      </div>
      <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/40">
        <p>© {new Date().getFullYear()} EcoWeb Agency. All rights reserved.</p>
        <p>{site.location} · Serving Europe, UK and USA</p>
      </div>
    </footer>
  );
}
