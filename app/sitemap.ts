import { MetadataRoute } from "next";
import { blogPosts, pages, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/case-studies", "/about", "/contact", "/blog"];
  const serviceRoutes = Object.keys(pages).map((slug) => `/${slug}`);
  const blogRoutes = blogPosts.map((post) => `/blog/${post.slug}`);

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes].map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.75
  }));
}
