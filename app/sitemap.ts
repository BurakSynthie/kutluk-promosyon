import type { MetadataRoute } from "next";
import { everything, pathsFor, updatedOf } from "@/components/content";
import { alternatesOf, homePaths, homeUpdated, locales, siteUrl } from "@/components/site/seo";

export const dynamic = "force-static";

const HOME_PICTURES = ["img/paket-960.webp", "img/kartli-960.webp", "img/masa-1280.webp", "img/seluloz-hero-640.webp", "img/tek-kat-hero-640.webp", "img/depo-1280.webp"].map((x) => `${siteUrl}/${x}`);

/** Every page in every language it exists in, with its translations (hreflang), the day it last changed and its picture. */
export default function sitemap(): MetadataRoute.Sitemap {
  const out: MetadataRoute.Sitemap = locales.map((lang) => ({
    url: `${siteUrl}/${lang}`,
    lastModified: homeUpdated,
    alternates: { languages: alternatesOf(homePaths, siteUrl) },
    images: HOME_PICTURES,
  }));
  for (const r of everything()) {
    const paths = pathsFor(r);
    for (const lang of locales) {
      const path = paths[lang];
      if (!path) continue;
      out.push({
        url: siteUrl + path,
        lastModified: updatedOf(r, lang),
        alternates: { languages: alternatesOf(paths, siteUrl) },
        ...(r.type === "page" ? { images: [`${siteUrl}/img/og-${r.page.img}.jpg`] } : {}),
      });
    }
  }
  return out;
}
