"use client";

import { useEffect, useRef, useState } from "react";
import { addTick, clamp, removeTick } from "./ticker";

/** Moves the strip in Reel and says which step is in view. */
export default function ReelLogic({ names }: { names: string[] }) {
  const me = useRef<HTMLParagraphElement>(null);
  const [at, setAt] = useState(0);

  useEffect(() => {
    const sec = me.current!.closest("section")!;
    const scroller = sec.querySelector<HTMLElement>("[data-reel-scroller]")!;
    const track = sec.querySelector<HTMLElement>("[data-reel-track]")!;
    const bar = sec.querySelector<HTMLElement>("[data-reel-bar]")!;
    const items = Array.from(sec.querySelectorAll<HTMLElement>("[data-reel-item]"));
    const windows = items.map((el) => el.querySelector<HTMLElement>("[data-window]")!);
    const rtl = document.documentElement.dir === "rtl";
    const pinned = matchMedia("(min-width: 1024px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)");
    const n = items.length;
    let dist = 0;
    let vw = 0;
    let mid: number[] = [];
    let p = 0;
    let x = 0;

    const measure = () => {
      vw = window.innerWidth;
      dist = Math.max(0, track.scrollWidth - vw + 48);
      mid = items.map((el) => (rtl ? vw - (el.offsetLeft + el.offsetWidth / 2) : el.offsetLeft + el.offsetWidth / 2));
      if (!pinned.matches) {
        track.style.transform = "";
        windows.forEach((w) => (w.style.transform = ""));
      }
      wake();
    };
    const show = (q: number, i: number) => {
      bar.style.transform = `scaleX(${q.toFixed(4)})`;
      setAt(clamp(i, 0, n - 1));
    };
    const slide = (_: number, dt: number) => {
      const goal = clamp(-sec.getBoundingClientRect().top / Math.max(1, sec.offsetHeight - window.innerHeight), 0, 1);
      p += (goal - p) * (1 - Math.exp(-dt / 95));
      if (Math.abs(goal - p) < 0.0003) p = goal;
      x = p * dist;
      track.style.transform = `translate3d(${(rtl ? x : -x).toFixed(1)}px,0,0)`;
      // each clip looks through its own window: the footage drifts against the slide
      windows.forEach((w, i) => {
        const off = clamp((mid[i] - x) / vw - 0.5, -0.9, 0.9);
        w.style.transform = `translate3d(${(off * (rtl ? 9 : -9)).toFixed(2)}%,0,0)`;
      });
      // the eye travels from the first clip to the last while the strip slides
      const eye = mid[0] + (mid[n - 1] - mid[0]) * p;
      let best = 0;
      mid.forEach((m, i) => {
        if (Math.abs(m - eye) < Math.abs(mid[best] - eye)) best = i;
      });
      show(p, best);
      if (p === goal) removeTick(slide);
    };
    const wake = () => pinned.matches && addTick(slide, 1);
    const onSwipe = () => {
      if (pinned.matches) return;
      const q = Math.abs(scroller.scrollLeft) / Math.max(1, scroller.scrollWidth - scroller.clientWidth);
      show(q, Math.round(q * n));
    };

    let on = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting === on) return;
      on = e.isIntersecting;
      if (on) {
        window.addEventListener("scroll", wake, { passive: true });
        wake();
      } else window.removeEventListener("scroll", wake);
    });
    io.observe(sec);
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    scroller.addEventListener("scroll", onSwipe, { passive: true });
    return () => {
      io.disconnect();
      ro.disconnect();
      removeTick(slide);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", measure);
      scroller.removeEventListener("scroll", onSwipe);
    };
  }, [names]);

  return (
    <p ref={me} className="m-0 flex shrink-0 items-baseline gap-3 whitespace-nowrap" aria-hidden="true">
      <span className="display text-[44px] text-violet-hi reel:text-[clamp(38px,7vh,64px)]">{at + 1}</span>
      <span key={at} className="tick text-[18px] font-semibold">
        {names[at]}
      </span>
    </p>
  );
}
