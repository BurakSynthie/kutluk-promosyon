"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop({ theme }: { theme: "light" | "dark" }) {
 const [show,setShow]=useState(false); const dark=theme==="dark";
 useEffect(()=>{const on=()=>setShow(window.scrollY>450); window.addEventListener("scroll",on); on(); return()=>window.removeEventListener("scroll",on)},[]);
 return <AnimatePresence>{show&&<motion.button initial={{opacity:0,y:20,scale:.8}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:20,scale:.8}} whileHover={{y:-4,scale:1.08}} whileTap={{scale:.92}} onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} className={`fixed bottom-24 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full shadow-2xl ring-1 lg:bottom-8 ${dark?"bg-white text-black ring-white/10":"bg-black text-[#9cff00] ring-lime-300/20"}`} aria-label="Yukarı çık"><ArrowUp size={22}/></motion.button>}</AnimatePresence>
}
