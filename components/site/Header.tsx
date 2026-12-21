"use client";

import { useEffect, useRef, useState } from "react";
import { dict, languages, wa, type Lang } from "@/components/i18n";
import { ui } from "./ui";
import { gsap, ScrollTrigger, scrollToId, stopScroll } from "./motion";
import { Arrow } from "./icons";
import Flag from "./Flag";
import Logo from "./Logo";

export const sectionIds = ["home", "urunler", "fiyatlar", "esanslar", "uretim", "sorular", "iletisim"];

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
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate(self) {
        const y = self.scroll();
        setSolid(y > 40);
        if (!bar.current || open) return;
        gsap.to(bar.current, {
          yPercent: self.direction === 1 && y > 400 ? -100 : 0,
          duration: 0.5,
          ease: "expo.out",
          overwrite: "auto",
        });
      },
    });
    return () => st.kill();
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

          <nav className="hidden items-center gap-8 text-[14px] text-white/75 lg:flex" aria-label={u.menu}>
            {t.nav.slice(1).map((n: string, i: number) => (
              <a key={n} href={sec(sectionIds[i + 1])} onClick={go(sectionIds[i + 1])} className="ulink py-1 hover:text-white">
                {n}
              </a>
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
              className="flex h-11 items-center gap-3 ps-3 lg:hidden"
            >
              <span className="label max-[379px]:sr-only">{open ? u.close : u.menu}</span>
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
        <nav className="wrap flex flex-1 flex-col justify-center gap-1" aria-label={u.menu}>
          {t.nav.map((n: string, i: number) => (
            <div key={n} className="overflow-hidden">
              <a
                data-mi
                href={sec(sectionIds[i])}
                onClick={go(sectionIds[i])}
                className="display flex items-baseline gap-4 text-[clamp(44px,11vw,96px)] hover:text-violet-hi"
                tabIndex={open ? 0 : -1}
              >
                <span className="label text-[11px] text-white/40">0{i + 1}</span>
                {n}
              </a>
            </div>
          ))}
        </nav>
        <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-ink-line py-6">
          <div className="flex flex-wrap gap-1">
            {languages.map((l) => (
              <a
                key={l.code}
                href={paths?.[l.code] ?? `/${l.code}`}
                hrefLang={l.code}
                onClick={keepHash(l.code)}
                tabIndex={open ? 0 : -1}
                aria-current={lang === l.code ? "true" : undefined}
                className={`label flex h-11 items-center gap-2 px-3 ${lang === l.code ? "text-violet-hi" : "text-white/60"}`}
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
