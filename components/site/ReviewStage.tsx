"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Arrow } from "./icons";
import Stars from "./Stars";
import { reduced } from "./ticker";

type Item = { name: string; text: string; stars: number; lang: string; from: string; flag: ReactNode };

function Avatar({ r, big }: { r: Item; big?: boolean }) {
  return (
    <span className={`relative shrink-0 ${big ? "h-16 w-16" : "h-11 w-11"}`} aria-hidden="true">
      <span className={`flex h-full w-full items-center justify-center rounded-full bg-violet font-bold text-white ${big ? "text-[24px]" : "text-[17px]"}`}>{r.name.charAt(0)}</span>
      <span className={`absolute -bottom-0.5 -end-1 overflow-hidden rounded-full ring-2 ring-ink ${big ? "h-6 w-6" : "h-[18px] w-[18px]"}`}>{r.flag}</span>
    </span>
  );
}

/** One review in the spotlight at a time, the others beside it as a list. Moves on by itself until somebody reads or chooses. */
export default function ReviewStage({ list, prev, next }: { list: Item[]; prev: string; next: string }) {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const r = list[i];

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (hold || !seen || reduced()) return;
    const id = setTimeout(() => setI((v) => (v + 1) % list.length), 8000);
    return () => clearTimeout(id);
  }, [i, hold, seen, list.length]);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!reduced()) body.current?.animate([{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], { duration: 650, easing: "cubic-bezier(.16,1,.3,1)" });
  }, [i]);

  const choose = (k: number) => {
    setHold(true);
    setI((k + list.length) % list.length);
  };
  const arrow = "flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-ink";

  return (
    <div ref={root} className="mt-10 grid gap-6 md:mt-14 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <figure className="relative m-0 flex min-h-[400px] min-w-0 flex-col justify-between overflow-hidden rounded-[24px] bg-ink p-7 text-white md:rounded-[32px] md:p-12">
        <div ref={body}>
          <Stars n={r.stars} size={20} />
          <blockquote lang={r.lang} dir="auto" className="m-0 mt-7 max-w-[660px] text-[clamp(20px,2.2vw,28px)] font-medium leading-snug text-pretty">
            {r.text}
          </blockquote>
        </div>
        <figcaption className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <span className="flex items-center gap-4">
            <Avatar r={r} big />
            <span className="leading-tight">
              <span className="block text-[18px] font-semibold">{r.name}</span>
              <span className="mt-1 block text-[15px] text-white/75">{r.from}</span>
            </span>
          </span>
          <span className="flex items-center gap-2">
            <button type="button" onClick={() => choose(i - 1)} aria-label={prev} className={arrow}>
              <Arrow className="h-[18px] w-[18px] rotate-180 rtl:rotate-0" />
            </button>
            <button type="button" onClick={() => choose(i + 1)} aria-label={next} className={arrow}>
              <Arrow className="h-[18px] w-[18px] rtl:rotate-180" />
            </button>
          </span>
        </figcaption>
      </figure>

      <ul className="-mx-5 m-0 flex min-w-0 snap-x list-none gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:p-0">
        {list.map((x, k) => (
          <li key={x.name} className="min-w-0 shrink-0 snap-center lg:shrink">
            <button
              type="button"
              onClick={() => choose(k)}
              aria-current={k === i ? "true" : undefined}
              className={`flex w-[270px] cursor-pointer items-center gap-4 rounded-2xl border p-4 text-start transition-colors duration-300 lg:w-full ${k === i ? "border-violet bg-white" : "border-line bg-white/60 hover:border-violet/50"}`}
            >
              <Avatar r={x} />
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate font-semibold">{x.name}</span>
                  <Stars n={x.stars} size={13} />
                </span>
                <span lang={x.lang} dir="auto" className="mt-0.5 block truncate text-[15px] text-mute">
                  {x.text}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
