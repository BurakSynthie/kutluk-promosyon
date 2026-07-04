"use client";

import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { whatsappUrl } from "@/app/page";

export default function AboutContactFooter() {
  return (
    <footer id="iletisim" className="px-4 py-20 pb-32 md:py-28 lg:pb-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
          <div className="rounded-[2.5rem] border border-black/7 bg-white p-7 shadow-2xl shadow-black/[0.04] md:p-10">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-lime-700">Hakkımızda</p>
            <h2 className="mt-3 text-4xl font-black tracking-[-0.06em] md:text-6xl">12 yıldır üretici güvencesi.</h2>
            <p className="mt-6 text-lg font-medium leading-8 text-zinc-600">Kutluk Promosyon olarak 12 yıldır logo baskılı araç kokusu üretimi yapıyoruz. Ürünlerimizi kendi imalatımızda hazırlıyor, ortalama aylık 3-4 milyon adet üretim kapasitesiyle Türkiye genelindeki işletmelere hizmet veriyoruz.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {["Üreticiyim", "Kendi imalatımız", "Aylık 3-4 milyon adet"].map((x) => <div key={x} className="rounded-2xl bg-[#f4f8f0] p-4 text-sm font-black text-zinc-800">{x}</div>)}
            </div>
          </div>

          <div className="rounded-[2.5rem] bg-black p-7 text-white shadow-2xl shadow-black/15 md:p-10">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-[#a7ff2f]">İletişim</p>
            <h3 className="mt-3 text-3xl font-black tracking-[-0.05em]">Fiyat ve bilgi için yazın.</h3>
            <div className="mt-7 grid gap-3">
              <a href="tel:+905317234801" className="flex items-center gap-3 rounded-2xl bg-white/8 p-4 font-bold ring-1 ring-white/10"><Phone className="text-[#a7ff2f]" /> 0(531) 723 48 01</a>
              <a href={whatsappUrl("Merhaba, araç kokusu üretimi hakkında bilgi almak istiyorum.")} className="flex items-center gap-3 rounded-2xl bg-[#a7ff2f] p-4 font-black text-black"><MessageCircle /> WhatsApp: 0(531) 723 48 01</a>
              <a href="mailto:burak.kutluk2@gmail.com" className="flex items-center gap-3 rounded-2xl bg-white/8 p-4 font-bold ring-1 ring-white/10"><Mail className="text-[#a7ff2f]" /> burak.kutluk2@gmail.com</a>
              <div className="flex items-start gap-3 rounded-2xl bg-white/8 p-4 font-bold leading-6 ring-1 ring-white/10"><MapPin className="mt-0.5 shrink-0 text-[#a7ff2f]" /> Maltepe, Davutpaşa Cd. Güven İş Merkezi No:83 C Blok No:251, 34010 Zeytinburnu/İstanbul</div>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-black/10 pt-6 text-sm font-bold text-zinc-500 md:flex-row">
          <p>© Kutluk Promosyon — Logo baskılı araç kokusu üretimi.</p>
          <p>Instagram: kutlukpromosyon</p>
        </div>
      </div>
    </footer>
  );
}
