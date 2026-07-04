"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import { dict, type Lang, wa } from "@/components/i18n";
import Reveal from "@/components/Reveal";

export default function Questions({ lang, theme }: { lang: Lang; theme: "light" | "dark" }) {
  const t = dict[lang]; const dark = theme === "dark"; const [open,setOpen]=useState<number|null>(0);
  return (
    <section id="sorular" className={`kp-section px-4 md:px-5 ${dark?"bg-black text-white":"bg-[#071007] text-white"}`}>
      <div className="kp-container">
        <Reveal><div className="mb-12 max-w-3xl"><p className="kp-eyebrow bg-[#9cff00] text-black">{t.questionsEyebrow}</p><h2 className="mt-5 text-4xl font-black tracking-[-0.05em] md:text-6xl">{t.questionsTitle}</h2><p className="mt-4 text-base font-semibold leading-8 text-zinc-300 md:text-lg">{t.questionsText}</p></div></Reveal>
        <div className="grid gap-4 lg:grid-cols-2">{t.questions.map(([q,a]:string[],index:number)=><Reveal key={q} delay={(index%6)*.025}><motion.div whileHover={{y:-3}} className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] transition hover:border-[#9cff00]/40 hover:bg-white/[0.09]"><button onClick={()=>setOpen(open===index?null:index)} className="flex w-full items-center justify-between gap-5 p-5 text-left font-black md:p-6"><span className="flex items-center gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-[#9cff00]/15 text-[#9cff00]"><HelpCircle size={18}/></span>{q}</span><ChevronDown className={`shrink-0 transition ${open===index?"rotate-180 text-[#9cff00]":"text-zinc-400"}`}/></button><AnimatePresence initial={false}>{open===index&&<motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.25}} className="overflow-hidden"><p className="px-5 pb-5 text-sm font-semibold leading-7 text-zinc-300 md:px-6 md:pb-6">{a}</p></motion.div>}</AnimatePresence></motion.div></Reveal>)}</div>
        <Reveal><div className="mt-8 rounded-[2rem] bg-white p-6 text-center text-black shadow-xl shadow-lime-400/10 md:p-8"><p className="text-2xl font-black tracking-[-0.03em]">{t.missingQuestion}</p><p className="mx-auto mt-2 max-w-2xl font-semibold leading-7 text-zinc-600">{t.contactText}</p><a href={wa(lang,"waQuestion")} className="kp-btn kp-btn-primary kp-shine mt-5"><MessageCircle size={18}/>{t.askQuestion}</a></div></Reveal>
      </div>
    </section>
  );
}
