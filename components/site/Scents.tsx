"use client";

import { useEffect, useRef, useState } from "react";
import { dict, wa, type Lang } from "@/components/i18n";
import { scents } from "./ui";
import { gsap } from "./motion";
import { Arrow } from "./icons";
import Head from "./Head";

export default function Scents({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const [g, setG] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!list.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(list.current.children, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: "expo.out", stagger: 0.025 });
  }, [g]);

  return (
    <section id="esanslar" data-curtain className="bg-ink text-white">
      <div className="wrap py-28 md:py-40">
        <Head dark eyebrow={t.scentsLabel} title={t.scentsTitle} text={t.scentsText} className="mb-16" />

        <div role="tablist" aria-label={t.scentsTitle} className="grid border-y border-ink-line md:grid-cols-3">
          {t.scentGroups.map((name: string, i: number) => (
            <button
              key={name}
              role="tab"
              id={`scent-tab-${i}`}
              aria-selected={g === i}
              aria-controls="scent-panel"
              type="button"
              onClick={() => setG(i)}
              className={`group relative flex flex-col items-center gap-2 border-ink-line px-4 py-8 text-center [&:not(:last-child)]:border-b md:[&:not(:last-child)]:border-b-0 md:[&:not(:last-child)]:border-e`}
            >
              <span className="block">
                <span className={`display block text-[clamp(40px,4vw,64px)] transition-colors duration-500 ${g === i ? "text-white" : "text-white/30 group-hover:text-white/60"}`}>{name}</span>
                <span className={`mt-2 block text-sm transition-colors duration-500 ${g === i ? "text-mute-dark" : "text-white/25"}`}>{t.scentSub[i]}</span>
              </span>
              <span className={`label shrink-0 ${g === i ? "text-violet-hi" : "text-white/30"}`}>
                {scents[i].length} {t.scentVariety}
              </span>
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 -bottom-px h-[2px] origin-left bg-violet-hi transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${g === i ? "scale-x-100" : "scale-x-0"}`}
              />
            </button>
          ))}
        </div>

        <div id="scent-panel" role="tabpanel" aria-labelledby={`scent-tab-${g}`} className="pt-10">
          <ul ref={list} className="grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-5">
            {scents[g].map((s, i) => (
              <li key={g + s} className="flex items-baseline gap-3 border-b border-ink-line py-4 text-[17px]">
                <span className="label w-6 shrink-0 text-[10px] text-white/30">{String(i + 1).padStart(2, "0")}</span>
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-12 flex justify-center">
            <a data-magnetic href={wa(lang, "waScents")} className="btn btn-white">
              {t.scentInfoButton}
              <Arrow className="arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
