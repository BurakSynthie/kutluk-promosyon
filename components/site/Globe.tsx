"use client";

import { useEffect, useRef } from "react";
import { addTick, clamp, idle, reduced, removeTick } from "./ticker";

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

/** Only the upper part of the globe is in the picture, so only that part of the square is drawn. */
const CROP = 0.64;

type V3 = [number, number, number];
type Line = { p: Float32Array; mid: V3; far: number };

const RAD = Math.PI / 180;
const vec = ([lat, lon]: [number, number]): V3 => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];
const angle = (a: V3, b: V3) => Math.acos(clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1));
// spherical interpolation between two points on the globe
function slerp(a: V3, b: V3, t: number): V3 {
  const d = angle(a, b);
  if (d < 1e-6) return a;
  const s1 = Math.sin((1 - t) * d) / Math.sin(d);
  const s2 = Math.sin(t * d) / Math.sin(d);
  return [a[0] * s1 + b[0] * s2, a[1] * s1 + b[1] * s2, a[2] * s1 + b[2] * s2];
}

/** A line of [lon, lat] points as points on a ball, worked out once. Long stretches are divided, so they follow the curve. */
function onBall(line: number[][]): Line {
  const v: V3[] = [];
  for (const [lon, lat] of line) {
    const b = vec([lat, lon]);
    const a = v.at(-1);
    const n = a ? Math.ceil(angle(a, b) / (4 * RAD)) : 1;
    for (let k = 1; k < n; k++) v.push(slerp(a!, b, k / n));
    v.push(b);
  }
  const m: V3 = [0, 0, 0];
  for (const p of v) for (let i = 0; i < 3; i++) m[i] += p[i];
  const len = Math.hypot(...m) || 1;
  const mid: V3 = [m[0] / len, m[1] / len, m[2] / len];
  // how far it reaches from its middle: a quick way to tell that all of it is on the far side
  const reach = Math.max(...v.map((p) => angle(mid, p)));
  return { p: new Float32Array(v.flat()), mid, far: -Math.sin(Math.min(reach, Math.PI / 2)) };
}

/** Meridians and parallels, every ten degrees. */
function grid() {
  const out: Line[] = [];
  const row = (n: number, f: (i: number) => number[]) => out.push(onBall(Array.from({ length: n }, (_, i) => f(i))));
  for (let lon = -180; lon < 180; lon += 10) row(17, (i) => [lon, -80 + i * 10]);
  for (let lat = -80; lat <= 80; lat += 10) row(37, (i) => [-180 + i * 10, lat]);
  return out;
}

/**
 * The real world: country shapes from Natural Earth (world-atlas) on a globe seen from far away.
 * Turkey in violet, routes lifting off Istanbul. Turns slowly; drag to spin it.
 * Every point is turned by hand each time, which costs a tenth of what a map library takes.
 */
