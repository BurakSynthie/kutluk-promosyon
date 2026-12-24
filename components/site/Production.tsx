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
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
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
      if (!sc || window.innerWidth >= 1024) return;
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
    <section ref={root} id="uretim" className="overflow-hidden bg-ink text-white lg:h-[100svh]">
      <div className="flex h-full flex-col pb-24 pt-20 lg:pb-[72px] lg:pt-[104px]">
        <div className="wrap mb-8 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 data-split className="display text-[clamp(44px,5vw,76px)]">{t.controlledProduction}</h2>
            <p data-rise className="mt-4 max-w-[560px] text-[16px] leading-relaxed text-mute-dark">{t.controlledProductionText}</p>
          </div>
          {/* where we are in the process */}
          <p className="m-0 flex items-baseline gap-4" aria-hidden="true">
            <span className="display text-[44px] text-violet-hi lg:text-[64px]">{at + 1}</span>
            <span key={at} className="tick text-[18px] font-semibold">{u.reel[at][0]}</span>
            <span className="text-[15px] text-white/40">/ {clips.length}</span>
          </p>
        </div>

        <div ref={scroller} className="min-h-0 flex-1 snap-x snap-mandatory scroll-px-5 overflow-x-auto [scrollbar-width:none] lg:snap-none lg:overflow-visible">
          <div ref={track} className="flex h-full gap-5 px-5 md:px-8 lg:ps-[max(32px,calc((100vw-1280px)/2))] will-change-transform">
            {clips.map((c, i) => (
              <figure key={c.src} className={`relative m-0 h-[56svh] shrink-0 snap-start overflow-hidden rounded-[18px] bg-ink-2 lg:rounded-[24px] lg:h-full lg:max-h-[620px] ${c.wide ? "aspect-[4/5] lg:aspect-video" : "aspect-[9/16] lg:min-w-[230px]"}`}>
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
            <div className="flex w-[min(480px,82vw)] shrink-0 snap-start flex-col justify-center ps-4 lg:ps-12">
              <p className="display text-[clamp(60px,6vw,96px)] text-violet-hi">{t.businessDay12}</p>
              <p className="mt-4 max-w-[380px] text-mute-dark">{t.aboutProductionTimeText}</p>
              <dl className="mt-8 grid gap-5 border-t border-ink-line pt-6">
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

        <div className="wrap mt-8 h-[2px] bg-ink-line">
          <div ref={bar} className="h-[2px] origin-left rtl:origin-right scale-x-0 bg-violet-hi" />
        </div>
      </div>
    </section>
  );
}
