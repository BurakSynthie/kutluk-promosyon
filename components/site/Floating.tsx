"use client";

import { useEffect, useRef } from "react";
import { WhatsApp } from "./icons";
import { scrollToId } from "./scroll";

/**
 * The two round buttons in the corner: back to top (with a ring that fills as you read) and WhatsApp.
 * On phones they step aside where a section has its own buttons at the bottom of the screen.
 */
export default function Floating({ href, label, top, name, text }: { href: string; label: string; top: string; name: string; text: string }) {
  const box = useRef<HTMLDivElement>(null);
  const ring = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const el = box.current!;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.toggleAttribute("data-top", y > 320);
      el.toggleAttribute("data-wa", y > window.innerHeight * 0.6);
      if (ring.current) ring.current.style.strokeDashoffset = String(113.1 * (1 - Math.min(1, y / Math.max(1, max))));
    };
    const on = () => {
      raf ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);

    const busy = new Set<Element>();
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => (e.isIntersecting ? busy.add(e.target) : busy.delete(e.target)));
        el.toggleAttribute("data-busy", busy.size > 0);
      },
      { rootMargin: "-20% 0px -20% 0px" }
    );
    document.querySelectorAll("[data-own-buttons]").forEach((s) => io.observe(s));

    // a short hello, once per visit
    let a: ReturnType<typeof setTimeout> | undefined;
    let b: ReturnType<typeof setTimeout> | undefined;
    try {
      if (!sessionStorage.getItem("kp-hello"))
        a = setTimeout(() => {
          sessionStorage.setItem("kp-hello", "1");
          el.setAttribute("data-hello", "");
          b = setTimeout(() => el.removeAttribute("data-hello"), 8000);
        }, 9000);
    } catch {}
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
      io.disconnect();
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  return (
    <div ref={box} className="floating pointer-events-none fixed bottom-[max(20px,env(safe-area-inset-bottom))] end-5 z-40 flex flex-col items-end gap-4">
      <button type="button" onClick={() => scrollToId("home")} aria-label={top} className="fl-top relative me-1.5 flex h-11 w-11 items-center justify-center rounded-full bg-ink/90 text-white shadow-[0_10px_30px_rgba(5,1,31,.35)] ring-1 ring-white/15 hover:bg-violet">
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
          <circle ref={ring} cx="22" cy="22" r="18" fill="none" stroke="#8f82ff" strokeWidth="2" strokeLinecap="round" strokeDasharray="113.1" strokeDashoffset="113.1" />
        </svg>
        <svg className="relative h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 19V5 M6 11l6-6 6 6" />
        </svg>
      </button>
      <div className="fl-wa flex items-end gap-3">
        <div className="fl-hello hidden max-w-[240px] rounded-2xl rounded-ee-sm bg-white p-4 text-[14px] leading-snug text-ink shadow-[0_20px_60px_rgba(5,1,31,.25)] sm:block" aria-hidden="true">
          <p className="m-0 font-semibold">{name}</p>
          <p className="m-0 mt-1 text-mute">{text}</p>
        </div>
        <a href={href} data-ev="whatsapp:float" aria-label={label} className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] 2xl:h-16 2xl:w-16 text-white shadow-[0_14px_40px_rgba(37,211,102,.45)] transition-transform duration-500 hover:scale-110">
          <span className="fl-ping absolute inset-0 rounded-full bg-[#25d366]" aria-hidden="true" />
          <WhatsApp className="relative h-7 w-7 2xl:h-8 2xl:w-8" />
        </a>
      </div>
    </div>
  );
}
