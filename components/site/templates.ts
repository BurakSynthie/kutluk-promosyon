import type { Box } from "./studio-shapes";

/* Ready-made designs for visitors without a logo: drawn from a company name, a phone number and one accent colour.
   Each one covers the whole card; the card's outline cuts it afterwards. Units are those of the 1000 x 1250 card canvas. */

export type TemplateId = "siluet" | "kopuk" | "hiz" | "rozet" | "sade" | "retro" | "servis" | "dalga";
export const templateIds: TemplateId[] = ["siluet", "kopuk", "hiz", "rozet", "sade", "retro", "servis", "dalga"];

/** card colour and accent each design starts with */
export const templateLook: Record<TemplateId, { color: string; accent: string }> = {
  siluet: { color: "#111111", accent: "#ffffff" },
  kopuk: { color: "#0a3cff", accent: "#8fe3ff" },
  hiz: { color: "#111111", accent: "#e11d2e" },
  rozet: { color: "#0b1f4d", accent: "#ffc53d" },
  sade: { color: "#ffffff", accent: "#3c09ff" },
  retro: { color: "#fff3df", accent: "#e8502a" },
  servis: { color: "#ffd400", accent: "#111111" },
  dalga: { color: "#ffffff", accent: "#0a84ff" },
};

export type Art = { id: TemplateId; name: string; tel: string; accent: string };

type C = CanvasRenderingContext2D;
type P = [number, number];

let faces: { display: string; wide: string; sans: string } | null = null;
/** the site's own typefaces under the names the build gave them, plus a wide one that only cards use */
function face() {
  if (!faces) {
    const css = getComputedStyle(document.documentElement);
    const of = (v: string) => `${css.getPropertyValue(v).trim() || "sans-serif"}, "Plex Arabic", sans-serif`;
    faces = { display: of("--f-display"), wide: 'Unbounded, "Plex Arabic", sans-serif', sans: of("--f-sans") };
  }
  return faces;
}
let ready: Promise<unknown> | null = null;
/** resolves when the letters used on cards can be drawn */
export function facesReady() {
  if (ready) return ready;
  const wide = new FontFace("Unbounded", 'url("/fonts/unbounded-cards.woff2") format("woff2")', { weight: "800" });
  document.fonts.add(wide);
  const f = face();
  const jobs: Promise<unknown>[] = [wide.load(), ...[`800 40px ${f.display}`, `600 40px ${f.sans}`].map((x) => document.fonts.load(x, "Aİğ"))];
  if (document.documentElement.dir === "rtl") jobs.push(document.fonts.load('600 40px "Plex Arabic"', "ع"));
  return (ready = Promise.all(jobs).catch(() => {}));
}

export function luminance(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
/** the colour if it can be read on `on`, otherwise black or white */
const readable = (c: string, on: string, min = 2.4) => (contrast(c, on) >= min ? c : contrast("#ffffff", on) > contrast("#111111", on) ? "#ffffff" : "#111111");
const plain = (on: string) => (luminance(on) > 0.4 ? "#14112b" : "#ffffff");
function mix(a: string, b: string, t: number) {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
}

/* ---------- lettering ---------- */

type Style = { family: string; weight: number; upper?: boolean; track?: number; lead?: number };

const upper = (s: string) => s.toLocaleUpperCase(document.documentElement.lang === "en" ? "en" : document.documentElement.lang || "tr");

/** Breaks a name into lines and finds the largest size that fits the box. */
function fitText(x: C, text: string, w: number, h: number, st: Style, maxLines = 3, max = 400) {
  const words = (st.upper ? upper(text) : text).trim().split(/\s+/);
  x.save();
  x.font = `${st.weight} 100px ${st.family}`;
  x.letterSpacing = `${(st.track ?? 0) * 100}px`;
  const width = (s: string) => x.measureText(s).width;
  const lead = st.lead ?? 0.98;
  let best = { lines: [words.join(" ")], size: 0 };
  const cuts = (n: number, from: number): string[][] => {
    if (n === 1) return [[words.slice(from).join(" ")]];
    const out: string[][] = [];
    for (let i = from + 1; i <= words.length - n + 1; i++) for (const rest of cuts(n - 1, i)) out.push([words.slice(from, i).join(" "), ...rest]);
    return out;
  };
  for (let n = 1; n <= Math.min(maxLines, words.length); n++)
    for (const lines of cuts(n, 0)) {
      const size = Math.min((w / Math.max(...lines.map(width))) * 100, h / (n * lead), max);
      if (size > best.size * 1.04) best = { lines, size };
    }
  x.restore();
  return { ...best, lead: best.size * lead, height: best.size * lead * best.lines.length };
}

type Fit = ReturnType<typeof fitText>;

/** Draws fitted lines; `y` is the top of the block. Returns its bottom. */
function put(x: C, f: Fit, st: Style, px: number, y: number, color: string, align: CanvasTextAlign = "center", skew = 0) {
  x.save();
  x.font = `${st.weight} ${f.size}px ${st.family}`;
  x.letterSpacing = `${(st.track ?? 0) * f.size}px`;
  x.textAlign = align;
  x.textBaseline = "alphabetic";
  x.fillStyle = color;
  f.lines.forEach((l, i) => {
    const by = y + f.lead * i + f.lead * 0.5 + f.size * 0.355;
    x.save();
    x.transform(1, 0, skew, 1, px, by);
    x.fillText(l, 0, 0);
    x.restore();
  });
  x.restore();
  return y + f.height;
}

function telLine(x: C, tel: string, px: number, y: number, w: number, size: number, color: string, align: CanvasTextAlign = "center") {
  if (!tel) return;
  const st: Style = { family: face().sans, weight: 600, track: 0.01 };
  const f = fitText(x, tel, w, size, st, 1, size);
  x.save();
  x.direction = "ltr";
  put(x, f, st, px, y, color, align);
  x.restore();
}

/* ---------- drawing helpers ---------- */

function bez(a: P, b: P, c: P, d: P, n = 36) {
  const out: P[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const u = 1 - t;
    out.push([u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]]);
  }
  return out;
}

