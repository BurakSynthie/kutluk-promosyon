"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustMarquee from "@/components/TrustMarquee";
import ScrollStory from "@/components/ScrollStory";
import Products from "@/components/Products";
import Scents from "@/components/Scents";
import Production from "@/components/Production";
import Questions from "@/components/Questions";
import AboutContact from "@/components/AboutContact";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import MobileMenu from "@/components/MobileMenu";
import ScrollToTop from "@/components/ScrollToTop";
import SiteEffects from "@/components/SiteEffects";
import PremiumInteractions from "@/components/PremiumInteractions";
import SectionNavigator from "@/components/SectionNavigator";
import LoadingScreen from "@/components/LoadingScreen";
import SeoJsonLd from "@/components/SeoJsonLd";
import type { Lang } from "@/components/i18n";

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("tr");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const dark = theme === "dark";

  return (
    <main
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={`relative min-h-screen overflow-x-hidden transition-colors duration-500 ${
        dark ? "bg-[#070907] text-white" : "bg-[#fbfcf7] text-[#080b08]"
      }`}
    >
      <SeoJsonLd />
      <LoadingScreen />
      <SiteEffects theme={theme} />
      <PremiumInteractions />
      <SectionNavigator lang={lang} theme={theme} />

      <Navbar
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        onMenuOpen={() => setMenuOpen(true)}
      />

      <Hero lang={lang} theme={theme} />
      <TrustMarquee lang={lang} theme={theme} />
      <ScrollStory lang={lang} theme={theme} />
      <Products lang={lang} theme={theme} />
      <Scents lang={lang} theme={theme} />
      <Production lang={lang} theme={theme} />
      <Questions lang={lang} theme={theme} />
      <AboutContact lang={lang} theme={theme} />
      <Footer lang={lang} theme={theme} />

      <MobileBottomBar
        lang={lang}
        theme={theme}
        onMenuOpen={() => setMenuOpen(true)}
      />

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
      />

      <ScrollToTop theme={theme} />
    </main>
  );
}
