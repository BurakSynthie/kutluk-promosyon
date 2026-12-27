import "server-only";
import type { Lang } from "@/components/i18n";

export type ConsentText = { label: string; text: string; more: string; yes: string; no: string };

export const consentText: Record<Lang, ConsentText> = {
  tr: { label: "Çerez tercihi", text: "Ziyaretleri Google Analytics ile ölçebilir miyiz? Reddetseniz de site aynı çalışır.", more: "Ayrıntılar", yes: "İzin ver", no: "Reddet" },
  en: { label: "Cookie choice", text: "May we measure visits with Google Analytics? The site works the same if you decline.", more: "Details", yes: "Allow", no: "Decline" },
  de: { label: "Cookie-Auswahl", text: "Dürfen wir Besuche mit Google Analytics messen? Die Seite funktioniert auch ohne.", more: "Details", yes: "Erlauben", no: "Ablehnen" },
  fr: { label: "Choix des cookies", text: "Pouvons-nous mesurer les visites avec Google Analytics ? Le site fonctionne aussi sans.", more: "Détails", yes: "Accepter", no: "Refuser" },
  ar: { label: "اختيار ملفات الارتباط", text: "هل تسمح لنا بقياس الزيارات عبر Google Analytics؟ يعمل الموقع بالشكل نفسه إن رفضت.", more: "التفاصيل", yes: "أوافق", no: "أرفض" },
};