/** A brush stroke: thin at both ends, `w` wide in the middle. */
function stroke(x: C, pts: P[], w: number, color: string, sharp = 0.7) {
  const l: P[] = [];
  const r: P[] = [];
  for (let i = 0; i < pts.length; i++) {
    const [ax, ay] = pts[Math.max(0, i - 1)];
    const [bx, by] = pts[Math.min(pts.length - 1, i + 1)];
    const len = Math.hypot(bx - ax, by - ay) || 1;
    const k = (Math.sin((Math.PI * i) / (pts.length - 1)) ** sharp * w) / 2;
    const nx = (-(by - ay) / len) * k;
    const ny = ((bx - ax) / len) * k;
    l.push([pts[i][0] + nx, pts[i][1] + ny]);
    r.push([pts[i][0] - nx, pts[i][1] - ny]);
  }
  x.fillStyle = color;
  x.beginPath();
  [...l, ...r.reverse()].forEach(([px, py], i) => (i ? x.lineTo(px, py) : x.moveTo(px, py)));
  x.closePath();
  x.fill();
}

/** A sports car from the side in a few strokes; drawn on a 1000 x 300 field. */
function car(x: C, cx: number, y: number, w: number, color: string, accent = color) {
  x.save();
  x.translate(cx - w / 2, y);
  x.scale(w / 1000, w / 1000);
  // roof from the tail over the cabin down to the nose
  stroke(x, [...bez([28, 128], [150, 104], [232, 24], [392, 12]), ...bez([392, 12], [540, 2], [640, 58], [716, 108]).slice(1), ...bez([716, 108], [822, 112], [930, 128], [978, 176]).slice(1)], 15, color, 0.5);
  // side window
  stroke(x, [...bez([232, 112], [286, 62], [360, 42], [440, 42]), ...bez([440, 42], [530, 44], [592, 76], [640, 112]).slice(1)], 9, color, 0.6);
  stroke(x, bez([236, 116], [360, 124], [520, 124], [636, 116]), 6, color, 0.6);
  // waist line
  stroke(x, bez([66, 158], [320, 132], [640, 140], [900, 168]), 8, accent, 0.8);
  // tail, nose and sill
  stroke(x, bez([28, 128], [6, 168], [18, 218], [92, 236]), 11, color, 0.6);
  stroke(x, bez([978, 176], [1000, 204], [988, 230], [928, 238]), 11, color, 0.6);
  stroke(x, bez([322, 240], [440, 248], [580, 248], [676, 240]), 10, color, 0.6);
  // wheels
  for (const wx of [208, 802]) {
    const arch: P[] = [];
    for (let i = 0; i <= 30; i++) {
      const a = Math.PI * (1.04 + (0.94 * i) / 30);
      arch.push([wx + Math.cos(a) * 92, 232 + Math.sin(a) * 88]);
    }
    stroke(x, arch, 10, color, 0.6);
    x.strokeStyle = color;
    x.lineWidth = 11;
    x.beginPath();
    x.arc(wx, 232, 58, 0, Math.PI * 2);
    x.stroke();
    x.lineWidth = 6;
    x.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      x.moveTo(wx + Math.cos(a) * 12, 232 + Math.sin(a) * 12);
      x.lineTo(wx + Math.cos(a) * 46, 232 + Math.sin(a) * 46);
    }
    x.stroke();
  }
  // headlight
  stroke(x, bez([876, 146], [910, 146], [940, 156], [956, 172]), 10, accent, 0.7);
  x.restore();
}

