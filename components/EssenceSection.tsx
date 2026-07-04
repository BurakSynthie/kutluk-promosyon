"use client";

import { motion } from "framer-motion";
import { Droplets } from "lucide-react";

const groups = [
  { title: "Standart Esanslar", items: ["Okyanus", "Limon", "Çilek", "Mango", "Kavun", "Vanilya", "Sakız", "Black Ice", "Kahve", "Hindistan Cevizi", "Yeşil Elma", "Lavanta"] },
  { title: "Parfüm Esanslar", items: ["Bambu", "Rain Forest", "Hollywood", "One Million", "Fresh Linen", "Jasmine", "Cherry", "Ocean Plus"] },
  { title: "VIP Esanslar", items: ["Sauvage", "Blue de Chanel", "Boss", "Invictus", "Aventus", "Black Opium", "Eros", "Good Girl"] },
];

export default function EssenceSection() {
  return (
    <section id="esanslar" className="bg-[#f3f7ee] px-4 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-lime-700">Esans seçenekleri</p>
            <h2 className="mt-3 text-4xl font-black tracking-[-0.06em] md:text-6xl">Standart, Parfüm ve VIP koku seçenekleri.</h2>
          </div>
          <p className="text-lg font-medium leading-8 text-zinc-600">Müşterinizin aracında markanız sadece görünmez; kokusuyla da hatırlanır. İşletmenize uygun esansı birlikte seçebiliriz.</p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {groups.map((group, i) => (
            <motion.div key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="rounded-[2rem] border border-black/7 bg-white p-5 shadow-xl shadow-black/[0.04]">
              <div className="mb-5 flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-lime-100 text-lime-700"><Droplets size={23} /></div>
                <h3 className="text-2xl font-black tracking-[-0.04em]">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-full bg-[#f4f8f0] px-4 py-2 text-sm font-black text-zinc-700 ring-1 ring-black/5">{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
