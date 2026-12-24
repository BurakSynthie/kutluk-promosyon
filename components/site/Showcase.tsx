"use client";

import { useEffect, useRef } from "react";
import type { Lang } from "@/components/i18n";
import { ui } from "./ui";
import { gsap } from "./motion";
import Head from "./Head";

type Item = { kind: "img" | "video"; src: string; poster?: string; alt: string; tall?: boolean };

// Real customer orders, photographed and filmed in the shop.
// Tall clips and square photos interlock into one block: 4 columns on wide screens, 2 on phones.
const items: Item[] = [
  { kind: "video", src: "/videos/tag-fahrzeug.mp4", poster: "/img/poster-tag-fahrzeug.webp", alt: "Siyah kare araç kokusu, gümüş baskı", tall: true },
  { kind: "img", src: "/img/ref-altigen.webp", alt: "Altıgen özel kesim araç kokusu" },
  { kind: "video", src: "/videos/tag-truck.mp4", poster: "/img/poster-tag-truck.webp", alt: "Tır şeklinde özel kesim araç kokusu", tall: true },
  { kind: "img", src: "/img/ref-araba.webp", alt: "Araba silüeti özel kesim araç kokusu" },
  { kind: "img", src: "/img/ref-elmas.webp", alt: "Baklava dilimi kesim araç kokusu" },
  { kind: "video", src: "/videos/tag-stefano.mp4", poster: "/img/poster-tag-stefano.webp", alt: "Siyah kare araç kokusu, oto servis logosu" },
];

function Tile({ item }: { item: Item }) {
  const cls = "h-full w-full object-cover";
  return (
    <figure data-tile className={`group relative m-0 overflow-hidden rounded-[18px] bg-ink md:rounded-[24px] ${item.tall ? "row-span-2" : ""}`}>
      {/* the frame opens while the picture settles back; then it drifts a little with the scroll */}
      <div data-tile-in className="absolute -inset-y-[7%] inset-x-0">
        <div className="h-full w-full transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]">
          {item.kind === "img" ? (
            <img src={item.src} alt={item.alt} loading="lazy" className={cls} />
          ) : (
            <video data-autoplay src={item.src} poster={item.poster} muted loop playsInline preload="none" aria-label={item.alt} className={cls} />
          )}
        </div>
      </div>
    </figure>
  );
}

export default function Showcase({ lang }: { lang: Lang }) {
  const u = ui[lang];
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = grid.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-tile]").forEach((tile, i) => {
        const inner = tile.querySelector("[data-tile-in]");
        const delay = (i % 4) * 0.08;
        const st = { trigger: tile, start: "top 88%", once: true };
        gsap.fromTo(tile, { clipPath: "inset(22% 14% 22% 14% round 24px)" }, { clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 1.3, delay, ease: "expo.out", scrollTrigger: st, clearProps: "clipPath" });
        gsap.fromTo(inner, { scale: 1.35 }, { scale: 1, duration: 1.6, delay, ease: "expo.out", scrollTrigger: st });
        gsap.fromTo(inner, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: tile, start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="isler" className="sheet bg-white">
      <div className="wrap py-20 md:py-32">
        <Head align="start" eyebrow={u.realWork} title={u.showTitle} text={u.showText} className="mb-10 md:mb-16" />
        <div ref={grid} className="grid auto-rows-[44vw] grid-cols-2 gap-3 [grid-auto-flow:dense] sm:auto-rows-[34vw] md:grid-cols-4 md:gap-4 lg:auto-rows-[min(24vw,320px)]">
          {items.map((it) => (
            <Tile key={it.src} item={it} />
          ))}
        </div>
      </div>
    </section>
  );
}
