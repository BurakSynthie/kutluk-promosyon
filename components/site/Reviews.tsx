"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DE, GB, TR } from "country-flag-icons/react/3x2";
import type { Lang } from "@/components/i18n";
import { reviews } from "./reviews";
import { gsap } from "./motion";
import Head from "./Head";

const Flags = { TR, DE, GB } as const;

const copy: Record<Lang, { eyebrow: string; title: string; text: string; all: string; home: string; abroad: string; count: string; prev: string; next: string }> = {
  tr: { eyebrow: "Müşteri yorumları", title: "Müşterilerimiz anlatıyor.", text: "Türkiye'den ve yurt dışından sipariş veren müşterilerimizin sözleri.", all: "Tümü", home: "Türkiye", abroad: "Yurt dışı", count: "yorum", prev: "Önceki yorum", next: "Sonraki yorum" },
  en: { eyebrow: "Customer reviews", title: "In our customers' words.", text: "What customers ordering from Turkey and abroad say about us.", all: "All", home: "Turkey", abroad: "Abroad", count: "reviews", prev: "Previous review", next: "Next review" },
  de: { eyebrow: "Kundenstimmen", title: "Das sagen unsere Kunden.", text: "Kunden aus der Türkei und dem Ausland über ihre Bestellung.", all: "Alle", home: "Türkei", abroad: "Ausland", count: "Bewertungen", prev: "Vorherige Bewertung", next: "Nächste Bewertung" },
  fr: { eyebrow: "Avis clients", title: "Nos clients en parlent.", text: "Ce que disent nos clients en Turquie et à l’étranger.", all: "Tous", home: "Turquie", abroad: "International", count: "avis", prev: "Avis précédent", next: "Avis suivant" },
  ar: { eyebrow: "آراء العملاء", title: "عملاؤنا يتحدثون.", text: "ما يقوله عملاؤنا في تركيا وخارجها.", all: "الكل", home: "تركيا", abroad: "الخارج", count: "تقييمات", prev: "التقييم السابق", next: "التقييم التالي" },
};

function Stars({ n, size = 16 }: { n: number; size?: number }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${n}/5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={i < n ? "#ffc53d" : "none"} stroke="#ffc53d" strokeWidth="1.5">
          <path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" />
        </svg>
      ))}
    </span>
  );
}

function Avatar({ name, country, big }: { name: string; country: keyof typeof Flags; big?: boolean }) {
  const F = Flags[country];
  return (
    <span className={`relative shrink-0 ${big ? "h-16 w-16" : "h-11 w-11"}`}>
      <span className={`flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#0028ed] to-[#3c09ff] font-[family-name:var(--font-brand)] font-bold text-white ${big ? "text-[22px]" : "text-[15px]"}`}>
        {name.charAt(0)}
      </span>
      {/* flag tucked into the corner of the avatar, like a badge */}
      <span className={`absolute -bottom-0.5 -end-1 overflow-hidden rounded-full ring-2 ring-ink ${big ? "h-6 w-6" : "h-[18px] w-[18px]"}`}>
        <F aria-hidden="true" className="h-full w-full scale-150 object-cover" />
      </span>
    </span>
  );
}

