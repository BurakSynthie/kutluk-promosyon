"use client";

import { motion, useMotionValue, useScroll, useSpring } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useEffect } from "react";

const whatsapp =
  "https://wa.me/905317234801?text=Merhaba%2C%20ara%C3%A7%20kokusu%20i%C3%A7in%20bilgi%20almak%20istiyorum.";

export default function PremiumInteractions() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 22,
    restDelta: 0.001,
  });

  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);
  const smoothX = useSpring(mouseX, { stiffness: 65, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 65, damping: 24 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX - 140);
      mouseY.set(e.clientY - 140);
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mouseX, mouseY]);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 top-0 z-[999] h-[3px] w-full origin-left bg-[#9cff00]"
      />

      <motion.div
        style={{ x: smoothX, y: smoothY }}
        className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-[280px] w-[280px] rounded-full bg-[#9cff00]/10 blur-3xl md:block"
      />

      <motion.div
        className="pointer-events-none fixed right-[-120px] top-[20%] z-0 h-[280px] w-[280px] rounded-full bg-[#9cff00]/10 blur-3xl"
        animate={{ y: [0, 80, 0], opacity: [0.25, 0.55, 0.25] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.a
        href={whatsapp}
        data-cursor="MESAJ"
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        whileHover={{ scale: 1.08, y: -4 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-24 right-5 z-[80] hidden items-center gap-3 rounded-full bg-[#9cff00] px-5 py-4 font-black text-black shadow-2xl shadow-lime-300/40 md:flex"
      >
        <motion.span
          animate={{ scale: [1, 1.25, 1], opacity: [0.9, 0.55, 0.9] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="absolute inset-0 rounded-full bg-[#9cff00]"
        />

        <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black text-[#9cff00]">
          <MessageCircle size={22} />
        </span>

        <span className="relative z-10">WhatsApp</span>
      </motion.a>
    </>
  );
}
