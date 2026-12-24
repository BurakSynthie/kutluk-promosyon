"use client";

import { useEffect, useRef, useState } from "react";
import { dict, languages, wa, type Lang } from "@/components/i18n";
import { ui } from "./ui";
import { gsap, scrollToId, stopScroll } from "./motion";
import { Arrow } from "./icons";
import Flag from "./Flag";
import Logo from "./Logo";
import { guides, indexPath, pagePath, sectors } from "@/components/content";

export const sectionIds = ["home", "urunler", "fiyatlar", "esanslar", "uretim", "sorular", "iletisim"];

const EXTRA: Record<Lang, { sector: string; guide: string; all: string }> = {
  tr: { sector: "Sektörler", guide: "Blog", all: "Tümünü gör" },
  en: { sector: "Industries", guide: "Blog", all: "See all" },
  de: { sector: "Branchen", guide: "Blog", all: "Alle ansehen" },
  fr: { sector: "Secteurs", guide: "Blog", all: "Tout voir" },
  ar: { sector: "القطاعات", guide: "المدونة", all: "عرض الكل" },
};
const KINDS = ["sector", "guide"] as const;

export default function Header({ lang, paths }: { lang: Lang; paths?: Partial<Record<Lang, string>> }) {
  // on inner pages section links point back to the home page
  const sec = (id: string) => (paths ? `/${lang}#${id}` : `#${id}`);
  const t = dict[lang];
  const u = ui[lang];
  const bar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  // Hide on scroll down, show on scroll up; turn solid after the hero.
  useEffect(() => {
    // read the real scroll position a frame later: ScrollTrigger briefly reports 0 while it re-measures the page
    let last = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setSolid(y > 40);
      if (bar.current && !open && Math.abs(y - last) > 2)
        gsap.to(bar.current, { yPercent: y > last && y > 400 ? -100 : 0, duration: 0.5, ease: "expo.out", overwrite: "auto" });
      last = y;
    };
    const on = () => {
      raf ||= requestAnimationFrame(update);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [open]);

  // Full-screen menu: panel slides down, links rise in.
  useEffect(() => {
    const el = menu.current;
    if (!el) return;
    stopScroll(open);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (open) {
      gsap.set(el, { visibility: "visible" });
      gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: reduce ? 0 : 0.9, ease: "expo.inOut" });
      gsap.fromTo(
        el.querySelectorAll("[data-mi]"),
        { yPercent: 110 },
        { yPercent: 0, duration: reduce ? 0 : 1, ease: "expo.out", stagger: 0.05, delay: reduce ? 0 : 0.35 }
      );
    } else {
      gsap.to(el, {
        clipPath: "inset(0 0 100% 0)",
        duration: reduce ? 0 : 0.7,
        ease: "expo.inOut",
        onComplete: () => {
          gsap.set(el, { visibility: "hidden" });
        },
      });
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), setLangOpen(false));
    const onDown = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.("[data-lang-menu]")) setLangOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  // switching language opens that language's own page and keeps the section you were on
  const keepHash = (code: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const hash = paths ? "" : window.location.hash;
    window.location.href = `${e.currentTarget.getAttribute("href") ?? "/" + code}${hash}`;
  };

  const go = (id: string) => (e: React.MouseEvent) => {
    if (!document.getElementById(id)) return; // inner page: follow the link home
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollToId(id), open ? 450 : 0);
  };

  return (
    <>
      <header
        ref={bar}
        className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-500 ${
          solid || open ? "bg-ink/95" : "bg-transparent"
        }`}
      >
        <div className={`wrap flex h-[84px] items-center justify-between gap-6 border-b transition-colors duration-500 ${solid ? "border-transparent" : "border-white/10"}`}>
          <a href={paths ? `/${lang}` : "#home"} onClick={go("home")} className="flex items-center gap-3" aria-label="Kutluk Promosyon">
            <Logo />
          </a>

          <nav className="hidden items-center gap-6 whitespace-nowrap text-[14px] text-white/75 xl:flex 2xl:gap-8" aria-label={u.menu}>
            {t.nav.slice(1).map((n: string, i: number) => (
              <a key={n} href={sec(sectionIds[i + 1])} onClick={go(sectionIds[i + 1])} className="ulink py-1 hover:text-white">
                {n}
              </a>
            ))}
            {KINDS.map((kind) => (
              <div key={kind} className="group relative">
                <a href={indexPath(lang, kind)} className="flex h-11 items-center gap-1.5 text-white hover:text-violet-hi">
                  {EXTRA[lang][kind]}
                  <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-180">
                    <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </a>
                <div className="invisible absolute end-0 top-full w-[360px] translate-y-2 pt-3 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <ul className="whitespace-normal rounded-2xl border border-ink-line bg-ink p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)]">
                    {(kind === "sector" ? sectors : guides).map((p) => (
                      <li key={p.id}>
                        <a href={pagePath(lang, p)} className="flex items-center gap-3 rounded-xl p-2 text-white/85 hover:bg-white/10 hover:text-white">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.img} alt="" loading="lazy" className="h-11 w-11 shrink-0 rounded-lg object-cover" />
                          <span className="leading-snug">{kind === "sector" ? p.t[lang].kicker : p.t[lang].title}</span>
                        </a>
                      </li>
                    ))}
                    <li>
                      <a href={indexPath(lang, kind)} className="mt-1 block rounded-xl bg-white/5 px-3 py-2.5 text-center font-semibold text-white hover:bg-violet">
                        {EXTRA[lang].all}
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="relative" data-lang-menu>
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                aria-expanded={langOpen}
                aria-label={u.language}
                className="label flex h-11 items-center gap-1.5 rounded-full border border-white/15 px-3 text-white/85 hover:text-white sm:gap-2 sm:border-transparent"
              >
                <Flag lang={lang} />
                {lang.toUpperCase()}
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className={`transition-transform duration-500 ${langOpen ? "rotate-180" : ""}`}>
                  <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
              <ul
                className={`absolute end-0 top-full min-w-[150px] border border-ink-line bg-ink py-2 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
                  langOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
                }`}
              >
                {languages.map((l) => (
                  <li key={l.code}>
                    <a
                      href={paths?.[l.code] ?? `/${l.code}`}
                      hrefLang={l.code}
                      lang={l.code}
                      onClick={keepHash(l.code)}
                      aria-current={lang === l.code ? "true" : undefined}
                      className={`flex w-full items-center gap-3 px-4 py-2.5 text-start text-sm hover:bg-white/5 ${lang === l.code ? "text-violet-hi" : "text-white/80"}`}
                    >
                      <Flag lang={l.code as Lang} />
                      <span className="flex-1">{l.label}</span>
                      <span className="label text-[10px] text-white/40">{l.code}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <a href={wa(lang)} className="btn btn-white hidden !min-h-11 !px-5 !text-sm md:inline-flex">
              {t.cta}
              <Arrow className="arrow" />
            </a>

            <button
              type="button"
              onClick={() => (setOpen((v) => !v), setLangOpen(false))}
              aria-expanded={open}
              aria-controls="site-menu"
              className="flex h-11 items-center gap-3 ps-3 xl:hidden"
            >
              <span className="label max-[439px]:sr-only">{open ? u.close : u.menu}</span>
              <span className="relative block h-3 w-6" aria-hidden="true">
                <span className={`absolute inset-x-0 top-0 h-px bg-white transition-transform duration-500 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
                <span className={`absolute inset-x-0 bottom-0 h-px bg-white transition-transform duration-500 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        ref={menu}
        className="invisible fixed inset-0 z-40 flex flex-col bg-ink pt-[96px] text-white"
        style={{ clipPath: "inset(0 0 100% 0)" }}
      >
        <nav data-lenis-prevent className="wrap flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto overscroll-contain py-4 before:mt-auto before:content-[''] after:mb-auto after:content-['']" aria-label={u.menu}>
          {t.nav.map((n: string, i: number) => (
            <div key={n} className="shrink-0 overflow-hidden pt-1">
              <a
                data-mi
                href={sec(sectionIds[i])}
                onClick={go(sectionIds[i])}
                className="display flex items-baseline gap-4 text-[clamp(26px,min(10vw,5.2svh),72px)] hover:text-violet-hi"
                tabIndex={open ? 0 : -1}
              >
                <span className="label text-[11px] text-white/40">0{i + 1}</span>
                {n}
              </a>
            </div>
          ))}
          {KINDS.map((kind, k) => (
            <div key={kind} className="shrink-0 overflow-hidden pt-1">
              <a
                data-mi
                href={indexPath(lang, kind)}
                className="display flex items-baseline gap-4 text-[clamp(26px,min(10vw,5.2svh),72px)] text-violet-hi hover:text-white"
                tabIndex={open ? 0 : -1}
              >
                <span className="label text-[11px] text-white/40">0{t.nav.length + k + 1}</span>
                {EXTRA[lang][kind]}
              </a>
            </div>
          ))}
        </nav>
        <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-ink-line py-6">
          <div className="flex w-full justify-between gap-1 sm:w-auto">
            {languages.map((l) => (
              <a
                key={l.code}
                href={paths?.[l.code] ?? `/${l.code}`}
                hrefLang={l.code}
                onClick={keepHash(l.code)}
                tabIndex={open ? 0 : -1}
                aria-current={lang === l.code ? "true" : undefined}
                className={`label flex h-11 items-center gap-1.5 sm:gap-2 sm:px-3 ${lang === l.code ? "text-violet-hi" : "text-white/60"}`}
              >
                <Flag lang={l.code as Lang} />
                {l.code}
              </a>
            ))}
          </div>
          <a href={wa(lang)} tabIndex={open ? 0 : -1} className="btn btn-violet">
            {t.heroWhatsapp}
            <Arrow className="arrow" />
          </a>
        </div>
      </div>
    </>
  );
}
