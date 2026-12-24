"use client";

import { useEffect, useRef, useState } from "react";
import { dict, type Lang } from "@/components/i18n";
import { prices, scents } from "./ui";
import { home } from "./home";
import { gsap } from "./motion";
import { flick, TagView, useHang } from "./Tag";
import { setStudio, tagLayers, useTag } from "./tag-store";
import { Arrow, WhatsApp } from "./icons";
import Head from "./Head";

const PHONE = "905317234801";
const base = { tek: [2500, 2700, 2900], sel: [3500, 3700, 3800] };
const extraCost = [200, 75, 900];
/** 0 stands for "more than 10,000": priced individually on WhatsApp */
const QTY = [1000, 2000, 3000, 5000, 10000, 0];
const num: Record<Lang, (n: number) => string> = {
  tr: (n) => n.toLocaleString("tr-TR"),
  de: (n) => n.toLocaleString("de-DE"),
  en: (n) => n.toLocaleString("en-US"),
  fr: (n) => String(n).replace(/(\d{3})$/, " $1"),
  ar: (n) => String(n),
};
/** swaps the "1.000" written in a text for the chosen quantity */
const withQty = (s: string, q: string) => s.replace(/1[., ]?000(?!.*1[., ]?000)/, q);

const L: Record<
  Lang,
  {
    eyebrow: string;
    title: string;
    text: string;
    steps: [string, string, string, string];
    pick: string;
    optional: string;
    total: string;
    per: string;
    cta: string;
    summary: string;
    product: string;
    group: string;
    scent: string;
    extras: string;
    none: string;
    msg: (p: string, g: string, s: string, e: string, total: string) => string;
  }
> = {
  tr: {
    eyebrow: "Fiyat hesapla",
    title: "Kokunuzu oluşturun, fiyatını görün.",
    text: "Ürünü, adedi, kokuyu ve ekstraları seçin. Fiyat anında güncellenir, seçiminiz tek dokunuşla WhatsApp'a gider.",
    steps: ["Ürün", "Esans grubu", "Koku", "Ekstralar"],
    pick: "Seçin",
    optional: "İsteğe bağlı",
    total: "Toplam",
    per: "1.000 adet için",
    cta: "Bu seçimle teklif al",
    summary: "Seçiminiz",
    product: "Ürün",
    group: "Esans grubu",
    scent: "Koku",
    extras: "Ekstralar",
    none: "Yok",
    msg: (p, g, s, e, t) => `Merhaba, şu seçimle teklif almak istiyorum:\n• Ürün: ${p}\n• Esans grubu: ${g}\n• Koku: ${s}\n• Ekstralar: ${e}\n• Sitedeki fiyat: ${t} (1.000 adet)`,
  },
  en: {
    eyebrow: "Price calculator",
    title: "Build your freshener, see the price.",
    text: "Pick the product, scent group, scent and extras. The price updates instantly and your choice goes to WhatsApp in one tap.",
    steps: ["Product", "Scent group", "Scent", "Extras"],
    pick: "Select",
    optional: "Optional",
    total: "Total",
    per: "for 1,000 pcs",
    cta: "Get a quote for this",
    summary: "Your choice",
    product: "Product",
    group: "Scent group",
    scent: "Scent",
    extras: "Extras",
    none: "None",
    msg: (p, g, s, e, t) => `Hello, I would like a quote for:\n• Product: ${p}\n• Scent group: ${g}\n• Scent: ${s}\n• Extras: ${e}\n• Price on the website: ${t} (1,000 pcs)`,
  },
  de: {
    eyebrow: "Preisrechner",
    title: "Duft zusammenstellen, Preis sehen.",
    text: "Wählen Sie Produkt, Duftgruppe, Duft und Extras. Der Preis aktualisiert sich sofort, Ihre Auswahl geht mit einem Tipp an WhatsApp.",
    steps: ["Produkt", "Duftgruppe", "Duft", "Extras"],
    pick: "Wählen",
    optional: "Optional",
    total: "Gesamt",
    per: "für 1.000 Stk.",
    cta: "Angebot für diese Auswahl",
    summary: "Ihre Auswahl",
    product: "Produkt",
    group: "Duftgruppe",
    scent: "Duft",
    extras: "Extras",
    none: "Keine",
    msg: (p, g, s, e, t) => `Hallo, ich möchte ein Angebot für:\n• Produkt: ${p}\n• Duftgruppe: ${g}\n• Duft: ${s}\n• Extras: ${e}\n• Preis auf der Website: ${t} (1.000 Stk.)`,
  },
  fr: {
    eyebrow: "Calculateur de prix",
    title: "Composez votre désodorisant, voyez le prix.",
    text: "Choisissez le produit, la famille de parfum, le parfum et les options. Le prix se met à jour et votre choix part sur WhatsApp d’un geste.",
    steps: ["Produit", "Famille", "Parfum", "Options"],
    pick: "Choisir",
    optional: "Facultatif",
    total: "Total",
    per: "pour 1 000 pcs",
    cta: "Demander un devis",
    summary: "Votre choix",
    product: "Produit",
    group: "Famille",
    scent: "Parfum",
    extras: "Options",
    none: "Aucune",
    msg: (p, g, s, e, t) => `Bonjour, je souhaite un devis pour :\n• Produit : ${p}\n• Famille : ${g}\n• Parfum : ${s}\n• Options : ${e}\n• Prix sur le site : ${t} (1 000 pcs)`,
  },
  ar: {
    eyebrow: "حاسبة السعر",
    title: "صمّم معطرك وشاهد السعر.",
    text: "اختر المنتج ومجموعة الرائحة والرائحة والإضافات. يتحدث السعر فوراً ويُرسل اختيارك إلى واتساب بلمسة واحدة.",
    steps: ["المنتج", "مجموعة الرائحة", "الرائحة", "الإضافات"],
    pick: "اختر",
    optional: "اختياري",
    total: "المجموع",
    per: "لكل 1000 قطعة",
    cta: "اطلب عرضاً لهذا الاختيار",
    summary: "اختيارك",
    product: "المنتج",
    group: "مجموعة الرائحة",
    scent: "الرائحة",
    extras: "الإضافات",
    none: "لا شيء",
    msg: (p, g, s, e, t) => `مرحباً، أريد عرض سعر لـ:\n• المنتج: ${p}\n• مجموعة الرائحة: ${g}\n• الرائحة: ${s}\n• الإضافات: ${e}\n• السعر على الموقع: ${t} (1000 قطعة)`,
  },
};

