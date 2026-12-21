import type { Lang } from "@/components/i18n";

/* Texts that the old site kept inside components (ScrollStory, Production)
   plus a few short labels the new layout needs. All five languages. */

type UI = {
  storyTitle: string;
  storyText: string;
  videos: [string, string][];
  scroll: string;
  menu: string;
  close: string;
  language: string;
  piece: string;
  perThousand: string;
  front: string;
  back: string;
  play: string;
  backTop: string;
  address: string;
};

export const ui: Record<Lang, UI> = {
  tr: {
    storyTitle: "Ürün fikrinden paketli teslimata kadar tek süreç.",
    storyText: "Tasarım, baskı, kesim, esans ve paketleme aşamaları kendi imalatımızda kontrol edilir.",
    videos: [
      ["Baskı", "Logo ve tasarım baskı sürecine alınır."],
      ["Kesim", "Ürün formu özel kesimle hazırlanır."],
      ["Esans", "Seçilen koku ürüne kontrollü şekilde uygulanır."],
      ["Paketleme", "Ürünler sevkiyata hazır şekilde paketlenir."],
    ],
    scroll: "Kaydır",
    menu: "Menü",
    close: "Kapat",
    language: "Dil",
    piece: "adet",
    perThousand: "1.000 adet fiyatı",
    front: "Ön yüz",
    back: "Arka yüz",
    play: "Atölyeden",
    backTop: "Yukarı",
    address: "Adres",
  },
  en: {
    storyTitle: "From product idea to packaged delivery in one process.",
    storyText: "Design, printing, cutting, scent application and packaging are controlled in our own production.",
    videos: [
      ["Printing", "Logo and design are taken into the printing process."],
      ["Cutting", "The product shape is prepared with custom cutting."],
      ["Scent", "The selected scent is applied in a controlled way."],
      ["Packaging", "Products are packaged ready for shipment."],
    ],
    scroll: "Scroll",
    menu: "Menu",
    close: "Close",
    language: "Language",
    piece: "pcs",
    perThousand: "Price per 1,000 pcs",
    front: "Front",
    back: "Back",
    play: "From the workshop",
    backTop: "Top",
    address: "Address",
  },
  de: {
    storyTitle: "Von der Produktidee bis zur verpackten Lieferung.",
    storyText: "Design, Druck, Schnitt, Duftauftrag und Verpackung werden in unserer eigenen Produktion kontrolliert.",
    videos: [
      ["Druck", "Logo und Design gehen in den Druckprozess."],
      ["Schnitt", "Die Produktform wird mit Sonderform vorbereitet."],
      ["Duft", "Der ausgewählte Duft wird kontrolliert aufgetragen."],
      ["Verpackung", "Produkte werden versandfertig verpackt."],
    ],
    scroll: "Scrollen",
    menu: "Menü",
    close: "Schließen",
    language: "Sprache",
    piece: "Stk.",
    perThousand: "Preis pro 1.000 Stk.",
    front: "Vorderseite",
    back: "Rückseite",
    play: "Aus der Werkstatt",
    backTop: "Nach oben",
    address: "Adresse",
  },
  fr: {
    storyTitle: "De l’idée produit à la livraison emballée.",
    storyText: "Le design, l’impression, la découpe, le parfum et l’emballage sont contrôlés dans notre propre production.",
    videos: [
      ["Impression", "Le logo et le design passent en impression."],
      ["Découpe", "La forme du produit est préparée par découpe."],
      ["Parfum", "Le parfum choisi est appliqué de manière contrôlée."],
      ["Emballage", "Les produits sont emballés pour l’expédition."],
    ],
    scroll: "Défiler",
    menu: "Menu",
    close: "Fermer",
    language: "Langue",
    piece: "pcs",
    perThousand: "Prix pour 1 000 pcs",
    front: "Recto",
    back: "Verso",
    play: "À l’atelier",
    backTop: "Haut",
    address: "Adresse",
  },
  ar: {
    storyTitle: "من فكرة المنتج إلى التسليم المغلف في عملية واحدة.",
    storyText: "يتم التحكم في التصميم والطباعة والقص وتطبيق الرائحة والتغليف داخل إنتاجنا الخاص.",
    videos: [
      ["الطباعة", "يتم إدخال الشعار والتصميم إلى مرحلة الطباعة."],
      ["القص", "يتم تجهيز شكل المنتج بالقص الخاص."],
      ["الرائحة", "يتم تطبيق الرائحة المختارة بشكل متحكم."],
      ["التغليف", "يتم تغليف المنتجات وتجهيزها للشحن."],
    ],
    scroll: "مرر",
    menu: "القائمة",
    close: "إغلاق",
    language: "اللغة",
    piece: "قطعة",
    perThousand: "سعر 1000 قطعة",
    front: "الوجه",
    back: "الخلف",
    play: "من الورشة",
    backTop: "للأعلى",
    address: "العنوان",
  },
};

export const scents: string[][] = [
  ["Okyanus", "Sakız", "Portakal", "Çilek", "Limon", "Bahar", "Fresh", "Mentol", "Hanımeli", "Mango", "Elma", "Lavanta", "Vanilya", "Blackberry", "Latte", "Çam", "Kavun", "Tropik Meyve", "Burcu", "Kiraz Çiçeği"],
  ["Bambu", "Rain Forest", "Jeune France", "Hollywood", "One Million", "Areon Vanilya", "Woody", "Little Trees New Car", "Amerikan Vanilya", "Black Ice"],
  ["Tom Ford Black Orchid", "Invictus", "Boss", "Jampol", "Angel", "Zafira", "Issey Miyake", "Burberry Weekend", "Sauvage", "Bleu de Chanel"],
];

export const prices = {
  tek: ["2.500 TL", "2.700 TL", "2.900 TL"],
  sel: ["3.500 TL", "3.700 TL", "3.800 TL"],
  extras: ["+200 TL", "+75 TL", "+900 TL"],
};

export const phoneDisplay = "0 (531) 723 48 01";
export const mail = "burak.kutluk2@gmail.com";
export const instagram = "kutlukpromosyon";
export const mapsOpenUrl =
  "https://www.google.com/maps/search/?api=1&query=Maltepe%2C%20Davutpa%C5%9Fa%20Cd.%20G%C3%BCven%20%C4%B0%C5%9F%20Merkezi%20No%3A83%20C%20Blok%20No%3A251%20Zeytinburnu%20%C4%B0stanbul";
export const mapsEmbedUrl =
  "https://www.google.com/maps?q=Maltepe%20Davutpa%C5%9Fa%20Cd.%20G%C3%BCven%20%C4%B0%C5%9F%20Merkezi%20No%3A83%20C%20Blok%20No%3A251%20Zeytinburnu%20%C4%B0stanbul&z=16&output=embed";
