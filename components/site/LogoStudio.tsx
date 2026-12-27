"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/components/i18n";
import type { StudioText } from "@/components/text";
import type { CarScene } from "./car-scene";
import { fill, waLink } from "./data";
import { designHash, readDesign } from "./design-link";
import { Check, Download, Upload, WhatsApp } from "./icons";
import { scrollToId } from "./scroll";
import { paintThumb, renderPicture, type Ink, type StudioState } from "./studio-render";
import { H, W, type ShapeId } from "./studio-shapes";
import { flick, TagView } from "./Tag";
import { paintTag } from "./tag-paint";
import { mine } from "./tag-sim";
import { fullLayers, loadLogo, LOGO_TYPES, setStudio, useTag } from "./tag-store";
import { facesReady, templateIds, templateLook, type Art, type TemplateId } from "./templates";
import { addTick, clamp, reduced, removeTick } from "./ticker";
import { track } from "./track";

const COLORS = ["#ffffff", "#111111", "#2a12f5", "#0b1f4d", "#e11d2e", "#ffd400", "#13a150", "#ff5fa2"];
const SHAPES: ShapeId[] = ["square", "rect", "circle", "hexagon", "diamond", "car", "custom"];

function ShapeIcon({ id }: { id: ShapeId }) {
  const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinejoin: "round" as const };
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
      {id === "square" && <rect x="4" y="4" width="16" height="16" rx="2.4" {...line} />}
      {id === "rect" && <rect x="5.5" y="3" width="13" height="18" rx="2.2" {...line} />}
      {id === "diamond" && <path d="M12 3 21 12 12 21 3 12z" {...line} />}
      {id === "hexagon" && <path d="M12 2.5 20.2 7.2v9.6L12 21.5 3.8 16.8V7.2z" {...line} />}
      {id === "circle" && <circle cx="12" cy="12" r="8.5" {...line} />}
      {id === "car" && <path d="M2.5 15.5v-2.6c0-.8.5-1.3 1.2-1.5l3-.6 2.2-2.8c.4-.5 1-.8 1.7-.8h3.5c.7 0 1.3.3 1.8.9l2 2.6 2.4.6c.8.2 1.3.9 1.3 1.6v2.6z M7 17.5a1.8 1.8 0 1 0 0-.01 M17 17.5a1.8 1.8 0 1 0 0-.01" {...line} />}
      {id === "custom" && <path d="M8 4c3 0 3.5 2 6 2s4 1.5 4 4-2 3-2 5 1 4-2 5-4-1-6-1-4-1-4-4 1-3 1-5-1-6 3-6z" {...line} strokeDasharray="2.4 2" />}
    </svg>
  );
}