function wrench(x: C, cx: number, cy: number, len: number, angle: number, color: string, gap: string) {
  x.save();
  x.translate(cx, cy);
  x.rotate(angle);
  const r = len * 0.17;
  x.fillStyle = color;
  x.beginPath();
  x.roundRect(-r * 0.46, -len / 2 + r, r * 0.92, len - r * 2, r * 0.3);
  x.fill();
  for (const s of [-1, 1]) {
    x.beginPath();
    x.arc(0, (s * len) / 2 - s * r, r, 0, Math.PI * 2);
    x.fill();
  }
  // open jaw on top, ring below
  x.fillStyle = gap;
  x.beginPath();
  x.moveTo(-r * 0.46, -len / 2 - r);
  x.lineTo(r * 0.46, -len / 2 - r);
  x.lineTo(r * 0.46, -len / 2 + r * 0.9);
  x.lineTo(0, -len / 2 + r * 1.25);
  x.lineTo(-r * 0.46, -len / 2 + r * 0.9);
  x.closePath();
  x.fill();
  x.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    x.lineTo(Math.cos(a) * r * 0.5, len / 2 - r + Math.sin(a) * r * 0.5);
  }
  x.closePath();
  x.fill();
  x.restore();
}

/** Text along a circle; `top`: reads clockwise over the top, otherwise along the bottom from left to right. */
function around(x: C, text: string, cx: number, cy: number, r: number, size: number, st: Style, color: string, top: boolean, maxAngle: number) {
  x.save();
  const s = st.upper ? upper(text) : text;
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillStyle = color;
  let track = st.track ?? 0;
  const setup = () => {
    x.font = `${st.weight} ${size}px ${st.family}`;
  };
  setup();
  const total = () => [...s].reduce((a, ch) => a + x.measureText(ch).width + track * size, 0) / r;
  while (total() > maxAngle && size > 18) {
    size *= 0.96;
    setup();
  }
  if (total() < maxAngle * 0.5) track += 0.08;
  let a = -total() / 2;
  for (const ch of s) {
    const w = (x.measureText(ch).width + track * size) / r;
    a += w / 2;
    x.save();
    x.translate(cx + Math.sin(a) * r, cy + (top ? -1 : 1) * Math.cos(a) * r);
    x.rotate(top ? a : -a);
    x.fillText(ch, 0, 0);
    x.restore();
    a += w / 2;
  }
  x.restore();
}

/* ---------- the designs ---------- */

type Ctx = { x: C; full: Box; box: Box; art: Art; card: string; round: boolean };

/** wide strips (the car shape) only have room for the name and the number */
function strip({ x, box, art, card }: Ctx) {
  const st: Style = { family: face().display, weight: 800, upper: true, lead: 0.96 };
  const ink = plain(card);
  const h = art.tel ? box.h * 0.66 : box.h;
  const f = fitText(x, art.name, box.w, h, st, 1, 150);
  put(x, f, st, box.x + box.w / 2, box.y + (h - f.height) / 2, ink);
  telLine(x, art.tel, box.x + box.w / 2, box.y + h, box.w, box.h * 0.3, readable(art.accent, card));
}

