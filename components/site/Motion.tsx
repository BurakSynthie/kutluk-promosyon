"use client";

import { useEffect } from "react";
import { scrollToId, setLenis } from "./scroll";
import { addTick, reduced, removeTick } from "./ticker";

/**
 * Page-wide motion, declared in the markup and played by CSS, so it runs on the compositor and the page
 * stays free while it moves. This component only says when.
 *   data-split     heading made of <Words>: the words rise out of their masks
 *   data-rise      block: fades up (value = delay in seconds)
 *   data-stagger   container: its children fade up one after another
 *   data-wipe      picture box: opens from the bottom
 *   data-marquee   endless band: runs while on screen, hurries a little when the page is scrolled
 *   video[data-autoplay]  plays while on screen
 * Links to a section on the same page (#fiyatlar) glide there.
 */
export default function Motion() {
  useEffect(() => {
    (window as unknown as { __motion?: number }).__motion = 1;
    const still = reduced();
    const stops: (() => void)[] = [];

    /* ---- reveals ---- */
    const reveal = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          reveal.unobserve(el);
          if (el.dataset.rise) el.style.animationDelay = `${el.dataset.rise}s`;
          if ("stagger" in el.dataset) Array.from(el.children).forEach((c, i) => ((c as HTMLElement).style.animationDelay = `${Math.min(i, 12) * 0.07}s`));
          el.classList.add("in");
        }),
      { rootMargin: "0px 0px -9% 0px" }
    );
    document.querySelectorAll("[data-split],[data-rise],[data-stagger],[data-wipe]").forEach((el) => reveal.observe(el));
    stops.push(() => reveal.disconnect());

    /* ---- videos and bands only work while they can be seen ---- */
    const bands = new Set<Animation>();
    const seen = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          const el = e.target;
          if (el instanceof HTMLVideoElement) {
            if (e.isIntersecting && !still) el.play().catch(() => {});
            else el.pause();
            return;
          }
          el.getAnimations().forEach((a) => {
            if (e.isIntersecting) {
              a.play();
              bands.add(a);
            } else {
              a.pause();
              bands.delete(a);
            }
          });
        }),
      { rootMargin: "120px 0px" }
    );
    document.querySelectorAll("video[data-autoplay],[data-marquee]").forEach((el) => seen.observe(el));
    stops.push(() => seen.disconnect());

    /* ---- bands hurry while the page moves ---- */
    let y = window.scrollY;
    let rate = 1;
    const hurry = (_: number, dt: number) => {
      const v = Math.abs(window.scrollY - y) / Math.max(1, dt);
      y = window.scrollY;
      const goal = 1 + Math.min(v * 2.2, 3);
      rate += (goal - rate) * (1 - Math.exp(-dt / (goal > rate ? 58 : 325)));
      if (rate < 1.01) {
        rate = 1;
        removeTick(hurry);
      }
      bands.forEach((a) => a.updatePlaybackRate(rate));
    };
    const onScroll = () => bands.size && addTick(hurry);
    window.addEventListener("scroll", onScroll, { passive: true });
    stops.push(() => {
      window.removeEventListener("scroll", onScroll);
      removeTick(hurry);
    });

    /* ---- section links ---- */
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href*='#']");
      if (!a || a.target || a.pathname !== location.pathname || a.hash.length < 2) return;
      if (!scrollToId(decodeURIComponent(a.hash.slice(1)))) return;
      e.preventDefault();
      history.replaceState(null, "", a.hash === "#home" ? location.pathname : a.hash);
    };
    document.addEventListener("click", onClick);
    stops.push(() => document.removeEventListener("click", onClick));

    /* ---- smooth wheel scrolling, only where there is a wheel ---- */
    let gone = false;
    if (!still && matchMedia("(hover: hover) and (pointer: fine)").matches)
      import("lenis").then(({ default: Lenis }) => {
        if (gone) return;
        const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
        setLenis(lenis);
        const raf = (now: number) => lenis.raf(now);
        addTick(raf, 0);
        stops.push(() => {
          removeTick(raf);
          lenis.destroy();
          setLenis(null);
        });
      });

    return () => {
      gone = true;
      stops.forEach((f) => f());
    };
  }, []);
  return null;
}
