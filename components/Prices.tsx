"use client";

import { prices } from "./data";

export default function Prices() {
  return (
    <section id="fiyatlar" className="px-5 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div><h2 className="text-3xl font-black md:text-5xl">Fiyatlar</h2><p className="mt-2 font-medium text-zinc-600">Tüm fiyatlar 1.000 adet başlangıç fiyatlarıdır.</p></div>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {prices.map((group) => <div key={group.group} className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-lg"><h3 className="mb-4 text-2xl font-black text-[#65b900]">{group.group}</h3><div className="grid gap-3">{group.items.map((item) => <div key={item} className="flex items-center justify-between rounded-2xl bg-zinc-50 px-4 py-4 font-black"><span>{item.replace(/\s\d|\s\+/g, (m)=>m)}</span></div>)}</div></div>)}
        </div>
      </div>
    </section>
  );
}
