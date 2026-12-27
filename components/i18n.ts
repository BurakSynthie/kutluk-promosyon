export type Lang = "tr" | "en" | "de" | "fr" | "ar";

export const languages = [
  { code: "tr", label: "Türkçe", flag: "🇹🇷" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "ar", label: "العربية", flag: "🇸🇦" },
] as const;

const phone = "905317234801";

const waTexts = {
  tr: {
    default: "Merhaba, araç kokusu için bilgi almak istiyorum.",
    waTek: "Merhaba, Tek Kat araç kokusu hakkında bilgi almak istiyorum.",
    waSel: "Merhaba, Selüloz araç kokusu hakkında bilgi almak istiyorum.",
    waScents: "Merhaba, esans seçenekleri hakkında bilgi almak istiyorum.",
    waQuestion: "Merhaba, araç kokusu üretimi hakkında bir sorum var.",
  },
  en: {
    default: "Hello, I would like information about custom car air fresheners.",
    waTek: "Hello, I would like information about single-layer car air fresheners.",
    waSel: "Hello, I would like information about cellulose car air fresheners.",
    waScents: "Hello, I would like information about fragrance options.",
    waQuestion: "Hello, I have a question about car air freshener production.",
  },
  de: {
    default: "Hallo, ich möchte Informationen über Auto-Lufterfrischer mit Logo erhalten.",
    waTek: "Hallo, ich möchte Informationen über einlagige Auto-Lufterfrischer erhalten.",
    waSel: "Hallo, ich möchte Informationen über Zellulose-Auto-Lufterfrischer erhalten.",
    waScents: "Hallo, ich möchte Informationen zu Duftoptionen erhalten.",
    waQuestion: "Hallo, ich habe eine Frage zur Produktion von Auto-Lufterfrischern.",
  },
  fr: {
    default: "Bonjour, je souhaite obtenir des informations sur les désodorisants auto personnalisés.",
    waTek: "Bonjour, je souhaite des informations sur les désodorisants auto simple couche.",
    waSel: "Bonjour, je souhaite des informations sur les désodorisants auto en cellulose.",
    waScents: "Bonjour, je souhaite des informations sur les parfums disponibles.",
    waQuestion: "Bonjour, j’ai une question sur la production de désodorisants auto.",
  },
  ar: {
    default: "مرحباً، أريد معلومات حول معطرات السيارات المطبوعة بالشعار.",
    waTek: "مرحباً، أريد معلومات حول معطر السيارة طبقة واحدة.",
    waSel: "مرحباً، أريد معلومات حول معطر السيارة السليلوز.",
    waScents: "مرحباً، أريد معلومات حول خيارات الروائح.",
    waQuestion: "مرحباً، لدي سؤال حول إنتاج معطرات السيارات.",
  },
};

export function wa(lang: Lang, key: keyof typeof waTexts.tr = "default") {
  return `https://wa.me/${phone}?text=${encodeURIComponent(waTexts[lang][key])}`;
}
