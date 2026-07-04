"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { dict, type Lang, wa } from "@/components/i18n";

export default function MobilePremiumCTA({
  lang = "tr",
}: {
  lang?: Lang;
}) {
  const t = dict[lang];

  return (
    <motion.a
      href={wa(lang)}
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 220, damping: 24 }}
      className="fixed bottom-[86px] left-4 right-4 z-[70] flex items-center justify-center gap-2 rounded-2xl bg-[#9cff00] px-5 py-4 text-sm font-black text-black shadow-2xl shadow-lime-300/40 md:hidden"
    >
      <MessageCircle size={19} />
      {t.heroWhatsapp}
    </motion.a>
  );
}
