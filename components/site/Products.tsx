"use client";

import { useState } from "react";
import { dict, wa, type Lang } from "@/components/i18n";
import { prices, ui } from "./ui";
import { Arrow } from "./icons";
import Head from "./Head";

export function Sectors({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const items = [...t.trustItems, ...t.trustItems];
  return (
    <section aria-label={t.trustText} className="overflow-hidden border-b border-line bg-white py-6">
      <div data-marquee className="flex w-max" dir="ltr">
        {items.map((x: string, i: number) => (
          <span key={i} aria-hidden={i >= t.trustItems.length} className="display flex items-center gap-10 pe-10 text-[28px] text-ink">
            {x}
            <span className="inline-block h-2 w-2 rotate-45 bg-violet" aria-hidden="true" />
          </span>
        ))}
      </div>
    </section>
  );
}

export function Story({ lang }: { lang: Lang }) {
  const u = ui[lang];
  const t = dict[lang];
  return (
    <section className="bg-white">
      <div className="wrap py-28 md:py-40">
        <Head eyebrow={t.productionLabel} title={u.storyTitle} text={u.storyText} />
        <ol data-stagger className="mt-10 flex flex-wrap justify-center gap-2">
          {t.heroSteps.map((s: string, i: number) => (
            <li key={s} className="label flex h-10 items-center gap-2 border border-line px-4 text-ink">
              <span className="text-violet">0{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
        <div data-wipe className="relative mt-16 aspect-[16/9] overflow-hidden bg-mist md:aspect-[21/9]">
          <video data-autoplay data-parallax="0.15" src="/videos/ip-hatti.mp4" poster="/img/poster-ip-hatti.webp" muted loop playsInline preload="none" aria-label={u.reel[2][0]} className="absolute inset-0 h-[115%] w-full object-cover" />
          <span className="label absolute bottom-4 start-4 inline-flex items-center gap-2 bg-ink/80 px-3 py-2 text-[10px] text-white backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#ff4d4d] motion-reduce:animate-none" aria-hidden="true" />
            {u.liveFrom}
          </span>
        </div>
      </div>
    </section>
  );
}

function Flip({ front, back, alt, dark, labels }: { front: string; back: string; alt: string; dark?: boolean; labels: [string, string] }) {
  const [side, setSide] = useState(0);
  return (
    <div className={`group relative h-[460px] overflow-hidden md:h-[560px] ${dark ? "bg-ink" : "bg-mist"}`} style={{ perspective: 1400 }}>
      <div
        className="absolute inset-0 transition-transform duration-[1100ms] ease-[cubic-bezier(.16,1,.3,1)] [transform-style:preserve-3d] md:group-hover:[transform:rotateY(180deg)]"
        style={{ transform: side ? "rotateY(180deg)" : undefined }}
      >
        <img src={front} alt={alt} loading="lazy" className="absolute inset-0 m-auto h-[88%] w-auto [backface-visibility:hidden]" />
        <img src={back} alt="" loading="lazy" className="absolute inset-0 m-auto h-[88%] w-auto [backface-visibility:hidden] [transform:rotateY(180deg)]" />
      </div>
      <div className="absolute bottom-4 start-4 flex gap-1">
        {labels.map((l, i) => (
          <button
            key={l}
            type="button"
            onClick={() => setSide(i)}
            aria-pressed={side === i}
            className={`label h-9 px-3 text-[10px] transition-colors ${side === i ? (dark ? "bg-white text-ink" : "bg-ink text-white") : dark ? "text-white/60" : "text-mute"}`}
          >
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Products({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const u = ui[lang];
  const items = [
    { key: "waTek" as const, name: t.tek, desc: t.tekDesc, days: t.day3, front: "/img/tek-kat-hero.webp", back: "/img/tek-kat-back.webp", dark: false, col: 1 },
    { key: "waSel" as const, name: t.sel, desc: t.selDesc, days: t.day6, front: "/img/seluloz-hero.webp", back: "/img/seluloz-back.webp", dark: true, col: 2 },
  ];
  return (
    <section id="urunler" className="bg-white">
      <div className="wrap pb-28 pt-4 md:pb-40">
        <Head eyebrow={t.nav[1]} title={t.productsTitle} text={t.productsText} className="mb-16" />

        <div className="grid gap-6 md:grid-cols-2">
          {items.map((p, i) => (
            <article key={p.name} data-rise={i * 0.12} className="flex flex-col border border-line">
              <Flip front={p.front} back={p.back} alt={`${p.name} — Kutluk Promosyon`} dark={p.dark} labels={[u.front, u.back]} />
              <div className="flex flex-1 flex-col p-7 md:p-9">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="display text-[clamp(40px,4vw,60px)]">{p.name}</h3>
                  <span className="label text-violet">0{i + 1}</span>
                </div>
                <p className="mt-4 max-w-[420px] leading-relaxed text-mute">{p.desc}</p>
                <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-10 gap-y-3 border-t border-line pt-6 text-[15px]">
                  {t.compare.map((row: string[]) => (
                    <div key={row[0]} className="contents">
                      <dt className="text-mute">{row[0]}</dt>
                      <dd className="m-0 font-medium">{row[p.col]}</dd>
                    </div>
                  ))}
                </dl>
                <a href={wa(lang, p.key)} className="btn btn-ink mt-8 self-start">
                  {t.cta}
                  <Arrow className="arrow" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Prices({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const u = ui[lang];
  const groups = [t.standard, t.perfume, t.vip];
  return (
    <section id="fiyatlar" className="bg-white">
      <div className="wrap pb-28 md:pb-40">
        <Head eyebrow={u.perThousand} title={t.priceTitle} className="mb-14" />
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[16px]">
            <thead>
              <tr className="border-b border-ink text-start">
                <th className="label py-4 ps-2 text-start font-normal text-mute">{t.scentsLabel}</th>
                <th className="label py-4 text-center font-normal text-mute">{t.tek}</th>
                <th className="label py-4 text-center font-normal text-mute">{t.sel}</th>
              </tr>
            </thead>
            <tbody data-stagger>
              {groups.map((g, i) => (
                <tr key={g} className="group border-b border-line transition-colors duration-500 hover:bg-violet-tint">
                  <td className="py-6 ps-2 font-medium transition-[padding] duration-500 group-hover:ps-5">{g}</td>
                  <td className={`display py-6 text-center text-[clamp(22px,3.2vw,48px)] ${i === 2 ? "text-violet" : ""}`}>{prices.tek[i]}</td>
                  <td className={`display py-6 text-center text-[clamp(22px,3.2vw,48px)] ${i === 2 ? "text-violet" : ""}`}>{prices.sel[i]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-10 grid border-y border-line md:grid-cols-3" data-stagger>
          {t.extras.map((x: string, i: number) => (
            <div key={x} className="flex items-baseline justify-between gap-4 border-line px-1 py-5 md:px-6 [&:not(:last-child)]:border-b md:[&:not(:last-child)]:border-b-0 md:[&:not(:last-child)]:border-e">
              <span className="text-mute">{x}</span>
              <span className="display text-[28px]">{prices.extras[i]}</span>
            </div>
          ))}
        </div>
        <p data-rise className="mx-auto mt-8 max-w-[640px] text-center text-sm text-mute">{t.priceNote}</p>
      </div>
    </section>
  );
}
