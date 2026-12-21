"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Lang } from "@/components/i18n";
import Head from "./Head";
import { W, H, type ShapeId } from "./studio-shapes";
import { prepareLogo, render, type Ink, type StudioState } from "./studio-render";
import { WhatsApp } from "./icons";

const PHONE = "905317234801";

type Str = {
  eyebrow: string;
  title: string;
  text: string;
  upload: string;
  uploadHint: string;
  replace: string;
  privacy: string;
  removeBg: string;
  shape: string;
  shapes: Record<ShapeId, string>;
  color: string;
  custom: string;
  size: string;
  ink: string;
  inks: Record<Ink, string>;
  caption: string;
  captionPh: string;
  product: string;
  thin: string;
  thick: string;
  download: string;
  send: string;
  sample: string;
  bad: string;
  note: string;
  calc: string;
  msg: (shape: string, color: string, product: string, caption: string) => string;
};

const T: Record<Lang, Str> = {
  tr: {
    eyebrow: "Canlı önizleme",
    title: "Logonu yükle, kokunu gör.",
    text: "Logonuzu seçin, şeklini ve rengini belirleyin; kokunuz anında ekranda hazır olsun.",
    upload: "Logonu yükle",
    uploadHint: "PNG, JPG, SVG veya WebP · sürükleyip bırakabilirsiniz",
    replace: "Logoyu değiştir",
    privacy: "Logonuz cihazınızdan çıkmaz, sunucuya yüklenmez.",
    removeBg: "Beyaz arka planı kaldır",
    shape: "Şekil",
    shapes: { rect: "Etiket", diamond: "Elmas", hexagon: "Altıgen", circle: "Daire", car: "Araba", custom: "Logo kesim" },
    color: "Zemin rengi",
    custom: "Özel renk",
    size: "Logo boyutu",
    ink: "Logo rengi",
    inks: { original: "Orijinal", white: "Beyaz", black: "Siyah" },
    caption: "Alt yazı",
    captionPh: "ör. telefon numarası veya slogan",
    product: "Ürün",
    thin: "Tek Kat",
    thick: "Selüloz",
    download: "Görseli indir",
    send: "WhatsApp'a gönder",
    sample: "Örnek logo",
    bad: "Bu dosya açılamadı. PNG, JPG, SVG veya WebP deneyin.",
    note: "Önizleme temsilidir; baskı öncesi tasarımı ekibimiz sizinle birlikte netleştirir.",
    calc: "Fiyatını hesapla",
    msg: (s, c, p, cap) =>
      `Merhaba, sitede logomla önizleme yaptım.\nŞekil: ${s}\nZemin rengi: ${c}\nÜrün: ${p}${cap ? `\nAlt yazı: ${cap}` : ""}\nÖnizleme görselini ekte gönderiyorum, fiyat almak istiyorum.`,
  },
  en: {
    eyebrow: "Live preview",
    title: "Upload your logo, see your freshener.",
    text: "Pick your logo, choose a shape and colour, and see your air freshener on screen instantly.",
    upload: "Upload your logo",
    uploadHint: "PNG, JPG, SVG or WebP · drag and drop works too",
    replace: "Change logo",
    privacy: "Your logo stays on your device; nothing is uploaded.",
    removeBg: "Remove white background",
    shape: "Shape",
    shapes: { rect: "Tag", diamond: "Diamond", hexagon: "Hexagon", circle: "Circle", car: "Car", custom: "Logo cut" },
    color: "Card colour",
    custom: "Custom colour",
    size: "Logo size",
    ink: "Logo colour",
    inks: { original: "Original", white: "White", black: "Black" },
    caption: "Caption",
    captionPh: "e.g. phone number or slogan",
    product: "Product",
    thin: "Single layer",
    thick: "Cellulose",
    download: "Download image",
    send: "Send on WhatsApp",
    sample: "Sample logo",
    bad: "This file couldn't be opened. Try PNG, JPG, SVG or WebP.",
    note: "The preview is indicative; our team finalises the artwork with you before printing.",
    calc: "Calculate the price",
    msg: (s, c, p, cap) =>
      `Hello, I made a preview with my logo on your site.\nShape: ${s}\nCard colour: ${c}\nProduct: ${p}${cap ? `\nCaption: ${cap}` : ""}\nI'm attaching the preview image and would like a quote.`,
  },
  de: {
    eyebrow: "Live-Vorschau",
    title: "Logo hochladen, Duft sehen.",
    text: "Wählen Sie Ihr Logo, Form und Farbe – Ihr Duftbaum erscheint sofort auf dem Bildschirm.",
    upload: "Logo hochladen",
    uploadHint: "PNG, JPG, SVG oder WebP · auch per Drag & Drop",
    replace: "Logo ändern",
    privacy: "Ihr Logo bleibt auf Ihrem Gerät und wird nicht hochgeladen.",
    removeBg: "Weißen Hintergrund entfernen",
    shape: "Form",
    shapes: { rect: "Anhänger", diamond: "Raute", hexagon: "Sechseck", circle: "Kreis", car: "Auto", custom: "Logo-Kontur" },
    color: "Kartenfarbe",
    custom: "Eigene Farbe",
    size: "Logogröße",
    ink: "Logofarbe",
    inks: { original: "Original", white: "Weiß", black: "Schwarz" },
    caption: "Zusatztext",
    captionPh: "z. B. Telefonnummer oder Slogan",
    product: "Produkt",
    thin: "Einlagig",
    thick: "Zellulose",
    download: "Bild herunterladen",
    send: "Per WhatsApp senden",
    sample: "Beispiellogo",
    bad: "Diese Datei konnte nicht geöffnet werden. Bitte PNG, JPG, SVG oder WebP verwenden.",
    note: "Die Vorschau ist unverbindlich; vor dem Druck stimmt unser Team das Design mit Ihnen ab.",
    calc: "Preis berechnen",
    msg: (s, c, p, cap) =>
      `Hallo, ich habe auf Ihrer Website eine Vorschau mit meinem Logo erstellt.\nForm: ${s}\nKartenfarbe: ${c}\nProdukt: ${p}${cap ? `\nZusatztext: ${cap}` : ""}\nDas Vorschaubild sende ich mit, ich hätte gern ein Angebot.`,
  },
  fr: {
    eyebrow: "Aperçu en direct",
    title: "Importez votre logo, voyez votre désodorisant.",
    text: "Choisissez votre logo, la forme et la couleur : votre désodorisant apparaît aussitôt à l'écran.",
    upload: "Importer votre logo",
    uploadHint: "PNG, JPG, SVG ou WebP · glisser-déposer possible",
    replace: "Changer de logo",
    privacy: "Votre logo reste sur votre appareil ; rien n'est envoyé.",
    removeBg: "Retirer le fond blanc",
    shape: "Forme",
    shapes: { rect: "Étiquette", diamond: "Losange", hexagon: "Hexagone", circle: "Cercle", car: "Voiture", custom: "Découpe logo" },
    color: "Couleur du support",
    custom: "Couleur libre",
    size: "Taille du logo",
    ink: "Couleur du logo",
    inks: { original: "Originale", white: "Blanc", black: "Noir" },
    caption: "Texte",
    captionPh: "ex. numéro de téléphone ou slogan",
    product: "Produit",
    thin: "Simple couche",
    thick: "Cellulose",
    download: "Télécharger l'image",
    send: "Envoyer sur WhatsApp",
    sample: "Logo exemple",
    bad: "Impossible d'ouvrir ce fichier. Essayez PNG, JPG, SVG ou WebP.",
    note: "Aperçu indicatif ; notre équipe finalise le visuel avec vous avant l'impression.",
    calc: "Calculer le prix",
    msg: (s, c, p, cap) =>
      `Bonjour, j'ai fait un aperçu avec mon logo sur votre site.\nForme : ${s}\nCouleur : ${c}\nProduit : ${p}${cap ? `\nTexte : ${cap}` : ""}\nJe joins l'image d'aperçu et souhaite un devis.`,
  },
  ar: {
    eyebrow: "معاينة مباشرة",
    title: "ارفع شعارك وشاهد معطرك.",
    text: "اختر شعارك والشكل واللون، وسيظهر معطرك على الشاشة فوراً.",
    upload: "ارفع شعارك",
    uploadHint: "PNG أو JPG أو SVG أو WebP · يمكنك السحب والإفلات",
    replace: "تغيير الشعار",
    privacy: "يبقى شعارك على جهازك ولا يتم رفعه.",
    removeBg: "إزالة الخلفية البيضاء",
    shape: "الشكل",
    shapes: { rect: "بطاقة", diamond: "معين", hexagon: "سداسي", circle: "دائرة", car: "سيارة", custom: "قص الشعار" },
    color: "لون البطاقة",
    custom: "لون مخصص",
    size: "حجم الشعار",
    ink: "لون الشعار",
    inks: { original: "الأصلي", white: "أبيض", black: "أسود" },
    caption: "نص إضافي",
    captionPh: "مثل رقم الهاتف أو شعار نصي",
    product: "المنتج",
    thin: "طبقة واحدة",
    thick: "سليلوز",
    download: "تنزيل الصورة",
    send: "إرسال عبر واتساب",
    sample: "شعار تجريبي",
    bad: "تعذر فتح هذا الملف. جرّب PNG أو JPG أو SVG أو WebP.",
    note: "المعاينة تقريبية؛ يعتمد فريقنا التصميم معك قبل الطباعة.",
    calc: "احسب السعر",
    msg: (s, c, p, cap) =>
      `مرحباً، أنشأت معاينة بشعاري على موقعكم.\nالشكل: ${s}\nاللون: ${c}\nالمنتج: ${p}${cap ? `\nالنص: ${cap}` : ""}\nأرفق صورة المعاينة وأرغب في عرض سعر.`,
  },
};

