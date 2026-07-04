"use client";

import Logo from "./Logo";
import { contact, phoneDisplay, whatsappLink } from "./data";
import { dict, type Lang } from "@/components/i18n";

const mapsLink = "https://www.google.com/maps/search/?api=1&query=Maltepe%2C%20Davutpa%C5%9Fa%20Cd.%20G%C3%BCven%20%C4%B0%C5%9F%20Merkezi%20No%3A83%20C%20Blok%20No%3A251%20Zeytinburnu%20%C4%B0stanbul";
const mapsEmbed = "https://www.google.com/maps?q=Maltepe%20Davutpa%C5%9Fa%20Cd.%20G%C3%BCven%20%C4%B0%C5%9F%20Merkezi%20No%3A83%20C%20Blok%20No%3A251%20Zeytinburnu%20%C4%B0stanbul&z=16&output=embed";
const instagramLink = "https://www.instagram.com/kutlukpromosyon";

export default function Footer({ lang = "tr", theme = "light" }: { lang?: Lang; theme?: "light" | "dark" }) {
  const t = dict[lang]; const dark = theme === "dark";
  const text = dark ? "text-zinc-300" : "text-zinc-600"; const title = dark ? "text-white" : "text-black"; const border = dark ? "border-white/10" : "border-black/10";
  const menu = t.nav.map((label:string, i:number) => [label, ["#home","#urunler","#fiyatlar","#esanslar","#uretim","#sorular","#iletisim"][i]]);
  const products = t.footerProductLinks.map((label:string, i:number) => [label, i < 2 ? "#urunler" : "#esanslar"]);
  return (
    <footer className="px-4 pb-28 pt-14 md:px-8 lg:pb-10">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[#071007] p-7 text-white shadow-2xl md:p-12">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#9cff00]/20 blur-3xl"/><div className="absolute -bottom-28 left-10 h-72 w-72 rounded-full bg-[#9cff00]/10 blur-3xl"/>
          <div className="relative grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:items-center"><div><p className="mb-4 inline-flex rounded-full bg-[#9cff00] px-4 py-2 text-sm font-black text-black">{t.footerBadge}</p><h2 className="max-w-3xl text-4xl font-black leading-[0.95] tracking-[-0.06em] md:text-6xl">{t.footerTitle}</h2><p className="mt-5 max-w-2xl text-base font-semibold leading-8 text-zinc-300 md:text-lg">{t.footerText}</p><div className="mt-7 flex flex-col gap-3 sm:flex-row"><a href={whatsappLink} className="inline-flex items-center justify-center rounded-2xl bg-[#9cff00] px-7 py-4 font-black text-black transition hover:scale-[1.02]">{t.footerQuote}</a><a href={mapsLink} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-2xl border border-white/15 px-7 py-4 font-black text-white transition hover:bg-white/10">{t.footerDirections}</a></div></div><div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06]"><iframe title="Kutluk Promosyon Konum" src={mapsEmbed} width="100%" height="280" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block border-0 grayscale-[15%]"/></div></div>
        </div>
        <div className={`grid gap-8 py-10 md:grid-cols-2 lg:grid-cols-[1.2fr_.7fr_.8fr_1.2fr] ${dark?"text-white":""}`}>
          <div><Logo/><p className={`mt-4 max-w-sm text-sm font-semibold leading-7 ${text}`}>{t.footerAbout}</p><div className="mt-5 grid grid-cols-2 gap-2"><div className={dark?"rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3":"rounded-2xl bg-lime-100 px-4 py-3"}><p className="text-xl font-black text-lime-700">12+</p><p className={`text-xs font-black ${dark?"text-zinc-300":"text-zinc-700"}`}>{t.footerYear}</p></div><div className={dark?"rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3":"rounded-2xl bg-lime-100 px-4 py-3"}><p className="text-xl font-black text-lime-700">3-4M</p><p className={`text-xs font-black ${dark?"text-zinc-300":"text-zinc-700"}`}>{t.footerMonthly}</p></div></div></div>
          <div><h4 className={`font-black ${title}`}>{t.footerMenu}</h4><div className={`mt-4 grid gap-2 text-sm font-semibold ${text}`}>{menu.map(([label,href]:string[])=><a key={href} href={href} className="transition hover:translate-x-1 hover:text-[#5aaa00]">{label}</a>)}</div></div>
          <div><h4 className={`font-black ${title}`}>{t.footerProducts}</h4><div className={`mt-4 grid gap-2 text-sm font-semibold ${text}`}>{products.map(([label,href]:string[])=><a key={label} href={href} className="transition hover:translate-x-1 hover:text-[#5aaa00]">{label}</a>)}</div></div>
          <div><h4 className={`font-black ${title}`}>{t.footerContact}</h4><div className={`mt-4 space-y-2 text-sm font-semibold leading-7 ${text}`}><p>{phoneDisplay}</p><p>{t.whatsapp}: {phoneDisplay}</p><p>{contact.mail}</p><p>Instagram: {contact.instagram}</p><p>{contact.address}</p></div><div className="mt-5 grid gap-2 sm:grid-cols-2"><a href={whatsappLink} className="rounded-2xl bg-black px-4 py-3 text-center text-sm font-black text-[#9cff00] transition hover:scale-[1.02]">{t.whatsapp}</a>{[["Instagram",instagramLink],["Mail",`mailto:${contact.mail}`],["Google Maps",mapsLink]].map(([label,href])=><a key={label} href={href} target={label!=="Mail"?"_blank":undefined} rel={label!=="Mail"?"noreferrer":undefined} className={`rounded-2xl border px-4 py-3 text-center text-sm font-black transition ${dark?"border-white/10 text-white hover:bg-white/10":"border-black/10 text-black hover:bg-lime-50"}`}>{label}</a>)}</div></div>
        </div>
        <div className={`flex flex-col gap-3 border-t py-6 text-sm font-semibold md:flex-row md:items-center md:justify-between ${border} ${dark?"text-zinc-300":"text-zinc-500"}`}><p>© 2026 Kutluk Promosyon. {t.footerRights}</p><p className={`font-black ${title}`}>www.kutlukpromosyon.com</p></div>
      </div>
    </footer>
  );
}
