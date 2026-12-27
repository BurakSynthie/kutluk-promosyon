"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/components/i18n";
import type { CalcText } from "@/components/text";
import { base, extraCost, fill, money, num, quantities, VAT, waLink } from "./data";
import { Arrow, Download, WhatsApp } from "./icons";
import Pic from "./Pic";
import { flick, TagView, useHang } from "./Tag";
import { fullLayers, setStudio, tagLayers, useTag } from "./tag-store";
import { idle, reduced, tween } from "./ticker";
import { track } from "./track";
import { addWorkdays } from "./workdays";

function Step({ n, title, hint, children }: { n: number; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-ink-line py-7">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h3 className="m-0 flex items-center gap-3 text-[18px] font-semibold text-white">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-violet text-[14px]" aria-hidden="true">
            {n}
          </span>
          {title}
        </h3>
        {hint && <span className="text-[14px] text-white/60">{hint}</span>}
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
    const l = tagLayers();
    if (!x || !l) return;
    x.clearRect(0, 0, 120, 150);
    x.drawImage(l.small.card, 0, 0, 120, 150);
  }, [tag.logo, tag.s]);
  return <canvas ref={cv} width={120} height={150} className="h-14 w-11 shrink-0 scale-125" aria-hidden="true" />;
}

/** The day an order approved today would leave. Known only in the browser, and worked out there in a quiet moment. */
function useShipDay(lang: Lang) {
  const [day, setDay] = useState("");
  useEffect(() => {
    let gone = false;
    idle(4000).then(() => {
      if (!gone) setDay(new Intl.DateTimeFormat(lang === "ar" ? "ar-u-nu-latn" : lang, { day: "numeric", month: "long" }).format(addWorkdays(new Date(), 12)));
    });
    return () => {
      gone = true;
    };
  }, [lang]);
  return day;
}