const COLORS: [string, string][] = [
  ["#ffffff", "Beyaz"],
  ["#111111", "Siyah"],
  ["#2a12f5", "Mavi"],
  ["#0b1f4d", "Lacivert"],
  ["#e11d2e", "Kırmızı"],
  ["#ffd400", "Sarı"],
  ["#13a150", "Yeşil"],
  ["#ff5fa2", "Pembe"],
];

const SHAPES: ShapeId[] = ["rect", "diamond", "hexagon", "circle", "car", "custom"];

function ShapeIcon({ id }: { id: ShapeId }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinejoin: "round" as const };
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
      {id === "rect" && <rect x="7" y="3" width="10" height="18" rx="2" {...common} />}
      {id === "diamond" && <path d="M12 3 21 12 12 21 3 12z" {...common} />}
      {id === "hexagon" && <path d="M12 2.5 20.2 7.2v9.6L12 21.5 3.8 16.8V7.2z" {...common} />}
      {id === "circle" && <circle cx="12" cy="12" r="8.5" {...common} />}
      {id === "car" && <path d="M2.5 15.5v-2.6c0-.8.5-1.3 1.2-1.5l3-.6 2.2-2.8c.4-.5 1-.8 1.7-.8h3.5c.7 0 1.3.3 1.8.9l2 2.6 2.4.6c.8.2 1.3.9 1.3 1.6v2.6z M7 17.5a1.8 1.8 0 1 0 0-.01 M17 17.5a1.8 1.8 0 1 0 0-.01" {...common} />}
      {id === "custom" && <path d="M8 4c3 0 3.5 2 6 2s4 1.5 4 4-2 3-2 5 1 4-2 5-4-1-6-1-4-1-4-4 1-3 1-5-1-6 3-6z" {...common} strokeDasharray="2.4 2" />}
    </svg>
  );
}

