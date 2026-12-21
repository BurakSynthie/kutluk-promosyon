"use client";

import { useEffect, useRef } from "react";
import { dict, wa, type Lang } from "@/components/i18n";
import { ui } from "./ui";
import { gsap, scrollToId } from "./motion";
import { Arrow, ArrowDown, WhatsApp } from "./icons";

const million: Record<Lang, string> = { tr: "3-4 Milyon", en: "3-4 Million", de: "3-4 Mio.", fr: "3-4 Millions", ar: "3-4 مليون" };
const provinces: Record<Lang, string> = { tr: "81 İl", en: "81 Cities", de: "81 Provinzen", fr: "81 Provinces", ar: "81 محافظة" };

export default function Hero({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const u = ui[lang];
  const stage = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLDivElement>(null);

  // Product swings gently on its cord, follows the pointer a little, and drifts on scroll.
  useEffect(() => {
    const el = tag.current;
    const box = stage.current;
    if (!el || !box || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { yPercent: 18, rotate: -14, opacity: 0 }, { yPercent: 0, rotate: 0, opacity: 1, duration: 1.8, ease: "elastic.out(1, 0.55)", delay: 0.3 });
      gsap.to(el, { rotate: 2.5, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2 });
      gsap.to(el, {
        yPercent: 22,
        rotate: -6,
        ease: "none",
        scrollTrigger: { trigger: box, start: "top top", end: "bottom top", scrub: true },
      });
    });
    const rx = gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" });
    const onMove = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      rx(((e.clientX - r.left) / r.width - 0.5) * 30);
    };
    box.addEventListener("pointermove", onMove);
    return () => {
      box.removeEventListener("pointermove", onMove);
      ctx.revert();
    };
  }, []);

  const statValues = ["12+", million[lang], "1.000+", "12", provinces[lang]];
  const labels = [t.stats[0], t.stats[1], t.stats[2], t.heroBusinessDay, t.stats[4]];

  return (
    <section id="home" className="relative overflow-hidden bg-ink text-white">
      <div className="wrap grid min-h-[100svh] items-end gap-10 pb-14 pt-32 lg:grid-cols-[1.25fr_.75fr] lg:pb-20">
        <div className="relative z-10">
          <p data-rise="0.1" className="label mb-8 flex items-center gap-3 text-violet-hi">
            <span className="inline-block h-px w-8 bg-violet-hi" aria-hidden="true" />
            {t.heroEyebrow}
          </p>
          <h1 data-split="now" className="display text-[clamp(60px,10.5vw,168px)]">
            {t.heroTitle1} <span className="text-violet-hi">{t.heroTitle2}</span> {t.heroTitle3}
          </h1>
          <div className="mt-10 grid max-w-[640px] gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
            <p data-rise="0.5" className="text-[17px] leading-relaxed text-mute-dark">
              {t.heroText}
            </p>
          </div>
          <div data-rise="0.65" className="mt-10 flex flex-wrap gap-3">
            <a href={wa(lang)} className="btn btn-violet">
              <WhatsApp />
              {t.heroWhatsapp}
            </a>
            <a
              href="#fiyatlar"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("fiyatlar");
              }}
              className="btn btn-ghost"
            >
              {t.heroPrices}
              <Arrow className="arrow" />
            </a>
          </div>
        </div>

        <div ref={stage} className="relative hidden h-[640px] lg:block" aria-hidden="true">
          <div className="absolute inset-x-6 bottom-0 top-10 bg-ink-2" />
          <div className="label absolute bottom-6 end-10 text-white/35">{t.day3}</div>
          <div ref={tag} className="absolute inset-x-0 -top-28 flex justify-center will-change-transform" style={{ transformOrigin: "50% 0%" }}>
            <img src="/img/hero-floating.webp" alt="" width={685} height={1400} className="h-[700px] w-auto drop-shadow-[0_50px_60px_rgba(0,0,0,.55)]" />
          </div>
        </div>
      </div>

      <div className="border-t border-ink-line">
        <dl className="wrap grid grid-cols-2 md:grid-cols-5">
          {statValues.map((v, i) => (
            <div
              key={i}
              className={`border-ink-line py-6 md:py-8 ${i % 2 === 0 ? "border-e md:pe-6" : "ps-5 md:ps-6"} ${i > 1 ? "border-t md:border-t-0" : ""} md:border-e md:last:border-e-0 ${i === 4 ? "col-span-2 border-e-0 md:col-span-1" : ""}`}
            >
              <dt className="sr-only">{labels[i]}</dt>
              <dd className="m-0">
                <span data-count={i === 1 ? undefined : ""} className="display block text-[clamp(34px,3.6vw,52px)]">
                  {v}
                </span>
                <span className="mt-2 block text-[13px] text-mute-dark">{labels[i]}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <button
        type="button"
        onClick={() => scrollToId("urunler")}
        className="label absolute bottom-[150px] end-5 hidden h-11 items-center gap-2 text-white/50 hover:text-white xl:flex"
      >
        {u.scroll}
        <ArrowDown className="animate-bounce" />
      </button>
    </section>
  );
}
