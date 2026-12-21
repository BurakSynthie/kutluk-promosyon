"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "./motion";

/** Opening: the hexagon draws itself, KUTLUK rises, then the curtain lifts. Once per visit. */
export default function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem("kp-intro") === "1";
      sessionStorage.setItem("kp-intro", "1");
    } catch {}
    if (seen || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const tl = gsap.timeline({
      onComplete: () => {
        document.documentElement.style.overflow = "";
        setDone(true);
      },
    });
    tl.fromTo(el.querySelector("[data-hex]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" })
      .fromTo(el.querySelector("[data-k]"), { scale: 0.6, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)" }, "-=0.25")
      .fromTo(el.querySelectorAll("[data-word] span"), { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: "expo.out", stagger: 0.04 }, "-=0.3")
      .to(el.querySelector("[data-inner]"), { y: -40, opacity: 0, duration: 0.5, ease: "power2.in" }, "+=0.25")
      .to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.inOut" }, "-=0.2");
    return () => {
      tl.kill();
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (done) return null;
  return (
    <div ref={root} className="fixed inset-0 z-[100] flex items-center justify-center bg-ink" style={{ clipPath: "inset(0 0 0% 0)" }} aria-hidden="true">
      <div data-inner className="flex flex-col items-center gap-6">
        <svg viewBox="0 0 40 40" className="h-24 w-24">
          <path data-hex pathLength={1} strokeDasharray="1" d="M20 2.5 35.2 11.25v17.5L20 37.5 4.8 28.75v-17.5Z" fill="none" stroke="#8f82ff" strokeWidth="2" />
          <path data-k d="M14.5 11.5h4.6v6.6l6.1-6.6h5.6l-7.2 7.6 7.6 9.4h-5.8l-5-6.5-1.3 1.4v5.1h-4.6Z" fill="#fff" />
        </svg>
        <div data-word className="brand-word flex overflow-hidden text-[40px] text-white">
          {"KUTLUK".split("").map((c, i) => (
            <span key={i} className="inline-block">
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
