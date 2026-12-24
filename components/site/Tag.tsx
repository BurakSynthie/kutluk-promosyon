"use client";

import { useEffect, useRef, type RefObject } from "react";
import type { Lang } from "@/components/i18n";
import { gsap } from "./motion";
import { paintTag } from "./tag-paint";
import { ensureSample, tagLayers, useTag } from "./tag-store";

/* ---------- physics: one cord, one card, shared by every place that shows them ----------
   A card on a slightly elastic cord: the cord swings slowly, the card rocks on the cord's end,
   the cord bellies out behind the movement, stretches when the page brakes, and unwinds when twisted. */

const sim = {
  swing: 0.1, vSwing: 0,
  tilt: 0.16, vTilt: 0,
  bow: 0, vBow: 0,
  pull: 0, vPull: 0, // stretch of the cord, fraction of the width
  spin: 0.5, vSpin: 0,
  held: null as null | { swing: number; pull: number },
  aim: 0,
  still: false,
};
const live = new Map<object, { on: boolean; draw: () => void }>();
let lastY = 0;
let lastV = 0;
let left = 0;
/** drawing resolution; steps down for good on devices that cannot keep up */
let maxDpr = 2;
let slow = 0;

function integrate(h: number, wind: number, jolt: number, t: number) {
  const s = sim;
  // a faint draught keeps it alive when nobody touches it
  const air = Math.sin(t * 0.83) * 0.045 + Math.sin(t * 1.37 + 1.3) * 0.03;
  let aSwing = -7.2 * Math.sin(s.swing) - 0.62 * s.vSwing + air + wind;
  if (s.held) aSwing = (s.held.swing - s.swing) * 260 - s.vSwing * 26;
  s.vSwing += aSwing * h;
  s.swing += s.vSwing * h;
  // the card lags behind the cord's end, overshoots, and rocks back
  const aTilt = -44 * (s.tilt - s.swing * 0.55) - 2.3 * (s.vTilt - s.vSwing * 0.4) - aSwing * 0.85;
  s.vTilt += aTilt * h;
  s.tilt += s.vTilt * h;
  s.vBow += (-95 * s.bow - 7 * s.vBow - aSwing * 0.5) * h;
  s.bow += s.vBow * h;
  let aPull = -150 * s.pull - 8.5 * s.vPull + jolt;
  if (s.held) aPull = (s.held.pull - s.pull) * 260 - s.vPull * 26;
  s.vPull += aPull * h;
  s.pull += s.vPull * h;
  s.vSpin += (-5.2 * (s.spin - s.aim - Math.sin(t * 0.47) * 0.13) - 0.85 * s.vSpin + s.vSwing * 0.5) * h;
  s.spin += s.vSpin * h;
}

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

function tick(_: number, delta: number) {
  const y = window.scrollY;
  const dt = clamp(delta, 1, 50) / 1000;
  const v = clamp((y - lastY) / dt / Math.max(1, window.innerHeight), -6, 6); // screens per second
  lastY = y;
  if (![...live.values()].some((l) => l.on)) return;
  slow = clamp(slow + (delta > 24 && delta < 120 ? 1 : -0.5), 0, 50);
  if (slow >= 50 && maxDpr > 1) {
    maxDpr = Math.max(1, maxDpr - 0.5);
    slow = 0;
  }
  if (!sim.still) {
    const jolt = clamp((v - lastV) / dt, -60, 60) * 0.16;
    left += dt;
    const h = 1 / 240;
    while (left >= h) {
      integrate(h, v * 0.62, jolt, performance.now() / 1000);
      left -= h;
    }
    sim.swing = clamp(sim.swing, -0.6, 0.6);
    sim.tilt = clamp(sim.tilt, -0.75, 0.75);
    sim.bow = clamp(sim.bow, -0.09, 0.09);
    sim.pull = clamp(sim.pull, -1.6, 0.16);
    sim.spin = clamp(sim.spin, -1.1, 1.1);
  }
  lastV = v;
  live.forEach((l) => l.on && l.draw());
}

function onPointer(e: PointerEvent) {
  if (e.pointerType === "mouse") sim.aim = -(e.clientX / window.innerWidth - 0.5) * 0.5;
}

let io: IntersectionObserver | null = null;
const seen = new WeakMap<Element, { on: boolean }>();

