"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { MessageCircle, PackageCheck, Sparkles } from "lucide-react";
import { dict, type Lang, wa } from "@/components/i18n";

export default function ScrollStory({
  lang = "tr",
  theme = "light",
}: {
  lang?: Lang;
  theme?: "light" | "dark";
}) {
  const t = dict[lang];
  const dark = theme === "dark";
  const { scrollYProgress } = useScroll();

  const rotate = useTransform(scrollYProgress, [0.08, 0.28], [-10, 8]);
  const y = useTransform(scrollYProgress, [0.08, 0.28], [35, -25]);
  const scale = useTransform(scrollYProgress, [0.08, 0.28], [0.92, 1.06]);

  return (
    <section className="px-4 py-10 md:px-5 md:py-14">
      <div className="kp-container">
        <div
          className={`relative overflow-hidden rounded-[2.6rem] border p-6 shadow-2xl md:p-10 ${
            dark
              ? "border-white/10 bg-white/[0.06] text-white"
              : "border-black/10 bg-white text-black"
          }`}
        >
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#9cff00]/20 blur-3xl" />
          <div className="absolute -bottom-24 left-20 h-72 w-72 rounded-full bg-[#9cff00]/10 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="kp-eyebrow">{t.productionLabel}</p>
              <h2 className="kp-title max-w-3xl">
                {lang === "tr"
                  ? "Ürün fikrinden paketli teslimata kadar tek süreç."
                  : lang === "en"
                    ? "From product idea to packaged delivery in one process."
                    : lang === "de"
                      ? "Von der Produktidee bis zur verpackten Lieferung."
                      : lang === "fr"
                        ? "De l’idée produit à la livraison emballée."
                        : "من فكرة المنتج إلى التسليم المغلف في عملية واحدة."}
              </h2>
              <p className="kp-subtitle">
                {lang === "tr"
                  ? "Tasarım, baskı, kesim, esans ve paketleme aşamaları kendi imalatımızda kontrol edilir."
                  : lang === "en"
                    ? "Design, printing, cutting, scent application and packaging are controlled in our own production."
                    : lang === "de"
                      ? "Design, Druck, Schnitt, Duftauftrag und Verpackung werden in unserer eigenen Produktion kontrolliert."
                      : lang === "fr"
                        ? "Le design, l’impression, la découpe, le parfum et l’emballage sont contrôlés dans notre propre production."
                        : "يتم التحكم في التصميم والطباعة والقص وتطبيق الرائحة والتغليف داخل إنتاجنا الخاص."}
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  [PackageCheck, t.controlledProduction],
                  [Sparkles, t.manufacturerGuarantee],
                ].map(([Icon, text]: any) => (
                  <motion.div
                    key={text}
                    whileHover={{ y: -5 }}
                    className={`rounded-3xl border p-4 ${
                      dark
                        ? "border-white/10 bg-white/[0.06]"
                        : "border-black/10 bg-[#f6faef]"
                    }`}
                  >
                    <Icon className="text-[#65b800]" />
                    <p className="mt-3 font-black">{text}</p>
                  </motion.div>
                ))}
              </div>

              <a href={wa(lang)} className="kp-btn kp-btn-primary kp-shine mt-7">
                <MessageCircle size={19} />
                {t.cta}
              </a>
            </div>

            <div className="relative flex min-h-[430px] items-center justify-center">
              <motion.div style={{ rotate, y, scale }} className="relative z-20">
                <Image
                  src="/products/hero-group.png"
                  alt="Kutluk Promosyon ürün grubu"
                  width={560}
                  height={440}
                  className="max-h-[430px] w-auto object-contain drop-shadow-[0_45px_75px_rgba(0,0,0,.32)]"
                />
              </motion.div>

              <motion.div
                animate={{ scale: [1, 1.12, 1], opacity: [0.28, 0.5, 0.28] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute bottom-10 h-14 w-96 rounded-full bg-[#9cff00]/25 blur-3xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
