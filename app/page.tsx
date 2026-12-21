"use client";

import { useEffect, useState } from "react";
import { dict, wa, type Lang } from "@/components/i18n";
import SeoJsonLd from "@/components/SeoJsonLd";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import { Prices, Products, Sectors, Story } from "@/components/site/Products";
import Scents from "@/components/site/Scents";
import { Reel, Steps } from "@/components/site/Production";
import { About, Faq, Footer } from "@/components/site/Closing";
import { SmoothScroll, useSiteMotion } from "@/components/site/motion";
import { WhatsApp } from "@/components/site/icons";

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("tr");
  const [showBar, setShowBar] = useState(false);
  const t = dict[lang];

  useSiteMotion(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  useEffect(() => {
    const on = () => setShowBar(window.scrollY > window.innerHeight * 0.8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <main dir={lang === "ar" ? "rtl" : "ltr"} className="relative overflow-x-clip">
      <SeoJsonLd />
      <SmoothScroll />
      <Header lang={lang} setLang={setLang} />
      <Hero lang={lang} />
      <Sectors lang={lang} />
      <Story lang={lang} />
      <Products lang={lang} />
      <Prices lang={lang} />
      <Scents lang={lang} />
      <Reel lang={lang} />
      <Steps lang={lang} />
      <Faq lang={lang} />
      <About lang={lang} />
      <Footer lang={lang} />

      {/* Mobile: WhatsApp always one tap away once past the hero */}
      <a
        href={wa(lang)}
        className={`btn btn-violet fixed inset-x-4 bottom-4 z-30 shadow-[0_12px_40px_rgba(11,10,15,.35)] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] md:hidden ${
          showBar ? "translate-y-0" : "translate-y-[150%]"
        }`}
        tabIndex={showBar ? 0 : -1}
      >
        <WhatsApp />
        {t.heroWhatsapp}
      </a>
    </main>
  );
}
