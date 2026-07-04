"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  CheckCircle2,
  Clock3,
  Factory,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { dict, type Lang, wa } from "@/components/i18n";
import AnimatedCounter from "@/components/AnimatedCounter";

const statValues = [
  { icon: Factory, end: 12, suffix: "+", final: "12+" },
  { icon: PackageCheck, end: 4, suffix: " Milyon", final: "3-4 Milyon" },
  { icon: CheckCircle2, end: 1000, suffix: "+", final: "1.000+" },
  { icon: Clock3, end: 12, suffix: " İş Günü", final: "12 İş Günü" },
  { icon: Truck, end: 81, suffix: " İl", final: "81 İl" },
];

export default function Hero({
  lang = "tr",
  theme = "light",
}: {
  lang?: Lang;
  theme?: "light" | "dark";
}) {
  const t = dict[lang];
  const dark = theme === "dark";

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 22 });

  const rotateY = useTransform(smoothX, [-160, 160], [-4, 4]);
  const rotateX = useTransform(smoothY, [-160, 160], [3, -3]);

  return (
    <section
      id="home"
      className="relative overflow-hidden px-4 pb-16 pt-28 md:pt-36"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left - rect.width / 2);
        mouseY.set(e.clientY - rect.top - rect.height / 2);
      }}
    >
      <div className="kp-glow -right-20 top-10 h-96 w-96" />
      <div className="kp-glow -left-28 bottom-10 h-80 w-80 opacity-50" />

      <div className="kp-container relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_.98fr]">
          <motion.div
            initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7 }}
          >
            <div className="kp-eyebrow">{t.heroEyebrow}</div>

            <h1 className="kp-title">
              {t.heroTitle1} <br />
              <span className="text-[#65b800]">{t.heroTitle2}</span>
              <br />
              {t.heroTitle3}
            </h1>

            <p className="kp-subtitle">{t.heroText}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={wa(lang)} className="kp-btn kp-btn-primary kp-shine">
                <MessageCircle size={21} />
                {t.heroWhatsapp}
              </a>

              <a href="#fiyatlar" className="kp-btn kp-btn-dark">
                {t.heroPrices}
                <ArrowDown size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto grid w-full max-w-[590px] gap-5 md:grid-cols-[0.88fr_1fr]"
          >
            <a
              href={wa(lang)}
              className="group relative flex min-h-[450px] items-start justify-center overflow-visible pt-0"
            >
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transformPerspective: 900,
                  transformOrigin: "50% 6%",
                }}
                animate={{
                  rotateZ: [0, -9, 7, -4.5, 2.5, -1.4, 0.8, 0, 0.8, -0.6, 0],
                  y: [-22, -18, -21, -19, -20, -18, -20],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-20 -mt-8"
              >
                <Image
                  src="/products/hero-floating.png"
                  alt="Kutluk Promosyon logo baskılı araç kokusu"
                  width={340}
                  height={520}
                  priority
                  className="relative z-10 select-none drop-shadow-[0_45px_70px_rgba(0,0,0,.38)] transition duration-500 group-hover:scale-[1.035]"
                />

                <motion.div
                  animate={{ x: [-280, 280] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="pointer-events-none absolute inset-0 z-20 -skew-x-[22deg] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition group-hover:opacity-100"
                />

                <div className="absolute -bottom-3 left-1/2 z-30 hidden -translate-x-1/2 rounded-full bg-black px-4 py-2 text-xs font-black text-[#9cff00] shadow-xl opacity-0 transition group-hover:opacity-100 md:block">
                  {t.heroClick}
                </div>
              </motion.div>

              <motion.div
                animate={{
                  scale: [1, 1.12, 1],
                  opacity: [0.34, 0.55, 0.34],
                }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-11 h-12 w-80 rounded-full bg-lime-400/30 blur-2xl"
              />
            </a>

            <div className="flex flex-col justify-center gap-4">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 }}
                className={`rounded-[2rem] border p-5 shadow-xl backdrop-blur ${
                  dark
                    ? "border-white/10 bg-white/[0.08] text-white"
                    : "border-black/10 bg-white/85 text-black"
                }`}
              >
                <div
                  className={`mb-4 inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-black ${
                    dark
                      ? "bg-white/10 text-[#9cff00]"
                      : "bg-lime-100 text-lime-700"
                  }`}
                >
                  <Factory size={15} />
                  {t.heroProductionInfo}
                </div>

                <div className="flex items-end gap-2">
                  <p
                    className={
                      dark
                        ? "text-5xl font-black text-white"
                        : "text-5xl font-black text-black"
                    }
                  >
                    12
                  </p>

                  <div className="pb-1">
                    <p className="text-lg font-black">{t.heroBusinessDay}</p>
                    <p
                      className={
                        dark
                          ? "text-xs font-bold text-zinc-300"
                          : "text-xs font-bold text-zinc-500"
                      }
                    >
                      {t.heroTwoWeeks}
                    </p>
                  </div>
                </div>

                <div
                  className={
                    dark
                      ? "mt-5 h-2 overflow-hidden rounded-full bg-white/10"
                      : "mt-5 h-2 overflow-hidden rounded-full bg-zinc-100"
                  }
                >
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.6, delay: 0.55 }}
                    className="h-full rounded-full bg-[#9cff00]"
                  />
                </div>

                <div className="mt-5 grid grid-cols-4 gap-2">
                  {t.heroSteps.map((step: string, index: number) => (
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.55 + index * 0.08 }}
                      className="text-center"
                    >
                      <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#9cff00] text-xs font-black text-black">
                        {index + 1}
                      </div>
                      <p
                        className={
                          dark
                            ? "mt-2 text-[10px] font-black leading-tight text-zinc-300"
                            : "mt-2 text-[10px] font-black leading-tight text-zinc-600"
                        }
                      >
                        {step}
                      </p>
                    </motion.div>
                  ))}
                </div>

                <p
                  className={
                    dark
                      ? "mt-5 text-sm font-semibold leading-6 text-zinc-300"
                      : "mt-5 text-sm font-semibold leading-6 text-zinc-600"
                  }
                >
                  {t.heroProductionText}
                </p>
              </motion.div>

              {[
                {
                  title: t.heroManufacturer,
                  text: t.heroManufacturerText,
                  icon: ShieldCheck,
                },
                {
                  title: t.heroDesignSupport,
                  text: t.heroDesignSupportText,
                  icon: Sparkles,
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    whileHover={{ x: 5 }}
                    className={`rounded-3xl border p-4 shadow-lg backdrop-blur ${
                      dark
                        ? "border-white/10 bg-white/[0.08] text-white"
                        : "border-black/10 bg-white/80 text-black"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="text-[#65b800]" />
                      <div>
                        <p className="font-black">{item.title}</p>
                        <p
                          className={
                            dark
                              ? "text-sm font-semibold text-zinc-300"
                              : "text-sm font-semibold text-zinc-500"
                          }
                        >
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className={`mt-12 grid gap-3 rounded-[28px] border p-4 shadow-xl backdrop-blur md:grid-cols-5 ${
            dark
              ? "border-white/10 bg-white/[0.08]"
              : "border-black/10 bg-white/80"
          }`}
        >
          {statValues.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={t.stats[index]}
                whileHover={{ y: -4 }}
                className={
                  dark
                    ? "flex items-center gap-3 rounded-2xl p-3 transition hover:bg-white/10"
                    : "flex items-center gap-3 rounded-2xl p-3 transition hover:bg-lime-50"
                }
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-100 text-[#65b800]">
                  <Icon size={24} />
                </div>

                <div>
                  <p
                    className={
                      dark
                        ? "text-lg font-black text-white"
                        : "text-lg font-black text-black"
                    }
                  >
                    <AnimatedCounter
                      end={item.end}
                      suffix={item.suffix}
                      final={item.final}
                    />
                  </p>
                  <p
                    className={
                      dark
                        ? "text-xs font-bold text-zinc-300"
                        : "text-xs font-bold text-zinc-500"
                    }
                  >
                    {t.stats[index]}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}