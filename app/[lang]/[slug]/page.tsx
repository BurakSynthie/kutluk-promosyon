import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { guidesIndex, pathsFor, resolve, sectorsIndex, slugsFor, textOf, updatedOf } from "@/components/content";
import { legal } from "@/components/content/legal";
import { ArticleView, IndexView, LegalView } from "@/components/site/Article";
import JsonLd from "@/components/site/JsonLd";
import { pageGraph } from "@/components/site/schema";
import { alternatesOf, brand, isLocale, ogLocale, withBrand } from "@/components/site/seo";
import Shell from "@/components/site/Shell";

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { lang: string } }) {
  return isLocale(params.lang) ? slugsFor(params.lang).map((slug) => ({ slug })) : [];
}

function find(lang: string, slug: string) {
  if (!isLocale(lang)) return null;
  const r = resolve(lang, decodeURIComponent(slug));
  return r && { lang, r };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const f = find(lang, slug);
  if (!f) return {};
  const { r } = f;
  const paths = pathsFor(r);
  const text = r.type === "page" ? textOf(r.page, f.lang) : r.type === "legal" ? legal[f.lang] : (r.kind === "sector" ? sectorsIndex : guidesIndex)[f.lang];
  const title = withBrand(text.metaTitle);
  const guide = r.type === "page" && r.page.kind === "guide";
  return {
    title,
    description: text.metaDesc,
    alternates: { canonical: paths[f.lang], languages: alternatesOf(paths) },
    openGraph: {
      title: text.metaTitle,
      description: text.metaDesc,
      url: paths[f.lang],
      siteName: brand,
      locale: ogLocale[f.lang],
      ...(guide ? { type: "article" as const, modifiedTime: updatedOf(r, f.lang) } : { type: "website" as const }),
      images: [{ url: r.type === "page" ? `/img/og-${r.page.img}.jpg` : `/og-${f.lang}.jpg`, width: 1200, height: 630, alt: text.title }],
    },
  };
}

export default async function Page({ params }: PageProps<"/[lang]/[slug]">) {
  const { lang, slug } = await params;
  const f = find(lang, slug);
  if (!f) notFound();
  const { r } = f;
  return (
    <Shell lang={f.lang} paths={pathsFor(r)}>
      <JsonLd graph={pageGraph(f.lang, r)} />
      {r.type === "page" && <ArticleView lang={f.lang} page={r.page} />}
      {r.type === "index" && <IndexView lang={f.lang} kind={r.kind} />}
      {r.type === "legal" && <LegalView lang={f.lang} />}
    </Shell>
  );
}
