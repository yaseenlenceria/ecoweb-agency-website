import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { organizationSchema } from "@/lib/seo";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "EcoWeb Agency | AI Visibility, Shopify SEO & Sustainable Web Design",
    template: "%s | EcoWeb Agency"
  },
  description: site.description,
  metadataBase: new URL(site.url),
  alternates: { canonical: site.url },
  openGraph: {
    title: "EcoWeb Agency | AI Visibility, Shopify SEO & Sustainable Web Design",
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <div className="noise" />
        <JsonLd data={organizationSchema()} />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
