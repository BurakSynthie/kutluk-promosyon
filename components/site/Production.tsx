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
        <div className="wrap mb-10 text-center lg:mb-8">
          <p data-rise className="label text-violet-hi">{u.play}</p>
          <h2 data-split className="display mt-4 text-[clamp(44px,5.5vw,84px)]">{t.productionTitle}</h2>
          <p data-rise className="mx-auto mt-4 max-w-[560px] text-[16px] leading-relaxed text-mute-dark">{t.productionText}</p>
        </div>

        <div className="min-h-0 flex-1 overflow-x-auto lg:overflow-visible [scrollbar-width:none]">
          <div ref={track} className="flex h-full gap-5 px-5 md:px-8 lg:ps-[max(32px,calc((100vw-1280px)/2))] will-change-transform">
            {clips.map((c, i) => (
              <figure key={c.src} className={`relative m-0 h-[62svh] shrink-0 overflow-hidden bg-ink-2 lg:h-full lg:max-h-[620px] ${c.wide ? "aspect-video" : "aspect-[9/16] lg:min-w-[230px]"}`}>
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
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 pt-20 md:p-5 md:pt-20">
                  <span className="label text-violet-hi">0{i + 1}</span>
                  <span className="display mt-1.5 block text-[clamp(22px,2.1vw,32px)] [overflow-wrap:anywhere] [hyphens:auto]">{u.reel[i][0]}</span>
                  <span className="mt-1.5 line-clamp-3 block text-[13px] leading-snug text-white/75">{u.reel[i][1]}</span>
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

const stepIcons = [
  // design approval: a check inside a frame
  "M4 4h16v16H4z M8 12.5l2.5 2.5L16 9.5",
  // printing: a press with a sheet
  "M7 8V3h10v5 M5 8h14a2 2 0 0 1 2 2v6h-4 M3 16v-6a2 2 0 0 1 2-2 M7 14h10v7H7z",
  // cutting: scissors
  "M6 6m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0 M6 18m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0 M8.5 7.5 20 19 M8.5 16.5 20 5",
  // scent: a drop
  "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",
  // packaging: a box
  "M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z M3 7.5l9 4.5 9-4.5 M12 12v9",
  // shipping: a truck
  "M2 6h11v10H2z M13 10h4l3 3v3h-7 M6 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M17 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0",
];

/** Six steps from approval to delivery. Phones: a vertical timeline; wide screens: a row. The line draws itself as you scroll. */
export function Steps({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const u = ui[lang];
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = wrap.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mm = gsap.matchMedia();
    mm.add("(max-width: 1023px)", () => {
      gsap.fromTo(el.querySelector("[data-vline]"), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 70%", end: "bottom 60%", scrub: 0.4 } });
      el.querySelectorAll<HTMLElement>("[data-step]").forEach((s) => {
        gsap.fromTo(s.querySelector("[data-node]"), { scale: 0.6, backgroundColor: "#ffffff", color: "#3c09ff" }, { scale: 1, backgroundColor: "#3c09ff", color: "#ffffff", duration: 0.5, ease: "back.out(2)", scrollTrigger: { trigger: s, start: "top 65%", toggleActions: "play none none reverse" } });
      });
    });
    mm.add("(min-width: 1024px)", () => {
      gsap.fromTo(el.querySelector("[data-hline]"), { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "top 35%", scrub: 0.5 } });
    });
    return () => mm.revert();
  }, []);

  const notes = [t.heroDesignSupportText, u.reel[0][1], u.reel[1][1], u.reel[3][1], u.reel[4][1], t.shippingText];

  return (
    <section className="bg-white">
      <div className="wrap py-20 md:py-32">
        <Head eyebrow={t.productionLabel} title={t.controlledProduction} text={t.controlledProductionText} className="mb-12 lg:mb-20" />
        <div ref={wrap} className="relative mx-auto max-w-[560px] lg:max-w-none">
          {/* phone: vertical rail */}
          <span className="absolute bottom-6 start-[23px] top-6 w-px bg-line lg:hidden" aria-hidden="true" />
          <span data-vline className="absolute bottom-6 start-[22px] top-6 w-[3px] origin-top bg-gradient-to-b from-[#0028ed] to-[#3c09ff] lg:hidden" aria-hidden="true" />
          {/* wide: horizontal rail through the nodes */}
          <span className="absolute inset-x-[8%] top-[23px] hidden h-px bg-line lg:block" aria-hidden="true" />
          <span data-hline className="absolute inset-x-[8%] top-[22px] hidden h-[3px] origin-left bg-gradient-to-r from-[#0028ed] to-[#3c09ff] lg:block rtl:origin-right" aria-hidden="true" />

          <ol className="relative m-0 grid list-none gap-4 p-0 lg:grid-cols-6 lg:gap-6">
            {t.steps.map((s: string, i: number) => (
              <li key={s} data-step className="flex gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
                <span
                  data-node
                  className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-violet bg-violet text-white shadow-[0_0_0_6px_#fff] lg:bg-white lg:text-violet"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={stepIcons[i]} />
                  </svg>
                </span>
                <div className="flex-1 border border-line bg-mist/60 p-5 lg:mt-6 lg:w-full lg:border-0 lg:bg-transparent lg:p-0">
                  <span className="label text-[11px] text-violet">
                    {String(i + 1).padStart(2, "0")} / 06
                  </span>
                  <p className="m-0 mt-2 text-[19px] font-semibold leading-tight">{s}</p>
                  <p className="m-0 mt-2 text-[14px] leading-relaxed text-mute">{notes[i]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12 grid gap-3 md:mt-20 md:grid-cols-2 md:gap-0 md:border-y md:border-line">
          <div data-rise className="flex items-start gap-4 border border-line p-6 md:border-0 md:border-e md:px-10 md:py-8">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#3c09ff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 shrink-0">
              <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z M8.5 12l2.5 2.5 4.5-5" />
            </svg>
            <span>
              <span className="block font-semibold">{t.manufacturerGuarantee}</span>
              <span className="mt-1 block text-mute">{t.manufacturerGuaranteeText}</span>
            </span>
          </div>
          <div data-rise="0.1" className="flex items-start gap-4 border border-line p-6 md:border-0 md:px-10 md:py-8">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#3c09ff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 shrink-0">
              <path d="M12 20h9 M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
            </svg>
            <span>
              <span className="block font-semibold">{t.heroDesignSupport}</span>
              <span className="mt-1 block text-mute">{t.heroDesignSupportText}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export { ScrollTrigger };
