import type { Lang } from "@/components/i18n";

export const locales: Lang[] = ["tr", "en", "de", "fr", "ar"];
export const defaultLocale: Lang = "tr";
export const siteUrl = "https://kutlukpromosyon.com";

export const isLocale = (v: string): v is Lang => (locales as string[]).includes(v);

export const ogLocale: Record<Lang, string> = { tr: "tr_TR", en: "en_US", de: "de_DE", fr: "fr_FR", ar: "ar_AR" };

export const seo: Record<Lang, { title: string; description: string; keywords: string[] }> = {
  tr: {
    title: "Logo Baskılı Araç Kokusu Üreticisi | Kutluk Promosyon",
    description:
      "12 yıllık üretici Kutluk Promosyon: logo baskılı araç kokusu, Tek Kat ve Selüloz seçenekleri, özel kesim ve 40 esans. Türkiye geneline ve dünyaya gönderim.",
    keywords: ["logo baskılı araç kokusu", "araç kokusu üreticisi", "promosyon araç kokusu", "selüloz araç kokusu", "tek kat araç kokusu", "özel kesim araç kokusu", "Kutluk Promosyon"],
  },
  en: {
    title: "Custom Logo Car Air Freshener Manufacturer | Kutluk Promosyon",
    description:
      "Kutluk Promosyon, manufacturer for 12 years: custom logo car air fresheners in Single Layer and Cellulose, custom cutting and 40 scents. Shipping across Turkey and worldwide.",
    keywords: ["custom car air freshener", "logo car air freshener", "promotional air freshener", "car air freshener manufacturer", "custom shape air freshener", "Kutluk Promosyon"],
  },
  de: {
    title: "Auto-Lufterfrischer mit Logo – Hersteller | Kutluk Promosyon",
    description:
      "Kutluk Promosyon, seit 12 Jahren Hersteller: Auto-Lufterfrischer mit Ihrem Logo, einlagig oder Zellulose, Sonderzuschnitt und 40 Düfte. Versand in die Türkei und weltweit.",
    keywords: ["Auto Lufterfrischer mit Logo", "Duftbaum mit Logo", "Werbe-Lufterfrischer", "Lufterfrischer Hersteller", "Duftanhänger bedruckt", "Kutluk Promosyon"],
  },
  fr: {
    title: "Fabricant de désodorisants auto personnalisés | Kutluk Promosyon",
    description:
      "Kutluk Promosyon, fabricant depuis 12 ans : désodorisants auto avec votre logo, simple couche ou cellulose, découpe sur mesure et 40 parfums. Livraison en Turquie et dans le monde.",
    keywords: ["désodorisant voiture personnalisé", "désodorisant avec logo", "désodorisant publicitaire", "fabricant désodorisant auto", "Kutluk Promosyon"],
  },
  ar: {
    title: "مصنع معطرات سيارات مطبوعة بالشعار | Kutluk Promosyon",
    description:
      "Kutluk Promosyon، مصنع منذ 12 عاماً: معطرات سيارات مطبوعة بشعارك، طبقة واحدة أو سليلوز، قص خاص و40 رائحة. شحن إلى جميع أنحاء تركيا والعالم.",
    keywords: ["معطر سيارة بالشعار", "معطرات سيارات دعائية", "مصنع معطرات سيارات", "Kutluk Promosyon"],
  },
};

export const languageAlternates = Object.fromEntries([
  ...locales.map((l) => [l, `/${l}`]),
  ["x-default", `/${defaultLocale}`],
]) as Record<string, string>;
