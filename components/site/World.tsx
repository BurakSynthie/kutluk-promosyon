"use client";

import { useEffect, useRef, useState } from "react";
import createGlobe from "cobe";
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

/** Fallback when WebGL is off: an SVG wireframe globe that turns, with the same arcs out of Istanbul. */
function WireGlobe() {
  const meridians = Array.from({ length: 12 }, (_, i) => i * 15);
  return (
    <svg viewBox="-110 -110 220 220" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="wg" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#2a2140" />
          <stop offset="1" stopColor="#0b0a0f" />
        </radialGradient>
      </defs>
      <circle r="100" fill="url(#wg)" stroke="#7b3fe4" strokeOpacity=".6" />
      {[-60, -30, 0, 30, 60].map((lat) => (
        <ellipse key={lat} cx="0" cy={-Math.sin((lat * Math.PI) / 180) * 100} rx={Math.cos((lat * Math.PI) / 180) * 100} ry={Math.cos((lat * Math.PI) / 180) * 18} fill="none" stroke="#a67cff" strokeOpacity=".18" />
      ))}
      <g className="wire-spin">
        {meridians.map((m) => (
          <ellipse key={m} rx={Math.abs(Math.cos((m * Math.PI) / 180)) * 100} ry="100" fill="none" stroke="#a67cff" strokeOpacity=".22" />
        ))}
      </g>
      <circle cx="18" cy="-38" r="4" fill="#fff" />
      {[[-60, -55], [-75, -20], [70, -45], [60, 10], [-20, 40], [40, 60]].map(([x, y], i) => (
        <g key={i}>
          <path d={`M18 -38 Q ${(18 + x) / 2} ${(-38 + y) / 2 - 40} ${x} ${y}`} fill="none" stroke="#a67cff" strokeWidth="1.2" pathLength={1} strokeDasharray="0.3 0.7" className="wire-arc" style={{ animationDelay: `${i * 0.4}s` }} />
          <circle cx={x} cy={y} r="2.4" fill="#a67cff" />
        </g>
      ))}
    </svg>
  );
}

/** Rotating WebGL globe (cobe) with arcs drawn out of Istanbul one after another. */
function Globe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ok, setOk] = useState(true);
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const probe = document.createElement("canvas");
    if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) {
      setOk(false);
      return;
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let phi = Math.PI - ((IST[1] * Math.PI) / 180 - Math.PI / 2) + 0.4;
    let globe: ReturnType<typeof createGlobe> | null = null;
    let raf = 0,
      size = 0,
      visible = true,
      dragX: number | null = null,
      vel = 0;
    const start = performance.now();

    const make = () => {
      size = c.clientWidth;
      if (!size || globe) return;
      try {
        globe = createGlobe(c, {
          devicePixelRatio: dpr,
          width: size * dpr,
          height: size * dpr,
          phi,
          theta: 0.32,
          dark: 1,
          diffuse: 1.4,
          mapSamples: 24000,
          mapBrightness: 6,
          mapBaseBrightness: 0.04,
          baseColor: [0.17, 0.14, 0.24],
          markerColor: [0.65, 0.49, 1],
          glowColor: [0.36, 0.2, 0.7],
          arcColor: [0.72, 0.58, 1],
          arcWidth: 0.6,
          arcHeight: 0.28,
          markers: [{ location: IST, size: 0.08, color: [1, 1, 1] }, ...DEST.map((d) => ({ location: d, size: 0.035 }))],
          arcs: DEST.map((d) => ({ from: IST, to: d, progress: reduce ? 1 : 0 })),
        });
        c.style.opacity = "1";
        raf = requestAnimationFrame(frame);
      } catch {
        setOk(false);
      }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || !globe) return;
      const t = (now - start) / 1000;
      if (dragX === null) {
        vel *= 0.94;
        phi += vel + (reduce ? 0 : 0.0018);
      }
      const arcs = DEST.map((d, i) => {
        if (reduce) return { from: IST, to: d, progress: 1 };
        const local = t - 0.4 - i * 0.22;
        if (local < 1.2) return { from: IST, to: d, progress: Math.max(0, Math.min(1, local / 1.2)) };
        const p = ((local - 1.2) / 3 + i * 0.13) % 1;
        return { from: IST, to: d, progress: [Math.max(0, p - 0.35), p] as [number, number] };
      });
      globe.update({ phi, arcs });
    };

    const ro = new ResizeObserver(() => {
      if (!globe) return make();
      const w = c.clientWidth;
      if (w && w !== size) {
        size = w;
        globe.update({ width: size * dpr, height: size * dpr });
      }
    });
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "200px 0px" });
    io.observe(c);
    const lost = (e: Event) => {
      e.preventDefault();
      setOk(false);
    };
    c.addEventListener("webglcontextlost", lost);

    const down = (e: PointerEvent) => {
      dragX = e.clientX;
      c.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (dragX === null) return;
      vel = (e.clientX - dragX) * 0.005;
      dragX = e.clientX;
      phi += vel;
    };
    const up = () => {
      dragX = null;
      c.style.cursor = "grab";
    };
    c.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    make();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      c.removeEventListener("webglcontextlost", lost);
      c.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      globe?.destroy();
    };
  }, []);

  return (
    <div className="relative aspect-square w-full">
      {ok ? (
        <canvas ref={canvas} className="absolute inset-0 h-full w-full cursor-grab opacity-0 transition-opacity duration-[1500ms]" style={{ touchAction: "pan-y" }} aria-hidden="true" />
      ) : (
        <div className="absolute inset-[6%]">
          <WireGlobe />
        </div>
      )}
    </div>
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