/** Bring a logo, or just a company name, and see it on a hanging air freshener. Runs entirely in the browser. */
export default function LogoStudio({ lang, t, prices = "#fiyatlar" }: { lang: Lang; t: StudioText; /** where the calculator is */ prices?: string }) {
  const { own, file, removed, busy, s } = useTag();
  const art = s.art;
  const [tab, setTab] = useState<"logo" | "name">("logo");
  const [error, setError] = useState("");
  const [drag, setDrag] = useState(false);
  const [car, setCar] = useState(false);
  const [copied, setCopied] = useState(false);
  const fileIn = useRef<HTMLInputElement>(null);
  /** what was typed; the design itself falls back to the example name */
  const [typed, setTyped] = useState({ name: "", tel: "" });

  const set = (patch: Partial<StudioState>, nudge = 0) => {
    setStudio(patch);
    if (nudge) flick(nudge);
  };

  // a design sent as a link: draw it and go there
  useEffect(() => {
    const d = readDesign(location.hash);
    if (!d?.art) return;
    facesReady().then(() => {
      setTyped({ name: d.art!.name, tel: d.art!.tel });
      setTab("name");
      setStudio(d);
      scrollToId("onizleme");
    });
  }, []);

  const pick = async (f?: File | null) => {
    if (!f) return;
    const ok = await loadLogo(f);
    setError(ok ? "" : t.bad);
    if (!ok) return;
    setTab("logo");
    flick(50);
    track("logo_upload", { place: "studio" });
  };

  const openTab = async (to: "logo" | "name") => {
    setTab(to);
    if (to === "logo") return set({ art: null });
    await facesReady();
    choose(art?.id ?? "siluet");
  };
  const choose = (id: TemplateId) => {
    const look = templateLook[id];
    set({ art: { id, name: typed.name || t.example, tel: typed.tel, accent: look.accent }, color: look.color, shape: s.shape === "custom" ? "square" : s.shape }, 40);
    track("template", { id });
  };
  const type = (k: "name" | "tel", v: string) => {
    const next = { ...typed, [k]: v };
    setTyped(next);
    if (art) set({ art: { ...art, name: next.name.trim() || t.example, tel: next.tel.trim() } });
  };

  const colorName = t.colors[COLORS.indexOf(s.color)] ?? s.color.toUpperCase();
  const link = () => (art ? `${location.origin}/tr${designHash(s)}` : "");
  const message = () =>
    fill(t.msg, {
      tpl: art ? [t.templates[art.id], typed.name.trim(), typed.tel.trim()].filter(Boolean).join(", ") : "",
      s: t.shapes[s.shape],
      c: colorName,
      p: s.thick ? t.sel : t.tek,
      cap: art ? "" : s.caption.trim(),
      link: link(),
    });

  // the picture that is saved or sent: on a soft background, or in the car if that is what is on screen
  const picture = async () => {
    const l = fullLayers();
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const x = c.getContext("2d");
    if (!x || !l) return null;
    if (car) {
      const { CarScene } = await import("./car-scene");
      const scene = new CarScene();
      scene.aim = 0.25;
      for (let i = 0; i < 90; i++) scene.step(1 / 60);
      scene.soft(x, W, H);
      const m = CarScene.mirrorBox(W, H);
      const w = H * 0.6;
      paintTag(x, l, { x: W / 2 - 26, y: m.y + m.h + (l.hole.y / 1000) * w - w * 0.02, w, swing: 0.09, tilt: 0.06, bow: 0, spin: 0.14, reach: 0.5, shadow: 0 });
      scene.mirror(x, W, H);
    } else renderPicture(x, l);
    return new Promise<Blob | null>((r) => c.toBlob(r, "image/png"));
  };
  const save = (b: Blob) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = "kutluk-onizleme.png";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };
  const download = async () => {
    const b = await picture();
    if (b) save(b);
    track("preview_download", { view: car ? "car" : "wall" });
  };
  const send = async () => {
    const text = message();
    track("whatsapp_click", { place: "studio" });
    const b = await picture();
    if (b) {
      const f = new File([b], "kutluk-onizleme.png", { type: "image/png" });
      // phones: share the picture straight into WhatsApp
      if (navigator.canShare?.({ files: [f] }) && matchMedia("(pointer: coarse)").matches) {
        try {
          await navigator.share({ files: [f], text });
          return;
        } catch (e) {
          if ((e as Error).name === "AbortError") return;
        }
      }
      // a ready-made design can be opened from its link; only an own logo has to be attached as a picture
      if (!art) save(b);
    }
    window.open(waLink(text), "_blank", "noopener");
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link());
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {}
  };

  const field = "h-12 w-full rounded-xl border border-line bg-white px-4 text-[16px] text-ink outline-none placeholder:text-mute/80 focus:border-violet";

  return (
    <>
      {/* phones: the tag stays on top while the options scroll beneath it. wide screens: it hangs on the right */}
      <div data-under-bar className="sticky top-[var(--bar,0px)] z-20 -mx-5 bg-mist transition-[top] duration-300 ease-out-expo px-5 pb-3 pt-3 md:-mx-8 md:px-8 lg:relative lg:z-auto lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:p-0">
        <div
          id="studio-stage"
          className={`relative flex h-[40svh] min-h-[280px] justify-center overflow-hidden rounded-[24px] border shadow-[0_40px_80px_-40px_rgba(30,10,120,.35)] transition-colors lg:sticky lg:top-[104px] lg:h-[min(76vh,680px)] lg:rounded-[32px] ${
            car ? "bg-ink" : "bg-[radial-gradient(90%_70%_at_50%_35%,#ffffff,#e7e3fd)]"
          } ${drag ? "border-violet" : car ? "border-transparent" : "border-line"}`}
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
          {car ? <CarView lang={lang} label={t.title} hint={t.carHint} /> : <TagView lang={lang} slot="studio" label={t.title} className="h-[106%] lg:h-[108%]" />}
          {!own && !art && <span className="absolute bottom-3 start-3 z-30 rounded-full bg-white/80 px-3.5 py-1.5 text-[13px] font-medium text-ink lg:bottom-4 lg:start-4">{t.sample}</span>}
          <div className="absolute bottom-3 end-3 z-30 flex rounded-full bg-ink/85 p-1 text-[14px] font-medium lg:bottom-auto lg:end-4 lg:top-4">
            {([false, true] as const).map((v) => (
              <button
                key={String(v)}
                type="button"
                aria-pressed={car === v}
                onClick={() => {
                  setCar(v);
                  flick(30);
                  if (v) track("car_view");
                }}
                className={`h-9 cursor-pointer rounded-full px-3.5 transition-colors ${car === v ? "bg-white text-ink" : "text-white/80 hover:text-white"}`}
              >
                {v ? t.view.car : t.view.wall}
              </button>
            ))}
          </div>
          {busy && <div className="absolute inset-0 animate-pulse bg-white/50" />}
        </div>
      </div>

      {/* controls */}
      <div className="mt-3 rounded-[24px] border border-line bg-white p-5 md:p-8 lg:col-start-1 lg:mt-0 lg:rounded-[32px]">
        <div className="grid grid-cols-2 gap-1 rounded-2xl bg-mist p-1" role="tablist">
          {(["logo", "name"] as const).map((k) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => openTab(k)} className={`h-12 cursor-pointer rounded-xl text-[16px] font-semibold transition-colors ${tab === k ? "bg-white text-ink shadow-sm" : "text-mute hover:text-ink"}`}>
              {k === "logo" ? t.tabLogo : t.tabName}
            </button>
          ))}
        </div>

        {tab === "logo" ? (
          <div className="mt-4">
            <input
              ref={fileIn}
              type="file"
              accept={LOGO_TYPES}
              aria-label={t.upload}
              className="hidden"
              onChange={(e) => {
                pick(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            <button type="button" onClick={() => fileIn.current?.click()} className="group flex w-full cursor-pointer items-center gap-4 rounded-2xl border-2 border-dashed border-violet/40 bg-violet/[0.04] p-4 text-start transition-colors hover:border-violet hover:bg-violet/[0.08]">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet text-white transition-transform duration-300 group-hover:-translate-y-0.5">
                <Upload />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-ink">{own ? t.replace : t.upload}</span>
                <span className="block truncate text-[14px] text-mute">{file ? file.name : t.uploadHint}</span>
              </span>
            </button>
            {error && (
              <p className="mb-0 mt-2 text-[14px] text-red-700" role="alert">
                {error}
              </p>
            )}
            {own && (
              <label className="mt-3 flex cursor-pointer items-center gap-3 text-[15px] text-ink">
                <input type="checkbox" checked={removed} onChange={(e) => file && loadLogo(file, e.target.checked)} className="h-[18px] w-[18px] accent-[#3c09ff]" />
                {t.removeBg}
              </label>
            )}
            <p className="mb-0 mt-3 flex items-start gap-2 text-[14px] text-mute">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="mt-0.5 shrink-0">
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              {t.privacy}
            </p>
          </div>
        ) : (
          <div className="mt-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-[14px] font-medium text-mute">{t.name}</span>
                <input value={typed.name} maxLength={40} onChange={(e) => type("name", e.target.value)} placeholder={t.namePh} autoComplete="organization" className={field} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[14px] font-medium text-mute">{t.tel}</span>
                <input value={typed.tel} maxLength={24} onChange={(e) => type("tel", e.target.value)} placeholder={t.telPh} inputMode="tel" autoComplete="tel" dir="ltr" className={`${field} rtl:text-right`} />
              </label>
            </div>
            {art && (
              <Field label={t.pick}>
                <div className="grid grid-cols-4 gap-2">
                  {templateIds.map((id) => (
                    <TemplateButton key={id} id={id} label={t.templates[id]} on={art.id === id} s={s} art={art} onPick={choose} />
                  ))}
                </div>
              </Field>
            )}
            {art && (
              <Field label={t.accent}>
                <Swatches value={art.accent} names={t.colors} custom={t.custom} onPick={(accent) => set({ art: { ...art, accent } })} />
              </Field>
            )}
          </div>
        )}

        <Field label={t.shape}>
          <div className="grid grid-cols-4 gap-2">
            {SHAPES.filter((id) => id !== "custom" || !art).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => set({ shape: id }, 34)}
                aria-pressed={s.shape === id}
                className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border px-1 py-3 text-[13px] font-medium transition-colors ${s.shape === id ? "border-violet bg-violet text-white" : "border-line text-ink hover:border-violet/60"}`}
              >
                <ShapeIcon id={id} />
                {t.shapes[id]}
              </button>
            ))}
          </div>
        </Field>

        <Field label={t.color}>
          <Swatches value={s.color} names={t.colors} custom={t.custom} onPick={(color) => set({ color })} />
        </Field>

        {!art && (
          <div className="grid gap-x-6 sm:grid-cols-2">
            <Field label={`${t.size}, ${Math.round(s.scale * 100)}%`}>
              <input type="range" min={40} max={130} value={Math.round(s.scale * 100)} aria-label={t.size} onChange={(e) => set({ scale: Number(e.target.value) / 100 })} className="mt-2 w-full cursor-pointer accent-[#3c09ff]" />
            </Field>
            <Field label={t.ink}>
              <Segmented value={s.ink} options={(["original", "white", "black"] as Ink[]).map((k) => [k, t.inks[k]])} onChange={(v) => set({ ink: v as Ink })} />
            </Field>
          </div>
        )}

        <div className={`grid gap-x-6 ${art ? "" : "sm:grid-cols-2"}`}>
          {!art && (
            <Field label={t.caption}>
              <input value={s.caption} maxLength={32} aria-label={t.caption} onChange={(e) => set({ caption: e.target.value })} placeholder={t.captionPh} className={field} />
            </Field>
          )}
          <Field label={t.product}>
            <Segmented
              value={s.thick ? "sel" : "tek"}
              options={[
                ["tek", t.tek],
                ["sel", t.sel],
              ]}
              onChange={(v) => set({ thick: v === "sel" }, 34)}
            />
          </Field>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <button type="button" onClick={send} className="btn btn-wa !min-h-[56px] cursor-pointer !px-4">
            <WhatsApp className="h-5 w-5" />
            {t.send}
          </button>
          <button type="button" onClick={download} className="btn btn-line !min-h-[56px] cursor-pointer !px-4">
            <Download />
            {t.download}
          </button>
        </div>
        {art && (
          <button type="button" onClick={copy} className="mx-auto mt-3 flex min-h-11 cursor-pointer items-center gap-2 text-[15px] font-semibold text-violet" aria-live="polite">
            {copied && <Check />}
            {copied ? t.linked : t.link}
          </button>
        )}
        <p className="mb-0 mt-4 text-center text-[14px] leading-relaxed text-mute">
          {t.note}{" "}
          <a href={prices} className="font-semibold text-violet underline underline-offset-4">
            {t.calc}
          </a>
        </p>
      </div>
    </>
  );
}

/* ---------- parts ---------- */

function TemplateButton({ id, label, on, s, art, onPick }: { id: TemplateId; label: string; on: boolean; s: StudioState; art: Art; onPick: (id: TemplateId) => void }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const look = templateLook[id];
  const { shape } = s;
  const { name, tel } = art;
  const color = on ? s.color : look.color;
  const accent = on ? art.accent : look.accent;
  useEffect(() => {
    // typing redraws all eight: once per frame at most
    const r = requestAnimationFrame(() => {
      const c = cv.current;
      const x = c?.getContext("2d");
      if (!c || !x) return;
      x.clearRect(0, 0, c.width, c.height);
      paintThumb(x, c.width, { shape, color, scale: 1, ink: "original", caption: "", thick: false, art: { id, name, tel, accent } });
    });
    return () => cancelAnimationFrame(r);
  }, [id, shape, name, tel, color, accent]);
  return (
    <button type="button" onClick={() => onPick(id)} aria-pressed={on} className={`flex cursor-pointer flex-col items-center overflow-hidden rounded-xl border-2 bg-mist pb-2 text-[13px] font-medium transition-colors ${on ? "border-violet text-violet" : "border-transparent text-ink hover:border-violet/40"}`}>
      <canvas ref={cv} width={260} height={325} className="-my-[8%] h-auto w-full" aria-hidden="true" />
      {label}
    </button>
  );
}

function Swatches({ value, names, custom, onPick }: { value: string; names: string[]; custom: string; onPick: (c: string) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {COLORS.map((c, i) => (
        <button
          key={c}
          type="button"
          onClick={() => onPick(c)}
          aria-label={names[i]}
          title={names[i]}
          aria-pressed={value === c}
          className={`h-10 w-10 cursor-pointer rounded-full border transition-transform hover:scale-110 ${value === c ? "ring-2 ring-violet ring-offset-2" : ""} ${i ? "border-transparent" : "border-line"}`}
          style={{ background: c }}
        />
      ))}
      <label className={`relative flex h-10 cursor-pointer items-center gap-2 rounded-full border border-line px-3.5 text-[14px] text-ink ${COLORS.includes(value) ? "" : "ring-2 ring-violet ring-offset-2"}`}>
        <span className="h-4 w-4 rounded-full bg-[conic-gradient(red,yellow,lime,cyan,blue,magenta,red)]" />
        {custom}
        <input type="color" value={value} onChange={(e) => onPick(e.target.value)} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
      </label>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <p className="m-0 mb-2 text-[14px] font-medium text-mute">{label}</p>
      {children}
    </div>
  );
}

function Segmented({ value, options, onChange }: { value: string; options: [string, string][]; onChange: (v: string) => void }) {
  return (
    <div className="flex rounded-xl bg-mist p-1">
      {options.map(([k, label]) => (
        <button key={k} type="button" onClick={() => onChange(k)} aria-pressed={value === k} className={`h-10 flex-1 cursor-pointer rounded-lg px-2 text-[14px] font-medium transition-colors ${value === k ? "bg-white text-ink shadow-sm" : "text-mute hover:text-ink"}`}>
          {label}
        </button>
      ))}
    </div>
  );
}

/** The tag on the mirror during a night drive. Sliding over the picture steers; the tag answers every bend. */
function CarView({ lang, label, hint }: { lang: Lang; label: string; hint: string }) {
  const box = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement>(null);
  const scene = useRef<CarScene | null>(null);
  const [top, setTop] = useState(0.2);
  const [steered, setSteered] = useState(false);

  useEffect(() => {
    const el = box.current!;
    const b = back.current!.getContext("2d")!;
    const f = front.current!.getContext("2d")!;
    let stop = () => {};
    let gone = false;
    import("./car-scene").then(({ CarScene }) => {
      if (gone) return;
      const s = (scene.current = new CarScene());
      let w = 0;
      let h = 0;
      let painted = 0;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const paint = () => {
        s.back(b, back.current!.width, back.current!.height);
        f.setTransform(dpr, 0, 0, dpr, 0, 0);
        f.clearRect(0, 0, w, h * 0.34);
        s.mirror(f, w, h);
      };
      const size = () => {
        w = el.clientWidth;
        h = el.clientHeight;
        back.current!.width = Math.round(w / 2);
        back.current!.height = Math.round(h / 2);
        front.current!.width = Math.round(w * dpr);
        front.current!.height = Math.round(h * 0.34 * dpr);
        const m = CarScene.mirrorBox(w, h);
        setTop((m.y + m.h) / h);
        paint();
      };
      const ro = new ResizeObserver(size);
      ro.observe(el);
      const still = reduced();
      const drive = (now: number, dt: number) => {
        mine.push = s.step(Math.min(0.05, dt / 1000));
        // everything out there is soft and far away: 30 pictures a second are plenty, however fast the screen is
        if (now - painted < 28) return;
        painted = now;
        paint();
      };
      const io = new IntersectionObserver((es) => {
        if (still) return;
        if (es[0].isIntersecting) addTick(drive, 1);
        else {
          removeTick(drive);
          mine.push = 0;
        }
      });
      io.observe(el);
      stop = () => {
        io.disconnect();
        ro.disconnect();
        removeTick(drive);
        mine.push = 0;
      };
    });
    return () => {
      gone = true;
      stop();
    };
  }, []);

  const idle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const steer = (e: React.PointerEvent) => {
    const s = scene.current;
    if (!s) return;
    const r = e.currentTarget.getBoundingClientRect();
    s.aim = clamp(((e.clientX - r.left) / r.width - 0.5) * 2.5, -1, 1);
    if (!steered) setSteered(true);
    clearTimeout(idle.current);
    idle.current = setTimeout(() => (s.aim = null), 1600);
  };

  return (
    <div ref={box} className="absolute inset-0 touch-pan-y" onPointerMove={steer} onPointerDown={steer}>
      <canvas ref={back} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <div className="absolute inset-x-0 z-10 flex h-[74%] justify-center" style={{ top: `${top * 100}%` }}>
        <TagView lang={lang} slot="studio" label={label} up={0.24} dark className="h-full" />
      </div>
      <canvas ref={front} className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[34%] w-full" aria-hidden="true" />
      <p className={`pointer-events-none absolute bottom-4 start-4 z-20 m-0 max-w-[36%] text-[13px] font-medium leading-tight text-white/85 transition-opacity duration-700 lg:inset-x-0 lg:max-w-none lg:text-center lg:text-[14px] ${steered ? "opacity-0" : ""}`}>{hint}</p>
    </div>
  );
}
