import "server-only";
import type { Lang } from "@/components/i18n";

/** Words around the articles and product pages. */
export type PagesText = {
  /** {n} minutes */
  read: string;
  toc: string;
  pick: string;
  from: string;
  calc: string;
  studio: string;
  studioText: string;
  faq: string;
  moreOffers: string;
  moreSectors: string;
  moreGuides: string;
  /** WhatsApp message, {t} = page title */
  ask: string;
  askBtn: string;
  /** scent list: price of 1,000 pieces */
  per: string;
};

export const pagesText: Record<Lang, PagesText> = {
  tr: {
    read: "{n} dk okuma",
    toc: "Bu yazıda",
    pick: "Bu iş için önerimiz",
    from: "1.000 adet, KDV hariç",
    calc: "Fiyatını hesapla",
    studio: "Logonuzu deneyin",
    studioText: "Yükleyin, kokunuzun üzerinde hemen görün.",
    faq: "Sık sorulanlar",
    moreOffers: "Diğer ürün sayfaları",
    moreSectors: "Diğer sektörler",
    moreGuides: "Blogdan",
    ask: "Merhaba, sitenizde \"{t}\" sayfasını okudum, bilgi almak istiyorum.",
    askBtn: "WhatsApp'tan sor",
    per: "1.000 adet",
  },
  en: {
    read: "{n} min read",
    toc: "In this article",
    pick: "What we suggest for this",
    from: "1,000 pcs, VAT excluded",
    calc: "Calculate your price",
    studio: "Try your logo",
    studioText: "Upload it and see it on an air freshener.",
    faq: "Common questions",
    moreOffers: "More about our products",
    moreSectors: "Other industries",
    moreGuides: "From the blog",
    ask: "Hello, I read \"{t}\" on your website and would like more information.",
    askBtn: "Ask on WhatsApp",
    per: "1,000 pcs",
  },
  de: {
    read: "{n} Min. Lesezeit",
    toc: "In diesem Beitrag",
    pick: "Unsere Empfehlung dafür",
    from: "1.000 Stück, zzgl. MwSt.",
    calc: "Preis berechnen",
    studio: "Logo ausprobieren",
    studioText: "Hochladen und sofort auf dem Lufterfrischer sehen.",
    faq: "Häufige Fragen",
    moreOffers: "Mehr zu unseren Produkten",
    moreSectors: "Weitere Branchen",
    moreGuides: "Aus dem Blog",
    ask: "Hallo, ich habe auf Ihrer Website „{t}“ gelesen und hätte gern mehr Informationen.",
    askBtn: "Per WhatsApp fragen",
    per: "1.000 Stück",
  },
  fr: {
    read: "{n} min de lecture",
    toc: "Dans cet article",
    pick: "Ce que nous conseillons ici",
    from: "1 000 pièces, hors TVA",
    calc: "Calculer le prix",
    studio: "Essayez votre logo",
    studioText: "Importez-le et voyez-le sur un désodorisant.",
    faq: "Questions fréquentes",
    moreOffers: "En savoir plus sur nos produits",
    moreSectors: "Autres secteurs",
    moreGuides: "Sur le blog",
    ask: "Bonjour, j'ai lu « {t} » sur votre site et je souhaite plus d'informations.",
    askBtn: "Demander sur WhatsApp",
    per: "1 000 pièces",
  },
  ar: {
    read: "قراءة {n} دقائق",
    toc: "في هذا المقال",
    pick: "ما ننصح به هنا",
    from: "1000 قطعة، بدون الضريبة",
    calc: "احسب السعر",
    studio: "جرّب شعارك",
    studioText: "ارفعه وشاهده فوراً على المعطر.",
    faq: "أسئلة شائعة",
    moreOffers: "المزيد عن منتجاتنا",
    moreSectors: "قطاعات أخرى",
    moreGuides: "من المدونة",
    ask: "مرحباً، قرأت «{t}» في موقعكم وأرغب في مزيد من المعلومات.",
    askBtn: "اسأل عبر واتساب",
    per: "1000 قطعة",
  },
};
