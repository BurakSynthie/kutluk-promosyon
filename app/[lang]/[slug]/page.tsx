import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Lang } from "@/components/i18n";
import { guidesIndex, pathsFor, resolve, sectorsIndex, slugsFor } from "@/components/content";
import { isLocale, locales, ogLocale, siteUrl } from "@/components/site/seo";
import { ContentArticle, ContentIndex } from "@/components/site/ContentView";

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { lang: string } }) {
  return isLocale(params.lang) ? slugsFor(params.lang).map((slug) => ({ slug })) : [];
}

function find(lang: string, slug: string) {
  if (!isLocale(lang)) return null;
  const r = resolve(lang, decodeURIComponent(slug));
  return r ? { lang, r } : null;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const f = find(lang, slug);
  if (!f) return {};
  const paths = pathsFor(f.r);
  const text =
    f.r.type === "page"
      ? f.r.page.t[f.lang]
      : (f.r.kind === "sector" ? sectorsIndex : guidesIndex)[f.lang];
  const title = text.metaTitle;
  const description = text.metaDesc;
  const image = f.r.type === "page" ? f.r.page.img : "/og-kutluk.jpg";
  return {
    title,
    description,
    alternates: {
      canonical: paths[f.lang],
      languages: { ...Object.fromEntries(locales.map((l) => [l, paths[l]])), "x-default": paths.tr },
    },
    openGraph: {
      title: `${title} | Kutluk Promosyon`,
      description,
      url: `${siteUrl}${paths[f.lang]}`,
      siteName: "Kutluk Promosyon",
      locale: ogLocale[f.lang],
      type: f.r.type === "page" && f.r.page.kind === "guide" ? "article" : "website",
      images: [{ url: image }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

function jsonLd(lang: Lang, r: NonNullable<ReturnType<typeof resolve>>) {
  const paths = pathsFor(r);
  const url = `${siteUrl}${paths[lang]}`;
  const home = { tr: "Ana sayfa", en: "Home", de: "Startseite", fr: "Accueil", ar: "الرئيسية" }[lang];
  const idx = (r.type === "page" ? r.page.kind : r.kind) === "sector" ? sectorsIndex[lang] : guidesIndex[lang];
  const crumbs: [string, string][] = [[home, `${siteUrl}/${lang}`], [idx.title, `${siteUrl}/${lang}/${idx.slug}`]];
  const out: object[] = [];
  if (r.type === "page") {
    const t = r.page.t[lang];
    crumbs.push([t.title, url]);
    out.push({
      "@context": "https://schema.org",
      "@type": r.page.kind === "guide" ? "Article" : "WebPage",
      headline: t.title,
      name: t.title,
      description: t.metaDesc,
      url,
      inLanguage: lang,
      image: `${siteUrl}${r.page.img}`,
      publisher: { "@id": "https://kutlukpromosyon.com/#organization", "@type": "Organization", name: "Kutluk Promosyon" },
      ...(r.page.kind === "guide" ? { author: { "@type": "Organization", name: "Kutluk Promosyon" } } : {}),
    });
    out.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: t.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    });
  }
  out.push({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
  });
  return out;
}

export default async function Page({ params }: PageProps<"/[lang]/[slug]">) {
  const { lang, slug } = await params;
  const f = find(lang, slug);
  if (!f) notFound();
  const paths = pathsFor(f.r);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(f.lang, f.r)).replace(/</g, "\\u003c") }} />
      {f.r.type === "page" ? (
        <ContentArticle lang={f.lang} page={f.r.page} paths={paths} />
      ) : (
        <ContentIndex lang={f.lang} kind={f.r.kind} paths={paths} />
      )}
    </>
  );
}
