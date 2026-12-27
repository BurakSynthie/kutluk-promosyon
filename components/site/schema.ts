import "server-only";
import type { Lang } from "@/components/i18n";
import { guidesIndex, legalPath, pathsFor, sectorsIndex, textOf, updatedOf, type Resolved } from "@/components/content";
import { legal } from "@/components/content/legal";
import { calcText, site } from "@/components/text";
import { base, company, instagram, mail } from "./data";
import type { PicName } from "./pics";
import { brand, seo, siteUrl } from "./seo";

const ORG = `${siteUrl}/#business`;
const SITE = `${siteUrl}/#website`;
const pic = (name: PicName) => `${siteUrl}/img/og-${name}.jpg`;

const business = (lang: Lang) => ({
  "@type": "LocalBusiness",
  "@id": ORG,
  name: brand,
  legalName: company,
  description: site[lang].footer.about,
  url: siteUrl,
  logo: `${siteUrl}/apple-touch-icon.png`,
  image: [`${siteUrl}/og-${lang}.jpg`, pic("depo")],
  telephone: "+90 531 723 48 01",
  email: mail,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Maltepe, Davutpaşa Cd. Güven İş Merkezi No:83 C Blok No:251",
    addressLocality: "Zeytinburnu",
    addressRegion: "İstanbul",
    postalCode: "34010",
    addressCountry: "TR",
  },
  areaServed: [{ "@type": "Country", name: "Türkiye" }, "Worldwide"],
  currenciesAccepted: "TRY",
  sameAs: [`https://www.instagram.com/${instagram}`],
  contactPoint: { "@type": "ContactPoint", telephone: "+90 531 723 48 01", contactType: "sales", availableLanguage: ["tr", "en", "de", "fr", "ar"] },
});

const website = { "@type": "WebSite", "@id": SITE, name: brand, url: siteUrl, publisher: { "@id": ORG }, inLanguage: ["tr", "en", "de", "fr", "ar"] };

/** Single Layer or Cellulose, with the price of 1,000 pieces */
function product(lang: Lang, id: "tek" | "sel", url: string) {
  const c = calcText[lang];
  const name = id === "tek" ? c.tek : c.sel;
  return {
    "@type": "Product",
    "@id": `${siteUrl}/#${id}`,
    name: `${name}, ${site[lang].h1}`,
    description: `${id === "tek" ? c.tekDesc : c.selDesc} ${id === "tek" ? c.tekDays : c.selDays}. ${c.size}: ${c.sizeText}.`,
    image: pic(id === "tek" ? "tek-kat-hero" : "seluloz-hero"),
    brand: { "@type": "Brand", name: brand },
    manufacturer: { "@id": ORG },
    category: "Car air fresheners",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "TRY",
      lowPrice: base[id][0],
      highPrice: base[id][2],
      offerCount: 3,
      availability: "https://schema.org/MadeToOrder",
      url,
      seller: { "@id": ORG },
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: base[id][0],
        priceCurrency: "TRY",
        valueAddedTaxIncluded: false,
        referenceQuantity: { "@type": "QuantitativeValue", value: 1000, unitCode: "C62" },
      },
    },
  };
}

const faq = (items: [string, string][], url: string) => ({
  "@type": "FAQPage",
  "@id": `${url}#faq`,
  mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

export function homeGraph(lang: Lang): object[] {
  const url = `${siteUrl}/${lang}`;
  return [
    business(lang),
    website,
    { "@type": "WebPage", "@id": url, url, name: seo[lang].title, description: seo[lang].description, inLanguage: lang, isPartOf: { "@id": SITE }, about: { "@id": ORG }, primaryImageOfPage: `${siteUrl}/og-${lang}.jpg` },
    product(lang, "tek", `${url}#fiyatlar`),
    product(lang, "sel", `${url}#fiyatlar`),
    faq(site[lang].faq.items, url),
  ];
}

export function pageGraph(lang: Lang, r: Resolved): object[] {
  const path = pathsFor(r)[lang]!;
  const url = `${siteUrl}${path}`;
  const updated = updatedOf(r, lang);
  const n = site[lang].nav;
  const crumbs: [string, string][] = [[n.home, `${siteUrl}/${lang}`]];
  const out: object[] = [business(lang), website];

  if (r.type === "legal") crumbs.push([legal[lang].title, `${siteUrl}${legalPath(lang)}`]);
  if (r.type === "index") crumbs.push([(r.kind === "sector" ? sectorsIndex : guidesIndex)[lang].title, url]);
  if (r.type === "page") {
    const { page } = r;
    const t = textOf(page, lang);
    if (page.kind === "sector") crumbs.push([n.sectors, `${siteUrl}/${lang}/${sectorsIndex[lang].slug}`]);
    if (page.kind === "guide") crumbs.push([n.blog, `${siteUrl}/${lang}/${guidesIndex[lang].slug}`]);
    crumbs.push([t.kicker, url]);
    const about = { inLanguage: lang, image: pic(page.img), dateModified: updated, isPartOf: { "@id": SITE }, publisher: { "@id": ORG } };
    if (page.kind === "guide") out.push({ "@type": "Article", "@id": url, headline: t.title, description: t.metaDesc, url, datePublished: page.published ?? updated, author: { "@id": ORG }, mainEntityOfPage: url, ...about });
    else out.push({ "@type": "WebPage", "@id": url, name: t.metaTitle, description: t.metaDesc, url, ...about });
    if (page.kind === "offer") {
      if (page.pick !== "sel") out.push(product(lang, "tek", url));
      if (page.pick !== "tek") out.push(product(lang, "sel", url));
    }
    if (page.film)
      out.push({
        "@type": "VideoObject",
        name: `${t.title}: ${site[lang].reel.steps[4][0]}`,
        description: site[lang].reel.text,
        thumbnailUrl: [`${siteUrl}/img/poster-bant-1280.webp`],
        contentUrl: `${siteUrl}/videos/bant.mp4`,
        uploadDate: "2026-12-28T09:00:00+03:00",
        publisher: { "@id": ORG },
      });
    if (t.faq.length) out.push(faq(t.faq, url));
  }
  out.push({ "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) });
  return out;
}