export default function Configurator({ lang, t, workshop, scentsHref, start }: { lang: Lang; t: CalcText; /** Turkish scent names, for messages from other languages */ workshop?: string[][]; scentsHref?: string; start?: { sel?: boolean } }) {
  // product choice and design are shared with the preview studio
  const tag = useTag();
  const designed = tag.own || !!tag.s.art;
  const [touched, setTouched] = useState(false);
  const thick = touched || !start?.sel ? tag.s.thick : true;
  const prod = thick ? "sel" : "tek";
  const [showOwn, setShowOwn] = useState(true);
  const mine = designed && showOwn;
  const [qty, setQty] = useState(1000);
  const [group, setGroup] = useState(0);
  const [scent, setScent] = useState(0);
  // cutting along the logo's own outline is the "custom shape" extra, so it starts switched on until the visitor decides
  const [picked, setExtras] = useState<(boolean | null)[]>([null, false, false]);
  const extras = picked.map((v) => v ?? (tag.own && tag.s.shape === "custom"));
  const [side, setSide] = useState(0);
  const [vat, setVat] = useState(false);
  const [pdf, setPdf] = useState(false);
  const day = useShipDay(lang);

  const totalEl = useRef<HTMLSpanElement>(null);
  const barEl = useRef<HTMLSpanElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const shown = useRef(0);
  useHang(photo);

  const net1000 = base[prod][group] + extras.reduce((s, on, i) => s + (on ? extraCost[i] : 0), 0);
  const over = qty === 0;
  const net = (net1000 * (qty || 10000)) / 1000;
  const total = net * (vat ? 1 + VAT : 1);
  const each = money(lang, (net1000 / 1000) * (vat ? 1 + VAT : 1), 2);
  const q = over ? t.over : num(lang, qty);
  const priceText = over ? t.special : money(lang, total);
  // the visible figures are written by the roll below; React only sets them once
  const [first] = useState(priceText);

  // the price rolls to its new value
  useEffect(() => {
    const els = [totalEl.current, barEl.current].filter((x): x is HTMLSpanElement => !!x);
    const set = (s: string) => els.forEach((e) => (e.textContent = s));
    if (over || reduced() || !shown.current) {
      if (!over) shown.current = total;
      set(priceText);
      return;
    }
    const from = shown.current;
    return tween(
      650,
      (p) => {
        shown.current = from + (total - from) * p;
        set(money(lang, Math.round(shown.current / 5) * 5));
      },
      () => {
        shown.current = total;
        set(priceText);
      }
    );
  }, [total, over, priceText, lang]);

  // the product turns in when switched
  useEffect(() => {
    if (!touched || reduced()) return;
    stage.current?.animate([{ transform: "rotateY(-64deg) scale(.94)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 850, easing: "cubic-bezier(.16,1,.3,1)" });
  }, [prod, mine, touched]);

  const setProd = (sel: boolean) => {
    setTouched(true);
    setStudio({ thick: sel });
    setSide(0);
    flick(40);
  };
  const products = [
    { id: "tek" as const, name: t.tek, desc: t.tekDesc, days: t.tekDays, from: base.tek[0] },
    { id: "sel" as const, name: t.sel, desc: t.selDesc, days: t.selDays, from: base.sel[0] },
  ];
  const p = products[thick ? 1 : 0];
  const chosen = t.extras.filter((_, i) => extras[i]);
  const extrasText = chosen.length ? chosen.join(lang === "ar" ? "، " : ", ") : t.none;
  const scentName = t.scents[group][scent];
  const own = workshop?.[group][scent];
  const scentFull = own && own !== scentName ? `${scentName} (${own})` : scentName;
  const message = fill(t.msg, {
    p: p.name,
    q,
    g: t.groups[group],
    s: scentFull,
    e: extrasText,
    t: over ? t.special : `${money(lang, total)} (${vat ? t.vatIn : t.vatOut})`,
    own: tag.own ? t.ownLine : "",
  });
  const href = waLink(message);
  const sent = () => track("whatsapp_click", { place: "calculator", product: prod, quantity: qty || 10001, value: over ? 0 : net, currency: "TRY" });

  const makePdf = async () => {
    if (pdf) return;
    setPdf(true);
    try {
      const { offerPdf } = await import("./offer-pdf");
      await offerPdf({ lang, t, product: p.name, days: p.days, qty: q, group: t.groups[group], scent: scentName, extras: extrasText, unit: net1000 / 1000, net: over ? null : net, layers: designed ? fullLayers() : null, photo: prod });
      track("offer_pdf", { product: prod, quantity: qty || 10001 });
    } finally {
      setPdf(false);
    }
  };

  const glow = ["rgba(60,9,255,.4)", "rgba(143,130,255,.45)", "rgba(214,190,255,.5)"][group];
  const chip = (on: boolean) => (on ? "border-white bg-white text-ink" : "border-ink-line text-white/85 hover:border-white/50 hover:text-white");
  const vatSwitch = (
    <button type="button" role="switch" aria-checked={vat} onClick={() => setVat(!vat)} className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-[15px] text-white/85">
      <Switch on={vat} />
      {t.vat}
    </button>
  );
  const ready = day && !over && (
    <p className="m-0 text-[15px] leading-snug text-white/80">
      {t.ready} <strong className="font-semibold text-white">{fill(t.readyDay, { d: day })}</strong>
    </p>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
      {/* product stage and live summary, sticky on large screens */}
      <div className="lg:sticky lg:top-24 lg:order-2 lg:self-start">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-ink-2 lg:aspect-auto lg:h-[min(46vh,470px)] lg:rounded-b-none short:h-[max(180px,calc(100svh-440px))]" style={{ perspective: 1400 }}>
          <div className="pointer-events-none absolute inset-0 transition-[background] duration-1000" style={{ background: `radial-gradient(closest-side, ${glow}, transparent)` }} aria-hidden="true" />
          <div ref={stage} className="absolute inset-0 flex items-center justify-center">
            {mine ? (
              <TagView lang={lang} label={t.yourLogo} dark className="h-[112%]" />
            ) : (
              <div ref={photo} className="flex h-full items-center justify-center will-change-transform" style={{ transformOrigin: "50% -22vh" }}>
                <Pic
                  key={`${prod}${side}`}
                  name={`${prod === "sel" ? "seluloz" : "tek-kat"}-${side ? "back" : "hero"}`}
                  alt={`${p.name}, ${side ? t.back : t.front}`}
                  sizes="(min-width: 1024px) 320px, 200px"
                  className="h-[88%] w-auto drop-shadow-[0_30px_40px_rgba(0,0,0,.55)]"
                />
              </div>
            )}
          </div>
          <div className="absolute start-4 top-4 flex gap-1.5">
            {[...(designed ? [-1] : []), 0, 1].map((i) => {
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
                  className={`h-10 cursor-pointer rounded-full px-4 text-[14px] font-medium transition-colors ${on ? "bg-white text-ink" : "bg-white/12 text-white/85 hover:bg-white/20 hover:text-white"}`}
                >
                  {i < 0 ? t.yourLogo : i ? t.back : t.front}
                </button>
              );
            })}
          </div>
          <span className="absolute bottom-4 end-4 rounded-full bg-violet px-3.5 py-2 text-[14px] font-medium">{p.days}</span>
        </div>

        {/* summary (large screens; phones get the bar below) */}
        <div className="hidden rounded-b-[24px] border-x border-b border-ink-line bg-ink-2/60 p-6 lg:block short:p-5">
          <dl className="m-0 grid grid-cols-2 gap-x-6 gap-y-3 text-[15px] short:gap-y-2">
            {[
              [t.steps.product, p.name],
              [t.steps.scent, scentName],
              [t.steps.group, t.groups[group]],
              [t.steps.extras, extrasText],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[13px] text-white/60">{k}</dt>
                <dd className="m-0 mt-0.5 font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 border-t border-ink-line pt-5 short:mt-4 short:pt-4">
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
              <div>
                <p className="m-0 text-[14px] text-white/70">{over ? t.over : `${t.total}, ${fill(t.forQty, { q })}`}</p>
                <span ref={totalEl} className={`display mt-1 block text-white ${over ? "text-[clamp(30px,2.9vw,42px)]" : "text-[clamp(44px,4.4vw,66px)]"}`} aria-hidden="true">
                  {first}
                </span>
                <span className="sr-only" aria-live="polite">
                  {priceText}
                </span>
                <span className="mt-1 block text-[14px] text-white/70">{over ? "WhatsApp" : `${t.each} ${each}, ${vat ? t.vatIn : t.vatOut}`}</span>
              </div>
              {!over && vatSwitch}
            </div>
            <div className="mt-4 empty:hidden">{ready}</div>
            <div className="mt-5 flex flex-wrap gap-3 short:mt-4">
              <a href={href} target="_blank" rel="noreferrer" onClick={sent} className="btn btn-wa !min-h-[56px] flex-1 !px-5">
                <WhatsApp />
                {t.cta}
                <Arrow className="arrow" />
              </a>
              {!over && (
                <button type="button" onClick={makePdf} aria-busy={pdf} className="btn btn-ghost !min-h-[56px] cursor-pointer !px-5">
                  <Download />
                  {pdf ? t.pdfBusy : t.pdf}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* steps */}
      <div>
        <Step n={1} title={t.steps.product}>
          <div role="radiogroup" aria-label={t.steps.product} className="grid gap-3 sm:grid-cols-2">
            {products.map((x) => {
              const on = prod === x.id;
              return (
                <button
                  key={x.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setProd(x.id === "sel")}
                  className={`flex cursor-pointer flex-col items-start gap-3 rounded-2xl border p-5 text-start transition-colors duration-300 ${on ? "border-violet-hi bg-violet/15" : "border-ink-line hover:border-white/40"}`}
                >
                  <span className="flex w-full items-center justify-between">
                    <span className="display text-[36px] leading-none">{x.name}</span>
                    <span className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${on ? "border-violet-hi" : "border-white/40"}`} aria-hidden="true">
                      <span className={`h-3 w-3 rounded-full bg-violet-hi transition-transform duration-500 ease-out-expo ${on ? "scale-100" : "scale-0"}`} />
                    </span>
                  </span>
                  <span className="text-[15px] leading-relaxed text-white/75">{x.desc}</span>
                  <span className="mt-auto flex w-full items-center justify-between gap-3 pt-2 text-[15px]">
                    <span className="text-white/70">{x.days}</span>
                    <span className="whitespace-nowrap font-semibold">{money(lang, x.from)}+</span>
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mb-0 mt-4 text-[15px] text-white/75">
            <span className="text-white/95">{t.size}:</span> {t.sizeText}
          </p>
        </Step>

        <Step n={2} title={t.steps.qty}>
          <div role="radiogroup" aria-label={t.steps.qty} className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6">
            {quantities.map((n) => (
              <button key={n} type="button" role="radio" aria-checked={qty === n} onClick={() => setQty(n)} className={`h-14 cursor-pointer rounded-xl border text-[16px] font-semibold tabular-nums transition-colors duration-200 active:scale-[.97] ${chip(qty === n)}`}>
                {n ? num(lang, n) : `${num(lang, 10000)}+`}
              </button>
            ))}
          </div>
          {/* the note only takes room when it applies */}
          <div className="acc" data-open={over || qty >= 10000}>
            <div className="acc-body">
              <div>
                <p className="m-0 pt-3 text-[15px] leading-relaxed text-white/75">
                  {over ? `${t.bigOrder} ` : ""}
                  {t.sampleSet}
                </p>
              </div>
            </div>
          </div>
        </Step>

        <Step n={3} title={t.steps.group}>
          <div role="radiogroup" aria-label={t.steps.group} className="grid grid-cols-3 gap-2">
            {t.groups.map((g, i) => {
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
                  className={`flex cursor-pointer flex-col items-center gap-1 rounded-xl border px-2 py-4 text-center transition-colors duration-200 ${on ? "border-violet bg-violet text-white" : "border-ink-line text-white/85 hover:border-white/50 hover:text-white"}`}
                >
                  <span className="display text-[24px] leading-none">{g}</span>
                  <span className={`text-[14px] ${on ? "text-white/90" : "text-white/65"}`}>{money(lang, base[prod][i])}</span>
                </button>
              );
            })}
          </div>
          <p className="mb-0 mt-3 text-[15px] text-white/75">{t.groupSub[group]}</p>
        </Step>

        <Step n={4} title={t.steps.scent}>
          <span id="esanslar" className="absolute" aria-hidden="true" />
          <div role="radiogroup" aria-label={t.steps.scent} className="flex flex-wrap gap-2">
            {t.scents[group].map((s, i) => (
              <button key={`${group}${s}`} type="button" role="radio" aria-checked={scent === i} onClick={() => setScent(i)} className={`h-11 cursor-pointer rounded-full border px-4 text-[15px] transition-colors duration-200 ${chip(scent === i)}`}>
                {s}
              </button>
            ))}
          </div>
          {group > 0 && <p className="mb-0 mt-3 text-[14px] text-white/65">{t.likeNote}</p>}
          {scentsHref && (
            <a href={scentsHref} className="ulink mt-4 inline-block py-1 text-[15px] font-semibold text-violet-hi">
              {t.allScents}
            </a>
          )}
        </Step>

        <Step n={5} title={t.steps.extras} hint={t.optional}>
          <div className="grid gap-2">
            {t.extras.map((x, i) => {
              const on = extras[i];
              return (
                <button
                  key={x}
                  type="button"
                  role="switch"
                  aria-checked={on}
                  onClick={() => setExtras((v) => v.map((b, k) => (k === i ? !on : b)))}
                  className={`flex cursor-pointer items-center justify-between gap-4 rounded-xl border px-5 py-4 text-start transition-colors duration-200 ${on ? "border-violet-hi bg-violet/15" : "border-ink-line hover:border-white/40"}`}
                >
                  <span className="flex items-center gap-4 font-medium">
                    <Switch on={on} />
                    {x}
                  </span>
                  <span className="display whitespace-nowrap text-[22px]">+{money(lang, extraCost[i])}</span>
                </button>
              );
            })}
          </div>
        </Step>

        {/* phones: the choice and its price stay at the bottom of the screen while picking */}
        <div className="sticky bottom-3 z-20 lg:hidden">
          <div className="flex items-center gap-3 rounded-2xl border border-violet/60 bg-ink p-3 shadow-[0_20px_50px_rgba(0,0,0,.5)]">
            {mine ? <Thumb /> : <Pic name={prod === "sel" ? "seluloz-hero" : "tek-kat-hero"} alt="" sizes="40px" className="h-14 w-10 shrink-0 object-contain" />}
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-[14px] text-white/75">
                {p.name}, {q}, {scentName}
              </span>
              <span ref={barEl} className={`display mt-0.5 block ${over ? "text-[22px]" : "text-[28px]"}`}>
                {first}
              </span>
            </span>
            <a href={href} target="_blank" rel="noreferrer" onClick={sent} aria-label={t.cta} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#25d366] text-white">
              <WhatsApp className="h-6 w-6" />
            </a>
          </div>
        </div>
        <div className="mt-5 grid gap-3 lg:hidden">
          {!over && vatSwitch}
          {ready}
          {!over && (
            <button type="button" onClick={makePdf} aria-busy={pdf} className="btn btn-ghost w-full cursor-pointer">
              <Download />
              {pdf ? t.pdfBusy : t.pdf}
            </button>
          )}
        </div>

        <p className="mb-0 mt-6 text-[15px] leading-relaxed text-white/75">{t.note}</p>

        {/* side by side */}
        <div className="mt-8 border-t border-ink-line pt-7">
          <table className="w-full border-collapse text-[15px]">
            <thead>
              <tr>
                <th className="pb-3 pe-4 text-start text-[14px] font-medium text-white/60">{t.compareHead}</th>
                {products.map((x) => (
                  <th key={x.id} className={`pb-3 pe-4 text-start text-[14px] font-semibold ${prod === x.id ? "text-violet-hi" : "text-white/70"}`}>
                    {x.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.compare.map((row) => (
                <tr key={row[0]} className="border-t border-ink-line">
                  <th scope="row" className="py-3 pe-4 text-start font-normal text-white/65">
                    {row[0]}
                  </th>
                  <td className={`py-3 pe-4 transition-colors ${prod === "tek" ? "text-white" : "text-white/65"}`}>{row[1]}</td>
                  <td className={`py-3 transition-colors ${prod === "sel" ? "text-white" : "text-white/65"}`}>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Switch({ on }: { on: boolean }) {
  return (
    <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${on ? "bg-violet" : "bg-white/20"}`} aria-hidden="true">
      <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all duration-300 ${on ? "start-6" : "start-1"}`} />
    </span>
  );
}
