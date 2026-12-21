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
  worldEyebrow: string;
  worldTitle: string;
  worldText: string;
  worldStats: [string, string][];
  worldDrag: string;
  chatEyebrow: string;
  chatTitle: string;
  chatText: string;
  chatName: string;
  chatStatus: string;
  chatHint: string;
  fab: string;
  liveFrom: string;
  showEyebrow: string;
  showTitle: string;
  showText: string;
  realWork: string;
  reel: [string, string][];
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
    worldEyebrow: "Dünya geneli gönderim",
    worldTitle: "İstanbul'dan dünyanın her yerine.",
    worldText: "Türkiye'nin 81 iline ve dünya geneline gönderim yapıyoruz. Siparişiniz kendi atölyemizde üretilir, paketlenir ve kapınıza kadar gelir.",
    worldStats: [["81 İl", "Türkiye geneli"], ["Dünya", "Uluslararası gönderim"], ["12 İş Günü", "Üretim süresi"]],
    worldDrag: "Küreyi çevirmek için sürükleyin",
    chatEyebrow: "WhatsApp",
    chatTitle: "Logonuzu gönderin, fiyatı hemen öğrenin.",
    chatText: "Merak ettiğinizi asistanımıza hemen sorun; teklif, esans seçimi, tasarım ve sipariş için WhatsApp'tan yazın.",
    chatName: "Kutluk Promosyon",
    chatStatus: "WhatsApp üzerinden yazın",
    chatHint: "Mesajınız hazır, tek dokunuşla gönderin",
    fab: "WhatsApp'tan yazın",
    liveFrom: "Atölyeden",
    showEyebrow: "Ürettiklerimiz",
    showTitle: "Her şekil. Her logo.",
    showText: "Kare, altıgen, araba ya da kendi logonuzun silüeti: özel kesimle tasarımınızı birebir üretiyoruz. Aşağıdakiler gerçek müşteri siparişleri.",
    realWork: "Gerçek sipariş",
    reel: [["Baskı", "Logo ve tasarım baskı sürecine alınır."], ["Kesim", "Ürün formu özel kesimle hazırlanır."], ["İp takma", "Her ürüne askı ipi makinede takılır."], ["Esans", "Seçilen koku ürüne kontrollü şekilde uygulanır."], ["Paketleme", "Ürünler tek tek poşetlenir."], ["Sevkiyat", "Koliler hazır, yola çıkmayı bekliyor."]],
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
    worldEyebrow: "Worldwide shipping",
    worldTitle: "From Istanbul to anywhere in the world.",
    worldText: "We ship to all 81 provinces of Turkey and worldwide. Your order is produced and packed in our own workshop and delivered to your door.",
    worldStats: [["81", "Provinces in Turkey"], ["World", "International shipping"], ["12 Days", "Production time"]],
    worldDrag: "Drag to turn the globe",
    chatEyebrow: "WhatsApp",
    chatTitle: "Send your logo, get your price right away.",
    chatText: "Ask our assistant anything right away; for quotes, scent choice, design and orders, message us on WhatsApp.",
    chatName: "Kutluk Promosyon",
    chatStatus: "Write to us on WhatsApp",
    chatHint: "Your message is ready, send it with one tap",
    fab: "Message us on WhatsApp",
    liveFrom: "From the workshop",
    showEyebrow: "Our work",
    showTitle: "Any shape. Any logo.",
    showText: "Square, hexagon, a car or the outline of your own logo: with custom cutting we produce your design exactly. These are real customer orders.",
    realWork: "Real order",
    reel: [["Printing", "Logo and design are taken into the printing process."], ["Cutting", "The product shape is prepared with custom cutting."], ["Cord", "A hanging cord is fitted to every piece by machine."], ["Scent", "The selected scent is applied in a controlled way."], ["Packaging", "Every piece is bagged one by one."], ["Shipping", "Boxes packed and ready to go."]],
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
    worldEyebrow: "Weltweiter Versand",
    worldTitle: "Von Istanbul in die ganze Welt.",
    worldText: "Wir liefern in alle 81 Provinzen der Türkei und weltweit. Ihre Bestellung wird in unserer eigenen Werkstatt produziert, verpackt und bis zu Ihnen geliefert.",
    worldStats: [["81", "Provinzen in der Türkei"], ["Welt", "Internationaler Versand"], ["12 Tage", "Produktionszeit"]],
    worldDrag: "Ziehen, um den Globus zu drehen",
    chatEyebrow: "WhatsApp",
    chatTitle: "Logo senden, Preis sofort erfahren.",
    chatText: "Fragen Sie unseren Assistenten sofort; für Angebot, Duftauswahl, Design und Bestellung schreiben Sie uns auf WhatsApp.",
    chatName: "Kutluk Promosyon",
    chatStatus: "Schreiben Sie uns auf WhatsApp",
    chatHint: "Ihre Nachricht ist fertig, mit einem Tipp senden",
    fab: "Auf WhatsApp schreiben",
    liveFrom: "Aus der Werkstatt",
    showEyebrow: "Unsere Arbeiten",
    showTitle: "Jede Form. Jedes Logo.",
    showText: "Quadrat, Sechseck, ein Auto oder die Umrisse Ihres Logos: mit Sonderzuschnitt produzieren wir Ihr Design exakt. Das sind echte Kundenaufträge.",
    realWork: "Echter Auftrag",
    reel: [["Druck", "Logo und Design gehen in den Druckprozess."], ["Schnitt", "Die Produktform wird mit Sonderform vorbereitet."], ["Kordel", "Jedes Stück bekommt maschinell seine Aufhängekordel."], ["Duft", "Der ausgewählte Duft wird kontrolliert aufgetragen."], ["Verpackung", "Jedes Stück wird einzeln verpackt."], ["Versand", "Kartons gepackt und versandbereit."]],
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
    worldEyebrow: "Livraison mondiale",
    worldTitle: "D’Istanbul vers le monde entier.",
    worldText: "Nous livrons dans les 81 provinces de Turquie et dans le monde entier. Votre commande est produite et emballée dans notre propre atelier, puis livrée chez vous.",
    worldStats: [["81", "Provinces en Turquie"], ["Monde", "Livraison internationale"], ["12 jours", "Délai de production"]],
    worldDrag: "Faites glisser pour tourner le globe",
    chatEyebrow: "WhatsApp",
    chatTitle: "Envoyez votre logo, recevez votre prix tout de suite.",
    chatText: "Posez vos questions à notre assistant ; pour un devis, le parfum, le design et la commande, écrivez-nous sur WhatsApp.",
    chatName: "Kutluk Promosyon",
    chatStatus: "Écrivez-nous sur WhatsApp",
    chatHint: "Votre message est prêt, envoyez-le d’un geste",
    fab: "Écrire sur WhatsApp",
    liveFrom: "À l’atelier",
    showEyebrow: "Nos réalisations",
    showTitle: "Toutes les formes. Tous les logos.",
    showText: "Carré, hexagone, voiture ou silhouette de votre logo : grâce à la découpe sur mesure, nous produisons votre design à l’identique. Ce sont de vraies commandes clients.",
    realWork: "Commande réelle",
    reel: [["Impression", "Le logo et le design passent en impression."], ["Découpe", "La forme du produit est préparée par découpe."], ["Cordon", "Chaque pièce reçoit son cordon à la machine."], ["Parfum", "Le parfum choisi est appliqué de manière contrôlée."], ["Emballage", "Chaque pièce est emballée une par une."], ["Expédition", "Cartons prêts à partir."]],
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
    worldEyebrow: "شحن إلى جميع أنحاء العالم",
    worldTitle: "من إسطنبول إلى كل مكان في العالم.",
    worldText: "نشحن إلى جميع محافظات تركيا الـ81 وإلى جميع أنحاء العالم. يُنتَج طلبك ويُغلَّف في ورشتنا الخاصة ثم يصل إلى بابك.",
    worldStats: [["81", "محافظة في تركيا"], ["العالم", "شحن دولي"], ["12 يوم عمل", "مدة الإنتاج"]],
    worldDrag: "اسحب لتدوير الكرة",
    chatEyebrow: "واتساب",
    chatTitle: "أرسل شعارك واعرف السعر فوراً.",
    chatText: "اسأل مساعدنا مباشرة؛ وللعروض واختيار الرائحة والتصميم والطلب راسلنا عبر واتساب.",
    chatName: "Kutluk Promosyon",
    chatStatus: "راسلنا على واتساب",
    chatHint: "رسالتك جاهزة، أرسلها بلمسة واحدة",
    fab: "راسلنا على واتساب",
    liveFrom: "من الورشة",
    showEyebrow: "أعمالنا",
    showTitle: "أي شكل. أي شعار.",
    showText: "مربع أو سداسي أو سيارة أو حدود شعارك: بالقص الخاص ننتج تصميمك كما هو تماماً. هذه طلبات حقيقية لعملائنا.",
    realWork: "طلب حقيقي",
    reel: [["الطباعة", "يتم إدخال الشعار والتصميم إلى مرحلة الطباعة."], ["القص", "يتم تجهيز شكل المنتج بالقص الخاص."], ["الخيط", "يُركَّب خيط التعليق لكل قطعة آلياً."], ["الرائحة", "يتم تطبيق الرائحة المختارة بشكل متحكم."], ["التغليف", "تُغلَّف كل قطعة على حدة."], ["الشحن", "الصناديق جاهزة للانطلاق."]],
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
