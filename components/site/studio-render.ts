import { W, H, fit, shapeFor, type Box, type ShapeId } from "./studio-shapes";

export type Ink = "original" | "white" | "black";

export type StudioState = {
  shape: ShapeId;
  color: string;
  scale: number; // 0.4 - 1.3
  ink: Ink;
  caption: string;
  thick: boolean; // cellulose: thicker card
};

function canvas(w = W, h = H) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

/** Loads a file into a canvas, cuts away a plain white/near-white background if asked, and trims empty margins. */
export async function prepareLogo(file: Blob, removeWhite: boolean | "auto") {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = "async";
    img.src = url;
    await img.decode();
    let iw = img.naturalWidth || 800;
    let ih = img.naturalHeight || 800;
    const max = 1400;
    const k = Math.min(1, max / Math.max(iw, ih));
    // SVGs without size come in small; draw them large
    const up = Math.max(iw, ih) < 600 ? 900 / Math.max(iw, ih) : 1;
    iw = Math.round(iw * k * up);
    ih = Math.round(ih * k * up);
    const c = canvas(iw, ih);
    const x = c.getContext("2d", { willReadFrequently: true })!;
    x.drawImage(img, 0, 0, iw, ih);
    const data = x.getImageData(0, 0, iw, ih);
    const d = data.data;

    let remove = removeWhite === true;
    let opaque = true;
    if (removeWhite === "auto") {
      // only when the picture has no transparency and its corners are near white
      for (let i = 3; i < d.length; i += 4 * 97) if (d[i] < 250) { opaque = false; break; }
      const corner = (px: number, py: number) => {
        const o = (py * iw + px) * 4;
        return d[o] > 235 && d[o + 1] > 235 && d[o + 2] > 235;
      };
      remove = opaque && corner(1, 1) && corner(iw - 2, 1) && corner(1, ih - 2) && corner(iw - 2, ih - 2);
    }
    if (remove) {
      for (let i = 0; i < d.length; i += 4) {
        const m = Math.min(d[i], d[i + 1], d[i + 2]);
        if (m > 242) d[i + 3] = 0;
        else if (m > 215) d[i + 3] = Math.round((d[i + 3] * (242 - m)) / 27);
      }
      x.putImageData(data, 0, 0);
    }

    // trim
    let x0 = iw, y0 = ih, x1 = 0, y1 = 0;
    for (let y = 0; y < ih; y++)
      for (let xx = 0; xx < iw; xx++)
        if (d[(y * iw + xx) * 4 + 3] > 16) {
          if (xx < x0) x0 = xx;
          if (xx > x1) x1 = xx;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
    if (x1 <= x0 || y1 <= y0) return { canvas: c, removed: remove };
    const t = canvas(x1 - x0 + 1, y1 - y0 + 1);
    t.getContext("2d")!.drawImage(c, -x0, -y0);
    return { canvas: t, removed: remove };
  } finally {
    URL.revokeObjectURL(url);
  }
}

function tinted(src: HTMLCanvasElement, ink: Ink) {
  if (ink === "original") return src;
  const c = canvas(src.width, src.height);
  const x = c.getContext("2d")!;
  x.drawImage(src, 0, 0);
  x.globalCompositeOperation = "source-in";
  x.fillStyle = ink === "white" ? "#ffffff" : "#111111";
  x.fillRect(0, 0, c.width, c.height);
  return c;
}

function luminance(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function shade(hex: string, f: number) {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v: number) => Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f)));
  return `rgb(${ch((n >> 16) & 255)},${ch((n >> 8) & 255)},${ch(n & 255)})`;
}

let noise: HTMLCanvasElement | null = null;
function noiseTile() {
  if (noise) return noise;
  noise = canvas(160, 160);
  const x = noise.getContext("2d")!;
  const img = x.createImageData(160, 160);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 255;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 22;
  }
  x.putImageData(img, 0, 0);
  return noise;
}

const FONT = '600 46px "Geist Variable", "IBM Plex Sans Arabic", system-ui, sans-serif';

