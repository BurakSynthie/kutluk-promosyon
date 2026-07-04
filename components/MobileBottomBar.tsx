"use client";

import { Car, CircleHelp, Home, Menu, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { dict, type Lang, wa } from "@/components/i18n";

export default function MobileBottomBar({
  lang,
  theme,
  onMenuOpen,
}: {
  lang: Lang;
  theme: "light" | "dark";
  onMenuOpen: () => void;
}) {
  const t = dict[lang];
  const dark = theme === "dark";

  const items = [
    { icon: <Home size={21} />, label: t.bottom[0], href: "#home" },
    { icon: <Car size={21} />, label: t.bottom[1], href: "#urunler" },
    { icon: <CircleHelp size={21} />, label: t.bottom[2], href: "#sorular" },
    { icon: <MessageCircle size={21} />, label: t.bottom[3], href: wa(lang), active: true },
  ];

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      className={`fixed bottom-0 left-0 z-50 w-full border-t px-2 pb-2 pt-2 shadow-2xl backdrop-blur-2xl lg:hidden ${
        dark
          ? "border-white/10 bg-black/88 text-white"
          : "border-black/10 bg-white/92 text-zinc-700"
      }`}
    >
      <div className="grid grid-cols-5 gap-1 text-[11px] font-black">
        {items.map((it) => (
          <motion.a
            key={it.label}
            href={it.href}
            whileTap={{ scale: 0.86, y: 3 }}
            whileHover={{ y: -2 }}
            className={`relative flex flex-col items-center gap-1 rounded-2xl px-1 py-2 transition ${
              it.active
                ? "bg-[#9cff00] text-black shadow-lg shadow-lime-300/30"
                : dark
                  ? "hover:bg-white/10"
                  : "hover:bg-black/5"
            }`}
          >
            {it.active && (
              <motion.span
                layoutId="mobileActiveGlow"
                className="absolute inset-0 rounded-2xl bg-[#9cff00]"
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
              />
            )}

            <span className="relative z-10">{it.icon}</span>
            <span className="relative z-10 leading-none">{it.label}</span>
          </motion.a>
        ))}

        <motion.button
          onClick={onMenuOpen}
          whileTap={{ scale: 0.86, y: 3, rotate: -4 }}
          whileHover={{ y: -2 }}
          className={`flex flex-col items-center gap-1 rounded-2xl px-1 py-2 transition ${
            dark ? "hover:bg-white/10" : "hover:bg-black/5"
          }`}
        >
          <Menu size={21} />
          <span className="leading-none">{t.bottom[4]}</span>
        </motion.button>
      </div>
    </motion.div>
  );
}