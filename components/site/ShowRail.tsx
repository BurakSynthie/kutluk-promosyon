"use client";

import { useEffect, useRef } from "react";
import type { TagLayers } from "./studio-render";
import { join, quality, redraw, Sim } from "./tag-sim";
import { paintTag } from "./tag-paint";
import { addTick, clamp, idle, reduced, removeTick } from "./ticker";

/**
 * Real orders, cut out of their photos, hanging on one rail. They swing with the page, with the rail as it slides,
 * and when somebody touches them.
 * The first one is narrow, so phones show that there is more to come.
 * All lengths are fractions of the unit `--u`, the width of a tag's own 1000-unit canvas.
 */
const ORDERS = [
  { id: "elmas", hole: [502, 281], lip: 64, edge: "#24457d", size: 1, cell: 0.93, off: 0.004, cord: 0.4 },
  { id: "araba", hole: [500, 470], lip: 40, edge: "#0b0b0b", size: 1.36, cell: 1.32, off: 0.094, cord: 0.6 },
  { id: "tir", hole: [500, 330], lip: 85, edge: "#b9bcc6", size: 1, cell: 1, off: -0.025, cord: 0.66 },
  { id: "stefano", hole: [500, 280], lip: 45, edge: "#050507", size: 1, cell: 0.84, off: 0, cord: 0.44 },
  { id: "altigen", hole: [500, 300], lip: 56, edge: "#1d1d1b", size: 0.98, cell: 1.02, off: 0.01, cord: 0.72 },
  { id: "teknik", hole: [501, 277], lip: 42, edge: "#050507", size: 1, cell: 0.84, off: 0, cord: 0.5 },
] as const;
export type OrderId = (typeof ORDERS)[number]["id"];

const HIGH = 1.52; // height of the strip
const RAIL = 0.075; // the rail's middle
const SPARE = 0.3; // room to swing, left and right of a cell

/** gives way more and more towards `max`, so a wild swing never leaves its canvas */
const soft = (v: number, max: number) => max * Math.tanh(v / max);

