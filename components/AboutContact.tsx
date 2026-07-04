"use client";

import {
  Building2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Star,
  Truck,
} from "lucide-react";
import { motion } from "framer-motion";
import { dict, type Lang, wa } from "@/components/i18n";

const mapsUrl =
  "https://www.google.com/maps?q=Maltepe%20Davutpa%C5%9Fa%20Cd.%20G%C3%BCven%20%C4%B0%C5%9F%20Merkezi%20No%3A83%20C%20Blok%20No%3A251%20Zeytinburnu%20%C4%B0stanbul&z=16&output=embed";

const mapsOpenUrl =
  "https://www.google.com/maps/search/?api=1&query=Maltepe%2C%20Davutpa%C5%9Fa%20Cd.%20G%C3%BCven%20%C4%B0%C5%9F%20Merkezi%20No%3A83%20C%20Blok%20No%3A251%20Zeytinburnu%20%C4%B0stanbul";

const baseContactItems = [
  {
    icon: Phone,
    key: "contactPhone",
    value: "0 (531) 723 48 01",
    href: "tel:+905317234801",
  },
  {
    icon: MessageCircle,
    key: "contactWhatsapp",
    value: "0 (531) 723 48 01",
    href: "whatsapp",
  },
  {
    icon: Mail,
    key: "contactEmail",
    value: "burak.kutluk2@gmail.com",
    href: "mailto:burak.kutluk2@gmail.com",
  },
  {
    icon: Star,
    key: "contactInstagram",
    value: "@kutlukpromosyon",
    href: "https://www.instagram.com/kutlukpromosyon",
  },
];

const statValues = ["12+", "3-4 Milyon", "1.000+", "81 İl"];

export default function AboutContact({
  lang = "tr",
  theme = "light",
}: {
  lang?: Lang;
  theme?: "light" | "dark";
}) {
  const t = dict[lang];
  const dark = theme === "dark";

  const statLabels = [
    t.stats[0],
    t.stats[1],
    t.stats[2],
    t.stats[4],
  ];

  return (
    <section id="iletisim" className="kp-section px-4 md:px-5">
      <div className="kp-container">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.08fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className={`relative overflow-hidden rounded-[2.4rem] border p-7 shadow-xl md:p-8 ${
              dark
                ? "border-white/10 bg-white/[0.08] text-white"
                : "border-black/10 bg-white text-black"
            }`}
          >
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#9cff00]/20 blur-3xl" />

            <div className="relative">
              <div
                className={`mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-black ${
                  dark
                    ? "bg-white/10 text-[#9cff00]"
                    : "bg-lime-100 text-lime-700"
                }`}
              >
                <Building2 size={18} />
                {t.aboutBadge}
              </div>

              <h2
                className={`text-3xl font-black leading-tight tracking-[-0.05em] md:text-5xl ${
                  dark ? "text-white" : "text-black"
                }`}
              >
                {t.aboutTitle}
              </h2>

              <p
                className={`mt-5 text-base font-semibold leading-8 md:text-lg ${
                  dark ? "text-zinc-300" : "text-zinc-700"
                }`}
              >
                {t.aboutText}
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {statLabels.map((label: string, index: number) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.06 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className={`rounded-3xl border p-5 shadow-sm ${
                      dark
                        ? "border-white/10 bg-white/[0.06]"
                        : "border-black/5 bg-[#f6faef]"
                    }`}
                  >
                    <p className="text-2xl font-black text-[#5aaa00]">
                      {statValues[index]}
                    </p>
                    <p
                      className={`mt-1 text-sm font-black ${
                        dark ? "text-zinc-300" : "text-zinc-700"
                      }`}
                    >
                      {label}
                    </p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                whileHover={{ y: -4 }}
                className="mt-7 rounded-3xl border border-black/5 bg-black p-5 text-white shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <Clock className="text-lime-400" />
                  <div>
                    <p className="font-black">{t.aboutProductionTime}</p>
                    <p className="text-sm font-semibold text-zinc-300">
                      {t.aboutProductionTimeText}
                    </p>
                  </div>
                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: "0%" }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, delay: 0.2 }}
                    className="h-full rounded-full bg-[#9cff00]"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="overflow-hidden rounded-[2.4rem] border border-black/10 bg-black text-white shadow-xl"
          >
            <div className="relative p-7 md:p-8">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#9cff00]/20 blur-3xl" />

              <div className="relative">
                <h2 className="text-3xl font-black tracking-[-0.04em] md:text-4xl">
                  {t.contactTitle}
                </h2>
                <p className="mt-3 font-semibold leading-7 text-zinc-300">
                  {t.contactDescription}
                </p>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {baseContactItems.map((item, index) => {
                    const Icon = item.icon;
                    const href = item.href === "whatsapp" ? wa(lang) : item.href;
                    const title = (t as Record<string, string>)[item.key] ?? item.key;

                    return (
                      <motion.a
                        key={item.key}
                        href={href}
                        target={
                          item.key === "contactInstagram" ? "_blank" : undefined
                        }
                        rel={
                          item.key === "contactInstagram"
                            ? "noreferrer"
                            : undefined
                        }
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.04 }}
                        whileHover={{ y: -5, scale: 1.02 }}
                        className="group rounded-3xl border border-white/10 bg-white/[0.06] p-4 transition hover:border-lime-300/50 hover:bg-white/[0.09]"
                      >
                        <Icon className="text-lime-400" size={22} />
                        <p className="mt-3 text-sm font-black text-zinc-400">
                          {title}
                        </p>
                        <p className="mt-1 font-black">{item.value}</p>
                      </motion.a>
                    );
                  })}
                </div>

                <motion.div
                  whileHover={{ y: -4 }}
                  className="mt-5 flex items-start gap-3 rounded-3xl border border-white/10 bg-white/[0.06] p-4"
                >
                  <MapPin className="mt-1 shrink-0 text-lime-400" />
                  <p className="font-semibold leading-7 text-zinc-300">
                    {t.addressText}
                  </p>
                </motion.div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <motion.a
                    href={wa(lang)}
                    whileHover={{ scale: 1.025 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#9cff00] px-6 py-4 font-black text-black"
                  >
                    <MessageCircle size={20} />
                    {t.contactButton}
                  </motion.a>

                  <motion.a
                    href={mapsOpenUrl}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.025 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/15 px-6 py-4 font-black text-white transition hover:bg-white/10"
                  >
                    <Navigation size={20} />
                    {t.directionsButton}
                  </motion.a>
                </div>
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.015 }}
              className="border-t border-white/10"
            >
              <iframe
                title="Kutluk Promosyon Google Maps Konum"
                src={mapsUrl}
                width="100%"
                height="340"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block border-0 grayscale-[15%] transition duration-500 hover:grayscale-0"
              />
            </motion.div>

            <div className="flex items-center gap-3 border-t border-white/10 bg-white/[0.04] p-5 text-sm font-bold text-zinc-300">
              <Truck className="text-lime-400" size={20} />
              {t.shippingText}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
