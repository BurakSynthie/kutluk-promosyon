"use client";

import { ArrowRight, Play, CheckCircle2 } from "lucide-react";
import { scents, process } from "./data";

export default function ScentsProduction() {
  return (
    <>
      <section id="esanslar" className="bg-[#fbfcfa] px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between gap-4"><h2 className="text-3xl font-black md:text-5xl">Zengin <span className="text-[#65b900]">Esans</span> Seçenekleri</h2><a href="#iletisim" className="hidden rounded-2xl border px-5 py-3 font-black md:flex">Tüm Esansları Sor <ArrowRight /></a></div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {scents.map((s) => <div key={s.title} className={`rounded-3xl border border-zinc-200 bg-gradient-to-br ${s.bg} p-6 shadow-lg`}><div className="text-xl font-black">{s.title}</div><div className="mt-1 font-black text-[#65b900]">{s.count}</div><p className="mt-8 font-medium text-zinc-600">{s.examples}</p></div>)}
          </div>
        </div>
      </section>
      <section id="uretim" className="px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
            <div><h2 className="text-3xl font-black md:text-5xl">Üretim <span className="text-[#65b900]">Sürecimiz</span></h2><p className="mt-4 text-lg font-medium text-zinc-600">Tasarım aşamasından kargoya kadar tüm süreci kendi imalatımızda takip ediyoruz.</p><a href="#iletisim" className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#65b900] px-6 py-4 font-black text-white"><Play size={18}/>Üretim Sürecini İzle</a></div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {process.map((p, i) => <div key={p} className="rounded-3xl border border-zinc-200 bg-white p-5 text-center shadow-lg"><div className="mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#65b900] font-black text-white">{i+1}</div><div className="font-black uppercase">{p}</div></div>)}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