const sideLabel: Record<Lang, [string, string]> = { tr: ["Ön", "Arka"], en: ["Front", "Back"], de: ["Vorne", "Hinten"], fr: ["Recto", "Verso"], ar: ["الأمام", "الخلف"] };

const fmt = (n: number) => `${n.toLocaleString("tr-TR")} TL`;

function Step({ n, title, hint, children }: { n: number; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-ink-line py-7">
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <h3 className="m-0 flex items-center gap-3 text-[17px] font-medium text-white">
          <span className="flex h-7 w-7 items-center justify-center self-center rounded-full border border-ink-line text-[13px] text-violet-hi">{n}</span>
          {title}
        </h3>
        {hint && <span className="label text-[10px] text-white/35">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

/** the visitor's own tag, small, for the phone price bar */
function Thumb() {
  const tag = useTag();
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const x = cv.current?.getContext("2d");
    if (!x) return;
    x.clearRect(0, 0, 120, 150);
    x.drawImage(tagLayers().card, 0, 0, 120, 150);
  }, [tag.logo, tag.s]);
  return <canvas ref={cv} width={120} height={150} className="h-14 w-11 shrink-0 scale-125" aria-hidden="true" />;
}

export default function Configurator({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const l = L[lang];
  const h = home[lang];
  // product choice and logo are shared with the preview studio
  const tag = useTag();
  const prod = tag.s.thick ? "sel" : "tek";
  const setProd = (x: "tek" | "sel") => {
    setStudio({ thick: x === "sel" });
    flick(40);
  };
  const [showOwn, setShowOwn] = useState(true);
  const mine = tag.own && showOwn;
  const [qty, setQty] = useState(1000);
  const photo = useRef<HTMLDivElement>(null);
  useHang(photo);
  const [group, setGroup] = useState(0);
  const [scent, setScent] = useState(0);
  // cutting along the logo's own outline is the "custom cut" extra, so it starts switched on until the visitor decides
  const [picked, setExtras] = useState<(boolean | null)[]>([null, false, false]);
  const extras = picked.map((v) => v ?? (tag.own && tag.s.shape === "custom"));
  const [side, setSide] = useState(0);
  const totalEl = useRef<HTMLSpanElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const shown = useRef(0);

  const per1000 = base[prod][group] + extras.reduce((s, on, i) => s + (on ? extraCost[i] : 0), 0);
  const over = qty === 0;
  const total = (per1000 * (qty || 10000)) / 1000;
  const each = `${(per1000 / 1000).toLocaleString(lang === "en" ? "en-US" : "tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 3 })} TL`;
  const q = over ? h.over : num[lang](qty);

  // price rolls to its new value
  useEffect(() => {
    const el = totalEl.current;
    if (!el) return;
    if (over) {
      el.textContent = h.special;
      return;
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || shown.current === 0) {
      shown.current = total;
      el.textContent = fmt(total);
      return;
    }
    const o = { v: shown.current };
    const tw = gsap.to(o, {
      v: total,
      duration: 0.7,
      ease: "power3.out",
      onUpdate: () => {
        el.textContent = fmt(Math.round(o.v / 5) * 5);
      },
      onComplete: () => {
        shown.current = total;
        el.textContent = fmt(total);
      },
    });
    return () => {
      tw.kill();
    };
  }, [total, over, h.special]);

  // the product turns in when switched
  useEffect(() => {
    if (!stage.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(stage.current, { rotateY: -70, opacity: 0, scale: 0.92 }, { rotateY: 0, opacity: 1, scale: 1, duration: 1, ease: "expo.out" });
  }, [prod, mine]);

  const products = [
    { id: "tek" as const, name: t.tek, desc: t.tekDesc, days: t.day3, img: "/img/tek-kat", from: base.tek[0] },
    { id: "sel" as const, name: t.sel, desc: t.selDesc, days: t.day6, img: "/img/seluloz", from: base.sel[0] },
  ];
  const p = products.find((x) => x.id === prod)!;
  const chosenExtras = t.extras.filter((_: string, i: number) => extras[i]);
  const message = withQty(l.msg(p.name, t.scentGroups[group], scents[group][scent], chosenExtras.length ? chosenExtras.join(", ") : l.none, over ? h.special : fmt(total)), q) + (tag.own ? `\n• ${h.ownLine}` : "");
  const href = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
  const glow = ["rgba(60,9,255,.35)", "rgba(143,130,255,.45)", "rgba(214,190,255,.55)"][group];

  return (
    <section id="fiyatlar" className="sheet overflow-clip bg-ink text-white">
      <span id="urunler" className="absolute top-0" aria-hidden="true" />
      <div className="wrap py-20 md:py-32">
        <Head dark align="start" eyebrow={l.eyebrow} title={l.title} text={l.text} className="mb-10 md:mb-16" />

        <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          {/* product stage + live summary, sticky on large screens */}
          <div className="lg:sticky lg:top-24 lg:order-2 lg:self-start">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-ink-2 lg:aspect-auto lg:rounded-b-none lg:h-[min(50vh,500px)] short:h-[max(190px,calc(100svh-400px))]" style={{ perspective: 1400 }}>
              <div className="pointer-events-none absolute inset-0 transition-[background] duration-1000" style={{ background: `radial-gradient(closest-side, ${glow}, transparent)` }} aria-hidden="true" />
              <div
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  backgroundImage: "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
                aria-hidden="true"
              />
              <div ref={stage} className="absolute inset-0 flex items-center justify-center [transform-style:preserve-3d]">
                {mine ? (
                  <TagView lang={lang} label={h.yourLogo} className="h-[112%]" />
                ) : (
                  <div ref={photo} className="flex h-full items-center justify-center will-change-transform" style={{ transformOrigin: "50% -22vh" }}>
                <img
                  key={p.img + side}
                  src={`${p.img}-${side ? "back" : "hero"}.webp`}
                  alt={`${p.name} — Kutluk Promosyon`}
                  className="h-[88%] w-auto drop-shadow-[0_40px_60px_rgba(0,0,0,.6)] transition-opacity duration-500"
                />
                  </div>
                )}
              </div>
              <div className="absolute start-4 top-4 flex gap-1">
                {[...(tag.own ? [-1] : []), 0, 1].map((i) => {
                  const on = i < 0 ? mine : !mine && side === i;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setShowOwn(i < 0);
                        if (i >= 0) setSide(i);
                      }}
                      aria-pressed={on}
                      className={`h-9 rounded-full px-3.5 text-[13px] font-medium transition-colors ${on ? "bg-white text-ink" : "bg-white/10 text-white/70 hover:text-white"}`}
                    >
                      {i < 0 ? h.yourLogo : sideLabel[lang][i]}
                    </button>
                  );
                })}
              </div>
              <span className="absolute bottom-4 end-4 rounded-full bg-violet px-3.5 py-2 text-[13px] font-medium">{p.days}</span>
            </div>

            {/* summary (large screens; phones get the sticky bar below) */}
            <div className="hidden rounded-b-[24px] border-x border-b border-ink-line bg-ink-2/60 p-6 lg:block short:p-5">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm short:gap-y-2">
                <div>
                  <dt className="label text-[10px] text-white/40">{l.product}</dt>
                  <dd className="m-0 mt-1 font-medium">{p.name}</dd>
                </div>
                <div>
                  <dt className="label text-[10px] text-white/40">{l.group}</dt>
                  <dd className="m-0 mt-1 font-medium">{t.scentGroups[group]}</dd>
                </div>
                <div>
                  <dt className="label text-[10px] text-white/40">{l.scent}</dt>
                  <dd className="m-0 mt-1 font-medium">{scents[group][scent]}</dd>
                </div>
                <div>
                  <dt className="label text-[10px] text-white/40">{l.extras}</dt>
                  <dd className="m-0 mt-1 font-medium">{chosenExtras.length ? chosenExtras.join(", ") : l.none}</dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-ink-line pt-5 short:mt-4 short:pt-4">
                <div>
                  <p className="label m-0 text-[10px] text-white/40">
                    {over ? h.over : `${l.total} · ${withQty(l.per, q)}`}
                  </p>
                  <span ref={totalEl} className={`display mt-1 block text-white ${over ? "text-[clamp(30px,2.9vw,42px)]" : "text-[clamp(44px,4.4vw,68px)]"}`} aria-live="polite">
                    {over ? h.special : fmt(total)}
                  </span>
                  <span className="mt-1.5 block text-[14px] text-mute-dark">
                    {over ? "WhatsApp" : `${h.each} ${each}`}
                  </span>
                </div>
                <a href={href} target="_blank" rel="noreferrer" className="btn btn-violet !min-h-[58px] !px-6">
                  <WhatsApp />
                  {l.cta}
                  <Arrow className="arrow" />
                </a>
              </div>
            </div>
          </div>

          {/* steps */}
          <div>
            <Step n={1} title={l.steps[0]}>
              <div role="radiogroup" aria-label={l.steps[0]} className="grid gap-3 sm:grid-cols-2">
                {products.map((x) => {
                  const on = prod === x.id;
                  return (
                    <button
                      key={x.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => {
                        setProd(x.id);
                        setSide(0);
                      }}
                      className={`group relative flex flex-col items-start gap-3 overflow-hidden rounded-2xl border p-5 text-start transition-colors duration-500 ${on ? "border-violet bg-violet/10" : "border-ink-line hover:border-white/30"}`}
                    >
                      <span className="flex w-full items-center justify-between">
                        <span className="display text-[36px] leading-none">{x.name}</span>
                        <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${on ? "border-violet-hi" : "border-white/30"}`} aria-hidden="true">
                          <span className={`h-2.5 w-2.5 rounded-full bg-violet-hi transition-transform duration-500 ${on ? "scale-100" : "scale-0"}`} />
                        </span>
                      </span>
                      <span className="text-sm leading-relaxed text-mute-dark">{x.desc}</span>
                      <span className="mt-auto flex w-full items-center justify-between pt-2 text-sm">
                        <span className="text-white/60">{x.days}</span>
                        <span className="font-medium">{fmt(x.from)}+</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </Step>

            <Step n={2} title={h.qty}>
              <div role="radiogroup" aria-label={h.qty} className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6">
                {QTY.map((n) => {
                  const on = qty === n;
                  return (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setQty(n)}
                      className={`h-14 rounded-xl border text-[16px] font-semibold tabular-nums transition-all duration-300 active:scale-[.97] ${on ? "border-white bg-white text-ink" : "border-ink-line text-white/80 hover:border-white/40 hover:text-white"}`}
                    >
                      {n ? num[lang](n) : `${num[lang](10000)}+`}
                    </button>
                  );
                })}
              </div>
              {/* the note only takes room when it applies */}
              <div className="acc" data-open={over || qty >= 10000}>
                <div className="acc-body">
                  <div>
                    <p className="m-0 pt-3 text-sm leading-relaxed text-mute-dark">
                      {over ? `${h.bigOrder} ` : ""}
                      {h.sampleSet}
                    </p>
                  </div>
                </div>
              </div>
            </Step>

            <Step n={3} title={l.steps[1]}>
              <div role="radiogroup" aria-label={l.steps[1]} className="grid grid-cols-3 gap-2">
                {t.scentGroups.map((g: string, i: number) => {
                  const on = group === i;
                  return (
                    <button
                      key={g}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => {
                        setGroup(i);
                        setScent(0);
                      }}
                      className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-4 text-center transition-colors duration-500 ${on ? "border-violet bg-violet text-white" : "border-ink-line text-white/70 hover:border-white/30 hover:text-white"}`}
                    >
                      <span className="display text-[24px] leading-none">{g}</span>
                      <span className={`text-[13px] ${on ? "text-white/85" : "text-white/45"}`}>{fmt(base[prod][i])}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-sm text-mute-dark">{t.scentSub[group]}</p>
            </Step>

            <span id="esanslar" className="block -translate-y-24" aria-hidden="true" />
            <Step n={4} title={l.steps[2]} hint={`${scents[group].length} ${t.scentVariety}`}>
              <div role="radiogroup" aria-label={l.steps[2]} className="flex flex-wrap gap-2">
                {scents[group].map((s, i) => {
                  const on = scent === i;
                  return (
                    <button
                      key={group + s}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setScent(i)}
                      className={`h-10 rounded-full border px-4 text-[14px] transition-all duration-300 ${on ? "border-white bg-white text-ink" : "border-ink-line text-white/75 hover:border-white/40 hover:text-white"}`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </Step>

            <Step n={5} title={l.steps[3]} hint={l.optional}>
              <div className="grid gap-2">
                {t.extras.map((x: string, i: number) => {
                  const on = extras[i];
                  return (
                    <button
                      key={x}
                      type="button"
                      role="switch"
                      aria-checked={on}
                      onClick={() => setExtras((v) => v.map((b, k) => (k === i ? !extras[i] : b)))}
                      className={`flex items-center justify-between gap-4 rounded-xl border px-5 py-4 text-start transition-colors duration-500 ${on ? "border-violet bg-violet/10" : "border-ink-line hover:border-white/30"}`}
                    >
                      <span className="flex items-center gap-4">
                        <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${on ? "bg-violet" : "bg-white/15"}`} aria-hidden="true">
                          <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all duration-300 ${on ? "start-6" : "start-1"}`} />
                        </span>
                        <span className="font-medium">{x}</span>
                      </span>
                      <span className="display whitespace-nowrap text-[22px]">{prices.extras[i]}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-5 text-sm text-mute-dark">{t.priceNote}</p>
            </Step>

            {/* phones: the choice and price stay pinned to the bottom while picking */}
            <div className="sticky bottom-3 z-20 mt-6 lg:hidden">
              <div className="flex items-center gap-3 rounded-2xl border border-violet/60 bg-ink p-3 shadow-[0_20px_50px_rgba(0,0,0,.5)]">
                {mine ? <Thumb /> : <img src={`${p.img}-hero.webp`} alt="" className="h-14 w-10 shrink-0 object-contain" />}
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block truncate text-[13px] text-white/70">
                    {p.name} · {q} · {scents[group][scent]}
                  </span>
                  <span className={`display mt-0.5 block ${over ? "text-[22px]" : "text-[28px]"}`}>{over ? h.special : fmt(total)}</span>
                </span>
                <a href={href} target="_blank" rel="noreferrer" aria-label={l.cta} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#25d366] text-white">
                  <WhatsApp className="h-6 w-6" />
                </a>
              </div>
            </div>

            {/* side-by-side comparison */}
            <div className="border-t border-ink-line pt-7">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="text-start">
                    <th className="label pb-3 text-start text-[10px] font-normal text-white/40">{t.compareHeader}</th>
                    <th className={`label pb-3 text-start text-[10px] font-normal ${prod === "tek" ? "text-violet-hi" : "text-white/40"}`}>{t.tek}</th>
                    <th className={`label pb-3 text-start text-[10px] font-normal ${prod === "sel" ? "text-violet-hi" : "text-white/40"}`}>{t.sel}</th>
                  </tr>
                </thead>
                <tbody>
                  {t.compare.map((row: string[]) => (
                    <tr key={row[0]} className="border-t border-ink-line">
                      <td className="py-3 pe-4 text-white/50">{row[0]}</td>
                      <td className={`py-3 pe-4 transition-colors ${prod === "tek" ? "text-white" : "text-white/45"}`}>{row[1]}</td>
                      <td className={`py-3 transition-colors ${prod === "sel" ? "text-white" : "text-white/45"}`}>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
