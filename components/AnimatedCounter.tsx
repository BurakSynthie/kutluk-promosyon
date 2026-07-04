"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export default function AnimatedCounter({
  end,
  suffix = "",
  final,
  duration = 900,
}: {
  end: number;
  suffix?: string;
  final?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = Math.max(20, Math.round(duration / 16));
    const timer = window.setInterval(() => {
      frame++;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(end * eased));
      if (progress === 1) {
        setDone(true);
        window.clearInterval(timer);
      }
    }, 16);
    return () => window.clearInterval(timer);
  }, [inView, end, duration]);

  return <span ref={ref}>{done && final ? final : `${value.toLocaleString("tr-TR")}${suffix}`}</span>;
}
