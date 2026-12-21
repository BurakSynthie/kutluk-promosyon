"use client";

import { useEffect, useRef, useState } from "react";
import { dict, wa, type Lang } from "@/components/i18n";
import { scrollToId } from "./motion";
import { Arrow, WhatsApp } from "./icons";

const clips = ["tag-fahrzeug", "tag-stefano", "tag-truck"];

/** Real tags from the shop, swinging on their cords; the clips cross-fade one into the next. */
function HeroReel() {
  const [i, setI] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % clips.length), 4200);
    return () => clearInterval(id);
  }, []);
  // only the clip on screen decodes; the others rest (and all rest once the hero scrolls away)
  useEffect(() => {
    const vids = Array.from(box.current?.querySelectorAll("video") ?? []);
    let onScreen = true;
    const sync = () =>
      vids.forEach((v, n) => {
        if (onScreen && n === i) v.play().catch(() => {});
        else v.pause();
      });
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      sync();
    });
    if (box.current) io.observe(box.current);
    sync();
    return () => io.disconnect();
  }, [i]);
  return (
    <div ref={box} className="absolute inset-0 overflow-hidden bg-ink-2">
      {clips.map((c, n) => (
        <video
          key={c}
          src={`/videos/${c}.mp4`}
          poster={`/img/poster-${c}.webp`}
          muted
          loop
          playsInline
          preload={n === 0 ? "auto" : "metadata"}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] ${n === i ? "scale-100 opacity-100" : "scale-[1.08] opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/20" />
      <div className="absolute inset-x-5 bottom-5 flex items-center gap-2">
        {clips.map((c, n) => (
          <span key={c} className="h-[2px] flex-1 overflow-hidden bg-white/20">
            <span key={i} className={`block h-full bg-white ${n === i ? "hero-progress" : n < i ? "w-full" : "w-0"}`} />
          </span>
        ))}
      </div>
    </div>
  );
}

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

export default function Hero({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const statValues = ["12+", million[lang], "1.000+", "12", provinces[lang]];
  const labels = [t.stats[0], t.stats[1], t.stats[2], t.heroBusinessDay, t.stats[4]];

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

      <div className="wrap relative grid min-h-[100svh] items-center gap-6 pb-10 pt-28 lg:grid-cols-[1.15fr_.85fr] lg:pb-16">
        <div className="relative z-10 text-center lg:text-start">
          <p data-rise="0.1" className="label mb-8 inline-flex items-center gap-3 text-violet-hi">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-hi opacity-70 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-hi" />
            </span>
            {t.heroEyebrow}
          </p>
          <h1 data-split="now" className="display text-[clamp(56px,9.6vw,156px)]">
            {t.heroTitle1} <span className="text-violet-hi">{t.heroTitle2}</span> {t.heroTitle3}
          </h1>
          <p data-rise="0.5" className="mx-auto mt-8 max-w-[520px] text-[17px] leading-relaxed text-mute-dark lg:mx-0">
            {t.heroText}
          </p>
          <div data-rise="0.65" className="mt-10 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href={wa(lang)} className="btn btn-violet !min-h-[58px] !px-7">
              <WhatsApp />
              {t.heroWhatsapp}
            </a>
            <a
              href="#fiyatlar"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("fiyatlar");
              }}
              className="btn btn-ghost !min-h-[58px] !px-7"
            >
              {t.heroPrices}
              <Arrow className="arrow" />
            </a>
          </div>
        </div>

        <div data-rise="0.3" className="relative mx-auto aspect-[4/5] w-full max-w-[420px] sm:aspect-[9/14] lg:max-w-[460px]">
          {/* corner ticks frame the clip like a viewfinder */}
          <span className="pointer-events-none absolute -inset-3 z-10" aria-hidden="true">
            <span className="absolute start-0 top-0 h-6 w-6 border-s-2 border-t-2 border-violet-hi" />
            <span className="absolute end-0 top-0 h-6 w-6 border-e-2 border-t-2 border-violet-hi" />
            <span className="absolute bottom-0 start-0 h-6 w-6 border-b-2 border-s-2 border-violet-hi" />
            <span className="absolute bottom-0 end-0 h-6 w-6 border-b-2 border-e-2 border-violet-hi" />
          </span>
          <HeroReel />
          <div className="pointer-events-none absolute inset-0 z-10 opacity-80">
            <ScentLines />
          </div>
        </div>
      </div>

      <div className="relative border-t border-ink-line">
        <dl className="wrap grid grid-cols-2 text-center md:grid-cols-5">
          {statValues.map((v, i) => (
            <div
              key={i}
              className={`border-ink-line px-3 py-6 md:py-8 ${i % 2 === 0 && i !== 4 ? "border-e" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} md:border-e md:last:border-e-0 ${i === 4 ? "col-span-2 md:col-span-1" : ""}`}
            >
              <dt className="sr-only">{labels[i]}</dt>
              <dd className="m-0">
                <span data-count={i === 1 ? undefined : ""} className="display block text-[clamp(32px,3.4vw,50px)]">
                  {v}
                </span>
                <span className="mt-2 block text-[13px] text-mute-dark">{labels[i]}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

    </section>
  );
}
