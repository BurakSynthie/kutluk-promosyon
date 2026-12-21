import type { MetadataRoute } from "next";
import { languageAlternates, locales, siteUrl } from "@/components/site/seo";

export const dynamic = "force-static";

// One entry per language, each listing all its translations (hreflang) for search engines.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(Object.entries(languageAlternates).map(([k, v]) => [k, `${siteUrl}${v}`]));
  return locales.map((lang) => ({
    url: `${siteUrl}/${lang}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: lang === "tr" ? 1 : 0.9,
    alternates: { languages },
  }));
}
