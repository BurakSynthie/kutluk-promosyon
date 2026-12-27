import type { Metadata } from "next";
import { fontVars } from "@/app/fonts";
import { wa, type Lang } from "@/components/i18n";
import { WhatsApp } from "@/components/site/icons";
import Logo from "@/components/site/Logo";
import { defaultLocale, locales } from "@/components/site/seo";
import "./[lang]/globals.css";

export const metadata: Metadata = { title: "Sayfa bulunamadı | Kutluk Promosyon", description: "Aradığınız sayfa taşınmış veya kaldırılmış olabilir." };

const T: Record<Lang, { title: string; text: string; home: string; prices: string; ask: string }> = {
  tr: { title: "Bu sayfa burada değil.", text: "Adres değişmiş ya da yanlış yazılmış olabilir. Aradığınızı ana sayfada bulabilirsiniz.", home: "Ana sayfa", prices: "Fiyatlar", ask: "WhatsApp'tan sorun" },
  en: { title: "This page is not here.", text: "The address may have changed or been mistyped. You will find what you need on the home page.", home: "Home page", prices: "Prices", ask: "Ask on WhatsApp" },
  de: { title: "Diese Seite gibt es nicht.", text: "Die Adresse hat sich vielleicht geändert oder enthält einen Tippfehler. Auf der Startseite finden Sie alles.", home: "Startseite", prices: "Preise", ask: "Per WhatsApp fragen" },
  fr: { title: "Cette page n'existe pas.", text: "L'adresse a peut-être changé ou été mal saisie. Vous trouverez tout sur la page d'accueil.", home: "Accueil", prices: "Prix", ask: "Demander sur WhatsApp" },
  ar: { title: "هذه الصفحة غير موجودة.", text: "ربما تغيّر العنوان أو كُتب بشكل خاطئ. ستجد ما تبحث عنه في الصفحة الرئيسية.", home: "الصفحة الرئيسية", prices: "الأسعار", ask: "اسأل عبر واتساب" },
};

// The page is the same file for every address, so the language is read from the address itself; Turkish without scripts.
const PICK = `var m=location.pathname.match(/^\\/(${locales.join("|")})(\\/|$)/),l=m?m[1]:"tr",d=document.documentElement;d.lang=l;d.dir=l=="ar"?"rtl":"ltr";d.dataset.l=l`;
const CSS = locales.map((l) => (l === "tr" ? `[data-l]:not([data-l="tr"]) .l-tr` : `html:not([data-l="${l}"]) .l-${l}`)).join(",") + "{display:none}";

export default function NotFound() {
  return (
    <html lang="tr" className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PICK }} />
        <style dangerouslySetInnerHTML={{ __html: CSS }} />
      </head>
      <body>
        <main className="brand-bg flex min-h-svh flex-col text-white">
          <div className="wrap flex h-[84px] items-center">
            <a href={`/${defaultLocale}`} aria-label="Kutluk Promosyon">
              <Logo />
            </a>
          </div>
          <div className="wrap flex flex-1 items-center py-16">
            {locales.map((l) => (
              <div key={l} lang={l} className={`l-${l} max-w-[820px]`}>
                <p className="m-0 text-[17px] font-semibold text-violet-hi">404</p>
                <h1 className="display m-0 mt-4 text-[clamp(48px,8vw,120px)]">{T[l].title}</h1>
                <p className="m-0 mt-6 max-w-[480px] text-[18px] leading-relaxed text-white/80">{T[l].text}</p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <a href={`/${l}`} className="btn btn-white">
                    {T[l].home}
                  </a>
                  <a href={`/${l}#fiyatlar`} className="btn btn-ghost">
                    {T[l].prices}
                  </a>
                  <a href={wa(l, "waQuestion")} className="btn btn-ghost">
                    <WhatsApp />
                    {T[l].ask}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </main>
      </body>
    </html>
  );
}
