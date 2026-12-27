import "server-only";
import type { Lang } from "@/components/i18n";

export type ReviewText = { title: string; text: string; prev: string; next: string };

export const reviewText: Record<Lang, ReviewText> = {
  tr: { title: "Müşterilerimiz anlatıyor.", text: "Türkiye'den ve yurt dışından sipariş verenlerin kendi sözleri.", prev: "Önceki yorum", next: "Sonraki yorum" },
  en: { title: "In our customers' words.", text: "What people who ordered from Turkey and abroad say.", prev: "Previous review", next: "Next review" },
  de: { title: "Das sagen unsere Kunden.", text: "Kunden aus der Türkei und dem Ausland über ihre Bestellung.", prev: "Vorherige Bewertung", next: "Nächste Bewertung" },
  fr: { title: "Nos clients en parlent.", text: "Ce que disent ceux qui ont commandé en Turquie et à l'étranger.", prev: "Avis précédent", next: "Avis suivant" },
  ar: { title: "عملاؤنا يتحدثون.", text: "ما يقوله من طلب منا من تركيا ومن الخارج.", prev: "التقييم السابق", next: "التقييم التالي" },
};
