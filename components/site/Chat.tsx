"use client";

import { useEffect, useRef, useState } from "react";
import { dict, wa, type Lang } from "@/components/i18n";
import { phoneDisplay, ui } from "./ui";
import { scrollToId } from "./motion";
import { Arrow, WhatsApp } from "./icons";
import Assistant from "./Assistant";

export function ChatCta({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const u = ui[lang];
  return (
    <section id="asistan" className="brand-bg sheet overflow-hidden text-white">
      {/* big outline WhatsApp mark drifting behind */}
      <svg data-parallax="0.4" className="pointer-events-none absolute -end-40 -top-20 h-[720px] w-[720px] text-white/[0.07]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.25" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Z" />
      </svg>
      <div className="wrap relative grid grid-cols-[minmax(0,1fr)] items-center gap-16 py-20 md:py-32 lg:grid-cols-[repeat(2,minmax(0,1fr))]">
        <div className="min-w-0 text-center lg:text-start">
          <p data-rise className="label inline-flex items-center gap-2 text-white/75">
            <WhatsApp className="h-4 w-4" />
            {u.chatEyebrow}
          </p>
          <h2 data-split className="display mt-6 text-[clamp(34px,12vw,48px)] md:text-[clamp(48px,6.5vw,104px)]">{u.chatTitle}</h2>
          <p data-rise className="mx-auto mt-8 max-w-[480px] text-[18px] leading-relaxed text-white/80 lg:mx-0">{u.chatText}</p>
          <div data-rise className="mt-10 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href={wa(lang)} className="btn btn-white !min-h-[60px] !px-8 !text-[16px]">
              <WhatsApp />
              {t.contactButton}
              <Arrow className="arrow" />
            </a>
            <a href="tel:+905317234801" className="btn btn-ghost !min-h-[60px] !shadow-[inset_0_0_0_1px_rgba(255,255,255,.45)]">
              {phoneDisplay}
            </a>
          </div>
        </div>
        <Assistant lang={lang} />
      </div>
    </section>
  );
}

/** Floating WhatsApp button with a pulse ring and a speech bubble that appears once. */
export function WhatsAppFab({ lang }: { lang: Lang }) {
  const u = ui[lang];
  const t = dict[lang];
  const [show, setShow] = useState(false);
  const [bubble, setBubble] = useState(false);
  // the price calculator has its own WhatsApp button pinned on phones, so step aside there
  const [inCalc, setInCalc] = useState(false);
  const [over, setOver] = useState(false);
  useEffect(() => {
    // on phones, step aside over the price calculator and the assistant phone (both have their own buttons)
    const els = ["fiyatlar", "asistan", "onizleme", "uretim"].map((id) => document.getElementById(id)).filter((x): x is HTMLElement => !!x);
    if (!els.length) return;
    const on = new Set<Element>();
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => (e.isIntersecting ? on.add(e.target) : on.delete(e.target)));
        setOver(on.size > 0);
        setInCalc(on.size > 0 && window.innerWidth < 1024);
      },
      { rootMargin: "-20% 0px -20% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    const a = window.setTimeout(() => setBubble(true), 6000);
    const b = window.setTimeout(() => setBubble(false), 14000);
    return () => {
      window.removeEventListener("scroll", on);
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);
  return (
    <div className={`pointer-events-none fixed bottom-5 end-5 z-40 flex items-end gap-3 transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${show && !inCalc ? "translate-y-0 opacity-100 [&>a]:pointer-events-auto" : "translate-y-24 opacity-0"}`}>
      <div
        className={`hidden max-w-[240px] origin-bottom-right rounded-2xl rounded-ee-sm bg-white p-4 text-[14px] leading-snug text-ink shadow-[0_20px_60px_rgba(5,1,31,.25)] transition-all duration-500 sm:block ${
          bubble && show && !over ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0"
        }`}
        role="status"
      >
        <p className="m-0 font-semibold">{u.chatName}</p>
        <p className="m-0 mt-1 text-mute">{t.contactText}</p>
      </div>
      <a
        href={wa(lang)}
        aria-label={u.fab}
        tabIndex={show ? 0 : -1}
        className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_14px_40px_rgba(37,211,102,.45)] transition-transform duration-500 hover:scale-110"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25d366] opacity-30 motion-reduce:hidden" aria-hidden="true" />
        <WhatsApp className="relative h-8 w-8" />
      </a>
    </div>
  );
}

/** Small round "back to top" button: appears after a short scroll, rings with page progress, sits above the WhatsApp button. */
export function BackToTop({ lang }: { lang: Lang }) {
  const u = ui[lang];
  const [show, setShow] = useState(false);
  const [inCalc, setInCalc] = useState(false);
  const ring = useRef<SVGCircleElement>(null);
  useEffect(() => {
    // on phones, step aside over the price calculator and the assistant phone (both have their own buttons)
    const els = ["fiyatlar", "asistan", "onizleme", "uretim"].map((id) => document.getElementById(id)).filter((x): x is HTMLElement => !!x);
    if (!els.length) return;
    const on = new Set<Element>();
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => (e.isIntersecting ? on.add(e.target) : on.delete(e.target)));
        setInCalc(on.size > 0 && window.innerWidth < 1024);
      },
      { rootMargin: "-20% 0px -20% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setShow(y > 320);
      if (ring.current) ring.current.style.strokeDashoffset = String(113.1 * (1 - Math.min(1, y / Math.max(1, max))));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  const visible = show && !inCalc;
  return (
    <button
      type="button"
      onClick={() => scrollToId("home")}
      aria-label={u.backTop}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-[100px] end-[30px] z-40 flex h-11 w-11 items-center justify-center rounded-full bg-ink/90 text-white shadow-[0_10px_30px_rgba(5,1,31,.35)] ring-1 ring-white/15 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:bg-violet ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
        <circle ref={ring} cx="22" cy="22" r="18" fill="none" stroke="#8f82ff" strokeWidth="2" strokeLinecap="round" strokeDasharray="113.1" strokeDashoffset="113.1" />
      </svg>
      <svg className="relative h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5 M6 11l6-6 6 6" />
      </svg>
    </button>
  );
}
