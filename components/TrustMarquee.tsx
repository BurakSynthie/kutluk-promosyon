"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { dict, type Lang } from "@/components/i18n";

export default function TrustMarquee({ lang = "tr", theme = "light" }: { lang?: Lang; theme?: "light" | "dark" }) {
  const t = dict[lang]; const dark = theme === "dark";
  return (
    <section className="px-4 pb-10 md:px-5">
      <div className="kp-container">
        <div className={`overflow-hidden rounded-[2rem] border p-5 shadow-xl backdrop-blur ${dark?"border-white/10 bg-white/[0.08] text-white":"border-black/10 bg-white/80 text-black"}`}>
          <div className={`mb-4 flex items-center justify-center gap-2 text-sm font-black ${dark?"text-zinc-300":"text-zinc-600"}`}>
            <Star size={18} className="fill-[#9cff00] text-[#65b800]" />{t.trustText}
          </div>
          <div className="relative overflow-hidden">
            <motion.div animate={{x:["0%","-50%"]}} transition={{duration:22,repeat:Infinity,ease:"linear"}} className="flex w-max gap-3">
              {[...t.trustItems, ...t.trustItems].map((item:string,index:number)=><div key={`${item}-${index}`} className={dark?"rounded-full border border-white/10 bg-white/[0.08] px-5 py-3 text-sm font-black text-white":"rounded-full border border-black/10 bg-[#f6faef] px-5 py-3 text-sm font-black text-black"}>{item}</div>)}
            </motion.div>
            <div className={`pointer-events-none absolute inset-y-0 left-0 w-20 ${dark?"bg-gradient-to-r from-[#070907] to-transparent":"bg-gradient-to-r from-white to-transparent"}`}/>
            <div className={`pointer-events-none absolute inset-y-0 right-0 w-20 ${dark?"bg-gradient-to-l from-[#070907] to-transparent":"bg-gradient-to-l from-white to-transparent"}`}/>
          </div>
        </div>
      </div>
    </section>
  );
}
