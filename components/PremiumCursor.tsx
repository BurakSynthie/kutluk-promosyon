"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function PremiumCursor() {
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState("");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const smoothX = useSpring(x, { stiffness: 260, damping: 28 });
  const smoothY = useSpring(y, { stiffness: 260, damping: 28 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX - 18);
      y.set(e.clientY - 18);
    };

    const enter = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      setActive(true);
      setLabel(target.dataset.cursor || "");
    };

    const leave = () => {
      setActive(false);
      setLabel("");
    };

    const selectors =
      "a, button, [data-cursor], .kp-btn, iframe, select, input, textarea";

    const bind = () => {
      document.querySelectorAll<HTMLElement>(selectors).forEach((el) => {
        el.addEventListener("mouseenter", enter);
        el.addEventListener("mouseleave", leave);
      });
    };

    bind();
    window.addEventListener("mousemove", move);

    const observer = new MutationObserver(bind);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", move);
      observer.disconnect();
      document.querySelectorAll<HTMLElement>(selectors).forEach((el) => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      });
    };
  }, [x, y]);

  return (
    <motion.div
      style={{ x: smoothX, y: smoothY }}
      className="pointer-events-none fixed left-0 top-0 z-[9998] hidden md:block"
    >
      <motion.div
        animate={{
          width: active ? 92 : 36,
          height: active ? 36 : 36,
          backgroundColor: active ? "rgba(156,255,0,0.92)" : "rgba(156,255,0,0.22)",
          borderColor: active ? "rgba(156,255,0,0.92)" : "rgba(156,255,0,0.55)",
        }}
        transition={{ type: "spring", stiffness: 380, damping: 26 }}
        className="flex items-center justify-center rounded-full border text-[11px] font-black text-black shadow-2xl shadow-lime-300/20 backdrop-blur"
      >
        {active && label ? label : ""}
      </motion.div>
    </motion.div>
  );
}