export default function Globe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    let cancelled = false;
    let cleanup = () => {};

    const start = async () => {
      const [{ feature, mesh }, topo] = await Promise.all([import("topojson-client"), import("world-atlas/countries-110m.json")]);
      // in small helpings, so the page keeps scrolling smoothly meanwhile
      const pause = async () => {
        await idle(400);
        return cancelled;
      };
      if (await pause()) return;
      type Topo = import("topojson-specification").Topology<{ countries: import("topojson-specification").GeometryCollection }>;
      const world = (topo as unknown as { default?: Topo }).default ?? (topo as unknown as Topo);
      const rings = (g: GeoJSON.Geometry) => (g.type === "Polygon" ? g.coordinates : g.type === "MultiPolygon" ? g.coordinates.flat() : []);
      const countries = (feature(world, world.objects.countries) as unknown as GeoJSON.FeatureCollection).features;
      if (await pause()) return;
      const land = countries.flatMap((f) => rings(f.geometry)).map(onBall);
      if (await pause()) return;
      const borders = mesh(world, world.objects.countries, (a, b) => a !== b).coordinates.map(onBall);
      const turkey = countries.filter((f) => String(f.id) === "792").flatMap((f) => rings(f.geometry)).map(onBall);
      if (await pause()) return;
      const lines = grid();
      const N = 48;
      const lift = Array.from({ length: N + 1 }, (_, k) => Math.sin((Math.PI * k) / N) * 0.18);
      const ist = vec(IST);
      const dests = DEST.map((d) => {
        const end = vec(d);
        return { end, way: Array.from({ length: N + 1 }, (_, k) => slerp(ist, end, k / N)) };
      });

      const still = reduced();
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      const small = window.innerWidth < 768;
      const face = getComputedStyle(document.body).fontFamily;
      let W = 0;
      let R = 0;
      let sea: CanvasGradient;
      let rim: CanvasGradient;
      // Istanbul starts on the side away from the boxes and drifts towards them
      let lambda = -IST[1] - (document.documentElement.dir === "rtl" ? -26 : 28);
      let phi = -IST[0] + 12;
      let vel = 0.06; // degrees per 1/60 s
      let began = 0;
      let drawn = 0;
      let dragging = false;
      let lx = 0;
      let ly = 0;
      let at = 0;

      const resize = () => {
        W = c.clientWidth;
        R = W * 0.46;
        c.width = Math.round(W * dpr);
        c.height = Math.round(W * CROP * dpr);
        const m = W / 2;
        sea = ctx.createRadialGradient(m - R * 0.35, m - R * 0.4, R * 0.1, m, m, R);
        sea.addColorStop(0, "#14096a");
        sea.addColorStop(1, "#05011f");
        rim = ctx.createRadialGradient(m, m, R * 0.82, m, m, R);
        rim.addColorStop(0, "rgba(60,9,255,0)");
        rim.addColorStop(1, "rgba(143,130,255,.35)");
      };
      resize();

      // a bright bead with its glow, drawn once
      const bead = document.createElement("canvas");
      const B = 20; // half its size
      bead.width = bead.height = B * 2 * dpr;
      const bx = bead.getContext("2d")!;
      bx.scale(dpr, dpr);
      bx.shadowColor = "#8f82ff";
      bx.shadowBlur = 12 * dpr;
      bx.fillStyle = "#fff";
      bx.beginPath();
      bx.arc(B, B, 2.4, 0, Math.PI * 2);
      bx.fill();

      // the current view, as sines and cosines
      let cl = 1;
      let sl = 0;
      let cp = 1;
      let sp = 0;
      const view = (v: V3): V3 => {
        const z = v[2] * cl - v[0] * sl;
        return [v[0] * cl + v[2] * sl, v[1] * cp + z * sp, z * cp - v[1] * sp];
      };
      const hidden = (l: Line) => view(l.mid)[2] < l.far;

      /** adds shapes to the path; what lies behind the horizon is pressed flat against it */
      const shapes = (list: Line[]) => {
        const m = W / 2;
        for (const l of list) {
          if (hidden(l)) continue;
          const p = l.p;
          for (let i = 0; i < p.length; i += 3) {
            const z = p[i + 2] * cl - p[i] * sl;
            let x = p[i] * cl + p[i + 2] * sl;
            let y = p[i + 1] * cp + z * sp;
            if (z * cp - p[i + 1] * sp < 0) {
              const k = 1 / (Math.hypot(x, y) || 1);
              x *= k;
              y *= k;
            }
            if (i) ctx.lineTo(m + x * R, m - y * R);
            else ctx.moveTo(m + x * R, m - y * R);
          }
          ctx.closePath();
        }
      };
      /** adds lines to the path, only where they are on this side */
      const strokes = (list: Line[]) => {
        const m = W / 2;
        for (const l of list) {
          if (hidden(l)) continue;
          const p = l.p;
          let pen = false;
          for (let i = 0; i < p.length; i += 3) {
            const z = p[i + 2] * cl - p[i] * sl;
            if (z * cp - p[i + 1] * sp < 0) {
              pen = false;
              continue;
            }
            const x = m + (p[i] * cl + p[i + 2] * sl) * R;
            const y = m - (p[i + 1] * cp + z * sp) * R;
            if (pen) ctx.lineTo(x, y);
            else ctx.moveTo(x, y);
            pen = true;
          }
        }
      };
      const ball = () => {
        ctx.beginPath();
        ctx.arc(W / 2, W / 2, R, 0, Math.PI * 2);
      };

      const draw = (now: number) => {
        const t = began ? (now - began) / 1000 : 0;
        const m = W / 2;
        cl = Math.cos(lambda * RAD);
        sl = Math.sin(lambda * RAD);
        cp = Math.cos(phi * RAD);
        sp = Math.sin(phi * RAD);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, W);
        ctx.lineJoin = "round";

        ball();
        ctx.fillStyle = sea;
        ctx.fill();

        ctx.beginPath();
        strokes(lines);
        ctx.strokeStyle = "rgba(143,130,255,.07)";
        ctx.lineWidth = 0.6;
        ctx.stroke();

        ctx.beginPath();
        shapes(land);
        ctx.fillStyle = "#1d1872";
        ctx.fill();
        ctx.beginPath();
        strokes(borders);
        ctx.strokeStyle = "rgba(170,175,255,.28)";
        ctx.stroke();
        ctx.beginPath();
        shapes(turkey);
        ctx.fillStyle = "#3c09ff";
        ctx.fill();
        ctx.strokeStyle = "#c3bdff";
        ctx.lineWidth = 1;
        ctx.stroke();

        ball();
        ctx.fillStyle = rim;
        ctx.fill();

        // routes: each one grows out of Istanbul, then a bright bead keeps travelling along it. They fade towards the horizon
        const fade: Path2D[] = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
        const beads: [number, number][] = [];
        const ends = new Path2D();
        dests.forEach((d, i) => {
          const local = still ? 99 : t - 0.3 - i * 0.18;
          const grow = clamp(local / 1.3, 0, 1);
          if (grow <= 0) return;
          const lead = grow >= 1 && !still ? Math.floor(((((local - 1.3) / 2.6 + i * 0.17) % 1) + 1) % 1 * N) : -1;
          let px = 0;
          let py = 0;
          let was = -1; // which strength the last piece was drawn in
          let seen = false;
          for (let k = 0; k <= N * grow; k++) {
            const v = view(d.way[k]);
            const z = v[2] + lift[k] * 0.9;
            const x = m + v[0] * R * (1 + lift[k]);
            const y = m - v[1] * R * (1 + lift[k]);
            if (z >= 0 && seen) {
              const s = Math.min(3, Math.floor(z * 12));
              if (s !== was) fade[s].moveTo(px, py);
              fade[s].lineTo(x, y);
              was = s;
            } else was = -1;
            seen = z >= 0;
            px = x;
            py = y;
            if (k === lead && z > 0) beads.push([x, y]);
          }
          const e = view(d.end);
          if (grow >= 1 && e[2] > 0) {
            ends.moveTo(m + e[0] * R + 3, m - e[1] * R);
            ends.arc(m + e[0] * R, m - e[1] * R, 3, 0, Math.PI * 2);
          }
        });
        ctx.lineWidth = 1.4;
        fade.forEach((p, s) => {
          ctx.strokeStyle = `rgba(160,170,255,${0.31 + s * 0.13})`;
          ctx.stroke(p);
        });
        ctx.fillStyle = "#8f82ff";
        ctx.fill(ends);
        for (const [x, y] of beads) ctx.drawImage(bead, x - B, y - B, B * 2, B * 2);

        // Istanbul: white point with a pulse
        const iv = view(ist);
        if (iv[2] > 0) {
          const x = m + iv[0] * R;
          const y = m - iv[1] * R;
          const pulse = still ? 0.5 : (t % 2) / 2;
          ctx.beginPath();
          ctx.arc(x, y, 5 + pulse * 18, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255,255,255,${0.6 * (1 - pulse)})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(x, y, 5, 0, Math.PI * 2);
          ctx.fillStyle = "#fff";
          ctx.fill();
          ctx.font = `600 13px ${face}`;
          ctx.fillStyle = "rgba(255,255,255,.85)";
          ctx.fillText("ISTANBUL", x + 12, y - 10);
        }
      };

      // 60 pictures a second are enough for such slow movement (30 on phones), however fast the screen is
      const spin = (now: number, dt: number) => {
        if (!dragging) {
          const s = dt / 16.7;
          lambda += vel * s;
          vel += (0.06 - vel) * (1 - 0.98 ** s);
        }
        if (now - drawn < (dragging ? 7 : small ? 30 : 13)) return;
        drawn = now;
        draw(now);
      };
      draw(performance.now());
      c.style.opacity = "1";

      const down = (e: PointerEvent) => {
        dragging = true;
        lx = e.clientX;
        ly = e.clientY;
        at = e.timeStamp;
        vel = 0;
        c.style.cursor = "grabbing";
      };
      const move = (e: PointerEvent) => {
        if (!dragging) return;
        const dx = e.clientX - lx;
        const dy = e.clientY - ly;
        lx = e.clientX;
        ly = e.clientY;
        lambda += dx * 0.3;
        phi = clamp(phi - dy * 0.3, -60, 60);
        vel = clamp((dx * 0.3 * 16.7) / Math.max(4, e.timeStamp - at), -5, 5);
        at = e.timeStamp;
        if (still) draw(performance.now());
      };
      const up = (e: PointerEvent) => {
        if (!dragging) return;
        dragging = false;
        if (e.timeStamp - at > 80) vel = 0; // held still before letting go
        c.style.cursor = "grab";
      };
      c.addEventListener("pointerdown", down);
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);

      // a new size empties the canvas: draw at once, even while it stands still
      const ro = new ResizeObserver(() => {
        if (Math.abs(c.clientWidth - W) < 1) return;
        resize();
        draw(performance.now());
      });
      ro.observe(c);
      const io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting || still) return removeTick(spin);
        // the routes set out when the visitor arrives
        began ||= performance.now();
        addTick(spin);
      });
      io.observe(c);

      cleanup = () => {
        removeTick(spin);
        ro.disconnect();
        io.disconnect();
        c.removeEventListener("pointerdown", down);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
      };
    };
    // the map (100 KB) is only fetched when the visitor comes near
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        start();
      },
      { rootMargin: "800px 0px" }
    );
    near.observe(c);
    return () => {
      cancelled = true;
      near.disconnect();
      cleanup();
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      className="block w-full cursor-grab opacity-0 transition-opacity duration-[1500ms]"
      style={{ aspectRatio: `1 / ${CROP}`, touchAction: "pan-y" }}
      aria-hidden="true"
    />
  );
}
