import type { Lang } from "@/components/i18n";

export const locales: Lang[] = ["tr", "en", "de", "fr", "ar"];
export const defaultLocale: Lang = "tr";
export const siteUrl = "https://kutlukpromosyon.com";
export const brand = "Kutluk Promosyon";

export const isLocale = (v: string): v is Lang => (locales as string[]).includes(v);

export const ogLocale: Record<Lang, string> = { tr: "tr_TR", en: "en_US", de: "de_DE", fr: "fr_FR", ar: "ar_AR" };

/** day of the last real change to the home page, for the sitemap */
export const homeUpdated = "2026-12-28";

/** Home page: what people type into Google first, then what sets us apart. */
export const seo: Record<Lang, { title: string; description: string }> = {
  tr: {
    title: "Promosyon Oto Kokusu | Logolu Araç Kokusu Üreticisi",
    description: "Logonuzla basılan oto kokusu, doğrudan üreticiden. 1.000 adet 2.500 TL + KDV'den, 12 iş gününde hazır. 40 koku, özel kesim, 81 ile kargo. Logonuzu yükleyin, kokunuzu görün.",
  },
  en: {
    title: "Custom Car Air Fresheners with Your Logo | Kutluk Promosyon",
    description: "Logo-printed car air fresheners straight from the manufacturer in Istanbul. From 1,000 pieces, ready in 12 business days, 40 scents, custom shapes, shipped worldwide.",
  },
  de: {
    title: "Auto-Lufterfrischer mit Logo vom Hersteller | Kutluk Promosyon",
    description: "Lufterfrischer fürs Auto mit Ihrem Logo, direkt vom Hersteller aus Istanbul. Ab 1.000 Stück, fertig in 12 Werktagen, 40 Düfte, Sonderformen, Versand weltweit.",
  },
  fr: {
    title: "Désodorisant voiture personnalisé avec logo | Fabricant",
    description: "Désodorisants voiture imprimés avec votre logo, directement du fabricant à Istanbul. Dès 1 000 pièces, prêts en 12 jours ouvrés, 40 parfums, découpe sur mesure.",
  },
  ar: {
    title: "معطرات سيارات مطبوعة بشعارك من المصنع | Kutluk Promosyon",
    description: "معطرات سيارات مطبوعة بشعارك مباشرة من المصنع في إسطنبول. من 1000 قطعة، جاهزة خلال 12 يوم عمل، 40 رائحة، قص خاص وشحن إلى جميع أنحاء العالم.",
  },
};

/** hreflang list of a page: every language it exists in, Turkish (or else English) for everybody else */
export function alternatesOf(paths: Partial<Record<Lang, string>>, abs = "") {
  const out: Record<string, string> = {};
  for (const l of locales) if (paths[l]) out[l] = abs + paths[l];
  const rest = paths.tr ?? paths.en;
  if (rest) out["x-default"] = abs + rest;
  return out;
}
export const homePaths = Object.fromEntries(locales.map((l) => [l, `/${l}`])) as Record<Lang, string>;

/** Google shows about 60 characters: the brand is only added where there is room for it */
export const withBrand = (title: string) => (title.length + brand.length + 3 <= 60 && !title.includes(brand) ? `${title} | ${brand}` : title);
