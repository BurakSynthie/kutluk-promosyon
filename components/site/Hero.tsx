"use client";

import { useRef } from "react";
import { dict, wa, type Lang } from "@/components/i18n";
import { home } from "./home";
import { scrollToId } from "./motion";
import { flick, TagView } from "./Tag";
import { loadLogo, LOGO_TYPES, useTag } from "./tag-store";
import { Arrow, WhatsApp } from "./icons";

const million: Record<Lang, string> = { tr: "3-4 Milyon", en: "3-4 Million", de: "3-4 Mio.", fr: "3-4 Millions", ar: "3-4 مليون" };
const provinces: Record<Lang, string> = { tr: "81 İl", en: "81 Cities", de: "81 Provinzen", fr: "81 Provinces", ar: "81 محافظة" };

/** Scent drifting off the tag: soft lines that draw themselves upward, over and over. */
function ScentLines() {
  const paths = [
    "M120 560 C 60 470, 180 420, 110 330 S 150 190, 90 90",
    "M200 600 C 150 500, 260 450, 200 350 S 250 200, 190 60",
    "M290 560 C 240 470, 350 430, 290 330 S 330 200, 280 100",
  ];
  return (
    <svg viewBox="0 0 400 640" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="scent" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#8f82ff" stopOpacity="0" />
          <stop offset=".45" stopColor="#8f82ff" stopOpacity=".55" />
          <stop offset="1" stopColor="#8f82ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke="url(#scent)"
          strokeWidth={1.5}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="0.35 0.65"
          className="scent-line"
          style={{ animationDelay: `${i * 1.3}s` }}
        />
      ))}
    </svg>
  );
}

/** Upload straight from the hero: the visitor's logo lands on the hanging tag. */
function TryLogo({ lang }: { lang: Lang }) {
  const h = home[lang];
  const { own, busy } = useTag();
  const input = useRef<HTMLInputElement>(null);
  return (
    <div data-rise="0.7" className="absolute inset-x-0 bottom-[4%] z-10 flex justify-center">
      <input
        ref={input}
        type="file"
        accept={LOGO_TYPES}
        className="hidden"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (f && (await loadLogo(f))) flick(60);
        }}
      />
      <button
        type="button"
        onClick={() => (own ? scrollToId("onizleme") : input.current?.click())}
        className="group flex h-12 items-center gap-2.5 whitespace-nowrap rounded-full bg-white ps-2 pe-5 text-[14px] font-semibold text-ink shadow-[0_18px_40px_-10px_rgba(0,0,0,.55)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-0.5 active:translate-y-0"
      >
        <span className={`flex h-8 w-8 items-center justify-center rounded-full bg-violet text-white ${busy ? "animate-pulse" : ""}`}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`transition-transform duration-500 ${own ? "rotate-180" : "group-hover:-translate-y-0.5"}`}>
            <path d="M12 19V5 M6 11l6-6 6 6" />
          </svg>
        </span>
        {own ? h.edit : h.try}
      </button>
    </div>
  );
}

export default function Hero({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const h = home[lang];
  const statValues = ["12+", million[lang], ({ en: "1,000", fr: "1 000", ar: "1000" } as Partial<Record<Lang, string>>)[lang] ?? "1.000", "12", provinces[lang]];
  const labels = [t.stats[0], t.stats[1], h.from1000, t.heroBusinessDay, t.stats[4]];

  return (
    <section id="home" className="relative overflow-hidden bg-ink text-white">
      {/* faint technical grid and a violet bloom behind the product */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage: "radial-gradient(ellipse 70% 60% at 70% 40%, #000 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 70% 40%, #000 20%, transparent 75%)",
        }}
        aria-hidden="true"
      />
      {/* brand gradient washing in from the top corner */}
      <div
        className="brand-bg pointer-events-none absolute inset-0 opacity-90"
        style={{ maskImage: "linear-gradient(170deg, #000 0%, rgba(0,0,0,.65) 35%, transparent 75%)", WebkitMaskImage: "linear-gradient(170deg, #000 0%, rgba(0,0,0,.65) 35%, transparent 75%)" }}
        aria-hidden="true"
      />

      <div className="wrap relative grid items-center gap-x-8 pb-10 pt-[84px] lg:min-h-[calc(100svh-118px)] lg:grid-cols-[1.12fr_.88fr] lg:pb-6">
        {/* the tag hangs from the top edge of the page; on phones it comes first */}
        <div className="relative mx-auto w-[220px] sm:w-[300px] lg:order-2 lg:w-[min(100%,calc((100svh-190px)*.8),520px)] lg:self-start">
          <div className="pointer-events-none absolute inset-[4%] rounded-full bg-[radial-gradient(closest-side,rgba(143,130,255,.55),rgba(60,9,255,.25)_55%,transparent)] blur-2xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -inset-x-[12%] -top-[6%] bottom-0 opacity-70">
            <ScentLines />
          </div>
          <div>
            <TagView lang={lang} slot="hero" label="Kutluk Promosyon" up={0.45} fade dark />
          </div>
          <TryLogo lang={lang} />
        </div>

        <div className="relative z-10 flex flex-col text-center lg:block lg:text-start short:pt-5">
          <p data-rise="0.1" className="label mb-6 hidden text-violet-hi lg:block short:hidden">{t.heroEyebrow}</p>
          <h1 data-split="now" className="display mt-6 text-[clamp(46px,min(7.6vw,11.8vh),124px)] lg:mt-0">
            {t.heroTitle1} <span className="text-violet-hi">{t.heroTitle2}</span>{t.heroTitle3.trim().length > 1 ? " " : ""}{t.heroTitle3}
          </h1>
          <p data-rise="0.35" className="order-last mx-auto mt-7 max-w-[500px] text-[16px] leading-relaxed text-mute-dark lg:mx-0 lg:mt-7 lg:text-[17px] short:mt-5">
            {t.heroText}
          </p>
          <p data-rise="0.45" className="mt-4 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 lg:mt-7 lg:justify-start short:mt-4">
            <span className="text-[20px] font-semibold text-white lg:text-[22px]">{h.price}</span>
            <span className="text-[14px] text-mute-dark">{h.priceNote}</span>
          </p>
          <div data-rise="0.55" className="mt-5 flex flex-col justify-center gap-3 sm:flex-row lg:mt-8 short:mt-5 lg:justify-start">
            <a href={wa(lang)} className="btn btn-white !min-h-[58px] !px-7">
              <WhatsApp />
              {t.heroWhatsapp}
            </a>
            <a
              href="#fiyatlar"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("fiyatlar");
              }}
              className="btn btn-ghost !min-h-[58px] !px-7 !shadow-[inset_0_0_0_1px_rgba(255,255,255,.35)]"
            >
              {t.heroPrices}
              <Arrow className="arrow" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-ink-line">
        <dl className="wrap grid grid-cols-2 text-center md:grid-cols-5">
          {statValues.map((v, i) => (
            <div
              key={i}
              className={`border-ink-line px-3 py-5 ${i % 2 === 0 && i !== 4 ? "border-e" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} md:border-e md:last:border-e-0 ${i === 4 ? "col-span-2 md:col-span-1" : ""}`}
            >
              <dt className="sr-only">{labels[i]}</dt>
              <dd className="m-0">
                <span data-count={i === 1 || i === 2 ? undefined : ""} className="display block text-[clamp(28px,2.9vw,42px)]">
                  {v}
                </span>
                <span className="mt-1.5 block text-[13px] text-mute-dark">{labels[i]}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

    </section>
  );
}
