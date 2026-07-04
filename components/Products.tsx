"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, PackageCheck, Sparkles, RotateCcw } from "lucide-react";
import { dict, type Lang, wa } from "@/components/i18n";
import { IconBubble } from "@/components/BrandVisuals";
import Reveal from "@/components/Reveal";

const prices = { tek: ["2.500 TL", "2.700 TL", "2.900 TL"], sel: ["3.500 TL", "3.700 TL", "3.800 TL"] };
const productImages = {
  tek: { front: "/products/tek-kat-hero.png", back: "/products/tek-kat-back.png" },
  sel: { front: "/products/seluloz-hero.png", back: "/products/seluloz-back.png" },
};

export default function Products({ lang, theme }: { lang: Lang; theme: "light" | "dark" }) {
  const t = dict[lang]; const dark = theme === "dark";
  return (
    <section id="urunler" className="kp-section px-4 md:px-5">
      <div className="kp-container">
        <Reveal><div className="mb-12"><p className="kp-eyebrow">{t.nav[1]}</p><h2 className="kp-title max-w-4xl">{t.productsTitle}</h2><p className="kp-subtitle">{t.productsText}</p></div></Reveal>
        <div className="grid gap-6 lg:grid-cols-2">
          <ProductCard type="tek" title={t.tek} desc={t.tekDesc} day={t.day3} icon={<PackageCheck />} prices={prices.tek} labels={[t.standard,t.perfume,t.vip]} cta={wa(lang,"waTek")} dark={dark} t={t}/>
          <ProductCard type="sel" title={t.sel} desc={t.selDesc} day={t.day6} icon={<Sparkles />} prices={prices.sel} labels={[t.standard,t.perfume,t.vip]} cta={wa(lang,"waSel")} dark={dark} premium t={t}/>
        </div>
        <Reveal delay={0.08}>
          <div id="fiyatlar" className={`mt-7 rounded-[2rem] border p-5 shadow-xl md:p-7 ${dark?"border-white/10 bg-white/[0.06] text-white":"border-black/10 bg-white text-black"}`}>
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div><h3 className="text-3xl font-black tracking-[-0.04em]">{t.priceTitle}</h3><p className={`mt-2 max-w-3xl text-sm font-semibold leading-7 ${dark?"text-zinc-300":"text-zinc-600"}`}>{t.priceNote}</p></div>
              <a href={wa(lang)} className="kp-btn kp-btn-primary kp-shine"><MessageCircle size={18}/>{t.cta}</a>
            </div>
            <div className="mt-6 grid gap-3 md:grid-cols-3">{t.extras.map((x:string,i:number)=><motion.div key={x} whileHover={{y:-6,scale:1.02}} className={`rounded-3xl border p-5 font-black ${dark?"border-white/10 bg-black/30":"border-black/5 bg-[#f6faef]"}`}><p>{x}</p><p className="mt-2 text-2xl text-[#5aaa00]">{["+200 TL","+75 TL","+900 TL"][i]}</p></motion.div>)}</div>
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <div className={`mt-7 overflow-hidden rounded-[2rem] border shadow-xl ${dark?"border-white/10 bg-white/[0.06] text-white":"border-black/10 bg-white text-black"}`}>
            <div className="grid grid-cols-3 bg-[#9cff00] p-4 text-sm font-black text-black md:p-5"><p>{t.compareHeader}</p><p>{t.tek}</p><p>{t.sel}</p></div>
            {t.compare.map((row:string[],index:number)=><motion.div key={row[0]} initial={{opacity:0,x:-12}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:.3,delay:index*.03}} className={`grid grid-cols-3 gap-2 border-t p-4 text-sm font-bold md:p-5 ${dark?"border-white/10 text-zinc-300":"border-black/10 text-zinc-700"}`}><p className="font-black">{row[0]}</p><p>{row[1]}</p><p>{row[2]}</p></motion.div>)}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ProductCard({ type,title,desc,day,icon,prices,labels,cta,dark,premium=false,t }: any) {
  const images = productImages[type as "tek" | "sel"];
  return (
    <Reveal>
      <motion.article whileHover={{y:-12,scale:1.012}} className={`group relative overflow-hidden rounded-[2.4rem] border p-6 shadow-xl ${premium?"border-lime-300/40 bg-black text-white shadow-lime-300/10":dark?"border-white/10 bg-white/[0.06] text-white":"border-black/10 bg-white text-black shadow-black/5"}`}>
        <motion.div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#9cff00]/20 blur-3xl" animate={{scale:[1,1.18,1],opacity:[.45,.75,.45]}} transition={{duration:4,repeat:Infinity,ease:"easeInOut"}}/>
        <div className="relative grid gap-6 md:grid-cols-[0.82fr_1.18fr]">
          <motion.a href={cta} whileHover={{rotate:premium?-4:4,scale:1.06,y:-8}} transition={{type:"spring",stiffness:180,damping:16}} className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-[2rem]">
            <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_50%_35%,rgba(156,255,0,0.25),transparent_46%)]"/>
            <motion.div animate={{y:[0,-6,0],rotate:premium?[-1,1,-1]:[1,-1,1]}} transition={{duration:5.5,repeat:Infinity,ease:"easeInOut"}} className="relative z-10">
              <Image src={images.front} alt={`${title} front`} width={270} height={420} className="relative z-20 select-none drop-shadow-[0_35px_50px_rgba(0,0,0,.35)] transition duration-500 group-hover:opacity-0"/>
              <Image src={images.back} alt={`${title} back`} width={270} height={420} className="absolute left-0 top-0 z-10 select-none opacity-0 drop-shadow-[0_35px_50px_rgba(0,0,0,.35)] transition duration-500 group-hover:opacity-100"/>
            </motion.div>
            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-black/80 px-3 py-2 text-xs font-black text-[#9cff00] backdrop-blur"><RotateCcw size={14}/>{t.hoverHint}</div>
            <div className="absolute bottom-4 rounded-full bg-black px-4 py-2 text-xs font-black text-[#9cff00] opacity-0 transition group-hover:opacity-100">{t.backHint}</div>
          </motion.a>
          <div>
            <IconBubble>{icon}</IconBubble><h3 className="mt-5 text-4xl font-black tracking-[-0.05em]">{title}</h3>
            <p className={`mt-3 font-semibold leading-7 ${premium||dark?"text-zinc-300":"text-zinc-600"}`}>{desc}</p>
            <motion.div whileHover={{scale:1.04}} className="mt-5 inline-flex rounded-full bg-[#9cff00] px-4 py-2 text-sm font-black text-black">{day}</motion.div>
            <div className="mt-6 grid gap-3">{labels.map((label:string,i:number)=><motion.div key={label} initial={{opacity:0,x:18}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:.3,delay:i*.07}} whileHover={{x:5}} className={`flex items-center justify-between rounded-3xl border p-4 transition ${premium||dark?"border-white/10 bg-white/8":"border-black/5 bg-[#f6faef]"}`}><span className="flex items-center gap-2 font-black"><CheckCircle2 size={17} className="text-[#67bd00]"/>{label}</span><span className="text-2xl font-black text-[#5aaa00]">{prices[i]}</span></motion.div>)}</div>
            <motion.a href={cta} whileHover={{scale:1.025}} whileTap={{scale:.97}} className={`kp-btn kp-shine mt-6 w-full ${premium?"kp-btn-primary":"kp-btn-dark"}`}><MessageCircle size={18}/>{t.whatsapp}</motion.a>
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}
