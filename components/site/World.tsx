"use client";

import { useEffect, useRef } from "react";
import { dict, wa, type Lang } from "@/components/i18n";
import { ui } from "./ui";
import { WhatsApp } from "./icons";

const IST: [number, number] = [41.0082, 28.9784];
// Illustrative destinations: lines fan out from Istanbul across every continent.
const DEST: [number, number][] = [
  [52.52, 13.405],
  [51.5072, -0.1276],
  [48.8566, 2.3522],
  [40.7128, -74.006],
  [43.6532, -79.3832],
  [25.2048, 55.2708],
  [24.7136, 46.6753],
  [35.6762, 139.6503],
  [1.3521, 103.8198],
  [-33.8688, 151.2093],
  [-23.5505, -46.6333],
  [30.0444, 31.2357],
  [6.5244, 3.3792],
  [40.4093, 49.8671],
  [59.3293, 18.0686],
];

/** Rotating WebGL globe (cobe) with arcs drawn out of Istanbul one after another. */
function Globe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    let stop = () => {};
    let cancelled = false;
    (async () => {
      const probe = document.createElement("canvas");
      if (!probe.getContext("webgl2") && !probe.getContext("webgl")) return;
      const createGlobe = (await import("cobe")).default;
      if (cancelled) return;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      // turn Istanbul toward the viewer
      let phi = Math.PI - ((IST[1] * Math.PI) / 180 - Math.PI / 2) + 0.4;
      const theta = 0.32;
      let size = c.offsetWidth;
      const dpr = Math.min(devicePixelRatio, 2);
      const globe = createGlobe(c, {
        devicePixelRatio: dpr,
        width: size * dpr,
        height: size * dpr,
        phi,
        theta,
        dark: 1,
        diffuse: 1.4,
        mapSamples: 22000,
        mapBrightness: 5.5,
        mapBaseBrightness: 0.03,
        baseColor: [0.16, 0.13, 0.22],
        markerColor: [0.65, 0.49, 1],
        glowColor: [0.32, 0.18, 0.62],
        arcColor: [0.65, 0.49, 1],
        arcWidth: 0.6,
        arcHeight: 0.28,
        markers: [{ location: IST, size: 0.09, color: [1, 1, 1] }, ...DEST.map((d) => ({ location: d, size: 0.035 }))],
        arcs: DEST.map((d) => ({ from: IST, to: d, progress: 0 })),
        opacity: 0.95,
      });
      c.style.opacity = "1";

      let dragX: number | null = null,
        vel = 0,
        visible = true;
      const down = (e: PointerEvent) => {
        dragX = e.clientX;
        c.style.cursor = "grabbing";
      };
      const move = (e: PointerEvent) => {
        if (dragX === null) return;
        const dx = e.clientX - dragX;
        dragX = e.clientX;
        vel = dx * 0.005;
        phi += vel;
      };
      const up = () => {
        dragX = null;
        c.style.cursor = "grab";
      };
      c.addEventListener("pointerdown", down);
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(c);
      const ro = new ResizeObserver(() => {
        size = c.offsetWidth;
        globe.update({ width: size * dpr, height: size * dpr });
      });
      ro.observe(c);

      const start = performance.now();
      let raf = 0;
      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        if (!visible) return;
        const t = (now - start) / 1000;
        if (dragX === null) {
          vel *= 0.94;
          phi += vel + (reduce ? 0 : 0.0016);
        }
        // each arc grows out of Istanbul, then a bright segment keeps travelling along it
        const arcs = DEST.map((d, i) => {
          if (reduce) return { from: IST, to: d, progress: 1 };
          const local = t - 0.6 - i * 0.28;
          if (local < 1.4) return { from: IST, to: d, progress: Math.max(0, Math.min(1, local / 1.4)) };
          const p = ((local - 1.4) / 3 + i * 0.13) % 1;
          return { from: IST, to: d, progress: [Math.max(0, p - 0.35), p] as [number, number] };
        });
        globe.update({ phi, arcs });
      };
      raf = requestAnimationFrame(frame);
      stop = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        c.removeEventListener("pointerdown", down);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        globe.destroy();
      };
    })();
    return () => {
      cancelled = true;
      stop();
    };
  }, []);
  return (
    <canvas
      ref={canvas}
      className="aspect-square w-full cursor-grab opacity-0 transition-opacity duration-[1500ms]"
      style={{ contain: "layout paint size", touchAction: "pan-y" }}
      aria-hidden="true"
    />
  );
}

export default function World({ lang }: { lang: Lang }) {
  const u = ui[lang];
  const t = dict[lang];
  return (
    <section id="dunya" data-curtain className="relative overflow-hidden bg-ink text-white">
      <div className="wrap relative z-10 pt-28 text-center md:pt-36">
        <p data-rise className="label text-violet-hi">{u.worldEyebrow}</p>
        <h2 data-split className="display mx-auto mt-6 max-w-[980px] text-[clamp(48px,7.5vw,120px)]">{u.worldTitle}</h2>
        <p data-rise className="mx-auto mt-8 max-w-[560px] text-[17px] leading-relaxed text-mute-dark">{u.worldText}</p>
        <a data-rise data-magnetic href={wa(lang)} className="btn btn-violet mt-10">
          <WhatsApp />
          {t.heroWhatsapp}
        </a>
      </div>

      <div className="relative left-1/2 -mt-4 w-[min(1100px,150vw)] max-w-none -translate-x-1/2 md:mt-6" style={{ marginBottom: "-36%" }}>
        <div className="pointer-events-none absolute inset-[12%] rounded-full bg-violet/25 blur-[100px]" aria-hidden="true" />
        <Globe />
      </div>

      <div className="relative z-10 border-t border-ink-line bg-ink/80 backdrop-blur-md">
        <dl className="wrap grid grid-cols-1 text-center sm:grid-cols-3">
          {u.worldStats.map(([v, l], i) => (
            <div key={l} className={`py-8 ${i > 0 ? "border-t border-ink-line sm:border-s sm:border-t-0" : ""}`}>
              <dt className="sr-only">{l}</dt>
              <dd className="m-0">
                <span className="display block text-[clamp(36px,4vw,56px)]">{v}</span>
                <span className="mt-2 block text-sm text-mute-dark">{l}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="label pointer-events-none absolute bottom-[150px] end-6 z-10 hidden text-[10px] text-white/40 md:block">{u.worldDrag}</p>
    </section>
  );
}
