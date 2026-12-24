"use client";

import { useEffect, useRef, type RefObject } from "react";
import type { Lang } from "@/components/i18n";
import { gsap } from "./motion";
import { ensureSample, tagArt, useTag } from "./tag-store";

/* ---------- pendulum: one swing for everything that hangs on the page ---------- */

type Hung = { el: HTMLElement; on: boolean };
const hung = new Map<HTMLElement, Hung>();
let io: IntersectionObserver | null = null;
let angle = 0; // degrees
let speed = 0; // degrees per second
let twist = 0;
let twistTo = 0;
let lastY = 0;

function step(_: number, deltaMs: number) {
  const y = window.scrollY;
  const dy = Math.max(-120, Math.min(120, y - lastY));
  lastY = y;
  if (![...hung.values()].some((h) => h.on)) return;
  const dt = Math.min(deltaMs, 34) / 1000;
  // scrolling gives the string a push, gravity pulls it back, air slows it down
  speed += dy * 0.16;
  speed += (-angle * 26 - speed * 1.5) * dt;
  angle = Math.max(-7, Math.min(7, angle + speed * dt));
  twist += (twistTo - twist) * Math.min(1, dt * 3);
  const t = performance.now() / 1000;
  const a = angle + Math.sin(t * 1.05) * 0.9;
  const ry = twist + Math.sin(t * 0.62) * 7;
  hung.forEach((h) => {
    if (h.on) h.el.style.transform = `rotate(${a.toFixed(3)}deg) rotateY(${ry.toFixed(2)}deg)`;
  });
}

function onPointer(e: PointerEvent) {
  if (e.pointerType !== "mouse") return;
  twistTo = (e.clientX / window.innerWidth - 0.5) * 18;
}

/** Hangs an element: it swings with scrolling and turns a little toward the pointer. */
export function useHang(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!hung.size) {
      lastY = window.scrollY;
      gsap.ticker.add(step);
      window.addEventListener("pointermove", onPointer, { passive: true });
    }
    const h = { el, on: true };
    hung.set(el, h);
    io ??= new IntersectionObserver((es) =>
      es.forEach((e) => {
        const x = hung.get(e.target as HTMLElement);
        if (x) x.on = e.isIntersecting;
      })
    );
    io.observe(el);
    return () => {
      hung.delete(el);
      io?.unobserve(el);
      if (!hung.size) {
        gsap.ticker.remove(step);
        window.removeEventListener("pointermove", onPointer);
      }
    };
  }, [ref]);
}

/** A flick, as if a finger brushed the card. */
export const flick = (v: number) => {
  speed += v;
};

/* ---------- the tag ---------- */

/** The shared air freshener on its string. Fills its parent's width (4:5). `string` sets how far the string runs up. */
export function TagView({ lang, slot, label, string, className = "" }: { lang: Lang; slot?: string; label?: string; string?: string; className?: string }) {
  const tag = useTag();
  const cv = useRef<HTMLCanvasElement>(null);
  const cord = useRef<HTMLSpanElement>(null);
  const swing = useRef<HTMLDivElement>(null);
  useHang(swing);
  useEffect(() => ensureSample(lang), [lang]);
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const c = cv.current;
      const x = c?.getContext("2d");
      if (!c || !x) return;
      const { canvas, hole } = tagArt();
      x.clearRect(0, 0, c.width, c.height);
      x.drawImage(canvas, 0, 0, c.width, c.height);
      if (cord.current) {
        cord.current.style.left = `${hole.x / 10}%`;
        cord.current.style.setProperty("--hole", `${(hole.y / 1250) * 100}%`);
      }
    });
    return () => cancelAnimationFrame(id);
  }, [tag.logo, tag.s]);
  return (
    <div data-tag-slot={slot} className={`relative aspect-[4/5] ${className}`} style={{ perspective: 1400 }}>
      <div
        ref={swing}
        onPointerEnter={(e) => flick(e.movementX > 0 ? -26 : 26)}
        className="absolute inset-0 will-change-transform"
        style={{ transformOrigin: "50% -22vh" }}
      >
        <span
          ref={cord}
          className="cord"
          style={{ left: "50%", ...(string ? { ["--run" as string]: string } : {}), ["--hole" as string]: "20.4%" }}
          aria-hidden="true"
        />
        <canvas ref={cv} width={1000} height={1250} className="absolute inset-0 h-full w-full" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} />
      </div>
    </div>
  );
}

/** Wide screens: as the page scrolls, the tag leaves the hero and comes down into the preview studio. */
export function TagTraveler({ lang }: { lang: Lang }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const from = document.querySelector<HTMLElement>('[data-tag-slot="hero"]');
      const to = document.querySelector<HTMLElement>('[data-tag-slot="studio"]');
      const stage = document.getElementById("studio-stage");
      if (!from || !to || !stage) return;
      const show = (a: boolean, b: boolean, c: boolean) => {
        from.style.visibility = a ? "" : "hidden";
        el.style.visibility = b ? "visible" : "hidden";
        to.style.visibility = c ? "" : "hidden";
      };
      let width = 0;
      const place = () => {
        const vh = window.innerHeight;
        // starts with the first scroll, lands when the stage reaches the middle of the screen
        const endY = stage.parentElement!.getBoundingClientRect().top + window.scrollY - vh * 0.34;
        const p = Math.max(0, Math.min(1, (window.scrollY - 10) / Math.max(1, endY - 10)));
        if (p <= 0) return show(true, false, false);
        if (p >= 1) return show(false, false, true);
        show(false, true, false);
        const a = from.getBoundingClientRect();
        const b = to.getBoundingClientRect();
        const e = p * p * (3 - 2 * p);
        const w = a.width + (b.width - a.width) * e;
        if (Math.abs(w - width) > 0.1) {
          width = w;
          el.style.width = `${w}px`;
        }
        const top = a.top + (b.top - a.top) * e;
        // the string hangs from the header line, then from the top edge once the header has slid away
        el.style.setProperty("--run", `${Math.max(8, top - 84 * Math.max(0, 1 - p * 4)).toFixed(1)}px`);
        el.style.transform = `translate3d(${a.left + (b.left - a.left) * e}px, ${top}px, 0)`;
        el.style.color = e > 0.35 ? "#1c1640" : "#cfc8ff";
        el.style.setProperty("--cord", String(p > 0.82 ? Math.max(0, 1 - (p - 0.82) / 0.16) : 1));
      };
      gsap.ticker.add(place);
      return () => {
        gsap.ticker.remove(place);
        [from, to].forEach((x) => (x.style.visibility = ""));
        el.style.visibility = "hidden";
      };
    });
    return () => mm.revert();
  }, [lang]);
  return (
    <div ref={box} className="pointer-events-none fixed left-0 top-0 z-30 transition-colors duration-500" style={{ visibility: "hidden", width: 400 }} aria-hidden="true">
      <TagView lang={lang} />
    </div>
  );
}
