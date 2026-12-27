"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { addTick, clamp, removeTick } from "./ticker";

/** The photo that follows the pointer over the industry rows. Mouse and wide screens only. */
export default function SectorPeek({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    const host = el.parentElement!;
    if (!matchMedia("(hover: hover) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches) return;
    const imgs = Array.from(el.querySelectorAll("img"));
    const now = { x: 0, y: 0, r: 0, s: 0 };
    const goal = { x: 0, y: 0, r: 0, s: 0 };
    const follow = (_: number, dt: number) => {
      const k = 1 - Math.exp(-dt / 110);
      goal.r *= Math.exp(-dt / 270);
      now.x += (goal.x - now.x) * k;
      now.y += (goal.y - now.y) * k;
      now.r += (goal.r - now.r) * k;
      now.s += (goal.s - now.s) * (1 - Math.exp(-dt / 90));
      el.style.transform = `translate3d(${now.x}px,${now.y}px,0) translate(-50%,-50%) rotate(${now.r}deg) scale(${0.6 + now.s * 0.4})`;
      el.style.opacity = String(now.s);
      el.style.visibility = now.s < 0.01 ? "hidden" : "visible";
      if (!goal.s && now.s < 0.01) removeTick(follow);
    };
    const rtl = document.documentElement.dir === "rtl";
    const move = (e: PointerEvent) => {
      const b = host.getBoundingClientRect();
      goal.x = e.clientX - b.left + (rtl ? -190 : 190);
      goal.y = e.clientY - b.top;
      goal.r = clamp(goal.r + e.movementX * 0.25, -10, 10);
      if (!goal.s) {
        now.x = goal.x;
        now.y = goal.y;
        goal.s = 1;
      }
      const row = (e.target as Element).closest<HTMLElement>("[data-row]");
      if (row) imgs.forEach((im, i) => (im.style.opacity = i === Number(row.dataset.row) ? "1" : "0"));
      addTick(follow);
    };
    const leave = () => (goal.s = 0);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      removeTick(follow);
    };
  }, []);
  return (
    <div ref={box} className="pointer-events-none invisible absolute left-0 top-0 hidden h-[300px] w-[230px] overflow-hidden rounded-[20px] bg-mist shadow-[0_40px_80px_-30px_rgba(5,1,31,.5)] lg:block" aria-hidden="true">
      {children}
    </div>
  );
}
