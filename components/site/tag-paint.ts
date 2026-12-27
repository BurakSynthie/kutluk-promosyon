import type { TagLayers } from "./studio-render";

/* Draws one hanging air freshener: waxed cord, knot over the card's edge, and the card itself.
   All lengths below are fractions of the drawing width `w` (the card's own canvas is 1 x 1.25). */

export type Pose = {
  /** where the hole is, in canvas pixels */
  x: number;
  y: number;
  /** width of the tag's 1000-unit canvas in pixels */
  w: number;
  /** cord angle and card angle from vertical, radians */
  swing: number;
  tilt: number;
  /** sideways belly of the cord, fraction of w */
  bow: number;
  /** turn around the cord, radians */
  spin: number;
  /** length of cord to draw above the hole, fraction of w */
  reach: number;
  /** cast shadow 0..1, none on dark backgrounds */
  shadow?: number;
  /** how far the two strands part on the way up: 1 = tied somewhere above, 0 = laid over a thin rail */
  open?: number;
  /** thickness of the cord; cards drawn larger than life keep it in proportion */
  cord?: number;
};

type P = [number, number];
const CORD = 0.0175;

function samples(p0: P, p1: P, p2: P, p3: P, n: number) {
  const out: P[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const u = 1 - t;
    const a = u * u * u;
    const b = 3 * u * u * t;
    const c = 3 * u * t * t;
    const d = t * t * t;
    out.push([a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]]);
  }
  return out;
}

function trace(x: CanvasRenderingContext2D, pts: P[]) {
  x.beginPath();
  x.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) x.lineTo(pts[i][0], pts[i][1]);
}

/** Black waxed cord: round body, twisted strands, a broken line of light along one side. */
function cord(x: CanvasRenderingContext2D, pts: P[], width: number, lay = 1) {
  x.lineCap = "round";
  x.lineJoin = "round";
  trace(x, pts);
  x.strokeStyle = "#08070c";
  x.lineWidth = width;
  x.stroke();
  trace(x, pts);
  x.strokeStyle = "#1d1a24";
  x.lineWidth = width * 0.62;
  x.stroke();
  if (width < 1.6) return;

  // walk the path at even steps and lay the twist across it
  const step = width * 0.78;
  let carry = 0;
  const marks: [number, number, number, number][] = [];
  for (let i = 1; i < pts.length; i++) {
    const dx = pts[i][0] - pts[i - 1][0];
    const dy = pts[i][1] - pts[i - 1][1];
    const len = Math.hypot(dx, dy);
    if (!len) continue;
    let d = step - carry;
    while (d <= len) {
      marks.push([pts[i - 1][0] + (dx * d) / len, pts[i - 1][1] + (dy * d) / len, dx / len, dy / len]);
      d += step;
    }
    carry = len - (d - step);
  }
  const pass = (from: number, to: number, slant: number, style: string, lw: number) => {
    x.beginPath();
    for (const [px, py, tx, ty] of marks) {
      const nx = -ty * lay;
      const ny = tx * lay;
      x.moveTo(px + nx * width * from - tx * width * slant, py + ny * width * from - ty * width * slant);
      x.lineTo(px + nx * width * to + tx * width * slant, py + ny * width * to + ty * width * slant);
    }
    x.strokeStyle = style;
    x.lineWidth = lw;
    x.stroke();
  };
  x.lineCap = "butt";
  pass(-0.4, 0.4, 0.34, "rgba(0,0,0,.75)", width * 0.2);
  pass(-0.1, 0.34, 0.2, "rgba(122,116,146,.55)", width * 0.2);
  pass(0.1, 0.27, 0.09, "rgba(232,228,250,.6)", width * 0.13);
}

let scratch: HTMLCanvasElement | null = null;