export default function ShowRail({ names, alt }: { names: Record<OrderId, string>; alt: string }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const sims = useRef<Record<string, Sim>>({});

  useEffect(() => {
    const el = root.current!;
    const tr = track.current!;
    const stops: (() => void)[] = [];
    let gone = false;
    ORDERS.forEach((o, i) => (sims.current[o.id] ??= new Sim(clamp(o.cord * 0.9, 0.36, 1), i * 1.9)));

    const hangOne = async (o: (typeof ORDERS)[number]) => {
      const li = tr.querySelector<HTMLElement>(`[data-order="${o.id}"]`)!;
      const cv = li.querySelector("canvas")!;
      const pic = li.querySelector("img")!;
      const img = new Image();
      img.src = `/img/asili-${o.id}.webp`;
      await img.decode();
      await idle(400);
      if (gone) return;
      const { layersFromPhoto } = await import("./studio-render");
      // printed only as finely as this screen shows it
      const fine = clamp(((li.offsetHeight / HIGH) * o.size * Math.min(window.devicePixelRatio || 1, quality.dpr) * 1.1) / 1000, 0.4, 1);
      const layers: TagLayers = layersFromPhoto(img, { hole: { x: o.hole[0], y: o.hole[1] }, lip: o.lip, edge: o.edge }, fine);
      const x = cv.getContext("2d");
      if (!x || gone) return;
      const sim = sims.current[o.id];
      let u = 0;
      const ro = new ResizeObserver(() => {
        u = li.offsetHeight / HIGH;
        redraw(cv);
      });
      const draw = () => {
        if (!u) return;
        const dpr = Math.min(window.devicePixelRatio || 1, quality.dpr);
        const cw = Math.round((o.cell + SPARE * 2) * u * dpr);
        const ch = Math.round((HIGH + 0.06) * u * dpr);
        if (cv.width !== cw || cv.height !== ch) {
          cv.width = cw;
          cv.height = ch;
        }
        x.setTransform(1, 0, 0, 1, 0, 0);
        x.clearRect(0, 0, cw, ch);
        x.setTransform(dpr, 0, 0, dpr, 0, 0);
        const w = u * o.size;
        const L = o.cord * u;
        const phi = soft(sim.swing * 0.7, 0.27);
        const cx = (SPARE + o.cell / 2 + o.off) * u;
        paintTag(x, layers, {
          x: cx - Math.sin(phi) * L,
          y: RAIL * u + Math.cos(phi) * L + sim.pull * w * 0.5,
          w,
          swing: phi,
          tilt: soft(sim.tilt, 0.4),
          bow: sim.bow * 0.6,
          spin: sim.spin,
          reach: L / w + sim.pull * 0.5,
          open: 0.1,
          cord: 0.94 / o.size,
        });
        pic.style.visibility = "hidden";
      };
      ro.observe(li);
      stops.push(() => ro.disconnect(), join(cv, sim, draw));
    };

    /* the rail: slides with the page on wide screens, by hand on phones; its cards lag behind */
    const wide = matchMedia("(min-width: 1024px)");
    const still = reduced();
    let x = 0;
    let v = 0;
    let quiet = 0;
    const rail = (_: number, dt: number) => {
      const s = Math.max(4, dt) / 1000;
      const old = x;
      if (wide.matches) {
        const b = el.getBoundingClientRect();
        const p = clamp((window.innerHeight * 0.92 - b.top) / (window.innerHeight * 0.92 + b.height * 0.7), 0, 1);
        const room = Math.max(0, tr.scrollWidth - el.clientWidth);
        const goal = -room * p * (document.documentElement.dir === "rtl" ? -1 : 1);
        x = still ? goal : x + (goal - x) * (1 - Math.exp(-s * 7));
        tr.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      } else {
        x = -el.scrollLeft;
        if (tr.style.transform) tr.style.transform = "";
      }
      const nv = (x - old) / s;
      const a = clamp((nv - v) / s, -9000, 9000);
      v = nv;
      const u = el.offsetHeight / HIGH || 1;
      for (const o of ORDERS) sims.current[o.id].push = still ? 0 : clamp((a / (o.cord * u)) * 0.3 + (v / u) * 0.5, -9, 9);
      quiet = Math.abs(nv) < 0.5 ? quiet + 1 : 0;
      if (quiet > 20) {
        for (const o of ORDERS) sims.current[o.id].push = 0;
        v = 0;
        removeTick(rail);
      }
    };
    const go = () => {
      quiet = 0;
      addTick(rail, 1);
    };

    const io = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting) {
          window.addEventListener("scroll", go, { passive: true });
          go();
        } else window.removeEventListener("scroll", go);
      },
      { rootMargin: "100px" }
    );
    io.observe(el);
    el.addEventListener("scroll", go, { passive: true });
    window.addEventListener("resize", go);

    // the pictures are only fetched when the visitor comes near
    const near = new IntersectionObserver(
      (es) => {
        if (!es[0].isIntersecting) return;
        near.disconnect();
        (async () => {
          for (const o of ORDERS) await hangOne(o).catch(() => {});
        })();
      },
      { rootMargin: "900px" }
    );
    near.observe(el);

    return () => {
      gone = true;
      io.disconnect();
      near.disconnect();
      el.removeEventListener("scroll", go);
      window.removeEventListener("scroll", go);
      window.removeEventListener("resize", go);
      removeTick(rail);
      stops.forEach((f) => f());
    };
  }, []);

  /* take a card and let it go */
  const held = useRef<{ x: number; y: number; w: number; id: OrderId } | null>(null);
  const drop = () => {
    if (held.current) sims.current[held.current.id].held = null;
    held.current = null;
  };

  return (
    <div ref={root} className="rail relative overflow-x-auto overflow-y-clip [scrollbar-width:none] lg:overflow-x-clip" style={{ "--high": HIGH } as React.CSSProperties}>
      <ul ref={track} className="relative m-0 flex w-max list-none px-[max(8px,calc((100vw-1280px)/2-40px))] pb-14">
        <li className="pointer-events-none absolute inset-x-[-100vw]" style={{ top: `calc(var(--u) * ${RAIL} - 5px)` }} aria-hidden="true">
          <span className="rail-rod block h-[10px]" />
        </li>
        {ORDERS.map((o) => {
          const cx = `calc(var(--u) * ${o.cell / 2 + o.off})`;
          return (
            <li key={o.id} data-order={o.id} className="relative shrink-0" style={{ width: `calc(var(--u) * ${o.cell})`, height: `calc(var(--u) * ${HIGH})` }}>
              <canvas
                className="pointer-events-none absolute top-0 max-w-none"
                style={{ left: `calc(var(--u) * ${-SPARE})`, width: `calc(var(--u) * ${o.cell + SPARE * 2})`, height: `calc(var(--u) * ${HIGH + 0.06})` }}
                aria-hidden="true"
              />
              {/* the cutout itself: what search engines and browsers without scripts see */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/img/asili-${o.id}.webp`}
                alt={`${names[o.id]} · ${alt}`}
                width={1000}
                height={1250}
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute h-auto max-w-none"
                style={{ width: `calc(var(--u) * ${o.size})`, left: `calc(${cx} - var(--u) * ${(o.size * o.hole[0]) / 1000})`, top: `calc(var(--u) * ${RAIL + o.cord - (o.size * o.hole[1]) / 1000})` }}
              />
              {/* the strand that passes in front of the rail */}
              <span className="absolute h-[14px] w-[5px] rounded-full bg-[#0b0a10]" style={{ left: `calc(${cx} - 2.5px)`, top: `calc(var(--u) * ${RAIL} - 7px)` }} aria-hidden="true" />
              <div
                className="absolute inset-x-[6%] cursor-grab touch-manipulation select-none active:cursor-grabbing"
                style={{ top: `calc(var(--u) * ${RAIL + o.cord - 0.06})`, bottom: 0 }}
                onPointerEnter={(e) => e.pointerType === "mouse" && !held.current && sims.current[o.id]?.flick(clamp(e.movementX, -14, 14) * -2)}
                onPointerDown={(e) => {
                  const s = sims.current[o.id];
                  if (!s) return;
                  if (e.pointerType !== "mouse") return s.flick(e.clientX % 2 ? 46 : -46);
                  e.currentTarget.setPointerCapture(e.pointerId);
                  const w = e.currentTarget.parentElement!.offsetHeight / HIGH;
                  held.current = { x: e.clientX + s.swing * w * o.cord, y: e.clientY, w, id: o.id };
                }}
                onPointerMove={(e) => {
                  const h = held.current;
                  if (h) sims.current[h.id].held = { swing: clamp(-(e.clientX - h.x) / h.w / 0.8, -0.55, 0.55), pull: clamp(((e.clientY - h.y) / h.w) * 0.3, -0.04, 0.1) };
                }}
                onPointerUp={drop}
                onPointerCancel={drop}
                aria-hidden="true"
              />
              <p className="absolute inset-x-0 top-full m-0 text-center text-[15px] font-medium text-mute">{names[o.id]}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
