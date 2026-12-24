"use client";

import type { Lang } from "@/components/i18n";
import SeoJsonLd from "@/components/SeoJsonLd";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import { Sectors } from "@/components/site/Products";
import LogoStudio from "@/components/site/LogoStudio";
import Configurator from "@/components/site/Configurator";
import { Reel } from "@/components/site/Production";
import { About, Faq, Footer } from "@/components/site/Closing";
import { SmoothScroll, useSiteMotion } from "@/components/site/motion";
import World from "@/components/site/World";
import { BackToTop, ChatCta, WhatsAppFab } from "@/components/site/Chat";
import Showcase from "@/components/site/Showcase";
import SectorList from "@/components/site/SectorList";
import { TagTraveler } from "@/components/site/Tag";
import Reviews from "@/components/site/Reviews";

export default function Site({ lang }: { lang: Lang }) {

  useSiteMotion(lang);


  return (
    <main className="relative overflow-x-clip">
      <SeoJsonLd lang={lang} />
      <SmoothScroll />
      <Header lang={lang} />
      <Hero lang={lang} />
      <Sectors lang={lang} />
      <LogoStudio lang={lang} />
      <Showcase lang={lang} />
      <Configurator lang={lang} />
      <SectorList lang={lang} />
      <Reel lang={lang} />
      <Reviews lang={lang} />
      <World lang={lang} />
      <Faq lang={lang} />
      <ChatCta lang={lang} />
      <About lang={lang} />
      <Footer lang={lang} />

      <TagTraveler lang={lang} />
      <BackToTop lang={lang} />
      <WhatsAppFab lang={lang} />
    </main>
  );
}
