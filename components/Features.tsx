import { Factory, ShieldCheck, Droplets, Palette, Truck, BadgeCheck } from "lucide-react";
const features = [
  [Factory, "KENDİ İMALATIMIZDA ÜRETİLİR"],
  [ShieldCheck, "KALİTELİ MALZEME"],
  [Droplets, "YOĞUN VE KALICI ESANS"],
  [Palette, "ÖZEL TASARIM VE KESİM"],
  [BadgeCheck, "ÜCRETSİZ TASARIM DESTEĞİ"],
  [Truck, "TÜRKİYE GENELİ GÖNDERİM"],
];
export default function Features(){return <section className="bg-white px-4 pb-16 md:px-8"><div className="mx-auto grid max-w-7xl grid-cols-2 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm md:grid-cols-3 lg:grid-cols-6">{features.map(([Icon,label]:any)=><div key={label} className="flex min-h-32 flex-col items-center justify-center gap-3 border-b border-r border-zinc-100 p-4 text-center"><Icon size={34} className="text-[#58aa00]"/><div className="text-xs font-black leading-4">{label}</div></div>)}</div></section>}
