"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Droplets,
  Film,
  Package,
  PackageCheck,
  Printer,
  Scissors,
  ShieldCheck,
} from "lucide-react";
import { dict, type Lang } from "@/components/i18n";
import Reveal from "@/components/Reveal";

const videos = [
  {
    key: "print",
    src: "/videos/print.mp4",
    icon: Printer,
  },
  {
    key: "cut",
    src: "/videos/cut.mp4",
    icon: Scissors,
  },
  {
    key: "perfume",
    src: "/videos/perfume.mp4",
    icon: Droplets,
  },
  {
    key: "package",
    src: "/videos/package.mp4",
    icon: Package,
  },
];

export default function Production({
  lang,
  theme,
}: {
  lang: Lang;
  theme: "light" | "dark";
}) {
  const t = dict[lang];
  const dark = theme === "dark";

  const videoTexts =
    lang === "tr"
      ? [
          ["Baskı", "Logo ve tasarım baskı sürecine alınır."],
          ["Kesim", "Ürün formu özel kesimle hazırlanır."],
          ["Esans", "Seçilen koku ürüne kontrollü şekilde uygulanır."],
          ["Paketleme", "Ürünler sevkiyata hazır şekilde paketlenir."],
        ]
      : lang === "en"
        ? [
            ["Printing", "Logo and design are taken into the printing process."],
            ["Cutting", "The product shape is prepared with custom cutting."],
            ["Scent", "The selected scent is applied in a controlled way."],
            ["Packaging", "Products are packaged ready for shipment."],
          ]
        : lang === "de"
          ? [
              ["Druck", "Logo und Design gehen in den Druckprozess."],
              ["Schnitt", "Die Produktform wird mit Sonderform vorbereitet."],
              ["Duft", "Der ausgewählte Duft wird kontrolliert aufgetragen."],
              ["Verpackung", "Produkte werden versandfertig verpackt."],
            ]
          : lang === "fr"
            ? [
                ["Impression", "Le logo et le design passent en impression."],
                ["Découpe", "La forme du produit est préparée par découpe."],
                ["Parfum", "Le parfum choisi est appliqué de manière contrôlée."],
                ["Emballage", "Les produits sont emballés pour l’expédition."],
              ]
            : [
                ["الطباعة", "يتم إدخال الشعار والتصميم إلى مرحلة الطباعة."],
                ["القص", "يتم تجهيز شكل المنتج بالقص الخاص."],
                ["الرائحة", "يتم تطبيق الرائحة المختارة بشكل متحكم."],
                ["التغليف", "يتم تغليف المنتجات وتجهيزها للشحن."],
              ];

  return (
    <section id="uretim" className="kp-section px-4 md:px-5">
      <div className="kp-container">
        <Reveal>
          <div className="mb-12 max-w-3xl">
            <p className="kp-eyebrow">{t.productionLabel}</p>
            <h2 className="kp-title">{t.productionTitle}</h2>
            <p className="kp-subtitle">{t.productionText}</p>
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
          <Reveal>
            <div
              className={`relative overflow-hidden rounded-[2.4rem] border p-5 shadow-xl md:p-7 ${
                dark
                  ? "border-white/10 bg-white/[0.06] text-white"
                  : "border-black/10 bg-white text-black"
              }`}
            >
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#9cff00]/20 blur-3xl" />

              <div className="relative grid gap-4 md:grid-cols-2">
                {videos.map((video, index) => {
                  const Icon = video.icon;

                  return (
                    <motion.article
                      key={video.key}
                      whileHover={{ y: -8, scale: 1.018 }}
                      transition={{ type: "spring", stiffness: 220, damping: 18 }}
                      className={`group overflow-hidden rounded-[2rem] border shadow-xl ${
                        dark
                          ? "border-white/10 bg-black/35"
                          : "border-black/10 bg-[#f6faef]"
                      }`}
                    >
                      <div className="relative h-[390px] overflow-hidden bg-black md:h-[430px]">
                        <video
                          src={video.src}
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          className="absolute inset-0 h-full w-full object-cover opacity-95 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
                        />

                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/5" />

                        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-black/70 px-3 py-2 text-xs font-black text-[#9cff00] backdrop-blur">
                          <Film size={14} />
                          {index + 1}
                        </div>

                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#9cff00] text-black shadow-xl shadow-lime-300/25">
                            <Icon size={25} />
                          </div>

                          <p className="text-3xl font-black tracking-[-0.04em] text-white md:text-4xl">
                            {videoTexts[index][0]}
                          </p>

                          <p className="mt-2 text-sm font-semibold leading-6 text-zinc-200">
                            {videoTexts[index][1]}
                          </p>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>

              <div
                className={`mt-5 rounded-[2rem] border p-5 ${
                  dark
                    ? "border-white/10 bg-white/[0.05]"
                    : "border-black/10 bg-white"
                }`}
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-2xl font-black tracking-[-0.03em]">
                      {t.controlledProduction}
                    </p>
                    <p
                      className={`mt-2 font-semibold leading-7 ${
                        dark ? "text-zinc-300" : "text-zinc-600"
                      }`}
                    >
                      {t.controlledProductionText}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-3 rounded-3xl bg-[#9cff00] px-5 py-4 font-black text-black">
                    <Clock size={22} />
                    {t.businessDay12}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-3">
            {t.steps.map((step: string, index: number) => (
              <Reveal key={step} delay={index * 0.035}>
                <motion.div
                  whileHover={{ x: 6 }}
                  className={`flex items-center gap-4 rounded-3xl border p-4 shadow-sm ${
                    dark
                      ? "border-white/10 bg-white/[0.06] text-white"
                      : "border-black/10 bg-white text-black"
                  }`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#9cff00] text-sm font-black text-black">
                    {index + 1}
                  </div>

                  <div>
                    <p className="font-black">{step}</p>
                    <p
                      className={
                        dark
                          ? "text-sm font-semibold text-zinc-400"
                          : "text-sm font-semibold text-zinc-600"
                      }
                    >
                      {index === 0
                        ? t.stepStart
                        : index === 5
                          ? t.stepDelivery
                          : t.stepControl}
                    </p>
                  </div>

                  <CheckCircle2 className="ml-auto text-[#67bd00]" />
                </motion.div>
              </Reveal>
            ))}

            <Reveal>
              <div className="rounded-3xl bg-black p-5 text-white shadow-xl">
                <div className="flex items-center gap-3">
                  <PackageCheck className="text-lime-400" />
                  <p className="text-xl font-black">{t.monthlyProduction}</p>
                </div>
                <p className="mt-2 text-sm font-semibold leading-6 text-zinc-300">
                  {t.monthlyProductionText}
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-3xl bg-[#9cff00] p-5 text-black shadow-xl shadow-lime-300/20">
                <div className="flex items-center gap-3">
                  <ShieldCheck />
                  <p className="text-xl font-black">
                    {t.manufacturerGuarantee}
                  </p>
                </div>
                <p className="mt-2 text-sm font-bold leading-6">
                  {t.manufacturerGuaranteeText}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
