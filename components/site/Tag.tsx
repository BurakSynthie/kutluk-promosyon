"use client";

import { useEffect, useRef, type RefObject } from "react";
import type { Lang } from "@/components/i18n";
import { paintTag } from "./tag-paint";
import { flick, join, mine, quality, redraw, type Sim } from "./tag-sim";
import { ensureSample, tagLayers, useTag } from "./tag-store";
import type { TagLayers } from "./studio-render";
import { addTick, clamp, idle, reduced, removeTick } from "./ticker";

export { flick };

/** room left and right of the card's box and below it, fractions of its width */
export const SIDE = 0.36;
export const BELOW = 0.12;

/** Lets a photo swing with the visitor's own tag. */
export function useHang(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return join(el, mine, () => {
      el.style.transform = `translateY(${(mine.pull * 60).toFixed(1)}px) rotate(${((mine.swing * 0.45 + mine.tilt * 0.4) * 57.3).toFixed(2)}deg)`;
    });
  }, [ref]);
}

/** Settings that the traveling copy changes every frame. */
type Live = { off?: boolean; fadeTop?: () => [number, number]; ghost?: () => [number, number]; shadow?: () => number };

export type HangOptions = {
  sim: Sim;
  layers: () => TagLayers | null;
  /** how far the cord is drawn above the box, fraction of the width */
  up: number;
  /** cast shadow 0..1 */
  shadow?: number;
  /** canvas y where the cord comes out from behind something, e.g. the header's rule */
  from?: () => number;
  control?: RefObject<Live>;
};

/** Keeps `c` painted with one hanging tag. The box is 4:5 like the card's canvas; the drawing runs past it. */
export function hang(b: HTMLElement, c: HTMLCanvasElement, o: HangOptions, onFirst?: () => void) {
  const x = c.getContext("2d");
  if (!x) return () => {};
  let w = 0;
  let first = true;
  const measure = () => {
    w = b.offsetWidth;
  };
  measure();
  const ro = new ResizeObserver(() => {
    measure();
    redraw(c);
  });
  ro.observe(b);
  const { sim, up } = o;
  const draw = () => {
    const l = o.layers();
    if (!w || !l || b.style.visibility === "hidden" || o.control?.current.off) return;
    const dpr = Math.min(window.devicePixelRatio || 1, quality.dpr);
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
    paintTag(x, l, {
      x: ox + (l.hole.x / 1000 - Math.sin(sim.swing) * L * 0.62) * w,
      y: oy + (l.hole.y / 1000 - (1 - Math.cos(sim.swing)) * L + sim.pull) * w,
      w,
      swing: sim.swing * 0.62,
      tilt: sim.tilt,
      bow: sim.bow,
      spin: sim.spin,
      reach: Math.max(0.4, up + l.hole.y / 1000 + sim.pull + 0.06),
      shadow: o.control?.current.shadow?.() ?? o.shadow ?? 1,
    });
    // rubs out what lies above a line: fully, or fading over a few pixels
    const rub = (y0: number, y1: number, a0: number, a1: number) => {
      x.globalCompositeOperation = "destination-out";
      const g = x.createLinearGradient(0, y0, 0, y1);
      g.addColorStop(0, `rgba(0,0,0,${a0})`);
      g.addColorStop(1, `rgba(0,0,0,${a1})`);
      x.fillStyle = g;
      x.fillRect(0, 0, w * 3, y1);
      x.globalCompositeOperation = "source-over";
    };
    const line = o.from?.();
    const f = o.control?.current.fadeTop?.() ?? (line === undefined ? null : [line, line + 18]);
    if (f) rub(f[0], f[1], 1, 0);
    const gh = o.control?.current.ghost?.();
    if (gh && gh[1] > 0) rub(0, gh[0], gh[1], gh[1]);
    if (first) {
      first = false;
      onFirst?.();
    }
  };
  const off = join(c, sim, draw);
  return () => {
    off();
    ro.disconnect();
  };
}

export const canvasBox = (up: number) => ({
  left: `${-SIDE * 100}%`,
  width: `${(1 + SIDE * 2) * 100}%`,
  bottom: `${(-BELOW / 1.25) * 100}%`,
  aspectRatio: `${1 + SIDE * 2} / ${1.25 + up + BELOW}`,
});