function join(id: object, el: Element, draw: () => void) {
  if (!live.size) {
    lastY = window.scrollY;
    sim.still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (sim.still) Object.assign(sim, { swing: 0, tilt: 0, spin: 0.12, pull: 0 });
    gsap.ticker.add(tick);
    window.addEventListener("pointermove", onPointer, { passive: true });
  }
  const entry = { on: true, draw };
  live.set(id, entry);
  seen.set(el, entry);
  io ??= new IntersectionObserver((es) => es.forEach((e) => {
    const s = seen.get(e.target);
    if (s) s.on = e.isIntersecting;
  }), { rootMargin: "20%" });
  io.observe(el);
  return () => {
    live.delete(id);
    io?.unobserve(el);
    if (!live.size) {
      gsap.ticker.remove(tick);
      window.removeEventListener("pointermove", onPointer);
    }
  };
}

/** Lets a photo swing with the same movement. */
export function useHang(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return join({}, el, () => {
      el.style.transform = `translateY(${(sim.pull * 60).toFixed(1)}px) rotate(${((sim.swing * 0.45 + sim.tilt * 0.4) * 57.3).toFixed(2)}deg)`;
    });
  }, [ref]);
}

/** A nudge, as if a finger brushed the card. */
export const flick = (v: number) => {
  sim.vSpin += v * 0.075;
  sim.vSwing += v * 0.011;
  sim.vPull += 0.35;
};

/* ---------- the tag ---------- */

const SIDE = 0.36; // room left and right, fraction of the tag's width
const BELOW = 0.12;

/** Shared settings that the traveling copy changes every frame. */
type Live = { off?: boolean; fadeTop?: () => [number, number]; ghost?: () => [number, number]; shadow?: () => number };

/**
 * The shared air freshener. Its box is 4:5 like the card's canvas; the drawing itself runs past the box:
 * `up` is how far the cord is drawn above it (fraction of the width).
 */
export function TagView({ lang, slot, label, up = 0.35, fade, dark, control, grab = true, className = "" }: {
  lang: Lang;
  slot?: string;
  label?: string;
  up?: number;
  /** the cord comes out from behind the header */
  fade?: boolean;
  dark?: boolean;
  control?: RefObject<Live>;
  grab?: boolean;
  className?: string;
}) {
  const tag = useTag();
  const box = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => ensureSample(lang), [lang]);

  // the first tag on the page comes down on its cord and bounces out
  useEffect(() => {
    if (slot !== "hero" || window.scrollY > 40 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    Object.assign(sim, { pull: -1.5, vPull: 0, swing: 0.13, tilt: 0.05, spin: 0.9 });
  }, [slot]);

  useEffect(() => {
    const b = box.current;
    const c = cv.current;
    const x = c?.getContext("2d");
    if (!b || !c || !x) return;
    let w = 0;
    let line = 0; // where the header's rule crosses this canvas; the cord comes out from behind it
    const measure = () => {
      w = b.offsetWidth;
      line = w * up - (b.getBoundingClientRect().top + window.scrollY - 82);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(b);
    const draw = () => {
      if (!w || b.style.visibility === "hidden" || control?.current.off) return;
      const l = tagLayers();
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const cw = Math.round(w * (1 + SIDE * 2) * dpr);
      const ch = Math.round(w * (1.25 + up + BELOW) * dpr);
      if (c.width !== cw || c.height !== ch) {
        c.width = cw;
        c.height = ch;
      }
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.clearRect(0, 0, cw, ch);
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const ox = w * SIDE;
      const oy = w * up;
      // the hole hangs on the end of the cord: 1.5 widths of it, wherever it is tied
      const L = 1.5;
      const hx = ox + (l.hole.x / 1000 - Math.sin(sim.swing) * L * 0.62) * w;
      const hy = oy + (l.hole.y / 1000 - (1 - Math.cos(sim.swing)) * L + sim.pull) * w;
      paintTag(x, l, { x: hx, y: hy, w, swing: sim.swing * 0.62, tilt: sim.tilt, bow: sim.bow, spin: sim.spin, reach: Math.max(0.4, up + l.hole.y / 1000 + sim.pull + 0.06), shadow: control?.current.shadow?.() ?? (dark ? 0 : 1) });
      const eraser = (y0: number, y1: number, a0: number, a1: number) => {
        x.globalCompositeOperation = "destination-out";
        const g = x.createLinearGradient(0, y0, 0, y1);
        g.addColorStop(0, `rgba(0,0,0,${a0})`);
        g.addColorStop(1, `rgba(0,0,0,${a1})`);
        x.fillStyle = g;
        x.fillRect(0, a0 === a1 ? y0 : 0, w * 3, a0 === a1 ? y1 - y0 : y1);
        x.globalCompositeOperation = "source-over";
      };
      const f = control?.current.fadeTop?.() ?? (fade ? [line, line + 18] : null);
      if (f) eraser(f[0], f[1], 1, 0);
      const gh = control?.current.ghost?.();
      if (gh && gh[1] > 0) eraser(0, gh[0], gh[1], gh[1]);
    };
    const off = join(c, c, draw);
    draw();
    return () => {
      off();
      ro.disconnect();
    };
  }, [up, fade, dark, control]);

  // reduced motion: nothing ticks visibly, so repaint when the design changes
  useEffect(() => {
    if (cv.current) live.get(cv.current)?.draw();
  }, [tag.logo, tag.s]);

  /* take the card and let it go */
  const from = useRef<{ x: number; y: number; w: number } | null>(null);
  const move = (e: React.PointerEvent) => {
    const f = from.current;
    if (!f) return;
    sim.held = { swing: clamp(-(e.clientX - f.x) / f.w / 0.93, -0.5, 0.5), pull: clamp(((e.clientY - f.y) / f.w) * 0.35, -0.05, 0.13) };
  };
  const drop = () => {
    from.current = null;
    sim.held = null;
  };
  return (
    <div ref={box} data-tag-slot={slot} className={`relative aspect-[4/5] ${className}`}>
      <canvas
        ref={cv}
        className="pointer-events-none absolute max-w-none"
        style={{ left: `${-SIDE * 100}%`, width: `${(1 + SIDE * 2) * 100}%`, bottom: `${(-BELOW / 1.25) * 100}%` }}
        role={label ? "img" : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
      />
      {grab && (
        <div
          className="absolute inset-x-[22%] bottom-[20%] top-[14%] cursor-grab touch-pan-y select-none active:cursor-grabbing"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            from.current = { x: e.clientX + sim.swing * 0.93 * e.currentTarget.parentElement!.offsetWidth, y: e.clientY, w: e.currentTarget.parentElement!.offsetWidth };
          }}
          onPointerMove={move}
          onPointerUp={drop}
          onPointerCancel={drop}
          onPointerEnter={(e) => e.pointerType === "mouse" && !from.current && flick(clamp(e.movementX, -12, 12) * -1.6)}
          aria-hidden="true"
        />
      )}
    </div>
  );
}