const draw: Record<TemplateId, (c: Ctx) => void> = {
  siluet({ x, box, art, card }) {
    const ink = readable(art.accent, card);
    const st: Style = { family: face().display, weight: 800, upper: true, track: 0.01, lead: 1.02 };
    const cw = box.w * 1.04;
    const ch = cw * 0.3;
    const telH = art.tel ? 58 : 0;
    const f = fitText(x, art.name, box.w * 0.94, Math.max(90, box.h - ch - telH - 70), st, 3, 132);
    const all = ch + 38 + f.height + (telH ? telH + 22 : 0);
    let y = box.y + (box.h - all) / 2;
    car(x, box.x + box.w / 2, y, cw, ink);
    y += ch + 38;
    y = put(x, f, st, box.x + box.w / 2, y, ink, "center", -0.16);
    telLine(x, art.tel, box.x + box.w / 2, y + 22, box.w * 0.92, 50, ink);
  },

  kopuk({ x, full, box, art, card }) {
    const foam = readable(art.accent, card, 1.5);
    const base = full.y + full.h;
    // foam piling up from the bottom edge
    const dots: [number, number, number][] = [
      [0.04, 0.02, 0.17], [0.2, -0.02, 0.14], [0.36, 0.01, 0.17], [0.55, -0.03, 0.15], [0.72, 0.0, 0.18], [0.92, 0.0, 0.17], [0.12, 0.12, 0.09], [0.29, 0.13, 0.07], [0.47, 0.13, 0.08], [0.83, 0.15, 0.1], [0.98, 0.18, 0.07],
    ];
    x.fillStyle = "#ffffff";
    dots.forEach(([a, b, r]) => {
      x.beginPath();
      x.arc(full.x + full.w * a, base - full.w * b, full.w * r, 0, Math.PI * 2);
      x.fill();
    });
    const st: Style = { family: face().wide, weight: 800, upper: true, track: -0.02, lead: 1.04 };
    const room = base - full.w * 0.27 - box.y;
    const telH = art.tel ? 66 : 0;
    const f = fitText(x, art.name, box.w * 0.96, room - telH, st, 4, 118);
    const top = box.y + (room - f.height - telH) / 2;
    const cx = box.x + box.w / 2;
    x.font = `${st.weight} ${f.size}px ${st.family}`;
    const wide = Math.max(...f.lines.map((l) => x.measureText(l).width));
    const loose: [number, number, number][] = [[0.12, 0.3, 0.04], [0.88, 0.32, 0.05], [0.8, 0.27, 0.022], [0.1, 0.62, 0.03], [0.92, 0.7, 0.034], [0.88, 0.86, 0.02], [0.13, 0.86, 0.026], [0.94, 0.52, 0.016]];
    loose.forEach(([a, b, r]) => {
      const px = full.x + full.w * a;
      const py = base - full.h * b;
      const pr = full.w * r;
      // never over the words
      if (Math.abs(px - cx) < wide / 2 + pr + 12 && py > top - pr - 10 && py < top + f.height + telH + pr + 6) return;
      x.strokeStyle = foam;
      x.lineWidth = Math.max(4, pr * 0.16);
      x.beginPath();
      x.arc(px, py, pr, 0, Math.PI * 2);
      x.stroke();
      x.lineWidth *= 0.9;
      x.lineCap = "round";
      x.beginPath();
      x.arc(px, py, pr * 0.6, Math.PI * 1.05, Math.PI * 1.45);
      x.stroke();
    });
    const end = put(x, f, st, cx, top, plain(card));
    telLine(x, art.tel, cx, end + 18, box.w * 0.9, 46, foam);
  },

  hiz({ x, full, box, art, card }) {
    const ink = plain(card);
    const st: Style = { family: face().display, weight: 800, upper: true, lead: 0.98 };
    const f = fitText(x, art.name, box.w * 0.9, box.h * (art.tel ? 0.58 : 0.74), st, 3, 190);
    const barH = art.tel ? 78 : 26;
    const all = f.height + 30 + barH;
    const y = box.y + (box.h - all) / 2;
    // lines racing in from the edge, each line of the name gets its own bundle
    x.fillStyle = art.accent;
    f.lines.forEach((l, i) => {
      x.font = `${st.weight} ${f.size}px ${st.family}`;
      const lw = x.measureText(l).width;
      const left = box.x + box.w - lw - 26 + i * 6;
      const mid = y + f.lead * (i + 0.5);
      [-0.22, 0, 0.22].forEach((o, k) => {
        const hgt = f.size * 0.085;
        const py = mid + o * f.size;
        const from = full.x - 20 + k * 34 + (i % 2) * 24;
        if (left - from < 20) return;
        x.beginPath();
        x.moveTo(from, py + hgt / 2);
        x.lineTo(left - o * f.size * 0.25 - 14, py - hgt / 2);
        x.lineTo(left - o * f.size * 0.25 - 14 - hgt * 0.3, py + hgt / 2);
        x.closePath();
        x.fill();
      });
    });
    const end = put(x, f, st, box.x + box.w, y, ink, "right", -0.2);
    // slanted bar with the number
    const bw = full.w + 60;
    const by = end + 30;
    x.save();
    x.transform(1, 0, -0.2, 1, full.x + full.w * 0.16, by);
    x.fillRect(0, 0, bw, barH);
    x.restore();
    telLine(x, art.tel, box.x + box.w - 6, by + (barH - 48) / 2, box.w * 0.84, 48, plain(art.accent), "right");
  },

  rozet({ x, box, art, card }) {
    const gold = readable(art.accent, card);
    const cx = box.x + box.w / 2;
    const cy = box.y + box.h / 2;
    const r = Math.min(box.w, box.h) / 2;
    x.strokeStyle = gold;
    x.lineWidth = r * 0.045;
    x.beginPath();
    x.arc(cx, cy, r * 0.98, 0, Math.PI * 2);
    x.stroke();
    x.lineWidth = r * 0.016;
    x.beginPath();
    x.arc(cx, cy, r * 0.9, 0, Math.PI * 2);
    x.stroke();
    x.beginPath();
    x.arc(cx, cy, r * 0.6, 0, Math.PI * 2);
    x.stroke();
    const st: Style = { family: face().display, weight: 800, upper: true, track: 0.03 };
    // joined scripts cannot follow a circle: there the name takes the middle
    const joined = /[\u0600-\u06ff]/.test(art.name);
    if (joined) {
      const f = fitText(x, art.name, r * 0.98, r * 0.62, { ...st, lead: 1.15 }, 2, 120);
      put(x, f, { ...st, lead: 1.15 }, cx, cy - f.height / 2, plain(card));
      around(x, "★ ★ ★", cx, cy, r * 0.755, r * 0.15, { family: face().sans, weight: 600, track: 0.04 }, gold, true, Math.PI * 0.62);
    } else around(x, art.name, cx, cy, r * 0.75, r * 0.235, st, plain(card), true, Math.PI * 1.12);
    around(x, art.tel || "★ ★ ★", cx, cy, r * 0.755, r * 0.15, { family: face().sans, weight: 600, track: 0.04 }, gold, false, Math.PI * 0.62);
    if (art.tel)
      for (const s of [-1, 1]) {
        x.save();
        x.translate(cx + s * r * 0.735, cy + r * 0.17);
        star(x, r * 0.06, gold);
        x.restore();
      }
    if (!joined) car(x, cx, cy - r * 0.18, r * 1.02, plain(card), gold);
  },

  sade({ x, box, art, card, round }) {
    const st: Style = { family: face().display, weight: 800, upper: true, lead: 0.95 };
    const rtl = /[\u0600-\u06ff]/.test(art.name);
    const px = round ? box.x + box.w / 2 : rtl ? box.x + box.w : box.x;
    const al: CanvasTextAlign = round ? "center" : rtl ? "right" : "left";
    const telH = art.tel ? 60 : 0;
    const f = fitText(x, art.name, box.w, box.h - telH - 74, st, 4, 230);
    const all = f.height + 74 + telH;
    const y = box.y + (box.h - all) / 2;
    const end = put(x, f, st, px, y, plain(card), al);
    x.fillStyle = readable(art.accent, card, 1.6);
    x.fillRect(round ? px - 48 : rtl ? px - 96 : px, end + 26, 96, 14);
    telLine(x, art.tel, px, end + 66, box.w, 50, plain(card), al);
  },

  retro({ x, full, box, art, card }) {
    const tones = [mix(art.accent, "#3a0d12", 0.45), art.accent, mix(art.accent, "#ffd36b", 0.55), mix(art.accent, "#ffe9b8", 0.8)];
    const w = full.w * 0.075;
    const st: Style = { family: face().wide, weight: 800, track: -0.03, lead: 1.02 };
    const telH = art.tel ? 60 : 0;
    const f = fitText(x, art.name, box.w, box.h * 0.62 - telH, st, 3, 124);
    const end = put(x, f, st, box.x + box.w / 2, box.y, plain(card));
    telLine(x, art.tel, box.x + box.w / 2, end + 16, box.w * 0.9, 46, readable(tones[0], card));
    // stripes run in from the left, bend and leave over the bottom edge
    const top = Math.max(end + telH + 60, full.y + full.h * 0.66);
    const bend = full.x + full.w * 0.62;
    x.lineCap = "butt";
    x.lineWidth = w + 1;
    tones.forEach((t, i) => {
      const y = top + w * (i + 0.5);
      const r = w * (tones.length - i) + 10;
      x.strokeStyle = t;
      x.beginPath();
      x.moveTo(full.x - 10, y);
      x.lineTo(bend, y);
      x.arcTo(bend + r + w, y, bend + r + w, y + r + w, r + w * 0.5);
      x.lineTo(bend + r + w, full.y + full.h + 40);
      x.stroke();
    });
  },

  servis({ x, full, box, art, card }) {
    const ink = readable(art.accent, card);
    const st: Style = { family: face().display, weight: 800, upper: true, lead: 0.98 };
    // hazard band along the bottom edge
    const bh = full.h * 0.085;
    x.save();
    x.beginPath();
    x.rect(full.x, full.y + full.h - bh, full.w, bh);
    x.clip();
    x.fillStyle = ink;
    for (let px = full.x - bh * 2; px < full.x + full.w + bh; px += bh * 1.3) {
      x.beginPath();
      x.moveTo(px, full.y + full.h);
      x.lineTo(px + bh, full.y + full.h - bh);
      x.lineTo(px + bh * 1.65, full.y + full.h - bh);
      x.lineTo(px + bh * 0.65, full.y + full.h);
      x.fill();
    }
    x.restore();
    const room = Math.min(box.h, full.y + full.h - bh - 30 - box.y);
    const ic = Math.min(box.w * 0.44, room * 0.4);
    const telH = art.tel ? 62 : 0;
    const f = fitText(x, art.name, box.w, room - ic - telH - 40, st, 3, 170);
    const all = ic + 26 + f.height + telH;
    const y = box.y + (room - all) / 2;
    const cx = box.x + box.w / 2;
    wrench(x, cx, y + ic / 2, ic * 1.12, -Math.PI / 4, ink, card);
    wrench(x, cx, y + ic / 2, ic * 1.12, Math.PI / 4, ink, card);
    const end = put(x, f, st, cx, y + ic + 26, ink);
    telLine(x, art.tel, cx, end + 14, box.w * 0.94, 50, ink);
  },

  dalga({ x, full, box, art, card, round }) {
    const wave = (y: number, amp: number, len: number, phase: number, color: string) => {
      x.fillStyle = color;
      x.beginPath();
      x.moveTo(full.x - 10, full.y + full.h + 10);
      for (let px = -10; px <= full.w + 10; px += 6) x.lineTo(full.x + px, y + Math.sin((px / len) * Math.PI * 2 + phase) * amp + Math.sin((px / len) * Math.PI * 4.3 + phase * 2) * amp * 0.25);
      x.lineTo(full.x + full.w + 10, full.y + full.h + 10);
      x.fill();
    };
    const h = full.h;
    wave(full.y + h * 0.64, h * 0.034, full.w * 0.95, 0.4, mix(art.accent, card, 0.66));
    wave(full.y + h * 0.7, h * 0.036, full.w * 0.8, 2.6, mix(art.accent, card, 0.34));
    wave(full.y + h * 0.77, h * 0.03, full.w * 1.1, 4.4, art.accent);
    const st: Style = { family: face().wide, weight: 800, upper: true, track: -0.02, lead: 1.04 };
    const ink = readable(mix(art.accent, "#000022", 0.35), card);
    const cx = box.x + box.w / 2;
    const room = full.y + h * (round ? 0.58 : 0.6) - box.y;
    // rounded cards get narrow at the bottom, there the number stays with the name
    const telH = round && art.tel ? 62 : 0;
    const f = fitText(x, art.name, box.w, room - telH, st, 4, 118);
    const end = put(x, f, st, cx, box.y + (room - f.height - telH) / 2, ink);
    if (round) telLine(x, art.tel, cx, end + 14, box.w * 0.9, 46, ink);
    else telLine(x, art.tel, cx, full.y + h * 0.84, box.w * 0.86, 50, plain(art.accent));
  },
};

function star(x: C, r: number, color: string) {
  x.fillStyle = color;
  x.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const q = i % 2 ? r * 0.42 : r;
    x.lineTo(Math.cos(a) * q, Math.sin(a) * q);
  }
  x.closePath();
  x.fill();
}

/** Draws a ready-made design. `full` is the card's outline box, `box` the part that is safe for text; `round` cards want it centred. */
export function drawArt(x: CanvasRenderingContext2D, full: Box, box: Box, art: Art, card: string, round = false) {
  const c: Ctx = { x, full, box, art: { ...art, name: art.name.trim() || "Kutluk", tel: art.tel.trim() }, card, round };
  if (box.w / box.h > 2.4) strip(c);
  else draw[art.id](c);
}
