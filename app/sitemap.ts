import type { MetadataRoute } from "next";
import { languageAlternates, locales, siteUrl } from "@/components/site/seo";
import { allPages, pathsFor, type Resolved } from "@/components/content";

export const dynamic = "force-static";

// Every page in every language, each listing all its translations (hreflang) for search engines.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const home = Object.fromEntries(Object.entries(languageAlternates).map(([k, v]) => [k, `${siteUrl}${v}`]));
  const entries: MetadataRoute.Sitemap = locales.map((lang) => ({
    url: `${siteUrl}/${lang}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: lang === "tr" ? 1 : 0.9,
    alternates: { languages: home },
  }));
  const groups: Resolved[] = [
    { type: "index", kind: "sector" },
    { type: "index", kind: "guide" },
    ...allPages.map((page) => ({ type: "page", page }) as Resolved),
  ];
  for (const r of groups) {
    const paths = pathsFor(r);
    const languages = { ...Object.fromEntries(locales.map((l) => [l, `${siteUrl}${paths[l]}`])), "x-default": `${siteUrl}${paths.tr}` };
    for (const lang of locales)
      entries.push({
        url: `${siteUrl}${paths[lang]}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: r.type === "index" ? 0.8 : 0.7,
        alternates: { languages },
      });
  }
  return entries;
}