/** Wide screens: as the page scrolls, the tag leaves the hero and comes down into the preview studio. */
export function TagTraveler({ lang }: { lang: Lang }) {
  const box = useRef<HTMLDivElement>(null);
  const control = useRef<Live>({ off: true });
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const from = document.querySelector<HTMLElement>('[data-tag-slot="hero"]');
      const to = document.querySelector<HTMLElement>('[data-tag-slot="studio"]');
      const stage = document.getElementById("studio-stage");
      if (!from || !to || !stage) return;
      const UP = 1.15;
      let width = 0;
      let top = 0;
      let p = 0;
      let e = 0;
      control.current.fadeTop = () => {
        const canvasTop = top - UP * width;
        return [80 - canvasTop, 100 - canvasTop];
      };
      // near the end the cord above the stage lets go, because there it hangs from the stage itself
      control.current.ghost = () => [stage.getBoundingClientRect().top - (top - UP * width), clamp((p - 0.8) / 0.18, 0, 1)];
      control.current.shadow = () => clamp((e - 0.3) / 0.4, 0, 1);
      const show = (a: boolean, b: boolean, c: boolean) => {
        from.style.visibility = a ? "" : "hidden";
        el.style.visibility = b ? "visible" : "hidden";
        control.current.off = !b;
        to.style.visibility = c ? "" : "hidden";
      };
      const place = () => {
        const vh = window.innerHeight;
        // starts with the first scroll, lands when the stage reaches the middle of the screen
        const endY = stage.parentElement!.getBoundingClientRect().top + window.scrollY - vh * 0.34;
        p = clamp((window.scrollY - 10) / Math.max(1, endY - 10), 0, 1);
        if (p <= 0) return show(true, false, false);
        if (p >= 1) return show(false, false, true);
        show(false, true, false);
        const a = from.getBoundingClientRect();
        const b = to.getBoundingClientRect();
        e = p * p * (3 - 2 * p);
        const w = a.width + (b.width - a.width) * e;
        if (Math.abs(w - width) > 0.1) {
          width = w;
          el.style.width = `${w}px`;
        }
        top = a.top + (b.top - a.top) * e;
        el.style.transform = `translate3d(${a.left + (b.left - a.left) * e}px, ${top}px, 0)`;
      };
      // before the drawing tick, so position and picture belong to the same frame
      gsap.ticker.add(place, false, true);
      return () => {
        gsap.ticker.remove(place);
        [from, to].forEach((x) => (x.style.visibility = ""));
        el.style.visibility = "hidden";
      };
    });
    return () => mm.revert();
  }, [lang]);
  return (
    <div ref={box} className="pointer-events-none fixed left-0 top-0 z-30" style={{ visibility: "hidden", width: 400 }} aria-hidden="true">
      <TagView lang={lang} up={1.15} control={control} grab={false} />
    </div>
  );
}
