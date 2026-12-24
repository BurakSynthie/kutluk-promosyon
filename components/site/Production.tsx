"use client";

import { useEffect, useRef, useState } from "react";
import { dict, type Lang } from "@/components/i18n";
import { ui } from "./ui";
import { gsap } from "./motion";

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
  const scroller = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);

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
    mm.add("(min-width: 1024px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)", () => {
      const rtl = document.documentElement.dir === "rtl" || el.closest("[dir=rtl]") !== null;
      const dist = () => tr.scrollWidth - el.clientWidth + 64;
      const slide = gsap.to(tr, {
        x: () => (rtl ? dist() : -dist()),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => "+=" + dist(),
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            if (bar.current) gsap.set(bar.current, { scaleX: s.progress });
            setAt(Math.min(clips.length - 1, Math.floor(s.progress * clips.length * 0.999)));
          },
        },
      });
      // each clip looks through its own window: the footage drifts against the slide
      tr.querySelectorAll<HTMLElement>("[data-drift]").forEach((v) => {
        gsap.fromTo(
          v,
          { xPercent: rtl ? 7 : -7 },
          { xPercent: rtl ? -7 : 7, ease: "none", scrollTrigger: { trigger: v.parentElement, containerAnimation: slide, start: rtl ? "right left" : "left right", end: rtl ? "left right" : "right left", scrub: true } }
        );
      });
    });
    // phones: a swipe strip that reports its own progress
    const sc = scroller.current;
    const onSwipe = () => {
      if (!sc || sc.scrollWidth <= sc.clientWidth + 2 || getComputedStyle(sc).overflowX === "visible") return;
      const p = Math.abs(sc.scrollLeft) / Math.max(1, sc.scrollWidth - sc.clientWidth);
      if (bar.current) gsap.set(bar.current, { scaleX: p });
      setAt(Math.min(clips.length - 1, Math.round(p * (clips.length - 1))));
    };
    sc?.addEventListener("scroll", onSwipe, { passive: true });
    return () => {
      io.disconnect();
      sc?.removeEventListener("scroll", onSwipe);
      mm.revert();
    };
  }, [lang]);

  return (
    <section ref={root} id="uretim" className="overflow-hidden bg-ink text-white reel:h-[100svh]">
      <div className="flex h-full flex-col pb-24 pt-20 reel:pb-[64px] reel:pt-[clamp(92px,12vh,112px)]">
        <div className="wrap mb-8 flex shrink-0 flex-wrap items-end justify-between gap-x-12 gap-y-5 reel:mb-[clamp(16px,3vh,32px)] reel:flex-nowrap">
          <div className="min-w-0">
            <h2 data-split className="display text-[clamp(44px,5vw,76px)] reel:text-[clamp(34px,min(4.6vw,8vh),76px)]">{t.controlledProduction}</h2>
            <p data-rise className="mt-4 max-w-[560px] text-[16px] leading-relaxed text-mute-dark reel:mt-[1.6vh] short:hidden">{t.controlledProductionText}</p>
          </div>
          {/* where we are in the process */}
          <p className="m-0 flex shrink-0 items-baseline gap-4 whitespace-nowrap" aria-hidden="true">
            <span className="display text-[44px] text-violet-hi reel:text-[clamp(38px,7vh,64px)]">{at + 1}</span>
            <span key={at} className="tick text-[18px] font-semibold">{u.reel[at][0]}</span>
            <span className="text-[15px] text-white/40">/ {clips.length}</span>
          </p>
        </div>

        <div ref={scroller} className="min-h-0 flex-1 snap-x snap-mandatory scroll-px-5 overflow-x-auto [scrollbar-width:none] reel:snap-none reel:overflow-visible">
          <div ref={track} className="flex h-full gap-5 px-5 md:px-8 lg:ps-[max(32px,calc((100vw-1280px)/2))] will-change-transform">
            {clips.map((c, i) => (
              <figure key={c.src} className={`relative m-0 h-[clamp(300px,56svh,560px)] shrink-0 snap-start overflow-hidden rounded-[18px] bg-ink-2 lg:rounded-[24px] reel:h-full reel:max-h-[620px] ${c.wide ? "aspect-[4/5] reel:aspect-video" : "aspect-[9/16] reel:min-w-[210px]"}`}>
                <div data-drift className="absolute inset-y-0 -inset-x-[8%]">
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
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 pt-20 md:p-5 md:pt-20">
                  <span className="display mt-1.5 block text-[clamp(22px,2.1vw,32px)] [overflow-wrap:anywhere] [hyphens:auto]">{u.reel[i][0]}</span>
                  <span className="mt-1.5 line-clamp-3 block text-[13px] leading-snug text-white/75">{u.reel[i][1]}</span>
                </figcaption>
              </figure>
            ))}
            <div className="flex w-[min(860px,88vw)] shrink-0 snap-start flex-col justify-center pe-16 ps-4 pt-3 reel:pt-0 reel:max-h-[620px] reel:pe-24 reel:ps-12">
              <p className="display text-[clamp(54px,6vw,104px)] text-violet-hi reel:whitespace-nowrap reel:text-[clamp(44px,min(5vw,14vh),96px)]">{t.businessDay12}</p>
              <p className="mt-3 max-w-[420px] text-mute-dark">{t.aboutProductionTimeText}</p>
              <dl className="mt-[clamp(18px,4vh,36px)] grid gap-5 border-t border-ink-line pt-[clamp(16px,3vh,28px)] md:grid-cols-3 md:gap-8">
                {[
                  [t.monthlyProduction, t.monthlyProductionText],
                  [t.manufacturerGuarantee, t.manufacturerGuaranteeText],
                  [t.heroDesignSupport, t.heroDesignSupportText],
                ].map(([a, b]) => (
                  <div key={a}>
                    <dt className="font-medium">{a}</dt>
                    <dd className="m-0 mt-1 text-sm text-mute-dark">{b}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <div className="wrap mt-[clamp(16px,3vh,32px)] h-[2px] shrink-0 bg-ink-line">
          <div ref={bar} className="h-[2px] origin-left rtl:origin-right scale-x-0 bg-violet-hi" />
        </div>
      </div>
    </section>
  );
}
