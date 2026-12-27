import type { Lang } from "@/components/i18n";
import type { CalcText } from "@/components/text";
import { company, fill, mail, money, phoneDisplay, VAT, waLink } from "./data";
import { HEX_PATH, K_PATH } from "./icons";
import type { TagLayers } from "./studio-render";
import { paintTag } from "./tag-paint";

/* The preliminary offer: one A4 page drawn on a canvas, wrapped into a PDF. Made entirely on the visitor's device. */

const W = 1240;
const H = 1754;
const M = 92;

type Offer = {
  lang: Lang;
  t: CalcText;
  product: string;
  days: string;
  qty: string;
  group: string;
  scent: string;
  extras: string;
  /** net price of one piece */
  unit: number;
  /** net total, null when priced individually */
  net: number | null;
  /** the visitor's own design */
  layers: TagLayers | null;
  photo: "tek" | "sel";
};

export async function offerPdf(o: Offer) {
  const css = getComputedStyle(document.documentElement);
  const face = (v: string) => `${css.getPropertyValue(v).trim()}, "Plex Arabic", sans-serif`;
  const F = { sans: face("--f-sans"), display: face("--f-display"), brand: face("--f-brand") };
  await Promise.all([`600 30px ${F.sans}`, `400 30px ${F.sans}`, `800 60px ${F.display}`, `800 40px ${F.brand}`].map((f) => document.fonts.load(f, "Aşİ"))).catch(() => {});

  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const x = c.getContext("2d")!;
  const rtl = o.lang === "ar";
  /** distance from the side reading starts on */
  const at = (v: number) => (rtl ? W - v : v);
  const text = (s: string, px: number, y: number, size: number, color: string, opt: { w?: number; f?: string; end?: boolean; max?: number } = {}) => {
    x.font = `${opt.w ?? 400} ${size}px ${opt.f ?? F.sans}`;
    x.fillStyle = color;
    // figures and Latin names keep their own reading order on an Arabic page
    const latin = rtl && !/[\u0600-\u06ff]/.test(s);
    x.direction = rtl && !latin ? "rtl" : "ltr";
    x.textAlign = latin ? (opt.end ? "left" : "right") : opt.end ? "end" : "start";
    x.textBaseline = "alphabetic";
    if (opt.max) while (x.measureText(s).width > opt.max && size > 14) x.font = `${opt.w ?? 400} ${--size}px ${opt.f ?? F.sans}`;
    x.fillText(s, at(px), y);
  };
  const wrap = (s: string, px: number, y: number, width: number, size: number, lead: number, color: string) => {
    x.font = `400 ${size}px ${F.sans}`;
    let line = "";
    for (const word of s.split(" ")) {
      if (line && x.measureText(`${line} ${word}`).width > width) {
        text(line, px, y, size, color);
        y += lead;
        line = word;
      } else line = line ? `${line} ${word}` : word;
    }
    text(line, px, y, size, color);
    return y + lead;
  };
  const rule = (y: number, a = M, b = W - M, color = "#e4e2f2") => {
    x.fillStyle = color;
    x.fillRect(a, y, b - a, 2);
  };
  const INK = "#05011f";
  const MUTE = "#5f5b7a";

  x.fillStyle = "#ffffff";
  x.fillRect(0, 0, W, H);

  /* head: the brand's blue and violet */
  const headH = 286;
  x.save();
  x.beginPath();
  x.rect(0, 0, W, headH);
  x.clip();
  const g = x.createLinearGradient(0, 0, W, headH * 1.6);
  g.addColorStop(0, "#1410c9");
  g.addColorStop(0.45, "#12007a");
  g.addColorStop(1, "#05011f");
  x.fillStyle = g;
  x.fillRect(0, 0, W, headH);
  const glow = x.createRadialGradient(0, 0, 0, 0, 0, 760);
  glow.addColorStop(0, "rgba(64,14,255,.95)");
  glow.addColorStop(1, "rgba(64,14,255,0)");
  x.fillStyle = glow;
  x.fillRect(0, 0, W, headH);
  x.restore();
  x.save();
  x.translate(rtl ? W - M - 100 : M, 88);
  x.scale(2.5, 2.5);
  x.strokeStyle = "#8f82ff";
  x.lineWidth = 2.6;
  x.stroke(new Path2D(HEX_PATH));
  x.fillStyle = "#ffffff";
  x.fill(new Path2D(K_PATH));
  x.restore();
  x.letterSpacing = "-1px";
  text("KUTLUK", M + 122, 142, 52, "#ffffff", { w: 800, f: F.brand });
  x.letterSpacing = "8px";
  text("PROMOSYON", M + 124, 176, 20, "#a79dff", { w: 600, f: F.brand });
  x.letterSpacing = "0px";
  const now = new Date();
  const two = (n: number) => String(n).padStart(2, "0");
  const no = `KP-${String(now.getFullYear()).slice(2)}${two(now.getMonth() + 1)}${two(now.getDate())}-${two(now.getHours())}${two(now.getMinutes())}`;
  const f = o.t.offer;
  text(o.lang === "tr" ? f.title.toLocaleUpperCase("tr") : f.title.toLocaleUpperCase(), W - M, rtl ? 126 : 140, 62, "#ffffff", { w: 800, f: F.display, end: true, max: 560 });
  text(`${f.no}: ${no}`, W - M, 184, 24, "rgba(255,255,255,.8)", { end: true });
  text(`${f.date}: ${new Intl.DateTimeFormat(rtl ? "ar-u-nu-latn" : o.lang, { day: "numeric", month: "long", year: "numeric" }).format(now)}`, W - M, 218, 24, "rgba(255,255,255,.8)", { end: true });

  /* the picture */
  const top = headH + 74;
  const pw = 430;
  const ph = 538;
  const px = rtl ? W - M - pw : M;
  x.save();
  x.beginPath();
  x.roundRect(px, top, pw, ph, 28);
  x.clip();
  const bg = x.createLinearGradient(0, top, 0, top + ph);
  bg.addColorStop(0, "#f7f6ff");
  bg.addColorStop(1, "#e4e0fb");
  x.fillStyle = bg;
  x.fillRect(px, top, pw, ph);
  if (o.layers) {
    const w = 500;
    const l = o.layers;
    paintTag(x, l, { x: px + pw / 2 + ((l.hole.x - 500) / 1000) * w, y: top + 30 + (l.hole.y / 1000) * w * 0.86, w, swing: 0, tilt: 0, bow: 0, spin: 0.1, reach: 1 });
  } else {
    const img = new Image();
    img.src = `/img/${o.photo === "sel" ? "seluloz" : "tek-kat"}-hero-640.webp`;
    await img.decode();
    const ih = ph * 0.9;
    const iw = (ih * img.naturalWidth) / img.naturalHeight;
    x.shadowColor = "rgba(20,8,70,.35)";
    x.shadowBlur = 40;
    x.shadowOffsetY = 26;
    x.drawImage(img, px + (pw - iw) / 2, top + (ph - ih) / 2, iw, ih);
  }
  x.restore();
  text(f.preview, M, top + ph + 36, 19, MUTE);

  /* what was chosen */
  const left = M + pw + 56;
  let y = top + 34;
  text(o.product, left, y + 16, 58, INK, { w: 800, f: F.display, max: W - M - left });
  y += 44;
  text(o.days, left, y + 16, 24, "#3c09ff", { w: 600 });
  y += 50;
  const rows: [string, string][] = [
    [o.t.steps.qty, o.qty],
    [o.t.steps.group, o.group],
    [o.t.steps.scent, o.scent],
    [o.t.steps.extras, o.extras],
    [o.t.size, "50 cm²"],
    [f.time, f.timeText],
    [f.pay, f.payText],
    [f.ship, f.shipText],
  ];
  for (const [k, v] of rows) {
    rule(y, rtl ? M : left, rtl ? W - left : W - M);
    text(k, left, y + 38, 22, MUTE);
    text(v, W - M, y + 38, 23, INK, { w: 600, end: true, max: W - M - left - 150 });
    y += 54;
  }

  /* the price */
  y = top + ph + 92;
  const box = o.net === null ? 150 : 312;
  x.fillStyle = "#f3f2fc";
  x.beginPath();
  x.roundRect(M, y, W - M * 2, box, 28);
  x.fill();
  if (o.net === null) text(o.t.special, M + 44, y + 94, 56, INK, { w: 800, f: F.display });
  else {
    const line = (k: string, v: string, yy: number) => {
      text(k, M + 44, yy, 25, MUTE);
      text(v, W - M - 44, yy, 27, INK, { w: 600, end: true });
    };
    line(f.unit, `${money(o.lang, o.unit, 2)}  ×  ${o.qty}`, y + 62);
    line(f.sum, money(o.lang, o.net, 2), y + 112);
    line(f.vat, money(o.lang, o.net * VAT, 2), y + 162);
    rule(y + 192, M + 44, W - M - 44, "#d8d3f3");
    text(f.grand, M + 44, y + 262, 30, INK, { w: 600 });
    text(money(o.lang, o.net * (1 + VAT), 2), W - M - 44, y + 268, 68, "#3c09ff", { w: 800, f: F.display, end: true });
  }
  y += box + 58;
  y = wrap(f.note, M, y, W - M * 2, 22, 34, MUTE);

  /* contact: the green field is a link in the PDF */
  y += 26;
  const by = y;
  const bh = 92;
  x.fillStyle = "#25d366";
  x.beginPath();
  x.roundRect(M, by, W - M * 2, bh, 24);
  x.fill();
  text(`WhatsApp  ${phoneDisplay}`, M + 40, by + 57, 32, "#04240f", { w: 600 });
  text("kutlukpromosyon.com", W - M - 40, by + 57, 28, "#04240f", { w: 600, end: true });

  rule(H - 128);
  text(company, M, H - 84, 21, INK, { w: 600 });
  text(mail, W - M, H - 84, 21, MUTE, { end: true });
  text("Maltepe, Davutpaşa Cd. Güven İş Merkezi No:83 C Blok No:251, 34010 Zeytinburnu / İstanbul", M, H - 52, 19, MUTE, { max: W - M * 2 });

  const jpg = new Uint8Array(await (await new Promise<Blob>((r) => c.toBlob((b) => r(b!), "image/jpeg", 0.92))).arrayBuffer());
  const link = waLink(fill("{no}", { no: `${f.title} ${no}: ${o.product}, ${o.qty}, ${o.scent}` }));
  const blob = wrapPdf(jpg, { x: M, y: by, w: W - M * 2, h: bh, url: link }, `${f.title} ${no}`);
  const name = `kutluk-promosyon-${no}.pdf`;

  const file = new File([blob], name, { type: "application/pdf" });
  // phones: hand it over directly, e.g. into a WhatsApp chat
  if (navigator.canShare?.({ files: [file] }) && matchMedia("(pointer: coarse)").matches) {
    try {
      await navigator.share({ files: [file], title: name });
      return;
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
    }
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}

/** The smallest PDF that shows one picture on A4, with one clickable field. */
function wrapPdf(jpg: Uint8Array, hit: { x: number; y: number; w: number; h: number; url: string }, title: string) {
  const PW = 595.28;
  const PH = 841.89;
  const k = PW / W;
  const enc = new TextEncoder();
  const parts: (Uint8Array | string)[] = [];
  const offsets: number[] = [];
  let size = 0;
  const add = (p: Uint8Array | string) => {
    const b = typeof p === "string" ? enc.encode(p) : p;
    parts.push(b);
    size += b.length;
  };
  const obj = (n: number, body: () => void) => {
    offsets[n] = size;
    add(`${n} 0 obj\n`);
    body();
    add("\nendobj\n");
  };
  const hex = [...title].map((ch) => ch.charCodeAt(0).toString(16).padStart(4, "0")).join("");
  const content = `q ${PW} 0 0 ${PH} 0 0 cm /I Do Q`;
  const r = [hit.x * k, PH - (hit.y + hit.h) * k, (hit.x + hit.w) * k, PH - hit.y * k].map((v) => v.toFixed(1)).join(" ");
  add("%PDF-1.4\n");
  obj(1, () => add("<< /Type /Catalog /Pages 2 0 R /ViewerPreferences << /DisplayDocTitle true >> >>"));
  obj(2, () => add("<< /Type /Pages /Kids [3 0 R] /Count 1 >>"));
  obj(3, () => add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /I 5 0 R >> >> /Contents 4 0 R /Annots [6 0 R] >>`));
  obj(4, () => add(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`));
  obj(5, () => {
    add(`<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`);
    add(jpg);
    add("\nendstream");
  });
  obj(6, () => add(`<< /Type /Annot /Subtype /Link /Rect [${r}] /Border [0 0 0] /A << /S /URI /URI (${hit.url.replace(/[()\\]/g, "\\$&")}) >> >>`));
  obj(7, () => add(`<< /Title <FEFF${hex}> /Author (Kutluk Promosyon) >>`));
  const xref = size;
  add(`xref\n0 8\n0000000000 65535 f \n${offsets.slice(1).map((n) => `${String(n).padStart(10, "0")} 00000 n \n`).join("")}trailer\n<< /Size 8 /Root 1 0 R /Info 7 0 R >>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(parts as BlobPart[], { type: "application/pdf" });
}
