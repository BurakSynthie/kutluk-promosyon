"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export default function SiteEffects({ theme }: { theme: "light" | "dark" }) {
  const dark = theme === "dark";

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 45, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 45, damping: 22 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX - 220);
      mouseY.set(e.clientY - 220);
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mouseX, mouseY]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className={
          dark
            ? "absolute inset-0 bg-[#070907]"
            : "absolute inset-0 bg-[#fbfcf7]"
        }
      />

      <div
        className={`absolute inset-0 ${
          dark ? "opacity-[0.07]" : "opacity-[0.04]"
        } [background-image:linear-gradient(#111_1px,transparent_1px),linear-gradient(90deg,#111_1px,transparent_1px)] [background-size:34px_34px]`}
      />

      <div
        className={`absolute inset-0 ${
          dark ? "opacity-[0.08]" : "opacity-[0.045]"
        } [background-image:radial-gradient(#111_1px,transparent_1px)] [background-size:18px_18px]`}
      />

      <motion.div
        style={{ x: smoothX, y: smoothY }}
        className="absolute h-[440px] w-[440px] rounded-full bg-[#9cff00]/12 blur-3xl"
      />

      <motion.div
        className="absolute -right-24 top-28 h-96 w-96 rounded-full bg-[#9cff00]/16 blur-3xl"
        animate={{
          x: [0, -36, 0],
          y: [0, 28, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute -left-24 top-[55%] h-80 w-80 rounded-full bg-[#9cff00]/10 blur-3xl"
        animate={{
          x: [0, 24, 0],
          y: [0, -22, 0],
          scale: [1, 1.12, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute left-[35%] top-[18%] h-44 w-44 rounded-full bg-white/30 blur-3xl"
        animate={{
          opacity: dark ? [0.02, 0.06, 0.02] : [0.12, 0.24, 0.12],
          scale: [1, 1.18, 1],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(255,255,255,0.18)_48%,transparent_100%)] opacity-40" />

      <div
        className={`absolute inset-0 ${
          dark ? "opacity-[0.055]" : "opacity-[0.035]"
        }`}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='.45'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}