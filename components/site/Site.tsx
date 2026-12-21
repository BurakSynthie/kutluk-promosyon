"use client";

import type { Lang } from "@/components/i18n";
import SeoJsonLd from "@/components/SeoJsonLd";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import { Prices, Products, Sectors, Story } from "@/components/site/Products";
import Scents from "@/components/site/Scents";
import { Reel, Steps } from "@/components/site/Production";
import { About, Faq, Footer } from "@/components/site/Closing";
import { SmoothScroll, useSiteMotion } from "@/components/site/motion";
import World from "@/components/site/World";
import { ChatCta, WhatsAppFab } from "@/components/site/Chat";
import Intro from "@/components/site/Intro";
import Showcase from "@/components/site/Showcase";
import Reviews from "@/components/site/Reviews";

export default function Site({ lang }: { lang: Lang }) {

  useSiteMotion(lang);


  return (
    <main className="relative overflow-x-clip">
      <SeoJsonLd lang={lang} />
      <Intro />
      <SmoothScroll />
      <Header lang={lang} />
      <Hero lang={lang} />
      <Sectors lang={lang} />
      <Showcase lang={lang} />
      <Story lang={lang} />
      <Products lang={lang} />
      <Prices lang={lang} />
      <Scents lang={lang} />
      <Reel lang={lang} />
      <Steps lang={lang} />
      <World lang={lang} />
      <Reviews lang={lang} />
      <Faq lang={lang} />
      <ChatCta lang={lang} />
      <About lang={lang} />
      <Footer lang={lang} />

      <WhatsAppFab lang={lang} />
    </main>
  );
}
