import type { Lang } from "@/components/i18n";

type Home = {
  price: string;
  priceNote: string;
  try: string;
  edit: string;
  from1000: string;
  qty: string;
  each: string;
  bigOrder: string;
  special: string;
  over: string;
  sampleSet: string;
  yourLogo: string;
  ownLine: string;
  sectorsTitle: string;
  sectorsText: string;
  days: [string, string];
};

export const home: Record<Lang, Home> = {
  tr: {
    price: "Tanesi 2,50 TL'den başlıyor",
    priceNote: "1.000 adetten, KDV hariç",
    try: "Logonuzu deneyin",
    edit: "Şeklini ve rengini seçin",
    from1000: "Adetten Başlar",
    qty: "Adet",
    each: "Tanesi",
    bigOrder: "10.000 adedin üzerinde fiyatı size özel veriyoruz, WhatsApp'tan yazmanız yeterli.",
    special: "Size özel teklif",
    over: "10.000 üzeri",
    sampleSet: "10.000 adet ve üzeri siparişlerde 40 kokuluk numune seti gönderiyoruz.",
    yourLogo: "Sizin logonuz",
    ownLine: "Logomu sitedeki önizlemede denedim, görseli ayrıca gönderebilirim.",
    sectorsTitle: "Hangi işi yapıyorsunuz?",
    sectorsText: "Her sektör araç kokusunu farklı kullanıyor. Sizinkini seçin; hangi ürünün, kaç adedin ve hangi tasarımın uyduğunu görün.",
    days: ["3-4 gün", "7 güne kadar"],
  },
  en: {
    price: "From 2.50 TL each",
    priceNote: "from 1,000 pcs, VAT excluded",
    try: "Try your logo",
    edit: "Choose shape and colour",
    from1000: "Pieces to Start",
    qty: "Quantity",
    each: "Each",
    bigOrder: "Above 10,000 pieces we price your order individually; just message us on WhatsApp.",
    special: "Your own quote",
    over: "Over 10,000",
    sampleSet: "For orders of 10,000 pieces and above we send a 40-scent sample set.",
    yourLogo: "Your logo",
    ownLine: "I tried my logo in the preview on your website and can send the image.",
    sectorsTitle: "What business are you in?",
    sectorsText: "Every industry uses air fresheners differently. Pick yours to see which product, quantity and design fit.",
    days: ["3-4 days", "up to 7 days"],
  },
  de: {
    price: "Ab 2,50 TL pro Stück",
    priceNote: "ab 1.000 Stück, zzgl. MwSt.",
    try: "Logo ausprobieren",
    edit: "Form und Farbe wählen",
    from1000: "Stück Mindestmenge",
    qty: "Menge",
    each: "Pro Stück",
    bigOrder: "Über 10.000 Stück kalkulieren wir individuell; schreiben Sie uns einfach per WhatsApp.",
    special: "Individuelles Angebot",
    over: "Über 10.000",
    sampleSet: "Ab 10.000 Stück senden wir ein Musterset mit 40 Düften.",
    yourLogo: "Ihr Logo",
    ownLine: "Ich habe mein Logo in der Vorschau auf Ihrer Website getestet und kann das Bild senden.",
    sectorsTitle: "In welcher Branche sind Sie?",
    sectorsText: "Jede Branche nutzt Duftanhänger anders. Wählen Sie Ihre und sehen Sie, welches Produkt, welche Menge und welches Design passen.",
    days: ["3-4 Tage", "bis zu 7 Tage"],
  },
  fr: {
    price: "À partir de 2,50 TL pièce",
    priceNote: "dès 1 000 pièces, hors TVA",
    try: "Essayer votre logo",
    edit: "Choisir forme et couleur",
    from1000: "Pièces minimum",
    qty: "Quantité",
    each: "L'unité",
    bigOrder: "Au-delà de 10 000 pièces, le prix est établi sur mesure ; écrivez-nous sur WhatsApp.",
    special: "Devis sur mesure",
    over: "Plus de 10 000",
    sampleSet: "Dès 10 000 pièces, nous envoyons un coffret de 40 parfums.",
    yourLogo: "Votre logo",
    ownLine: "J'ai essayé mon logo dans l'aperçu de votre site et je peux envoyer l'image.",
    sectorsTitle: "Quel est votre métier ?",
    sectorsText: "Chaque secteur utilise les désodorisants à sa façon. Choisissez le vôtre pour voir le produit, la quantité et le design adaptés.",
    days: ["3-4 jours", "jusqu'à 7 jours"],
  },
  ar: {
    price: "تبدأ القطعة من 2.50 ليرة",
    priceNote: "من 1000 قطعة، دون الضريبة",
    try: "جرّب شعارك",
    edit: "اختر الشكل واللون",
    from1000: "قطعة كحد أدنى",
    qty: "الكمية",
    each: "للقطعة",
    bigOrder: "لأكثر من 10000 قطعة نقدم سعراً خاصاً، راسلنا عبر واتساب.",
    special: "عرض خاص بك",
    over: "أكثر من 10000",
    sampleSet: "للطلبات من 10000 قطعة فأكثر نرسل طقم عينات من 40 رائحة.",
    yourLogo: "شعارك",
    ownLine: "جربت شعاري في المعاينة على موقعكم ويمكنني إرسال الصورة.",
    sectorsTitle: "ما هو نشاطك؟",
    sectorsText: "كل قطاع يستخدم المعطرات بطريقته. اختر قطاعك لترى المنتج والكمية والتصميم المناسب.",
    days: ["3-4 أيام", "حتى 7 أيام"],
  },
};
