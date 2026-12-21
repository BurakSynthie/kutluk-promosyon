"use client";

import { useEffect, useRef } from "react";
import { dict, type Lang } from "@/components/i18n";
import { ui } from "./ui";
import { gsap, ScrollTrigger } from "./motion";
import Head from "./Head";

const clips: { src: string; wide?: boolean }[] = [
  { src: "print" },
  { src: "cut" },
  { src: "ip-makine", wide: true },
  { src: "perfume" },
  { src: "paketleme" },
  { src: "depo" },
];

/** Real workshop footage. Desktop: the section pins and the reel slides sideways as you scroll. */
export function Reel({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const u = ui[lang];
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr) return;

    // Play each clip only while it is on screen.
    const vids = Array.from(el.querySelectorAll("video"));
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting && !matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => {});
          else v.pause();
        }),
      { threshold: 0.35 }
    );
    vids.forEach((v) => io.observe(v));

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const rtl = document.documentElement.dir === "rtl" || el.closest("[dir=rtl]") !== null;
      const dist = () => tr.scrollWidth - el.clientWidth + 64;
      gsap.to(tr, {
        x: () => (rtl ? dist() : -dist()),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => "+=" + dist(),
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (s) => bar.current && gsap.set(bar.current, { scaleX: s.progress }),
        },
      });
    });
    return () => {
      io.disconnect();
      mm.revert();
    };
  }, [lang]);

  return (
    <section ref={root} id="uretim" className="overflow-hidden bg-ink text-white lg:h-[100svh]">
      <div className="flex h-full flex-col py-20 lg:py-16">
        <div className="wrap mb-10 text-center">
          <p data-rise className="label text-violet-hi">{u.play}</p>
          <h2 data-split className="display mt-4 text-[clamp(44px,5.5vw,84px)]">{t.productionTitle}</h2>
          <p data-rise className="mx-auto mt-4 max-w-[560px] text-[16px] leading-relaxed text-mute-dark">{t.productionText}</p>
        </div>

        <div className="min-h-0 flex-1 overflow-x-auto lg:overflow-visible [scrollbar-width:none]">
          <div ref={track} className="flex h-full gap-5 px-5 md:px-8 lg:ps-[max(32px,calc((100vw-1280px)/2))] will-change-transform">
            {clips.map((c, i) => (
              <figure key={c.src} className={`relative m-0 h-[62svh] shrink-0 overflow-hidden bg-ink-2 lg:h-full lg:max-h-[620px] ${c.wide ? "aspect-video" : "aspect-[9/16]"}`}>
                <video
                  src={`/videos/${c.src}.mp4`}
                  poster={`/img/poster-${c.src}.webp`}
                  muted
                  loop
                  playsInline
                  preload="none"
                  className="h-full w-full object-cover"
                  aria-label={u.reel[i][0]}
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-5 pt-16">
                  <span className="label text-violet-hi">0{i + 1}</span>
                  <span className="display mt-1 block text-[34px]">{u.reel[i][0]}</span>
                  <span className="mt-1 block text-sm text-white/70">{u.reel[i][1]}</span>
                </figcaption>
              </figure>
            ))}
            <div className="flex w-[min(520px,80vw)] shrink-0 flex-col justify-end border-s border-ink-line ps-8 pb-2">
              <p className="display text-[clamp(64px,7vw,120px)] text-violet-hi">{t.businessDay12}</p>
              <p className="mt-4 max-w-[380px] text-mute-dark">{t.aboutProductionTimeText}</p>
              <p className="mt-10 font-medium">{t.monthlyProduction}</p>
              <p className="mt-1 text-sm text-mute-dark">{t.monthlyProductionText}</p>
            </div>
          </div>
        </div>

        <div className="wrap mt-8 hidden h-px bg-ink-line lg:block">
          <div ref={bar} className="h-px origin-left scale-x-0 bg-violet-hi" />
        </div>
      </div>
    </section>
  );
}

/** Six-step timeline; the line draws itself as the section scrolls past. */
export function Steps({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const line = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!line.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tw = gsap.fromTo(
      line.current,
      { scaleX: 0 },
      { scaleX: 1, ease: "none", scrollTrigger: { trigger: line.current, start: "top 85%", end: "top 35%", scrub: 0.5 } }
    );
    return () => {
      tw.scrollTrigger?.kill();
      tw.kill();
    };
  }, []);
  const notes: (string | null)[] = [t.stepStart, null, null, null, null, t.stepDelivery];
  return (
    <section className="bg-white">
      <div className="wrap py-20 md:py-32">
        <Head eyebrow={t.productionLabel} title={t.controlledProduction} text={t.controlledProductionText} className="mb-20" />
        <div className="relative">
          <div className="absolute inset-x-0 top-0 h-px bg-line" />
          <div ref={line} className="absolute inset-x-0 top-0 h-[2px] origin-left bg-violet" />
          <ol data-stagger className="grid grid-cols-2 gap-y-10 pt-8 text-center md:grid-cols-3 lg:grid-cols-6">
            {t.steps.map((s: string, i: number) => (
              <li key={s} className="relative px-3">
                <span className="absolute -top-[38px] start-1/2 hidden h-3 w-3 -translate-x-1/2 rotate-45 border-2 border-violet bg-white lg:block" aria-hidden="true" />
                <span className="label text-violet">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 text-[19px] font-medium">{s}</p>
                {notes[i] && <p className="mt-1 text-sm text-mute">{notes[i]}</p>}
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-14 grid border-y border-line md:grid-cols-2 md:mt-20">
          <div data-rise className="border-line px-6 py-8 text-center max-md:border-b md:border-e">
            <p className="font-medium">{t.manufacturerGuarantee}</p>
            <p className="mt-2 text-mute">{t.manufacturerGuaranteeText}</p>
          </div>
          <div data-rise="0.1" className="bg-white px-6 py-8 text-center">
            <p className="font-medium">{t.heroDesignSupport}</p>
            <p className="mt-2 text-mute">{t.heroDesignSupportText}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export { ScrollTrigger };
