"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function ProductHeroVisual({ theme }: { theme: "light" | "dark" }) {
  const dark = theme === "dark";
  return (
    <div className="relative mx-auto flex h-[420px] w-full max-w-sm items-center justify-center md:h-[520px]">
      <motion.div className={`absolute inset-x-8 bottom-8 h-12 rounded-full blur-2xl ${dark ? "bg-lime-300/20" : "bg-black/15"}`} animate={{ scale: [1, 1.14, 1], opacity: [0.65, 0.95, 0.65] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="absolute right-2 top-12 h-72 w-72 rounded-full bg-[#9cff00]/25 blur-3xl" animate={{ scale: [1, 1.16, 1], x: [0, -16, 0], y: [0, 14, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }} />
      <div className={`absolute left-1/2 top-0 h-44 w-[2px] -translate-x-1/2 ${dark ? "bg-lime-100/60" : "bg-black/70"}`} />
      <motion.svg viewBox="0 0 320 430" className="relative z-10 h-[390px] w-[290px] drop-shadow-2xl md:h-[455px] md:w-[335px]" aria-label="Selüloz araç kokusu" animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }} transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}>
        <defs>
          <linearGradient id="front14" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#111"/><stop offset="1" stopColor="#030303"/></linearGradient>
          <linearGradient id="lime14" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#ccff62"/><stop offset="1" stopColor="#60ba00"/></linearGradient>
          <filter id="glow14" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <path d="M171 25 C229 34 278 78 288 141 L301 280 C311 362 251 417 167 412 C86 408 31 353 42 274 L58 137 C66 70 111 16 171 25Z" fill="#dfe6dc" opacity=".62" />
        <path d="M160 18 C221 18 272 62 284 126 L307 264 C322 351 263 414 175 420 C87 426 23 365 34 278 L52 132 C61 64 103 18 160 18Z" fill="url(#front14)" />
        <path d="M160 18 C221 18 272 62 284 126 L307 264 C322 351 263 414 175 420 C87 426 23 365 34 278 L52 132 C61 64 103 18 160 18Z" fill="none" stroke="#9cff00" strokeWidth="3" opacity=".6" />
        <circle cx="162" cy="58" r="19" fill="#050505" stroke="#9cff00" strokeWidth="4" />
        <rect x="62" y="96" width="218" height="202" rx="34" fill="#101010" stroke="#fff" strokeOpacity=".08" />
        <circle cx="171" cy="157" r="54" fill="url(#lime14)" opacity=".98" filter="url(#glow14)" />
        <text x="171" y="173" textAnchor="middle" fontSize="50" fontWeight="900" fill="#050505">KP</text>
        <text x="171" y="238" textAnchor="middle" fontSize="27" fontWeight="900" fill="#fff">YOUR LOGO</text>
        <text x="171" y="265" textAnchor="middle" fontSize="13" fontWeight="800" fill="#9cff00" letterSpacing="4">SELULOZ</text>
        <text x="171" y="335" textAnchor="middle" fontSize="31" fontWeight="900" fill="#fff">KUTLUK</text>
        <text x="171" y="359" textAnchor="middle" fontSize="12" fontWeight="900" fill="#9cff00" letterSpacing="6">PROMOSYON</text>
      </motion.svg>
    </div>
  );
}

export function MiniProduct({ label, premium = false }: { label: string; premium?: boolean }) {
  return (
    <motion.div whileHover={{ y: -8, rotate: -1.5, scale: 1.02 }} className={`relative overflow-hidden rounded-[2rem] border p-5 shadow-xl transition ${premium ? "border-lime-300/50 bg-black text-white shadow-lime-300/10" : "border-black/10 bg-white text-black shadow-black/5"}`}>
      <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#9cff00]/25 blur-2xl" />
      <div className="relative mx-auto mb-4 flex h-40 w-28 items-center justify-center rounded-[1.6rem] bg-[#0b0b0b] text-white shadow-2xl ring-2 ring-lime-300/40">
        <div className="absolute top-3 h-4 w-4 rounded-full border border-[#9cff00]" />
        <span className="text-4xl font-black text-[#9cff00]">KP</span>
      </div>
      <p className="relative text-xl font-black tracking-[-0.03em]">{label}</p>
    </motion.div>
  );
}

export function IconBubble({ children }: { children: ReactNode }) {
  return <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#9cff00] text-black shadow-lg shadow-lime-300/30">{children}</div>;
}
