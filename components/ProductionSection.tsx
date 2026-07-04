"use client";

import { motion } from "framer-motion";
import { Check, Factory, PackageCheck, Palette, Scissors, Sparkles, Truck } from "lucide-react";

const steps = [
  ["Tasarım", "Logonuz baskıya uygun hale getirilir.", Palette],
  ["Baskı", "Onaylanan çalışma üretime alınır.", Factory],
  ["Kesim", "Standart veya özel kesim uygulanır.", Scissors],
  ["Esans", "Seçilen koku ürüne uygulanır.", Sparkles],
  ["Paketleme", "Ürünler kolilenip hazırlanır.", PackageCheck],
  ["Kargo", "Türkiye geneli gönderim yapılır.", Truck],
];

export default function ProductionSection() {
  return (
    <section id="uretim" className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[2.5rem] bg-black p-6 text-white shadow-2xl shadow-black/20 md:p-10">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-[#a7ff2f]">Üretim süreci</p>
              <h2 className="mt-3 text-4xl font-black tracking-[-0.06em] md:text-6xl">Kendi imalatımızda 12 iş gününde hazırlanır.</h2>
              <p className="mt-5 text-lg font-medium leading-8 text-white/65">Üretim süremiz tasarım onayından sonra 12 iş günüdür. Bu yaklaşık 2 haftaya denk gelir.</p>
              <div className="mt-7 rounded-3xl bg-white/8 p-5 ring-1 ring-white/10">
                <p className="flex items-center gap-2 text-sm font-black text-[#a7ff2f]"><Check size={17} /> Video alanı hazır</p>
                <p className="mt-2 text-sm font-semibold leading-6 text-white/60">Baskı, kesim, esans uygulama ve paketleme videolarını attığında buraya gerçek üretim görüntülerini yerleştireceğiz.</p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {steps.map(([title, text, Icon]: any, index) => (
                <motion.div key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }} className="rounded-3xl bg-white p-5 text-black">
                  <Icon className="mb-5 text-lime-600" size={25} />
                  <p className="text-xl font-black tracking-[-0.04em]">{index + 1}. {title}</p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-zinc-600">{text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
