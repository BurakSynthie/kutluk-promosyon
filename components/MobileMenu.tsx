"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Car,
  CircleHelp,
  Factory,
  Home,
  Languages,
  MessageCircle,
  Moon,
  PackageCheck,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { dict, languages, type Lang, wa } from "@/components/i18n";

type Props = {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: "light" | "dark";
  setTheme: (t: "light" | "dark") => void;
};

const hrefs = [
  "#home",
  "#urunler",
  "#fiyatlar",
  "#esanslar",
  "#uretim",
  "#sorular",
  "#iletisim",
];

const icons = [
  Home,
  Car,
  PackageCheck,
  Sparkles,
  Factory,
  CircleHelp,
  MessageCircle,
];

export default function MobileMenu({
  open,
  onClose,
  lang,
  setLang,
  theme,
  setTheme,
}: Props) {
  const t = dict[lang];
  const dark = theme === "dark";

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            aria-label="Menüyü kapat"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/55 backdrop-blur-md"
          />

          <motion.div
            initial={{ y: "110%", opacity: 0.5, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: "110%", opacity: 0.5, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className={`fixed inset-x-3 bottom-3 z-[80] max-h-[86vh] overflow-y-auto rounded-[2rem] border p-4 shadow-2xl ${
              dark
                ? "border-white/10 bg-[#0b0d0b] text-white"
                : "border-black/10 bg-white text-black"
            }`}
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-2xl font-black tracking-[-0.05em]">
                  KUTLUK <span className="text-[#5aaa00]">PROMOSYON</span>
                </p>
                <p className="text-sm font-bold text-zinc-500">
                  {t.menuTitle}
                </p>
              </div>

              <motion.button
                onClick={onClose}
                whileTap={{ scale: 0.9, rotate: 8 }}
                className={`rounded-2xl p-3 ${
                  dark ? "bg-white/10" : "bg-black/5"
                }`}
              >
                <X />
              </motion.button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {t.nav.map((n, i) => {
                const Icon = icons[i] || Home;

                return (
                  <motion.a
                    key={n}
                    onClick={onClose}
                    href={hrefs[i]}
                    whileTap={{ scale: 0.96 }}
                    className={`group rounded-2xl p-4 text-sm font-black transition ${
                      dark
                        ? "bg-white/7 hover:bg-white/10"
                        : "bg-[#f6faef] hover:bg-lime-100"
                    }`}
                  >
                    <Icon
                      size={20}
                      className="mb-2 text-[#5aaa00] transition group-hover:scale-110"
                    />
                    {n}
                  </motion.a>
                );
              })}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div
                className={`flex items-center gap-2 rounded-2xl p-3 ${
                  dark ? "bg-white/7" : "bg-[#f6faef]"
                }`}
              >
                <Languages size={18} className="text-[#5aaa00]" />
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value as Lang)}
                  className={`w-full bg-transparent text-sm font-black outline-none ${
                    dark ? "text-white" : "text-black"
                  }`}
                >
                  {languages.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.flag} {l.label}
                    </option>
                  ))}
                </select>
              </div>

              <motion.button
                onClick={() => setTheme(dark ? "light" : "dark")}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center justify-center gap-2 rounded-2xl p-3 text-sm font-black ${
                  dark ? "bg-white text-black" : "bg-black text-[#9cff00]"
                }`}
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
                {dark ? t.themeLight : t.themeDark}
              </motion.button>
            </div>

            <motion.a
              href={wa(lang)}
              whileTap={{ scale: 0.97 }}
              className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-[#9cff00] p-4 font-black text-black shadow-lg shadow-lime-300/30"
            >
              <MessageCircle size={20} />
              {t.whatsapp}
            </motion.a>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}