/** One review in the spotlight at a time; the others wait as tabs. Advances on its own, pauses on hover, filters by Turkey/abroad. */
export default function Reviews({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const [filter, setFilter] = useState<"all" | "home" | "abroad">("all");
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const quote = useRef<HTMLQuoteElement>(null);
  const region = useMemo(() => {
    try {
      return new Intl.DisplayNames([lang], { type: "region" });
    } catch {
      return null;
    }
  }, [lang]);

  const list = useMemo(() => reviews.filter((r) => filter === "all" || (filter === "abroad" ? r.abroad : !r.abroad)), [filter]);
  const r = list[Math.min(i, list.length - 1)];
  const avg = reviews.reduce((s, x) => s + x.stars, 0) / Math.max(reviews.length, 1);

  useEffect(() => setI(0), [filter]);

  // auto-advance every 7 s unless the visitor is reading (hover / focus) or prefers less motion
  useEffect(() => {
    if (paused || list.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setI((v) => (v + 1) % list.length), 7000);
    return () => clearTimeout(id);
  }, [i, paused, list.length]);

  // the quote rises in word by word when it changes
  useEffect(() => {
    const el = quote.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(el.querySelectorAll("[data-w]"), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: "expo.out", stagger: 0.012 });
  }, [r, lang]);

  if (!reviews.length || !r) return null;
  const go = (d: number) => setI((v) => (v + d + list.length) % list.length);
  const counts = { all: reviews.length, home: reviews.filter((x) => !x.abroad).length, abroad: reviews.filter((x) => x.abroad).length };

  return (
    <section id="yorumlar" data-curtain className="relative overflow-hidden bg-ink py-28 text-white md:py-40">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{ background: "radial-gradient(60% 50% at 15% 30%, rgba(60,9,255,.35), transparent), radial-gradient(50% 45% at 90% 80%, rgba(0,40,237,.25), transparent)" }}
        aria-hidden="true"
      />
      <div className="wrap relative">
        <Head dark eyebrow={c.eyebrow} title={c.title} text={c.text} />

        <div data-rise className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <div className="flex items-center gap-4">
            <span className="brand-word text-[56px]">{avg.toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</span>
            <span>
              <Stars n={Math.round(avg)} size={20} />
              <span className="mt-1 block text-sm text-mute-dark">
                {reviews.length} {c.count}
              </span>
            </span>
          </div>
          <div role="tablist" aria-label={c.eyebrow} className="flex rounded-full border border-ink-line p-1">
            {(["all", "home", "abroad"] as const).map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`flex h-10 items-center gap-2 rounded-full px-4 text-sm transition-colors duration-300 ${filter === f ? "bg-white text-ink" : "text-white/70 hover:text-white"}`}
              >
                {c[f]}
                <span className={`text-xs ${filter === f ? "text-ink/50" : "text-white/35"}`}>{counts[f]}</span>
              </button>
            ))}
          </div>
        </div>

        <div
          className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* spotlight */}
          <figure className="relative m-0 flex min-h-[420px] min-w-0 flex-col justify-between overflow-hidden border border-ink-line bg-ink-2/80 p-8 md:p-12" aria-live="polite">
            <svg className="absolute end-8 top-8 h-20 w-24 text-violet/60" viewBox="0 0 34 26" aria-hidden="true">
              <path fill="currentColor" d="M0 26V15C0 6.6 4.4 1.6 13.2 0l1.4 3.4C9.8 4.8 7.4 7.6 7.2 11.8H14V26Zm19 0V15c0-8.4 4.4-13.4 13.2-15l1.4 3.4c-4.8 1.4-7.2 4.2-7.4 8.4H33V26Z" />
            </svg>
            <div>
              <Stars n={r.stars} size={20} />
              <blockquote ref={quote} key={r.name} lang={r.country === "TR" ? "tr" : r.country === "DE" ? "de" : "en"} className="m-0 mt-8 max-w-[640px] text-[clamp(20px,2.2vw,28px)] font-medium leading-snug">
                {r.text.split(" ").map((w, k) => (
                  <span key={k} className="inline-block overflow-hidden align-bottom">
                    <span data-w className="inline-block">
                      {w}&nbsp;
                    </span>
                  </span>
                ))}
              </blockquote>
            </div>
            <figcaption className="mt-10 flex flex-wrap items-center justify-between gap-6">
              <span className="flex items-center gap-4">
                <Avatar name={r.name} country={r.country} big />
                <span className="leading-tight">
                  <span className="block text-[18px] font-semibold">{r.name}</span>
                  <span className="mt-1 flex items-center gap-2 text-sm text-mute-dark">
                    {(() => {
                      const F = Flags[r.country];
                      return <F aria-hidden="true" className="h-[12px] w-[18px] rounded-[2px]" />;
                    })()}
                    {region?.of(r.country) ?? r.country}
                  </span>
                </span>
              </span>
              <span className="flex items-center gap-2">
                <button type="button" onClick={() => go(-1)} aria-label={c.prev} className="flex h-12 w-12 items-center justify-center border border-ink-line transition-colors hover:border-white hover:bg-white hover:text-ink">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="rtl:-scale-x-100">
                    <path d="M20 12H5M11 6l-6 6 6 6" />
                  </svg>
                </button>
                <button type="button" onClick={() => go(1)} aria-label={c.next} className="flex h-12 w-12 items-center justify-center border border-ink-line transition-colors hover:border-white hover:bg-white hover:text-ink">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="rtl:-scale-x-100">
                    <path d="M4 12h15M13 6l6 6-6 6" />
                  </svg>
                </button>
              </span>
            </figcaption>
            {/* time left on this review */}
            <span className="absolute inset-x-0 bottom-0 h-[2px] bg-white/10" aria-hidden="true">
              <span key={`${filter}-${i}-${paused}`} className={`block h-full bg-gradient-to-r from-[#0028ed] to-[#8f82ff] ${paused ? "w-0" : "review-progress"}`} />
            </span>
          </figure>

          {/* everyone else, as tabs */}
          <ul className="m-0 flex min-w-0 list-none gap-3 overflow-x-auto p-0 pb-2 [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:pb-0">
            {list.map((x, k) => {
              const on = x === r;
              return (
                <li key={x.name} className="min-w-0 shrink-0 lg:shrink">
                  <button
                    type="button"
                    onClick={() => setI(k)}
                    aria-current={on ? "true" : undefined}
                    className={`flex w-[260px] items-center gap-4 border p-4 text-start transition-all duration-500 lg:w-full ${on ? "border-violet bg-violet/15" : "border-ink-line bg-ink-2/40 hover:border-white/30"}`}
                  >
                    <Avatar name={x.name} country={x.country} />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate font-medium">{x.name}</span>
                        <Stars n={x.stars} size={12} />
                      </span>
                      <span className="mt-1 block truncate text-sm text-mute-dark">{x.text}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