export function paintTag(x: CanvasRenderingContext2D, l: TagLayers, p: Pose) {
  const { w } = p;
  const dpr = x.getTransform().a; // read before anything is rotated
  const k = w / 1000;
  const lip = l.lip / 1000;
  const turn = Math.cos(p.spin);
  const side = Math.sin(p.spin);
  const width = CORD * w * (p.cord ?? 1);

  // card space -> canvas space (hole is the origin, the card hangs along +y)
  const ct = Math.cos(p.tilt);
  const st = Math.sin(p.tilt);
  const at = (u: number, v: number): P => {
    const a = u * turn * w;
    const b = v * w;
    return [p.x + a * ct - b * st, p.y + a * st + b * ct];
  };

  // the two strands leave the knot side by side and open slowly on the way up
  const strand = (s: number): P[] => {
    const start = at(s * 0.0125, -lip - 0.022);
    const L = p.reach * w;
    const sx = Math.sin(p.swing);
    const cx = Math.cos(p.swing);
    const open = ((0.052 * (0.35 + 0.65 * Math.abs(turn)) * p.reach) / 1.2) * (p.open ?? 1);
    const end: P = [p.x - s * -open * w - -sx * L, p.y - cx * L];
    const c1 = at(s * 0.017, -lip - 0.022 - p.reach * 0.26);
    const mid = 0.66;
    const c2: P = [p.x + sx * L * mid + s * open * 0.7 * w + p.bow * w, p.y - cx * L * mid];
    return samples(start, [c1[0] + p.bow * w * 0.8, c1[1]], c2, end, 34);
  };
  const strands = [strand(-1), strand(1)];

  // shadows on the wall behind: further away the more it swings out
  const sh = p.shadow ?? 1;
  if (sh > 0) {
    x.save();
    x.globalAlpha = 0.34 * sh;
    x.translate(p.x + (0.03 - p.tilt * 0.12) * w, p.y + 0.052 * w);
    x.rotate(p.tilt);
    x.scale(turn, 1);
    const room = l.shadow.width * 2 - 500; // it is a quarter of the size and has room for its soft edge on every side
    x.drawImage(l.shadow, -(l.hole.x + room) * k, -(l.hole.y + room) * k, l.shadow.width * 4 * k, l.shadow.height * 4 * k);
    x.restore();
    x.save();
    x.translate(0.024 * w, 0.03 * w);
    x.lineCap = "round";
    x.strokeStyle = `rgba(14,6,52,${0.1 * sh})`;
    for (const s of strands) {
      trace(x, s);
      x.lineWidth = width * 1.9;
      x.stroke();
    }
    x.restore();
  }

  // the part of the loop behind the card shows through the hole
  cord(x, samples(at(-0.012, -lip), at(-0.012, 0), at(-0.004, 0.012), at(0, 0.004), 8), width * 1.05);

  // card: thickness first, then the printed face with light sliding over it as it turns
  x.save();
  x.translate(p.x, p.y);
  x.rotate(p.tilt);
  const lay = (img: HTMLCanvasElement) => x.drawImage(img, -l.hole.x * k, -l.hole.y * k, 1000 * k, 1250 * k);
  x.scale(turn, 1);
  const deep = l.thick * k;
  const { card, edge } = w * dpr <= 540 ? l.small : l;
  const steps = deep > 4 ? 3 : 2;
  for (let i = steps; i > 0; i--) {
    x.save();
    x.translate(((side * 2.2 + 0.25) * deep * i) / steps, (deep * 0.8 * i) / steps);
    lay(edge);
    x.restore();
  }
  scratch ??= document.createElement("canvas");
  const res = Math.min(2, Math.max(1, dpr));
  const sw = Math.max(1, Math.round(w * res));
  const shh = Math.round(w * 1.25 * res);
  if (scratch.width !== sw || scratch.height !== shh) {
    scratch.width = sw;
    scratch.height = shh;
  }
  const c = scratch.getContext("2d")!;
  c.globalCompositeOperation = "copy";
  c.drawImage(card, 0, 0, sw, shh);
  c.globalCompositeOperation = "source-atop";
  const g = c.createLinearGradient(sw * 0.1, 0, sw * 0.9, shh);
  const m = Math.max(0.12, Math.min(0.88, 0.36 + p.spin * 0.85 + p.tilt * 0.9));
  g.addColorStop(0, "rgba(255,255,255,0)");
  g.addColorStop(m - 0.12, "rgba(255,255,255,.05)");
  g.addColorStop(m, "rgba(255,255,255,.3)");
  g.addColorStop(m + 0.12, "rgba(255,255,255,.03)");
  g.addColorStop(1, "rgba(12,4,50,.17)");
  c.fillStyle = g;
  c.fillRect(0, 0, sw, shh);
  // turning away from the light dims the whole face a little
  c.fillStyle = `rgba(12,4,50,${(Math.max(0, side) * 0.28).toFixed(3)})`;
  c.fillRect(0, 0, sw, shh);
  // knot's soft shadow on the paper
  const kx = (l.hole.x / 1000) * sw;
  const ky = (l.hole.y / 1000) * sw;
  const ks = c.createRadialGradient(kx + sw * 0.01, ky - lip * sw * 0.4, 0, kx + sw * 0.01, ky - lip * sw * 0.4, sw * 0.06);
  ks.addColorStop(0, "rgba(8,2,40,.42)");
  ks.addColorStop(1, "rgba(8,2,40,0)");
  c.fillStyle = ks;
  c.fillRect(kx - sw * 0.08, ky - sw * 0.14, sw * 0.18, sw * 0.2);
  x.drawImage(scratch, -l.hole.x * k, -l.hole.y * k, 1000 * k, 1250 * k);
  x.restore();

  // strands, then the lark's head: two turns over the edge into the hole and the bight across them
  strands.forEach((s, i) => cord(x, s, width, i ? 1 : -1));
  for (const s of [-1, 1])
    cord(x, samples(at(s * 0.019, -lip - 0.014), at(s * 0.0215, -lip * 0.7), at(s * 0.0155, -lip * 0.3), at(s * 0.0085, -0.006), 12), width * 1.22, s);
  cord(x, samples(at(-0.0265, -lip - 0.003), at(-0.017, -lip - 0.027), at(0.017, -lip - 0.027), at(0.0265, -lip - 0.003), 12), width * 1.16);
}
