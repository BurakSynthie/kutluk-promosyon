import type { Lang } from "@/components/i18n";
import { locales } from "@/components/site/seo";
import { sectors, sectorsIndex } from "./sectors";
import { guides, guidesIndex } from "./guides";
import type { ContentPage } from "./types";

export { sectors, guides, sectorsIndex, guidesIndex };
export type { ContentPage };

export const allPages: ContentPage[] = [...sectors, ...guides];

export type Resolved = { type: "page"; page: ContentPage } | { type: "index"; kind: "sector" | "guide" };

export function resolve(lang: Lang, slug: string): Resolved | null {
  if (sectorsIndex[lang].slug === slug) return { type: "index", kind: "sector" };
  if (guidesIndex[lang].slug === slug) return { type: "index", kind: "guide" };
  const page = allPages.find((p) => p.t[lang].slug === slug);
  return page ? { type: "page", page } : null;
}

export const pagePath = (lang: Lang, p: ContentPage) => `/${lang}/${p.t[lang].slug}`;
export const indexPath = (lang: Lang, kind: "sector" | "guide") => `/${lang}/${(kind === "sector" ? sectorsIndex : guidesIndex)[lang].slug}`;

/** path of the same content in every language */
export function pathsFor(r: Resolved): Record<Lang, string> {
  return Object.fromEntries(locales.map((l) => [l, r.type === "page" ? pagePath(l, r.page) : indexPath(l, r.kind)])) as Record<Lang, string>;
}

/** every slug for a language, for static generation */
export function slugsFor(lang: Lang) {
  return [sectorsIndex[lang].slug, guidesIndex[lang].slug, ...allPages.map((p) => p.t[lang].slug)];
}
