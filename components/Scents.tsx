"use client";

import { motion } from "framer-motion";
import { Crown, MessageCircle, SprayCan, Waves } from "lucide-react";
import { dict, type Lang, wa } from "@/components/i18n";
import Reveal from "@/components/Reveal";

const groups = [
  ["Okyanus","Sakız","Portakal","Çilek","Limon","Bahar","Fresh","Mentol","Hanımeli","Mango","Elma","Lavanta","Vanilya","Blackberry","Latte","Çam","Kavun","Tropik Meyve","Burcu","Kiraz Çiçeği"],
  ["Bambu","Rain Forest","Jeune France","Hollywood","One Million","Areon Vanilya","Woody","Little Trees New Car","Amerikan Vanilya","Black Ice"],
  ["Tom Ford Black Orchid","Invictus","Boss","Jampol","Angel","Zafira","Issey Miyaki","Burberry Weekend","Sauvage","Blue De Channel"],
];
const emojis = ["🌊","🍬","🍊","🍓","🍋","🌸","🌿","❄️","🌼","🥭","🍏","💜","🍦","🫐","☕","🌲","🍈","🍍","✨","🌺"];
const groupIcons = [Waves, SprayCan, Crown];

export default function Scents({ lang, theme }: { lang: Lang; theme: "light" | "dark" }) {
  const t = dict[lang]; const dark = theme === "dark";
  return (
    <section id="esanslar" className={`kp-section px-4 md:px-5 ${dark?"bg-white/[0.03]":"bg-[#f6faef]"}`}>
      <div className="kp-container">
        <Reveal><div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="kp-eyebrow bg-white text-[#5aaa00] shadow-sm">{t.scentsLabel}</p><h2 className="kp-title max-w-4xl">{t.scentsTitle}</h2><p className="kp-subtitle">{t.scentsText}</p></div><a href={wa(lang,"waScents")} className="kp-btn kp-btn-dark kp-shine"><MessageCircle size={19}/>{t.askQuestion}</a></div></Reveal>
        <div className="grid gap-5 lg:grid-cols-3">{groups.map((items,gi)=>{const Icon=groupIcons[gi];return <Reveal key={gi} delay={gi*.06}><motion.article whileHover={{y:-10,scale:1.01}} className={`group relative overflow-hidden rounded-[2.2rem] border shadow-xl ${dark?"border-white/10 bg-white/[0.06] text-white shadow-black/20":"border-black/10 bg-white text-black shadow-black/5"}`}><motion.div animate={{scale:[1,1.2,1],opacity:[.28,.5,.28]}} transition={{duration:4.5+gi,repeat:Infinity,ease:"easeInOut"}} className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#9cff00]/25 blur-3xl"/><div className={`relative p-6 ${gi===2?"bg-black text-white":"bg-[linear-gradient(135deg,#efffde,#ffffff)] text-black"}`}><div className="flex items-center justify-between gap-5"><div><p className={`text-sm font-black uppercase tracking-widest ${gi===2?"text-[#9cff00]":"text-[#5aaa00]"}`}>{items.length} {t.scentVariety}</p><h3 className="mt-2 text-3xl font-black tracking-[-0.04em]">{t.scentGroups[gi]}</h3></div><motion.div whileHover={{rotate:8,scale:1.08}} className={`flex h-16 w-16 items-center justify-center rounded-3xl shadow-sm ${gi===2?"bg-[#9cff00] text-black":"bg-white text-[#6fc000]"}`}><Icon size={30}/></motion.div></div><p className={`mt-3 text-sm font-bold leading-6 ${gi===2?"text-zinc-300":"text-zinc-600"}`}>{t.scentSub[gi]}</p></div><div className="relative grid grid-cols-2 gap-2 p-5">{items.map((item,index)=><motion.div key={item} initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.25,delay:(index%8)*.025}} whileHover={{scale:1.04,y:-2}} className={`rounded-2xl px-3 py-2 text-sm font-black ${dark?"bg-black/30":"bg-[#f6faef]"}`}><span className="mr-1">{emojis[index%emojis.length]}</span>{item}</motion.div>)}</div><div className="px-5 pb-5"><a href={wa(lang,"waScents")} className={`flex items-center justify-center gap-2 rounded-2xl px-5 py-4 font-black transition hover:scale-[1.02] ${gi===2?"bg-[#9cff00] text-black":"bg-black text-[#9cff00]"}`}><MessageCircle size={18}/>{t.scentInfoButton}</a></div></motion.article></Reveal>})}</div>
      </div>
    </section>
  );
}
