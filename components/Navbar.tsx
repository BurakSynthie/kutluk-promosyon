"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Languages, Menu, MessageCircle, Moon, Sun } from "lucide-react";
import { dict, languages, type Lang, wa } from "@/components/i18n";
import useActiveSection, {
  sectionHrefs,
  sectionIds,
  setActiveSectionInstant,
} from "@/hooks/useActiveSection";

type Props = {
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: "light" | "dark";
  setTheme: (t: "light" | "dark") => void;
  onMenuOpen: () => void;
};

export default function Navbar({
  lang,
  setLang,
  theme,
  setTheme,
  onMenuOpen,
}: Props) {
  const t = dict[lang];
  const activeId = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const dark = theme === "dark";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 45);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55 }}
      className="fixed left-0 top-0 z-50 w-full px-3 pt-3 md:px-5 md:pt-4"
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between border backdrop-blur-2xl transition-all duration-500 ${
          dark
            ? "border-white/10 bg-black/82 text-white shadow-lime-300/10"
            : "border-black/10 bg-white/90 text-black shadow-black/5"
        } ${
          scrolled
            ? "rounded-2xl px-4 py-2 shadow-2xl md:px-5 md:py-3"
            : "rounded-3xl px-4 py-3 shadow-xl md:px-5 md:py-4"
        }`}
      >
        <motion.a
          href="#home"
          onClick={() => setActiveSectionInstant("home")}
          className="group flex items-center gap-3"
          whileHover={{ scale: 1.015 }}
        >
          <div className="relative leading-none">
            <motion.span
              className="absolute -left-3 top-2 hidden h-9 w-9 rounded-full bg-[#9cff00]/35 blur-xl md:block"
              animate={{ scale: [1, 1.2, 1], opacity: [0.35, 0.65, 0.35] }}
              transition={{ duration: 3.4, repeat: Infinity }}
            />

            <p className="relative text-2xl font-black tracking-[-0.08em] md:text-3xl">
              KUTLUK
            </p>

            <p className="relative -mt-1 text-xl font-black tracking-[-0.06em] text-[#5aaa00] md:text-2xl">
              PROMOSYON
            </p>

            <p
              className={`relative mt-1 hidden text-[10px] font-black uppercase tracking-[0.18em] sm:block ${
                dark ? "text-zinc-400" : "text-zinc-500"
              }`}
            >
              {t.brandSub}
            </p>
          </div>
        </motion.a>

        <nav className="hidden items-center gap-1 text-sm font-black lg:flex">
          {t.nav.map((title: string, index: number) => {
            const active = activeId === sectionIds[index];

            return (
              <motion.a
                key={title}
                href={sectionHrefs[index]}
                onClick={() => setActiveSectionInstant(sectionIds[index])}
                className={`relative rounded-xl px-3 py-2 transition ${
                  active
                    ? "text-[#55a000]"
                    : dark
                      ? "text-zinc-300 hover:text-[#55a000]"
                      : "text-zinc-700 hover:text-[#55a000]"
                }`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                {title}

                {active && (
                  <motion.span
                    layoutId="navbar-active-line"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                    }}
                    className="absolute inset-x-3 -bottom-0.5 h-1 rounded-full bg-[#9cff00]"
                  />
                )}
              </motion.a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <div
            className={`flex items-center gap-1 rounded-2xl border p-1 ${
              dark
                ? "border-white/10 bg-white/5"
                : "border-black/10 bg-black/5"
            }`}
          >
            <Languages size={16} className="mx-1 text-[#5aaa00]" />

            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              className={`max-w-[126px] cursor-pointer rounded-xl bg-transparent px-1 py-2 text-xs font-black outline-none ${
                dark ? "text-white" : "text-black"
              }`}
            >
              {languages.map((l) => (
                <option
                  key={l.code}
                  value={l.code}
                  className="bg-white text-black"
                >
                  {l.flag} {l.label}
                </option>
              ))}
            </select>
          </div>

          <motion.button
            onClick={() => setTheme(dark ? "light" : "dark")}
            className={`rounded-2xl p-3 ${
              dark ? "bg-white text-black" : "bg-black text-[#9cff00]"
            }`}
            whileTap={{ scale: 0.9 }}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>

          <motion.a
            href={wa(lang)}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-[#67bd00] px-5 py-3 text-sm font-black text-white shadow-lg shadow-lime-300/30"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition duration-700 group-hover:translate-x-full" />
            <MessageCircle size={18} />
            {t.whatsapp}
          </motion.a>
        </div>

        <motion.button
          onClick={onMenuOpen}
          className={`rounded-2xl p-3 shadow-lg lg:hidden ${
            dark ? "bg-white text-black" : "bg-black text-[#9cff00]"
          }`}
          aria-label="Menü"
          whileTap={{ scale: 0.9, rotate: -6 }}
        >
          <Menu size={24} />
        </motion.button>
      </div>
    </motion.header>
  );
}
