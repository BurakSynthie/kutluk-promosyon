"use client";

import { motion } from "framer-motion";
import { Check, Layers, MessageCircle, Sparkles } from "lucide-react";
import { whatsappUrl } from "@/app/page";

const products = [
  {
    name: "Tek Kat Araç Kokusu",
    tag: "Ekonomik ve hızlı çözüm",
    duration: "3 güne kadar kalıcılık",
    desc: "Oto yıkama, galeri ve yüksek adetli dağıtımlar için en çok tercih edilen model.",
    prices: [
      ["Standart", "2.500 TL"],
      ["Parfüm", "2.700 TL"],
      ["VIP", "2.900 TL"],
    ],
    extras: ["Özel Kesim +200 TL", "3D Kesim +75 TL", "Yoğun Esans +900 TL"],
    msg: "Merhaba, Tek Kat araç kokusu hakkında bilgi almak istiyorum.",
  },
  {
    name: "Selüloz Araç Kokusu",
    tag: "Premium kalın karton",
    duration: "6 güne kadar kalıcılık",
    desc: "İç katmanındaki koku kartı ve kalın yapısıyla daha uzun süreli etki isteyen markalar için.",
    prices: [
      ["Standart", "3.500 TL"],
      ["Parfüm", "3.700 TL"],
      ["VIP", "3.800 TL"],
    ],
    extras: ["Özel Kesim +100 TL", "3D Kesim +75 TL", "Yoğun Esans +900 TL"],
    msg: "Merhaba, Selüloz araç kokusu hakkında bilgi almak istiyorum.",
    featured: true,
  },
];

export default function ProductsPricing() {
  return (
    <section id="urunler" className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-lime-700">Ürün ve fiyatlar</p>
          <h2 className="mt-3 text-4xl font-black tracking-[-0.06em] text-black md:text-6xl">Tek Kat mı, Selüloz mu?</h2>
          <p className="mt-5 text-lg font-medium leading-8 text-zinc-600">Satış yok, sepet yok. Ürünü inceleyin, fiyatı görün, WhatsApp’tan detay alın.</p>
        </div>

        <div id="fiyatlar" className="mt-12 grid gap-6 lg:grid-cols-2">
          {products.map((product, index) => (
            <motion.article key={product.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className={`relative overflow-hidden rounded-[2rem] border bg-white p-6 shadow-2xl shadow-black/[0.05] transition hover:-translate-y-1 ${product.featured ? "border-lime-300 ring-4 ring-lime-200/45" : "border-black/7"}`}>
              {product.featured && <div className="absolute right-5 top-5 rounded-full bg-black px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#a7ff2f]">Önerilen</div>}
              <div className="grid min-h-[150px] place-items-center rounded-[1.5rem] bg-gradient-to-br from-lime-100 via-white to-zinc-100 p-6">
                <div className="grid h-28 w-20 place-items-center rounded-3xl border border-black/10 bg-white text-lg font-black shadow-xl">KP</div>
              </div>
              <div className="mt-6 flex items-center gap-2 text-sm font-black text-lime-700"><Layers size={18} /> {product.tag}</div>
              <h3 className="mt-2 text-3xl font-black tracking-[-0.05em]">{product.name}</h3>
              <p className="mt-3 text-lg font-black text-black">{product.duration}</p>
              <p className="mt-2 text-sm font-semibold leading-6 text-zinc-600">{product.desc}</p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {product.prices.map(([label, price]) => (
                  <div key={label} className="rounded-2xl border border-black/7 bg-[#fbfcf8] p-4">
                    <p className="text-sm font-black text-zinc-500">{label}</p>
                    <p className="mt-1 text-2xl font-black tracking-[-0.05em]">{price}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid gap-2">
                {product.extras.map((extra) => (
                  <p key={extra} className="flex items-center gap-2 text-sm font-bold text-zinc-650"><Check size={16} className="text-lime-600" /> {extra}</p>
                ))}
              </div>

              <a href={whatsappUrl(product.msg)} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-black px-6 py-4 font-black text-white transition hover:bg-lime-500 hover:text-black">
                <MessageCircle size={19} /> WhatsApp’tan Bilgi Al
              </a>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 rounded-[2rem] border border-black/7 bg-black p-6 text-white shadow-2xl shadow-black/15">
          <div className="grid gap-4 md:grid-cols-4">
            {[
              ["Kalıcılık", "Tek Kat: 3 gün", "Selüloz: 6 güne kadar"],
              ["Karton", "Standart yapı", "Daha kalın premium yapı"],
              ["Kullanım", "Toplu dağıtım", "Kurumsal premium iş"],
              ["Minimum", "1.000 adet", "1.000 adet"],
            ].map(([a, b, c]) => (
              <div key={a} className="rounded-2xl bg-white/8 p-4 ring-1 ring-white/10">
                <p className="flex items-center gap-2 text-sm font-black text-[#a7ff2f]"><Sparkles size={16} /> {a}</p>
                <p className="mt-3 text-sm font-bold text-white/70">{b}</p>
                <p className="mt-1 text-sm font-black text-white">{c}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm font-semibold text-white/60">Tüm fiyatlar 1.000 adet başlangıç fiyatıdır. Güncel fiyat ve özel üretim seçenekleri için WhatsApp’tan bilgi alabilirsiniz.</p>
        </div>
      </div>
    </section>
  );
}