/** Draws logo (+ caption) into box on ctx. Returns nothing. */
function drawContent(x: CanvasRenderingContext2D, logo: HTMLCanvasElement | null, box: Box, s: StudioState, textColor: string) {
  const cap = s.caption.trim();
  const capH = cap ? 78 : 0;
  const lb: Box = { x: box.x, y: box.y, w: box.w, h: box.h - capH };
  let bottom = lb.y + lb.h / 2;
  if (logo) {
    const f = fit(lb, logo.width, logo.height, s.scale);
    const lg = tinted(logo, s.ink);
    // keep logo and caption together, centred as a group
    const shift = cap ? capH / 2 : 0;
    x.drawImage(lg, f.x, f.y + shift, f.w, f.h);
    bottom = f.y + shift + f.h;
  }
  if (cap) {
    x.font = FONT;
    x.textAlign = "center";
    x.textBaseline = "top";
    x.fillStyle = textColor;
    let size = 46;
    while (x.measureText(cap).width > box.w && size > 22) {
      size -= 2;
      x.font = FONT.replace("46px", `${size}px`);
    }
    x.fillText(cap, box.x + box.w / 2, bottom + 22);
  }
}

/** Builds the card's silhouette as a white mask. For "custom" it follows the logo outline with a margin. */
function buildMask(logo: HTMLCanvasElement | null, s: StudioState) {
  const m = canvas();
  const x = m.getContext("2d")!;
  if (s.shape !== "custom") {
    const sh = shapeFor(s.shape);
    x.fillStyle = "#fff";
    x.fill(sh.path, "nonzero");
    return { mask: m, hole: sh.hole, box: sh.box };
  }
  const box: Box = { x: 170, y: 340, w: 660, h: 640 };
  // content silhouette
  const c = canvas();
  const cx = c.getContext("2d")!;
  drawContent(cx, logo, box, { ...s, ink: "black" }, "#000");
  // dilate by stamping around a circle
  const r = 34;
  const d = canvas();
  const dx = d.getContext("2d")!;
  for (let a = 0; a < 32; a++) {
    const t = (a / 32) * Math.PI * 2;
    dx.drawImage(c, Math.cos(t) * r, Math.sin(t) * r);
  }
  dx.drawImage(c, 0, 0);
  // smooth the outline
  x.filter = "blur(6px)";
  x.drawImage(d, 0, 0);
  x.filter = "none";
  const img = x.getImageData(0, 0, W, H);
  let top = H, left = W, right = 0, bottom = 0;
  for (let y = 0; y < H; y++)
    for (let xx = 0; xx < W; xx++) {
      const o = (y * W + xx) * 4;
      const on = img.data[o + 3] > 110;
      img.data[o] = img.data[o + 1] = img.data[o + 2] = 255;
      img.data[o + 3] = on ? 255 : 0;
      if (on) {
        if (y < top) top = y;
        if (y > bottom) bottom = y;
        if (xx < left) left = xx;
        if (xx > right) right = xx;
      }
    }
  x.putImageData(img, 0, 0);
  if (top >= bottom) {
    // nothing drawn: fall back to a tag
    const sh = shapeFor("rect");
    x.fillStyle = "#fff";
    x.fill(sh.path);
    return { mask: m, hole: sh.hole, box: sh.box };
  }
  // hanging tab on top, over the middle of the topmost edge
  let hx = 500;
  {
    let a = -1, b = -1;
    for (let xx = 0; xx < W; xx++) {
      if (img.data[(top + 6) * W * 4 + xx * 4 + 3]) {
        if (a < 0) a = xx;
        b = xx;
      }
    }
    if (a >= 0) hx = Math.round((a + b) / 2);
  }
  x.fillStyle = "#fff";
  x.beginPath();
  x.arc(hx, top - 4, 50, 0, Math.PI * 2);
  x.fill();
  x.fillRect(hx - 50, top - 4, 100, 46);
  return { mask: m, hole: { x: hx, y: top - 4 }, box };
}

