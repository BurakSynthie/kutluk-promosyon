"use client";

import { useEffect, useRef } from "react";
import type { Lang } from "@/components/i18n";
import { pagePath, sectors } from "@/components/content";
import { gsap } from "./motion";
import { home } from "./home";
import Head from "./Head";

/** Industry index: big rows; with a mouse, the matching photo follows the pointer. */
export default function SectorList({ lang }: { lang: Lang }) {
  const h = home[lang];
  const list = useRef<HTMLUListElement>(null);
  const pic = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ul = list.current;
    const box = pic.current;
    if (!ul || !box || !matchMedia("(hover: hover) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches) return;
    gsap.set(box, { xPercent: -50, yPercent: -50, scale: 0.6, autoAlpha: 0 });
    const x = gsap.quickTo(box, "x", { duration: 0.7, ease: "power3" });
    const y = gsap.quickTo(box, "y", { duration: 0.7, ease: "power3" });
    const r = gsap.quickTo(box, "rotation", { duration: 0.9, ease: "power3" });
    const rtl = document.documentElement.dir === "rtl";
    const imgs = Array.from(box.querySelectorAll("img"));
    const move = (e: PointerEvent) => {
      const b = ul.getBoundingClientRect();
      x(e.clientX - b.left + (rtl ? -190 : 190));
      y(e.clientY - b.top);
      r(Math.max(-9, Math.min(9, e.movementX * 0.7)));
      const row = (e.target as Element).closest<HTMLElement>("[data-row]");
      if (row) imgs.forEach((im, i) => im.classList.toggle("opacity-0", i !== Number(row.dataset.row)));
    };
    const enter = () => gsap.to(box, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "expo.out", overwrite: "auto" });
    const leave = () => gsap.to(box, { autoAlpha: 0, scale: 0.6, duration: 0.3, ease: "power2.in", overwrite: "auto" });
    ul.addEventListener("pointermove", move);
    ul.addEventListener("pointerenter", enter);
    ul.addEventListener("pointerleave", leave);
    return () => {
      ul.removeEventListener("pointermove", move);
      ul.removeEventListener("pointerenter", enter);
      ul.removeEventListener("pointerleave", leave);
      gsap.killTweensOf(box);
    };
  }, []);

  return (
    <section id="sektorler" className="sheet bg-white">
      <div className="wrap py-20 md:py-32">
        <Head align="start" title={h.sectorsTitle} text={h.sectorsText} className="mb-10 md:mb-14" />
        <ul ref={list} className="relative m-0 list-none border-t border-ink/15 p-0">
          {sectors.map((s, i) => {
            const x = s.t[lang];
            return (
              <li key={s.id} data-row={i} className="border-b border-ink/15">
                <a href={pagePath(lang, s)} className="sector-row group flex items-center gap-5 py-4 md:py-6">
                  <img src={s.img} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-xl object-cover lg:hidden" />
                  <span className="min-w-0 flex-1 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] lg:group-hover:translate-x-5 rtl:lg:group-hover:-translate-x-5">
                    <span className="display block text-[clamp(24px,3.6vw,52px)] transition-colors duration-300 group-hover:text-violet">{x.kicker}</span>
                  </span>
                  <span className="hidden max-w-[320px] text-[15px] leading-snug text-mute lg:block">{x.title}</span>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="shrink-0 text-violet transition-transform duration-500 group-hover:translate-x-1 rtl:-scale-x-100">
                    <path d="M4 12h15M13 6l6 6-6 6" />
                  </svg>
                </a>
              </li>
            );
          })}
          <li className="pointer-events-none absolute left-0 top-0 hidden lg:block" aria-hidden="true">
            <div ref={pic} className="invisible relative h-[300px] w-[230px] overflow-hidden rounded-[20px] bg-mist shadow-[0_40px_80px_-30px_rgba(5,1,31,.5)]">
              {sectors.map((s, i) => (
                <img key={s.id} src={s.img} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${i ? "opacity-0" : ""}`} />
              ))}
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
