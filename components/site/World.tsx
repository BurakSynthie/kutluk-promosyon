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

type V3 = [number, number, number];
const RAD = Math.PI / 180;
const vec = ([lat, lon]: [number, number]): V3 => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];
// spherical interpolation between two points on the globe
function slerp(a: V3, b: V3, t: number): V3 {
  const d = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  if (d < 1e-6) return a;
  const s1 = Math.sin((1 - t) * d) / Math.sin(d),
    s2 = Math.sin(t * d) / Math.sin(d);
  return [a[0] * s1 + b[0] * s2, a[1] * s1 + b[1] * s2, a[2] * s1 + b[2] * s2];
}

/**
 * The real world: country shapes from Natural Earth (world-atlas), drawn on an
 * orthographic globe with d3-geo. Turkey in violet, routes lifting off Istanbul.
 * Turns slowly; drag to spin it.
 */
function Globe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let cancelled = false;
    let cleanup = () => {};

    (async () => {
      const [{ geoOrthographic, geoPath, geoGraticule10 }, { feature, mesh }, topo] = await Promise.all([
        import("d3-geo"),
        import("topojson-client"),
        import("world-atlas/countries-110m.json"),
      ]);
      if (cancelled) return;
      type Topo = import("topojson-specification").Topology<{ countries: import("topojson-specification").GeometryCollection }>;
      const world = (topo as unknown as { default?: Topo }).default ?? (topo as unknown as Topo);
      const countries = feature(world, world.objects.countries) as unknown as GeoJSON.FeatureCollection;
      const borders = mesh(world, world.objects.countries, (a, b) => a !== b);
      const turkey = countries.features.find((f) => String(f.id) === "792");
      const graticule = geoGraticule10();

      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      const small = window.innerWidth < 768;
      let skip = false;
      const projection = geoOrthographic().clipAngle(90).precision(0.6);
      const path = geoPath(projection, ctx);
      let W = 0,
        R = 0;
      let lambda = -IST[1] + 18,
        phi = -IST[0] + 12;
      let vel = 0.06;
      let dragging = false,
        lx = 0,
        ly = 0,
        visible = true;
      const ist = vec(IST);
      const dests = DEST.map(vec);
      const start = performance.now();

      const resize = () => {
        W = c.clientWidth;
        c.width = W * dpr;
        c.height = W * dpr;
        R = W * 0.46;
        projection.scale(R).translate([W / 2, W / 2]);
      };
      resize();

      // rotate a unit vector by the current view (same rotation the projection uses)
      const view = (v: V3): V3 => {
        const l = lambda * RAD,
          p = phi * RAD;
        const x1 = v[0] * Math.cos(l) + v[2] * Math.sin(l);
        const z1 = -v[0] * Math.sin(l) + v[2] * Math.cos(l);
        const y2 = v[1] * Math.cos(p) + z1 * Math.sin(p);
        const z2 = -v[1] * Math.sin(p) + z1 * Math.cos(p);
        return [x1, y2, z2];
      };
      const screen = (v: V3, lift = 0) => [W / 2 + v[0] * R * (1 + lift), W / 2 - v[1] * R * (1 + lift)] as const;

      const draw = (now: number) => {
        const t = (now - start) / 1000;
        projection.rotate([lambda, phi]);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, W);

        // ocean
        const g = ctx.createRadialGradient(W / 2 - R * 0.35, W / 2 - R * 0.4, R * 0.1, W / 2, W / 2, R);
        g.addColorStop(0, "#14096a");
        g.addColorStop(1, "#05011f");
        ctx.beginPath();
        path({ type: "Sphere" });
        ctx.fillStyle = g;
        ctx.fill();

        ctx.beginPath();
        path(graticule);
        ctx.strokeStyle = "rgba(143,130,255,.07)";
        ctx.lineWidth = 0.6;
        ctx.stroke();

        // land
        ctx.beginPath();
        path(countries);
        ctx.fillStyle = "#1d1872";
        ctx.fill();
        ctx.beginPath();
        path(borders);
        ctx.strokeStyle = "rgba(170,175,255,.28)";
        ctx.lineWidth = 0.6;
        ctx.stroke();
        if (turkey) {
          ctx.beginPath();
          path(turkey);
          ctx.fillStyle = "#3c09ff";
          ctx.fill();
          ctx.strokeStyle = "#c3bdff";
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // rim light
        const rim = ctx.createRadialGradient(W / 2, W / 2, R * 0.82, W / 2, W / 2, R);
        rim.addColorStop(0, "rgba(60,9,255,0)");
        rim.addColorStop(1, "rgba(143,130,255,.35)");
        ctx.beginPath();
        path({ type: "Sphere" });
        ctx.fillStyle = rim;
        ctx.fill();

        // routes: each one grows out of Istanbul, then a bright pulse keeps travelling along it
        dests.forEach((d, i) => {
          const local = reduce ? 99 : t - 0.3 - i * 0.18;
          const grow = Math.max(0, Math.min(1, local / 1.3));
          if (grow <= 0) return;
          const N = 48;
          const pts: { x: number; y: number; z: number }[] = [];
          for (let k = 0; k <= N * grow; k++) {
            const s = k / N;
            const v = view(slerp(ist, d, s));
            const lift = Math.sin(Math.PI * s) * 0.18;
            const [x, y] = screen(v, lift);
            pts.push({ x, y, z: v[2] + lift * 0.9 });
          }
          ctx.lineWidth = 1.4;
          for (let k = 1; k < pts.length; k++) {
            if (pts[k].z < 0 || pts[k - 1].z < 0) continue;
            ctx.beginPath();
            ctx.moveTo(pts[k - 1].x, pts[k - 1].y);
            ctx.lineTo(pts[k].x, pts[k].y);
            ctx.strokeStyle = `rgba(160,170,255,${0.25 + 0.45 * Math.min(1, pts[k].z * 3)})`;
            ctx.stroke();
          }
          if (grow >= 1 && !reduce) {
            const p = ((local - 1.3) / 2.6 + i * 0.17) % 1;
            const k = Math.floor(p * N);
            if (pts[k] && pts[k].z > 0) {
              ctx.beginPath();
              ctx.arc(pts[k].x, pts[k].y, 2.4, 0, Math.PI * 2);
              ctx.fillStyle = "#fff";
              ctx.shadowColor = "#8f82ff";
              ctx.shadowBlur = 12;
              ctx.fill();
              ctx.shadowBlur = 0;
            }
          }
          const end = view(d);
          if (grow >= 1 && end[2] > 0) {
            const [x, y] = screen(end);
            ctx.beginPath();
            ctx.arc(x, y, 3, 0, Math.PI * 2);
            ctx.fillStyle = "#8f82ff";
            ctx.fill();
          }
        });

        // Istanbul: white point with a pulse
        const iv = view(ist);
        if (iv[2] > 0) {
          const [x, y] = screen(iv);
          const pulse = reduce ? 0.5 : (t % 2) / 2;
          ctx.beginPath();
          ctx.arc(x, y, 5 + pulse * 18, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255,255,255,${0.6 * (1 - pulse)})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(x, y, 5, 0, Math.PI * 2);
          ctx.fillStyle = "#fff";
          ctx.fill();
          ctx.font = '500 12px "Geist Mono Variable", ui-monospace, monospace';
          ctx.fillStyle = "rgba(255,255,255,.85)";
          ctx.fillText("ISTANBUL", x + 12, y - 10);
        }
      };

      let raf = 0;
      const loop = (now: number) => {
        raf = requestAnimationFrame(loop);
        if (!visible) return;
        // phones draw every other frame: smooth enough for a slow spin, half the work
        if (small && !dragging) {
          skip = !skip;
          if (skip) return;
        }
        if (!dragging && !reduce) {
          lambda += vel;
          vel += (0.06 - vel) * 0.02;
        }
        draw(now);
      };
      raf = requestAnimationFrame(loop);
      c.style.opacity = "1";

      const down = (e: PointerEvent) => {
        dragging = true;
        lx = e.clientX;
        ly = e.clientY;
        c.style.cursor = "grabbing";
      };
      const move = (e: PointerEvent) => {
        if (!dragging) return;
        const dx = e.clientX - lx,
          dy = e.clientY - ly;
        lx = e.clientX;
        ly = e.clientY;
        lambda += dx * 0.3;
        phi = Math.max(-60, Math.min(60, phi - dy * 0.3));
        vel = dx * 0.3;
      };
      const up = () => {
        dragging = false;
        c.style.cursor = "grab";
      };
      c.addEventListener("pointerdown", down);
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      const ro = new ResizeObserver(resize);
      ro.observe(c);
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "200px 0px" });
      io.observe(c);
      if (reduce) draw(performance.now());

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        c.removeEventListener("pointerdown", down);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      };
    })();
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <div className="relative aspect-square w-full">
      <canvas ref={canvas} className="absolute inset-0 h-full w-full cursor-grab opacity-0 transition-opacity duration-[1500ms]" style={{ touchAction: "pan-y" }} aria-hidden="true" />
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
        <a data-rise href={wa(lang)} className="btn btn-violet mt-10">
          <WhatsApp />
          {t.heroWhatsapp}
        </a>
      </div>

      <div className="relative left-1/2 -mt-4 w-[min(1100px,150vw)] max-w-none -translate-x-1/2 md:mt-6" style={{ marginBottom: "-36%" }}>
        <Globe />
      </div>

      <div className="relative z-10 border-t border-ink-line bg-ink/90">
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
