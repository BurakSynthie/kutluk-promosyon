import type { Lang } from "@/components/i18n";

/* Facts used on both sides: prices, contact details, number formats. */

export const PHONE = "905317234801";
export const phoneDisplay = "0 (531) 723 48 01";
export const phoneHref = "tel:+905317234801";
export const mail = "burak.kutluk2@gmail.com";
export const instagram = "kutlukpromosyon";
export const company = "Kutluk Promosyon Reklamcılık Ticaret Limited Şirketi";

const place = encodeURIComponent("Maltepe, Davutpaşa Cd. Güven İş Merkezi No:83 C Blok No:251 Zeytinburnu İstanbul");
export const mapsOpenUrl = `https://www.google.com/maps/search/?api=1&query=${place}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${place}&z=16&output=embed`;

/** price of 1,000 pieces by scent group: standard, perfume, VIP */
export const base = { tek: [2500, 2700, 2900], sel: [3500, 3700, 3800] } as const;
/** extras per 1,000 pieces: custom shape, 3D cut, intense scent */
export const extraCost = [200, 75, 900] as const;
/** 0 stands for "more than 10,000": priced individually on WhatsApp */
export const quantities = [1000, 2000, 3000, 5000, 10000, 0] as const;
export const VAT = 0.2;

const group: Record<Lang, string> = { tr: ".", de: ".", en: ",", fr: "\u00a0", ar: "" };
/** Writes a number the way the language does. Done by hand so server and browser always agree. */
export function num(lang: Lang, n: number, decimals = 0) {
  const [i, d] = n.toFixed(decimals).split(".");
  const whole = i.replace(/\B(?=(\d{3})+$)/g, group[lang]);
  return d ? whole + (lang === "en" || lang === "ar" ? "." : ",") + d : whole;
}
export const money = (lang: Lang, n: number, decimals = 0) => `${num(lang, n, decimals)}\u00a0TL`;

/** Fills `{name}` in a text. A line whose only values are empty is left out. */
export function fill(text: string, v: Record<string, string>) {
  return text
    .split("\n")
    .filter((line) => {
      const keys = line.match(/\{\w+\}/g);
      return !keys || keys.some((k) => v[k.slice(1, -1)]);
    })
    .map((line) => line.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? ""))
    .join("\n");
}

export const waLink = (text: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
