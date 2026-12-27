import { Suspense } from "react";
import { notFound } from "next/navigation";
import { pageById, pagePath } from "@/components/content";
import About from "@/components/site/About";
import Band from "@/components/site/Band";
import ChatCta from "@/components/site/ChatCta";
import Configurator from "@/components/site/Configurator";
import Faq from "@/components/site/Faq";
import Head from "@/components/site/Head";
import Hero from "@/components/site/Hero";
import JsonLd from "@/components/site/JsonLd";
import LogoStudio from "@/components/site/LogoStudio";
import Reel from "@/components/site/Reel";
import Reviews from "@/components/site/Reviews";
import SectorList from "@/components/site/SectorList";
import { homeGraph } from "@/components/site/schema";
import { isLocale } from "@/components/site/seo";
import Shell from "@/components/site/Shell";
import Showcase from "@/components/site/Showcase";
import { TagTraveler } from "@/components/site/Tag";
import World from "@/components/site/World";
import { calcText, studioText, workshopScents } from "@/components/text";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = calcText[lang];
  const st = studioText[lang];
  const scents = pageById("scents");
  return (
    <Shell lang={lang}>
      <JsonLd graph={homeGraph(lang)} />
      <Hero lang={lang} />
      <Band lang={lang} />
      <section id="onizleme" data-own-buttons className="sheet bg-mist">
        <div className="wrap py-20 md:py-28 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14">
          <Head align="start" stack title={st.title} text={st.text} className="mb-6 lg:mb-9" />
          {/* each big part in a boundary of its own: the browser wakes them up one by one instead of all at once */}
          <Suspense>
            <LogoStudio lang={lang} t={st} />
          </Suspense>
        </div>
      </section>
      <section id="fiyatlar" data-own-buttons className="sheet bg-ink text-white">
        <span id="urunler" className="absolute top-0" aria-hidden="true" />
        <div className="wrap py-20 md:py-32">
          <Head align="start" dark title={c.title} text={c.text} className="mb-10 md:mb-16" />
          <Suspense>
            <Configurator lang={lang} t={c} workshop={lang === "tr" ? undefined : workshopScents} scentsHref={scents?.t[lang] && pagePath(lang, scents)} />
          </Suspense>
        </div>
      </section>
      <Suspense>
        <Showcase lang={lang} />
        <Reel lang={lang} />
        <SectorList lang={lang} />
      </Suspense>
      <Suspense>
        <Reviews lang={lang} />
        <World lang={lang} />
        <Faq lang={lang} />
        <ChatCta lang={lang} />
      </Suspense>
      <About lang={lang} />
      <TagTraveler lang={lang} />
    </Shell>
  );
}
