"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setShow(false), 950);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0, filter: "blur(10px)" }} transition={{ duration: 0.45 }} className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#fbfcf7]">
          <div className="relative text-center">
            <motion.div initial={{ scale: 0.88, opacity: 0, y: 18 }} animate={{ scale: 1, opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: "easeOut" }}>
              <p className="text-4xl font-black tracking-[-0.08em] text-black md:text-6xl">KUTLUK</p>
              <p className="-mt-2 text-3xl font-black tracking-[-0.06em] text-[#5aaa00] md:text-5xl">PROMOSYON</p>
              <p className="mt-4 text-xs font-black uppercase tracking-[0.28em] text-zinc-500">Logo Baskılı Araç Kokusu Üreticisi</p>
            </motion.div>
            <div className="mx-auto mt-7 h-1.5 w-56 overflow-hidden rounded-full bg-black/10">
              <motion.div initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 0.8, ease: "easeInOut" }} className="h-full rounded-full bg-[#9cff00]" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
