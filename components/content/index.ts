import "server-only";
import type { Lang } from "@/components/i18n";
import { locales } from "@/components/site/seo";
import { guides, guidesIndex } from "./guides";
import { legal } from "./legal";
import { offers } from "./offers";
import { sectors, sectorsIndex } from "./sectors";
import type { ContentPage, Kind, PageText } from "./types";

export { guidesIndex, sectorsIndex };
export type { ContentPage, Kind };

const all: ContentPage[] = [...offers, ...sectors, ...guides];

/** pages of one kind that exist in this language */
export const pagesOf = (lang: Lang, kind: Kind) => all.filter((p) => p.kind === kind && p.t[lang]);
export const pageById = (id: string) => all.find((p) => p.id === id);
/** the page's text; only call it for languages the page has */
export const textOf = (p: ContentPage, lang: Lang) => p.t[lang] as PageText;

export type Resolved = { type: "page"; page: ContentPage } | { type: "index"; kind: "sector" | "guide" } | { type: "legal" };

export function resolve(lang: Lang, slug: string): Resolved | null {
  if (sectorsIndex[lang].slug === slug) return { type: "index", kind: "sector" };
  if (guidesIndex[lang].slug === slug) return { type: "index", kind: "guide" };
  if (legal[lang].slug === slug) return { type: "legal" };
  const page = all.find((p) => p.t[lang]?.slug === slug);
  return page ? { type: "page", page } : null;
}

export const pagePath = (lang: Lang, p: ContentPage) => `/${lang}/${textOf(p, lang).slug}`;
export const indexPath = (lang: Lang, kind: "sector" | "guide") => `/${lang}/${(kind === "sector" ? sectorsIndex : guidesIndex)[lang].slug}`;
export const legalPath = (lang: Lang) => `/${lang}/${legal[lang].slug}`;

/** address of the same content in every language it exists in */
export function pathsFor(r: Resolved): Partial<Record<Lang, string>> {
  const out: Partial<Record<Lang, string>> = {};
  for (const l of locales) {
    if (r.type === "legal") out[l] = legalPath(l);
    else if (r.type === "index") out[l] = indexPath(l, r.kind);
    else if (r.page.t[l]) out[l] = pagePath(l, r.page);
  }
  return out;
}

/** day of the last real change, for the sitemap */
export function updatedOf(r: Resolved, lang: Lang) {
  if (r.type === "legal") return legal[lang].updated;
  if (r.type === "page") return r.page.updated;
  return pagesOf(lang, r.kind).reduce((d, p) => (p.updated > d ? p.updated : d), "");
}

/** all pages besides the home page */
export const everything = (): Resolved[] => [{ type: "index", kind: "sector" }, { type: "index", kind: "guide" }, ...all.map((page) => ({ type: "page", page }) as Resolved), { type: "legal" }];

/** every address part of a language, for static generation */
export const slugsFor = (lang: Lang) => [sectorsIndex[lang].slug, guidesIndex[lang].slug, legal[lang].slug, ...all.flatMap((p) => p.t[lang]?.slug ?? [])];
