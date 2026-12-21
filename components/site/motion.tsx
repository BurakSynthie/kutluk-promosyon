"use client";

import { useEffect, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

let lenis: Lenis | null = null;

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) {
    // inner pages have no "home" section: back to the top instead
    if (id === "home") lenis ? lenis.scrollTo(0, { duration: 1.4 }) : window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export function stopScroll(stop: boolean) {
  if (!lenis) {
    document.documentElement.style.overflow = stop ? "hidden" : "";
    return;
  }
  if (stop) lenis.stop();
  else lenis.start();
}

/** Lenis smooth scroll driven by GSAP's ticker so ScrollTrigger stays in sync. */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis?.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);
  return null;
}

/**
 * Page-wide scroll motion, declared with data attributes:
 *  data-split      heading: lines rise out of a mask
 *  data-rise       block: fades up
 *  data-stagger    container: children rise one after another
 *  data-parallax   number: moves at a different speed while scrolling
 *  data-count      element: counts up to its own text once
 *  data-wipe       image box: revealed by a clip wipe
 * Re-runs when `dep` (the language) changes so split lines match the new text.
 */
export function useSiteMotion(dep: unknown) {
  // videos marked data-autoplay play only while on screen (and never under reduced motion)
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vids = Array.from(document.querySelectorAll<HTMLVideoElement>("video[data-autoplay]"));
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting && !reduce) v.play().catch(() => {});
          else v.pause();
        }),
      { rootMargin: "200px 0px" }
    );
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, [dep]);

  useIso(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let splits: SplitText[] = [];
    const cleanups: (() => void)[] = [];
    const heroDelay = 0.15;

    const ctx = gsap.context(() => {
      document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
        const s = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 105,
              duration: 1.2,
              ease: "expo.out",
              stagger: 0.08,
              delay: el.dataset.split === "now" ? heroDelay : 0,
              scrollTrigger:
                el.dataset.split === "now"
                  ? undefined
                  : { trigger: el, start: "top 88%", once: true },
            });
          },
        });
        splits.push(s);
      });

      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
        const inHero = !!el.closest("#home");
        gsap.from(el, {
          y: 48,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          delay: (Number(el.dataset.rise) || 0) + (inHero ? heroDelay : 0),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) => {
        // explicit end values: elements with their own CSS transitions report half-way values, which used to leave them invisible
        const kids = Array.from(el.children) as HTMLElement[];
        gsap.set(kids, { transition: "none" });
        gsap.fromTo(
          kids,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.07,
            clearProps: "transform,opacity,transition",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        el.style.willChange = "transform";
        const amt = Number(el.dataset.parallax) || 0.15;
        gsap.fromTo(
          el,
          { yPercent: -amt * 50 },
          {
            yPercent: amt * 50,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-wipe]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "expo.inOut",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }
        );
      });

      // dark bands open like a curtain as they arrive: rounded, inset, then full-bleed
      // clip-path scrubbing repaints large areas, so it runs on wide screens only
      gsap.utils.toArray<HTMLElement>(window.innerWidth >= 1024 ? "[data-curtain]" : "[data-none]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(0% 3% 0% 3% round 32px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 25%", scrub: true } }
        );
      });

      // marquee: always runs forward; scrolling only speeds it up for a moment
      // marquee: always runs forward and never stops while on screen; a quick scroll only speeds it up for a moment
      const bands = gsap.utils.toArray<HTMLElement>("[data-marquee]").map((el) => {
        const tw = gsap.to(el, { xPercent: -50, ease: "none", duration: 36, repeat: -1 });
        return { el, tw };
      });
      const io = new IntersectionObserver((entries) =>
        entries.forEach((e) => {
          const band = bands.find((x) => x.el === e.target);
          if (band) (e.isIntersecting ? band.tw.play() : band.tw.pause());
        })
      );
      bands.forEach((x) => io.observe(x.el));
      let lastY = window.scrollY;
      let lastT = performance.now();
      const onScroll = () => {
        const now = performance.now();
        const v = Math.abs(window.scrollY - lastY) / Math.max(1, now - lastT); // px per ms
        lastY = window.scrollY;
        lastT = now;
        const boost = 1 + Math.min(v * 2.5, 3);
        bands.forEach(({ tw }) => {
          if (tw.paused()) return;
          gsap.killTweensOf(tw);
          gsap.timeline().to(tw, { timeScale: boost, duration: 0.2 }).to(tw, { timeScale: 1, duration: 1.2 });
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => {
        io.disconnect();
        window.removeEventListener("scroll", onScroll);
        bands.forEach(({ tw }) => tw.kill());
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const final = el.textContent ?? "";
        const m = final.match(/[\d.,]+/);
        if (!m) return;
        const target = Number(m[0].replace(/[.,](?=\d{3})/g, "").replace(",", "."));
        if (!Number.isFinite(target)) return;
        const obj = { v: 0 };
        const fmt = (v: number) => {
          const n = Math.round(v);
          const s = target >= 1000 ? n.toLocaleString("tr-TR") : String(n);
          return final.replace(m[0], s);
        };
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onStart: () => {
            el.textContent = fmt(0);
          },
          onUpdate: () => {
            el.textContent = fmt(obj.v);
          },
          onComplete: () => {
            el.textContent = final;
          },
        });
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      cleanups.forEach((f) => f());
      splits.forEach((s) => s.revert());
      splits = [];
      ctx.revert();
    };
  }, [dep]);
}

export { gsap, ScrollTrigger };