/** The visitor's air freshener. */
export function TagView({
  lang,
  slot,
  label,
  up = 0.35,
  header,
  still,
  dark,
  control,
  grab = true,
  className = "",
}: {
  lang: Lang;
  slot?: string;
  label?: string;
  up?: number;
  /** the cord comes out from behind the page header */
  header?: boolean;
  /** picture shown until the drawing takes over */
  still?: string;
  dark?: boolean;
  control?: RefObject<Live>;
  grab?: boolean;
  className?: string;
}) {
  const tag = useTag();
  const box = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const pic = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const b = box.current;
    const c = cv.current;
    if (!b || !c) return;
    let stop = () => {};
    let gone = false;
    const start = () => {
      if (gone) return;
      ensureSample(lang);
      const line = () => b.offsetWidth * up - (b.getBoundingClientRect().top + window.scrollY - 82);
      stop = hang(b, c, { sim: mine, layers: tagLayers, up, shadow: dark ? 0 : 1, from: header ? line : undefined, control }, () => {
        const p = pic.current;
        if (!p) return;
        p.style.display = "none";
        // it hung still in the picture; now a breath of air catches it
        if (!reduced()) Object.assign(mine, { vSwing: 0.34, vSpin: 1.1, vTilt: 0.2 });
      });
    };
    // with a picture in place there is no hurry: first let the page settle and the picture finish coming down
    if (pic.current) {
      const wait = Promise.all([
        ...pic.current.getAnimations({ subtree: true }).map((a) => a.finished.catch(() => {})),
        idle(),
      ]);
      wait.then(start);
    } else start();
    return () => {
      gone = true;
      stop();
    };
  }, [lang, up, header, dark, control]);

  // when nothing moves, repaint after a change of design
  useEffect(() => redraw(cv.current), [tag.logo, tag.s]);

  /* take the card and let it go */
  const from = useRef<{ x: number; y: number; w: number } | null>(null);
  return (
    <div ref={box} data-tag-slot={slot} className={`relative aspect-[4/5] ${className}`}>
      <canvas ref={cv} className="pointer-events-none absolute h-auto max-w-none" style={canvasBox(up)} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} />
      {still && (
        <div ref={pic} className="tag-still pointer-events-none absolute" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${still}-1200.webp`} srcSet={`${still}-640.webp 640w, ${still}-1200.webp 1200w`} sizes="(min-width: 1024px) 880px, 520px" alt="" fetchPriority="high" className="block h-auto w-full" />
        </div>
      )}
      {grab && (
        <div
          className="absolute inset-x-[22%] bottom-[20%] top-[14%] cursor-grab touch-pan-y select-none active:cursor-grabbing"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            const w = e.currentTarget.parentElement!.offsetWidth;
            from.current = { x: e.clientX + mine.swing * 0.93 * w, y: e.clientY, w };
          }}
          onPointerMove={(e) => {
            const f = from.current;
            if (f) mine.held = { swing: clamp(-(e.clientX - f.x) / f.w / 0.93, -0.5, 0.5), pull: clamp(((e.clientY - f.y) / f.w) * 0.35, -0.05, 0.13) };
          }}
          onPointerUp={() => (from.current = mine.held = null)}
          onPointerCancel={() => (from.current = mine.held = null)}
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
    const from = document.querySelector<HTMLElement>('[data-tag-slot="hero"]');
    const studio = () => document.querySelector<HTMLElement>('[data-tag-slot="studio"]');
    let to = studio();
    const stage = document.getElementById("studio-stage");
    if (!el || !from || !to || !stage) return;
    const UP = 1.15;
    let width = 0;
    let top = 0;
    let p = 0;
    let e = 0;
    let shown = "";
    control.current.fadeTop = () => {
      const canvasTop = top - UP * width;
      return [80 - canvasTop, 100 - canvasTop];
    };
    // near the end the cord above the stage lets go, because there it hangs from the stage itself
    control.current.ghost = () => [stage.getBoundingClientRect().top - (top - UP * width), clamp((p - 0.62) / 0.2, 0, 1)];
    control.current.shadow = () => clamp((e - 0.3) / 0.4, 0, 1);
    const show = (who: "hero" | "way" | "studio") => {
      if (who === shown) return;
      shown = who;
      from.style.visibility = who === "hero" ? "" : "hidden";
      el.style.visibility = who === "way" ? "visible" : "hidden";
      control.current.off = who !== "way";
      if (to) to.style.visibility = who === "studio" ? "" : "hidden";
      redraw(from.querySelector("canvas"));
      redraw(to?.querySelector("canvas") ?? null);
    };
    const place = () => {
      // the studio swaps its tag when it changes from wall to car
      if (!to?.isConnected) {
        to = studio();
        shown = "";
      }
      if (!to) return;
      const vh = window.innerHeight;
      // starts with the first scroll, lands when the stage reaches the middle of the screen
      const endY = stage.parentElement!.getBoundingClientRect().top + window.scrollY - vh * 0.34;
      p = clamp((window.scrollY - 10) / Math.max(1, endY - 10), 0, 1);
      if (p <= 0) return show("hero");
      if (p >= 1) return show("studio");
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
      show("way");
    };
    // while the page moves, before the drawing tick, so position and picture belong to the same frame
    let until = 0;
    const follow = (now: number) => {
      place();
      if (now > until) removeTick(follow);
    };
    const onScroll = () => {
      until = performance.now() + 200;
      addTick(follow, 1);
    };
    const mq = matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const set = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      removeTick(follow);
      if (mq.matches) {
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        place();
      } else {
        from.style.visibility = "";
        if (to) to.style.visibility = "";
        el.style.visibility = "hidden";
        control.current.off = true;
        shown = "";
      }
    };
    set();
    mq.addEventListener("change", set);
    return () => {
      mq.removeEventListener("change", set);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      removeTick(follow);
      from.style.visibility = "";
      if (to) to.style.visibility = "";
    };
  }, [lang]);
  return (
    <div ref={box} className="pointer-events-none fixed left-0 top-0 z-30" style={{ visibility: "hidden", width: 400 }} aria-hidden="true">
      <TagView lang={lang} up={1.15} control={control} grab={false} />
    </div>
  );
}
