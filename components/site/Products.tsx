"use client";

import { dict, type Lang } from "@/components/i18n";
import { ui } from "./ui";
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
