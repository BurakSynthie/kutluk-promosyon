"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function Reveal({
  children,
  delay = 0,
  variant = "up",
}: {
  children: ReactNode;
  delay?: number;
  variant?: "up" | "left" | "right" | "zoom";
}) {
  const variants = {
    up: { opacity: 0, y: 24, filter: "blur(10px)", scale: 1 },
    left: { opacity: 0, x: -28, filter: "blur(10px)", scale: 1 },
    right: { opacity: 0, x: 28, filter: "blur(10px)", scale: 1 },
    zoom: { opacity: 0, y: 12, filter: "blur(10px)", scale: 0.96 },
  };

  return (
    <motion.div
      initial={variants[variant]}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)", scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
