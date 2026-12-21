"use client";

import { useEffect, useRef } from "react";
import type { Lang } from "@/components/i18n";
import { ui } from "./ui";
import { gsap } from "./motion";
import Head from "./Head";

type Item = { kind: "img" | "video"; src: string; poster?: string; alt: string; ratio: string };

// Real customer orders, photographed and filmed in the shop.
const cols: Item[][] = [
  [
    { kind: "img", src: "/img/ref-elmas.webp", alt: "Baklava dilimi kesim araç kokusu", ratio: "3/4" },
    { kind: "video", src: "/videos/tag-truck.mp4", poster: "/img/poster-tag-truck.webp", alt: "Tır şeklinde özel kesim araç kokusu", ratio: "9/16" },
  ],
  [
    { kind: "video", src: "/videos/tag-fahrzeug.mp4", poster: "/img/poster-tag-fahrzeug.webp", alt: "Siyah kare araç kokusu, gümüş baskı", ratio: "9/16" },
    { kind: "img", src: "/img/ref-altigen.webp", alt: "Altıgen özel kesim araç kokusu", ratio: "3/4" },
  ],
  [
    { kind: "img", src: "/img/ref-araba.webp", alt: "Araba silüeti özel kesim araç kokusu", ratio: "3/4" },
    { kind: "video", src: "/videos/tag-stefano.mp4", poster: "/img/poster-tag-stefano.webp", alt: "Siyah kare araç kokusu, oto servis logosu", ratio: "9/16" },
  ],
];

function Tile({ item, label }: { item: Item; label: string }) {
  return (
    <figure className="group relative m-0 overflow-hidden bg-mist" style={{ aspectRatio: item.ratio }}>
      {item.kind === "img" ? (
        <img src={item.src} alt={item.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]" />
      ) : (
        <video data-autoplay src={item.src} poster={item.poster} muted loop playsInline preload="none" aria-label={item.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]" />
      )}
      <figcaption className="label absolute start-3 top-3 bg-white/90 px-2.5 py-1.5 text-[10px] text-ink backdrop-blur">{label}</figcaption>
    </figure>
  );
}

export default function Showcase({ lang }: { lang: Lang }) {
  const u = ui[lang];
  const grid = useRef<HTMLDivElement>(null);

  // columns drift at different speeds while scrolling
  useEffect(() => {
    const el = grid.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const c = el.querySelectorAll<HTMLElement>("[data-col]");
      [-60, 60, -30].forEach((amt, i) => {
        if (c[i]) gsap.fromTo(c[i], { y: -amt }, { y: amt, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="isler" className="overflow-hidden bg-white">
      <div className="wrap py-28 md:py-40">
        <Head eyebrow={u.showEyebrow} title={u.showTitle} text={u.showText} className="mb-16 md:mb-24" />
        <div ref={grid} className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {cols.map((col, i) => (
            <div key={i} data-col className={`flex flex-col gap-3 md:gap-5 ${i === 2 ? "hidden md:flex" : ""}`}>
              {col.map((it) => (
                <Tile key={it.src} item={it} label={u.realWork} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