/** Logo preview: upload a logo and see it printed on a hanging car air freshener. Runs fully in the browser. */
export default function LogoStudio({ lang }: { lang: Lang }) {
  const t = T[lang];
  const cv = useRef<HTMLCanvasElement>(null);
  const fileIn = useRef<HTMLInputElement>(null);
  const [logo, setLogo] = useState<HTMLCanvasElement | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [isSample, setIsSample] = useState(true);
  const [removeBg, setRemoveBg] = useState(false);
  const [error, setError] = useState("");
  const [drag, setDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const [s, setS] = useState<StudioState>({ shape: "rect", color: "#ffffff", scale: 0.9, ink: "original", caption: "", thick: false });
  const set = <K extends keyof StudioState>(k: K, v: StudioState[K]) => setS((p) => ({ ...p, [k]: v }));

  // sample logo until the visitor brings their own
  useEffect(() => {
    let off = false;
    const word = { tr: "LOGONUZ", en: "YOUR LOGO", de: "IHR LOGO", fr: "VOTRE LOGO", ar: "شعارك" }[lang];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="560" viewBox="0 0 800 560">
<path d="M400 20 556 110v180L400 380 244 290V110Z" fill="none" stroke="#3c09ff" stroke-width="26" stroke-linejoin="round"/>
<path d="M343 112h47v68l63-68h58l-74 78 78 97h-60l-52-67-13 14v53h-47Z" fill="#0028ed"/>
<text x="400" y="515" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="92" letter-spacing="6" fill="#14112b">${word}</text>
</svg>`;
    prepareLogo(new Blob([svg], { type: "image/svg+xml" }), false)
      .then((r) => {
        if (!off) setLogo((cur) => cur ?? r.canvas);
      })
      .catch(() => {});
    return () => {
      off = true;
    };
  }, [lang]);

  // draw on every change, at most once per frame
  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    const id = requestAnimationFrame(() => {
      const ctx = c.getContext("2d");
      if (ctx) render(ctx, logo, s, false);
    });
    return () => cancelAnimationFrame(id);
  }, [logo, s]);

  const load = useCallback(
    async (f: File, bg: boolean | "auto") => {
      if (!/^image\/(png|jpe?g|svg\+xml|webp|gif)$/.test(f.type) || f.size > 15 * 1024 * 1024) {
        setError(t.bad);
        return;
      }
      setBusy(true);
      setError("");
      try {
        const r = await prepareLogo(f, bg);
        setLogo(r.canvas);
        setFile(f);
        setIsSample(false);
        setRemoveBg(r.removed);
        // a dark logo on the default black card would vanish: switch to white card
        setS((p) => ({ ...p, ink: "original" }));
      } catch {
        setError(t.bad);
      } finally {
        setBusy(false);
      }
    },
    [t.bad]
  );

  const pick = (f?: File | null) => f && load(f, "auto");

  const toggleBg = async (v: boolean) => {
    setRemoveBg(v);
    if (file) {
      const r = await prepareLogo(file, v);
      setLogo(r.canvas);
    }
  };

  const colorName = (lang === "tr" && COLORS.find(([c]) => c === s.color)?.[1]) || s.color.toUpperCase();
  const message = t.msg(t.shapes[s.shape], colorName, s.thick ? t.thick : t.thin, s.caption.trim());

  // the exported picture gets the soft studio background; the on-screen canvas stays transparent so it can swing
  const blob = () =>
    new Promise<Blob | null>((res) => {
      const c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      const ctx = c.getContext("2d");
      if (!ctx) return res(null);
      render(ctx, logo, s, true);
      c.toBlob(res, "image/png");
    });

  const download = async () => {
    const b = await blob();
    if (!b) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = "kutluk-onizleme.png";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };

  const send = async () => {
    const b = await blob();
    const waUrl = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
    if (b) {
      const f = new File([b], "kutluk-onizleme.png", { type: "image/png" });
      // phones: share the picture straight into WhatsApp
      if (navigator.canShare?.({ files: [f] }) && matchMedia("(pointer: coarse)").matches) {
        try {
          await navigator.share({ files: [f], text: message });
          return;
        } catch (e) {
          if ((e as Error).name === "AbortError") return;
        }
      }
      await download();
    }
    window.open(waUrl, "_blank", "noopener");
  };

  return (
    <section id="onizleme" className="bg-mist">
      <div className="wrap py-20 md:py-32">
        <Head eyebrow={t.eyebrow} title={t.title} text={t.text} className="mb-12 md:mb-16" />

        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-10">
          {/* stage */}
          <div className="lg:sticky lg:top-[100px]">
            <div
              className={`relative overflow-hidden rounded-[28px] border bg-[linear-gradient(180deg,#f6f5ff,#e4e0fb)] shadow-[0_40px_80px_-40px_rgba(30,10,120,.35)] transition-colors ${
                drag ? "border-violet" : "border-line"
              }`}
              onDragOver={(e) => {
                e.preventDefault();
                setDrag(true);
              }}
              onDragLeave={() => setDrag(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDrag(false);
                pick(e.dataTransfer.files?.[0]);
              }}
            >
              <div className="studio-sway mx-auto w-full max-w-[520px] origin-top">
                <canvas ref={cv} width={W} height={H} className="block h-auto w-full" aria-label={t.title} role="img" />
              </div>
              {isSample && (
                <span className="label absolute start-4 top-4 rounded-full bg-ink/80 px-3 py-1.5 text-[10px] text-white">{t.sample}</span>
              )}
              {busy && <div className="absolute inset-0 animate-pulse bg-white/50" />}
            </div>
            <p className="mt-3 flex items-center justify-center gap-2 text-center text-[13px] text-mute">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              {t.privacy}
            </p>
          </div>

          {/* controls */}
          <div className="rounded-[28px] border border-line bg-white p-5 md:p-8">
            <input
              ref={fileIn}
              type="file"
              accept="image/png,image/jpeg,image/svg+xml,image/webp"
              className="hidden"
              onChange={(e) => {
                pick(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              onClick={() => fileIn.current?.click()}
              className="group flex w-full items-center gap-4 rounded-2xl border-2 border-dashed border-violet/40 bg-violet/[0.04] p-4 text-start transition-colors hover:border-violet hover:bg-violet/[0.08]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0028ed] to-[#3c09ff] text-white transition-transform group-hover:scale-105">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 16V4 M6 10l6-6 6 6 M4 20h16" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-ink">{isSample ? t.upload : t.replace}</span>
                <span className="block truncate text-[13px] text-mute">{file ? file.name : t.uploadHint}</span>
              </span>
            </button>
            {error && <p className="mt-2 text-[13px] text-red-600">{error}</p>}
            {!isSample && (
              <label className="mt-3 flex cursor-pointer items-center gap-3 text-[14px] text-ink">
                <input type="checkbox" checked={removeBg} onChange={(e) => toggleBg(e.target.checked)} className="h-4 w-4 accent-[#3c09ff]" />
                {t.removeBg}
              </label>
            )}

            <Field label={t.shape}>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {SHAPES.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => set("shape", id)}
                    aria-pressed={s.shape === id}
                    className={`flex flex-col items-center gap-1.5 rounded-xl border px-1 py-3 text-[12px] transition-all ${
                      s.shape === id ? "border-violet bg-violet text-white shadow-[0_8px_20px_-8px_rgba(60,9,255,.6)]" : "border-line text-ink hover:border-violet/50"
                    }`}
                  >
                    <ShapeIcon id={id} />
                    {t.shapes[id]}
                  </button>
                ))}
              </div>
            </Field>

            <Field label={t.color}>
              <div className="flex flex-wrap items-center gap-2.5">
                {COLORS.map(([c, n]) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => set("color", c)}
                    aria-label={n}
                    aria-pressed={s.color === c}
                    className={`h-9 w-9 rounded-full border transition-transform hover:scale-110 ${s.color === c ? "ring-2 ring-violet ring-offset-2" : ""} ${
                      c === "#ffffff" ? "border-line" : "border-transparent"
                    }`}
                    style={{ background: c }}
                  />
                ))}
                <label
                  className={`relative flex h-9 cursor-pointer items-center gap-2 rounded-full border border-line px-3 text-[13px] text-ink ${
                    COLORS.some(([c]) => c === s.color) ? "" : "ring-2 ring-violet ring-offset-2"
                  }`}
                >
                  <span className="h-4 w-4 rounded-full bg-[conic-gradient(red,yellow,lime,cyan,blue,magenta,red)]" />
                  {t.custom}
                  <input type="color" value={s.color} onChange={(e) => set("color", e.target.value)} className="absolute inset-0 cursor-pointer opacity-0" />
                </label>
              </div>
            </Field>

            <div className="grid gap-x-6 sm:grid-cols-2">
              <Field label={`${t.size} · ${Math.round(s.scale * 100)}%`}>
                <input
                  type="range"
                  min={40}
                  max={130}
                  value={Math.round(s.scale * 100)}
                  onChange={(e) => set("scale", Number(e.target.value) / 100)}
                  className="w-full accent-[#3c09ff]"
                />
              </Field>
              <Field label={t.ink}>
                <Segmented
                  value={s.ink}
                  options={(["original", "white", "black"] as Ink[]).map((k) => [k, t.inks[k]])}
                  onChange={(v) => set("ink", v as Ink)}
                />
              </Field>
            </div>

            <div className="grid gap-x-6 sm:grid-cols-2">
              <Field label={t.caption}>
                <input
                  value={s.caption}
                  maxLength={32}
                  onChange={(e) => set("caption", e.target.value)}
                  placeholder={t.captionPh}
                  className="h-11 w-full rounded-xl border border-line bg-white px-4 text-[16px] text-ink outline-none placeholder:text-mute/70 focus:border-violet"
                />
              </Field>
              <Field label={t.product}>
                <Segmented
                  value={s.thick ? "thick" : "thin"}
                  options={[
                    ["thin", t.thin],
                    ["thick", t.thick],
                  ]}
                  onChange={(v) => set("thick", v === "thick")}
                />
              </Field>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <button type="button" onClick={send} className="btn justify-center bg-[#25d366] text-[#05210f] hover:bg-[#1fbe5a]">
                <WhatsApp className="h-5 w-5" />
                {t.send}
              </button>
              <button type="button" onClick={download} className="btn justify-center border border-ink text-ink hover:bg-ink hover:text-white">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 4v12 M6 10l6 6 6-6 M4 20h16" />
                </svg>
                {t.download}
              </button>
            </div>
            <p className="mt-4 text-center text-[12.5px] leading-relaxed text-mute">
              {t.note}{" "}
              <a href="#fiyatlar" className="font-semibold text-violet underline-offset-4 hover:underline">
                {t.calc} →
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <p className="label mb-2.5 text-[11px] text-mute">{label}</p>
      {children}
    </div>
  );
}

function Segmented({ value, options, onChange }: { value: string; options: [string, string][]; onChange: (v: string) => void }) {
  return (
    <div className="flex rounded-xl bg-mist p-1">
      {options.map(([k, label]) => (
        <button
          key={k}
          type="button"
          onClick={() => onChange(k)}
          aria-pressed={value === k}
          className={`h-9 flex-1 rounded-lg px-2 text-[13px] font-medium transition-all ${value === k ? "bg-white text-ink shadow-sm" : "text-mute hover:text-ink"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
