"use client";

import { useState } from "react";
import { Pin } from "./icons";

/** Google's map loads only after a click: until then nothing is requested from Google. */
export default function MapBox({ src, open, note }: { src: string; open: string; note: string }) {
  const [on, setOn] = useState(false);
  if (on) return <iframe src={src} title="Google Maps, Kutluk Promosyon" className="absolute inset-0 h-full w-full border-0" referrerPolicy="no-referrer-when-downgrade" />;
  return (
    <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 flex w-full cursor-pointer flex-col items-center justify-center gap-3 text-white">
      {/* streets around the workshop, drawn in a few lines */}
      <svg className="absolute inset-0 h-full w-full text-white/10 transition-colors duration-500 group-hover:text-white/20" viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" aria-hidden="true">
        <path strokeWidth="13" d="M-20 262 C120 236 190 196 300 170 S470 96 640 60" />
        <path strokeWidth="6" d="M120 -20 C150 80 210 150 252 360 M372 -20 C392 90 400 180 470 360 M-20 96 C90 110 180 92 300 60 S480 10 640 -20 M-20 330 C140 300 330 288 640 210" />
        <path strokeWidth="3" d="M30 -20 L70 360 M200 -20 L230 120 M286 178 L330 360 M330 160 L300 -20 M440 120 L540 360 M480 88 L450 -20 M560 70 L640 300 M-20 180 L160 210 M-20 30 L110 40 M390 250 L640 160" />
      </svg>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-violet transition-transform duration-500 group-hover:-translate-y-1">
        <Pin className="h-6 w-6" />
      </span>
      <span className="relative text-[17px] font-semibold">{open}</span>
      <span className="relative text-[14px] text-white/70">{note}</span>
    </button>
  );
}
