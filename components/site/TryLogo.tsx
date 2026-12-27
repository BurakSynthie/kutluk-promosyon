"use client";

import { useRef } from "react";
import { track } from "./track";
import { flick } from "./Tag";
import { loadLogo, LOGO_TYPES, useTag } from "./tag-store";
import { scrollToId } from "./scroll";

/** Upload straight from the hero: the visitor's logo lands on the hanging tag. */
export default function TryLogo({ label, edit }: { label: string; edit: string }) {
  const { own, busy } = useTag();
  const input = useRef<HTMLInputElement>(null);
  return (
    <div data-now className="absolute inset-x-0 bottom-[4%] z-10 flex justify-center">
      <input
        ref={input}
        type="file"
        accept={LOGO_TYPES}
        aria-label={label}
        className="hidden"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (f && (await loadLogo(f))) {
            flick(60);
            track("logo_upload", { place: "hero" });
          }
        }}
      />
      <button
        type="button"
        onClick={() => (own ? scrollToId("onizleme") : input.current?.click())}
        className="group flex h-12 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full bg-white ps-2 pe-5 text-[15px] font-semibold text-ink shadow-[0_18px_40px_-10px_rgba(0,0,0,.55)] transition-transform duration-500 ease-out-expo hover:-translate-y-0.5 active:scale-[.97]"
      >
        <span className={`flex h-8 w-8 items-center justify-center rounded-full bg-violet text-white ${busy ? "animate-pulse" : ""}`}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`transition-transform duration-500 ${own ? "rotate-180" : "group-hover:-translate-y-0.5"}`}>
            <path d="M12 19V5 M6 11l6-6 6 6" />
          </svg>
        </span>
        {own ? edit : label}
      </button>
    </div>
  );
}