function paintBackground(ctx: CanvasRenderingContext2D) {
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#f6f5ff");
  bg.addColorStop(1, "#e4e0fb");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(500, 600, 40, 500, 600, 620);
  glow.addColorStop(0, "rgba(255,255,255,.95)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

}

/** Renders the whole scene to ctx. */
export function render(ctx: CanvasRenderingContext2D, logo: HTMLCanvasElement | null, s: StudioState, opt: { background?: boolean; string?: boolean } = {}) {
  const { background = true, string = true } = opt;
  const { mask, hole, box } = buildMask(logo, s);
  const light = luminance(s.color) > 0.45;

  ctx.clearRect(0, 0, W, H);
  if (background) paintBackground(ctx);

  // string
  if (string) {
    ctx.strokeStyle = "#1c1640";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(hole.x - 10, -10);
    ctx.quadraticCurveTo(hole.x - 4, hole.y * 0.5, hole.x - 8, hole.y - 4);
    ctx.moveTo(hole.x + 10, -10);
    ctx.quadraticCurveTo(hole.x + 4, hole.y * 0.5, hole.x + 8, hole.y - 4);
    ctx.stroke();
  }

  // drop shadow
  const sh = canvas();
  const sx = sh.getContext("2d")!;
  sx.drawImage(mask, 0, 0);
  sx.globalCompositeOperation = "source-in";
  sx.fillStyle = "rgba(20,10,70,.38)";
  sx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.filter = "blur(28px)";
  ctx.drawImage(sh, 18, 46);
  ctx.filter = "none";
  ctx.restore();

  // edge thickness (cellulose is thicker)
  const depth = s.thick ? 12 : 5;
  const edge = canvas();
  const ex = edge.getContext("2d")!;
  ex.drawImage(mask, 0, 0);
  ex.globalCompositeOperation = "source-in";
  ex.fillStyle = shade(s.color, light ? -0.28 : -0.45);
  ex.fillRect(0, 0, W, H);
  for (let i = depth; i > 0; i -= 2) ctx.drawImage(edge, i * 0.5, i);

  // the card
  const card = canvas();
  const cx = card.getContext("2d")!;
  cx.drawImage(mask, 0, 0);
  cx.globalCompositeOperation = "source-in";
  cx.fillStyle = s.color;
  cx.fillRect(0, 0, W, H);
  cx.globalCompositeOperation = "source-atop";
  // print: logo + caption
  drawContent(cx, logo, box, s, light ? "#14112b" : "#ffffff");
  // paper grain and soft light
  cx.fillStyle = cx.createPattern(noiseTile(), "repeat")!;
  cx.fillRect(0, 0, W, H);
  const sheen = cx.createLinearGradient(150, 150, 850, 1050);
  sheen.addColorStop(0, "rgba(255,255,255,.28)");
  sheen.addColorStop(0.45, "rgba(255,255,255,0)");
  sheen.addColorStop(1, "rgba(0,0,0,.12)");
  cx.fillStyle = sheen;
  cx.fillRect(0, 0, W, H);
  // the cut edge catches light on the upper left and falls into shade on the lower right
  for (const [dx, dy, col] of [[-3, -3, "rgba(255,255,255,.55)"], [3, 4, "rgba(10,4,50,.22)"]] as const) {
    const rim = canvas();
    const rx = rim.getContext("2d")!;
    rx.drawImage(mask, 0, 0);
    rx.globalCompositeOperation = "source-in";
    rx.fillStyle = col;
    rx.fillRect(0, 0, W, H);
    rx.globalCompositeOperation = "destination-out";
    rx.drawImage(mask, -dx, -dy);
    cx.drawImage(rim, 0, 0);
  }
  // punch the hole
  cx.globalCompositeOperation = "destination-out";
  cx.beginPath();
  cx.arc(hole.x, hole.y, 17, 0, Math.PI * 2);
  cx.fill();
  ctx.drawImage(card, 0, 0);

  // hole rim and the string loop going through it
  ctx.strokeStyle = "rgba(0,0,0,.18)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(hole.x, hole.y, 18, 0, Math.PI * 2);
  ctx.stroke();
  if (string) {
    ctx.strokeStyle = "#1c1640";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(hole.x, hole.y - 4, 12, 15, 0, Math.PI * 0.95, Math.PI * 2.05);
    ctx.stroke();
  }
  return hole;
}
