"use client";

import { motion } from "framer-motion";
import { dict, type Lang } from "@/components/i18n";
import useActiveSection, {
  sectionHrefs,
  sectionIds,
  setActiveSectionInstant,
} from "@/hooks/useActiveSection";

export default function SectionNavigator({
  lang = "tr",
  theme = "light",
}: {
  lang?: Lang;
  theme?: "light" | "dark";
}) {
  const t = dict[lang];
  const activeId = useActiveSection();
  const dark = theme === "dark";

  return (
    <div className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <div
        className={`relative overflow-hidden rounded-[2rem] border p-2 shadow-2xl backdrop-blur-2xl ${
          dark
            ? "border-white/10 bg-black/45"
            : "border-black/10 bg-white/55"
        }`}
      >
        <div className="absolute inset-0 bg-[#9cff00]/5 blur-2xl" />

        <div className="relative grid gap-1">
          {t.nav.map((label: string, index: number) => {
            const active = activeId === sectionIds[index];

            return (
              <motion.a
                key={label}
                href={sectionHrefs[index]}
                onClick={() => setActiveSectionInstant(sectionIds[index])}
                whileHover={{ x: -3 }}
                whileTap={{ scale: 0.96 }}
                className="relative block"
              >
                <motion.div
                  animate={{
                    opacity: active ? 1 : 0.68,
                    filter: active ? "blur(0px)" : "blur(0.35px)",
                    scale: active ? 1 : 0.94,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 26,
                  }}
                  className={`relative min-w-[128px] rounded-2xl px-4 py-3 text-right text-xs font-black transition ${
                    active
                      ? "text-black"
                      : dark
                        ? "text-zinc-300"
                        : "text-zinc-700"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="section-nav-active-frame"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-2xl border border-[#9cff00] bg-[#9cff00] shadow-xl shadow-lime-300/25"
                    />
                  )}

                  <span className={active ? "text-[14px]" : "text-[12px]"}>
                    {label}
                  </span>
                </motion.div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
