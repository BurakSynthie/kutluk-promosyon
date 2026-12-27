import "server-only";
import type { Lang } from "@/components/i18n";
import { indexPath, pagePath, pagesOf, textOf } from "@/components/content";
import { calcText, site } from "@/components/text";
import { thumb } from "./img";

export type NavItem = { href: string; label: string; img?: string };
export type NavEntry = { id: string; label: string; href: string; items?: NavItem[]; all?: string };

/** The menu of one language. On inner pages section links lead back to the home page. */
export function navFor(lang: Lang, inner: boolean): NavEntry[] {
  const n = site[lang].nav;
  const at = (id: string) => (inner ? `/${lang}#${id}` : `#${id}`);
  const list = (kind: "offer" | "sector" | "guide"): NavItem[] =>
    pagesOf(lang, kind).map((p) => ({ href: pagePath(lang, p), label: kind === "guide" ? textOf(p, lang).title : textOf(p, lang).kicker, img: thumb(p.img) }));
  const offers = list("offer");
  // languages with few product pages get the two products themselves as well
  const products =
    offers.length > 4
      ? offers
      : [{ href: at("fiyatlar"), label: calcText[lang].tek, img: thumb("tek-kat-hero") }, { href: at("fiyatlar"), label: calcText[lang].sel, img: thumb("seluloz-hero") }, ...offers];
  return [
    { id: "products", label: n.products, href: at("urunler"), items: products },
    { id: "prices", label: n.prices, href: at("fiyatlar") },
    { id: "production", label: n.production, href: at("uretim") },
    { id: "sectors", label: n.sectors, href: indexPath(lang, "sector"), items: list("sector"), all: n.all },
    { id: "blog", label: n.blog, href: indexPath(lang, "guide"), items: list("guide"), all: n.all },
    { id: "contact", label: n.contact, href: at("iletisim") },
  ];
}
