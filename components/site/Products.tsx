"use client";

import { useState } from "react";
import { dict, wa, type Lang } from "@/components/i18n";
import { prices, ui } from "./ui";
import { Arrow } from "./icons";

export function Sectors({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const items = [...t.trustItems, ...t.trustItems];
  return (
    <section aria-label={t.trustText} className="overflow-hidden border-b border-line bg-white py-6">
      <div className="marquee" dir="ltr">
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
      <div className="wrap grid gap-12 py-28 md:py-40 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
        <div>
          <p data-rise className="label mb-6 text-violet">{t.productionLabel}</p>
          <h2 data-split className="display text-[clamp(44px,6vw,92px)]">{u.storyTitle}</h2>
          <p data-rise className="mt-8 max-w-[460px] text-[17px] leading-relaxed text-mute">{u.storyText}</p>
          <ul data-stagger className="mt-10 flex flex-wrap gap-2">
            {t.heroSteps.map((s: string, i: number) => (
              <li key={s} className="label flex h-10 items-center gap-2 border border-line px-4 text-ink">
                <span className="text-violet">0{i + 1}</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div data-wipe className="relative aspect-[3/2] overflow-hidden bg-mist">
          <img data-parallax="0.25" src="/img/hero-group.webp" alt="Kutluk Promosyon araç kokusu ürün grubu" width={1400} height={933} loading="lazy" className="absolute inset-0 h-[115%] w-full object-cover" />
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
      <div className="wrap pb-28 md:pb-40">
        <div className="mb-14 grid gap-8 border-t border-ink pt-8 md:grid-cols-2 md:items-end">
          <h2 data-split className="display text-[clamp(44px,6vw,92px)]">{t.productsTitle}</h2>
          <p data-rise className="max-w-[440px] text-[17px] leading-relaxed text-mute md:justify-self-end">{t.productsText}</p>
        </div>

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
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-t border-ink pt-8">
          <h2 data-split className="display text-[clamp(44px,6vw,92px)]">{t.priceTitle}</h2>
          <p data-rise className="label text-mute">{u.perThousand}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[16px]">
            <thead>
              <tr className="border-b border-ink text-start">
                <th className="label py-4 text-start font-normal text-mute">{t.scentsLabel}</th>
                <th className="label py-4 text-end font-normal text-mute">{t.tek}</th>
                <th className="label py-4 text-end font-normal text-mute">{t.sel}</th>
              </tr>
            </thead>
            <tbody data-stagger>
              {groups.map((g, i) => (
                <tr key={g} className="group border-b border-line transition-colors duration-500 hover:bg-violet-tint">
                  <td className="py-6 ps-0 font-medium transition-[padding] duration-500 group-hover:ps-4">{g}</td>
                  <td className={`display py-6 text-end text-[clamp(22px,3.2vw,48px)] ${i === 2 ? "text-violet" : ""}`}>{prices.tek[i]}</td>
                  <td className={`display py-6 pe-0 text-end text-[clamp(22px,3.2vw,48px)] transition-[padding] duration-500 group-hover:pe-4 ${i === 2 ? "text-violet" : ""}`}>{prices.sel[i]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-10 grid gap-px bg-line md:grid-cols-3" data-stagger>
          {t.extras.map((x: string, i: number) => (
            <div key={x} className="flex items-baseline justify-between bg-white py-5 md:px-6 md:first:ps-0">
              <span className="text-mute">{x}</span>
              <span className="display text-[28px]">{prices.extras[i]}</span>
            </div>
          ))}
        </div>
        <p data-rise className="mt-6 max-w-[640px] text-sm text-mute">{t.priceNote}</p>
      </div>
    </section>
  );
}
