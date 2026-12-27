import "server-only";
import type { Lang } from "@/components/i18n";

/** The price calculator and the PDF offer. `{…}` are filled in the browser; a line whose value is empty is left out. */
export type CalcText = {
  title: string;
  text: string;
  steps: { product: string; qty: string; group: string; scent: string; extras: string };
  optional: string;
  tek: string;
  tekDesc: string;
  tekDays: string;
  sel: string;
  selDesc: string;
  selDays: string;
  size: string;
  sizeText: string;
  groups: [string, string, string];
  groupSub: [string, string, string];
  /** shown under the perfume-like scents */
  likeNote: string;
  scents: [string[], string[], string[]];
  allScents: string;
  extras: [string, string, string];
  none: string;
  total: string;
  forQty: string;
  each: string;
  over: string;
  special: string;
  bigOrder: string;
  sampleSet: string;
  vat: string;
  vatOut: string;
  vatIn: string;
  ready: string;
  readyDay: string;
  cta: string;
  pdf: string;
  pdfBusy: string;
  front: string;
  back: string;
  yourLogo: string;
  compareHead: string;
  compare: [string, string, string][];
  note: string;
  msg: string;
  ownLine: string;
  offer: {
    title: string;
    no: string;
    date: string;
    unit: string;
    sum: string;
    vat: string;
    grand: string;
    time: string;
    timeText: string;
    pay: string;
    payText: string;
    ship: string;
    shipText: string;
    note: string;
    preview: string;
  };
};

const TR_SCENTS: CalcText["scents"] = [
  ["Okyanus", "Sakız", "Portakal", "Çilek", "Limon", "Bahar", "Fresh", "Mentol", "Hanımeli", "Mango", "Elma", "Lavanta", "Vanilya", "Blackberry", "Latte", "Çam", "Kavun", "Tropik Meyve", "Burcu", "Kiraz Çiçeği"],
  ["Bambu", "Rain Forest", "Jeune France", "Hollywood", "One Million", "Areon Vanilya", "Woody", "Little Trees New Car", "Amerikan Vanilya", "Black Ice"],
  ["Tom Ford Black Orchid", "Invictus", "Boss", "Jampol", "Angel", "Zafira", "Issey Miyake", "Burberry Weekend", "Sauvage", "Bleu de Chanel"],
];
/** the workshop's own names, added to messages from other languages */
export const workshopScents = TR_SCENTS;

export const calcText: Record<Lang, CalcText> = {
  tr: {
    title: "Kokunuzu oluşturun, fiyatını görün.",
    text: "Siz seçtikçe fiyat değişir. Bitince seçiminiz tek dokunuşla WhatsApp'a gider, isterseniz PDF teklif olarak iner.",
    steps: { product: "Ürün", qty: "Adet", group: "Esans grubu", scent: "Koku", extras: "Ekstralar" },
    optional: "İsteğe bağlı",
    tek: "Tek Kat",
    tekDesc: "Ekonomik karton yapı. Çok kişiye dağıtacaksanız doğru seçim.",
    tekDays: "3-4 gün kalıcılık",
    sel: "Selüloz",
    selDesc: "Daha kalın, kokusu daha uzun süren premium seçenek. İç koku kartı vardır.",
    selDays: "7 güne kadar kalıcılık",
    size: "Ölçü",
    sizeText: "Standart 50 cm²: 7x7, 8x6 veya 10x5 cm gibi",
    groups: ["Standart", "Parfüm", "VIP"],
    groupSub: ["En çok tercih edilen, ekonomik kokular.", "Daha karakterli, bilinen kokulara yakın esanslar.", "Markasını öne çıkarmak isteyenler için özel esanslar."],
    likeNote: "Bilinen kokulara benzer esanslardır, adı geçen markalarla bağlantımız yoktur.",
    scents: TR_SCENTS,
    allScents: "40 kokunun hepsi",
    extras: ["Özel kesim", "3D kesim", "Yoğun / SAF koku"],
    none: "Yok",
    total: "Toplam",
    forQty: "{q} adet için",
    each: "Tanesi",
    over: "10.000 üzeri",
    special: "Size özel teklif",
    bigOrder: "10.000 adedin üzerinde fiyatı size özel veriyoruz, WhatsApp'tan yazmanız yeterli.",
    sampleSet: "10.000 adet ve üzeri siparişlerde 40 kokuluk numune seti gönderiyoruz.",
    vat: "KDV dahil göster",
    vatOut: "KDV hariç",
    vatIn: "%20 KDV dahil",
    ready: "Tasarımı bugün onaylarsanız",
    readyDay: "{d} civarında kargoda",
    cta: "Bu seçimle teklif al",
    pdf: "PDF teklif indir",
    pdfBusy: "Hazırlanıyor…",
    front: "Ön",
    back: "Arka",
    yourLogo: "Sizin logonuz",
    compareHead: "Karşılaştırma",
    compare: [["Kalıcılık", "3-4 gün", "7 güne kadar"], ["Yapı", "Tek kat karton", "Kalın selüloz"], ["Ölçü", "50 cm²", "50 cm²"], ["En az", "1.000 adet", "1.000 adet"], ["Üretim", "12 iş günü", "12 iş günü"]],
    note: "Kesin fiyatı tasarımınızı gördükten sonra WhatsApp'tan onaylıyoruz. Ödeme havale ile, kargo alıcıya aittir.",
    msg: "Merhaba, şu seçimle teklif almak istiyorum:\n• Ürün: {p}\n• Adet: {q}\n• Esans grubu: {g}\n• Koku: {s}\n• Ekstralar: {e}\n• Sitedeki fiyat: {t}\n• {own}",
    ownLine: "Logomu sitedeki önizlemede denedim, görseli ayrıca gönderebilirim.",
    offer: {
      title: "Ön teklif",
      no: "Teklif no",
      date: "Tarih",
      unit: "Birim fiyat",
      sum: "Ara toplam",
      vat: "KDV (%20)",
      grand: "KDV dahil toplam",
      time: "Üretim",
      timeText: "Tasarım onayından sonra 12 iş günü",
      pay: "Ödeme",
      payText: "Havale",
      ship: "Kargo",
      shipText: "Alıcıya ait, Türkiye içi yaklaşık 250 TL",
      note: "Bu belge sitedeki hesaplayıcıyla oluşturulmuş bir ön tekliftir, fatura yerine geçmez. Kesin fiyat, tasarım görüldükten sonra WhatsApp'tan onaylanır.",
      preview: "Önizleme temsilidir",
    },
  },
  en: {
    title: "Build your freshener, see the price.",
    text: "The price changes as you choose. When you are done, send your choice to WhatsApp in one tap or download it as a PDF offer.",
    steps: { product: "Product", qty: "Quantity", group: "Scent group", scent: "Scent", extras: "Extras" },
    optional: "Optional",
    tek: "Single Layer",
    tekDesc: "Economical card. The right pick if you hand them out to many people.",
    tekDays: "Lasts 3-4 days",
    sel: "Cellulose",
    selDesc: "The premium option: thicker, with an inner scent card and a longer-lasting scent.",
    selDays: "Lasts up to 7 days",
    size: "Size",
    sizeText: "Standard 50 cm², e.g. 7x7, 8x6 or 10x5 cm",
    groups: ["Standard", "Perfume", "VIP"],
    groupSub: ["The most popular, economical scents.", "More character, close to well-known fragrances.", "Special scents for brands that want to stand out."],
    likeNote: "These scents resemble well-known fragrances; we have no connection to the brands named.",
    scents: [
      ["Ocean", "Bubblegum", "Orange", "Strawberry", "Lemon", "Spring", "Fresh", "Menthol", "Honeysuckle", "Mango", "Apple", "Lavender", "Vanilla", "Blackberry", "Latte", "Pine", "Melon", "Tropical Fruit", "Burcu", "Cherry Blossom"],
      ["Bamboo", "Rain Forest", "Jeune France", "Hollywood", "One Million", "Areon Vanilla", "Woody", "Little Trees New Car", "American Vanilla", "Black Ice"],
      TR_SCENTS[2],
    ],
    allScents: "All 40 scents",
    extras: ["Custom shape", "3D cut", "Intense / pure scent"],
    none: "None",
    total: "Total",
    forQty: "for {q} pcs",
    each: "Each",
    over: "Over 10,000",
    special: "Your own quote",
    bigOrder: "Above 10,000 pieces we price your order individually; just message us on WhatsApp.",
    sampleSet: "For orders of 10,000 pieces and above we send a sample set with 40 scents.",
    vat: "Show with Turkish VAT",
    vatOut: "VAT excluded",
    vatIn: "20% VAT included",
    ready: "If you approve the design today",
    readyDay: "ships around {d}",
    cta: "Get a quote for this",
    pdf: "Download PDF offer",
    pdfBusy: "Preparing…",
    front: "Front",
    back: "Back",
    yourLogo: "Your logo",
    compareHead: "Compare",
    compare: [["Lasts", "3-4 days", "up to 7 days"], ["Build", "Single-layer card", "Thick cellulose"], ["Size", "50 cm²", "50 cm²"], ["Minimum", "1,000 pcs", "1,000 pcs"], ["Production", "12 business days", "12 business days"]],
    note: "We confirm the final price on WhatsApp once we have seen your design. Payment by bank transfer; shipping is paid by the buyer.",
    msg: "Hello, I would like a quote for:\n• Product: {p}\n• Quantity: {q}\n• Scent group: {g}\n• Scent: {s}\n• Extras: {e}\n• Price on the website: {t}\n• {own}",
    ownLine: "I tried my logo in the preview on your website and can send the image.",
    offer: {
      title: "Preliminary offer",
      no: "Offer no.",
      date: "Date",
      unit: "Unit price",
      sum: "Subtotal",
      vat: "Turkish VAT (20%)",
      grand: "Total incl. VAT",
      time: "Production",
      timeText: "12 business days after design approval",
      pay: "Payment",
      payText: "Bank transfer",
      ship: "Shipping",
      shipText: "Paid by the buyer, quoted per address",
      note: "This preliminary offer was created with the calculator on our website and is not an invoice. The final price is confirmed on WhatsApp once we have seen the design.",
      preview: "Preview is indicative",
    },
  },
  de: {
    title: "Duft zusammenstellen, Preis sehen.",
    text: "Der Preis ändert sich mit jeder Auswahl. Am Ende geht alles mit einem Tipp an WhatsApp oder als PDF-Angebot auf Ihr Gerät.",
    steps: { product: "Produkt", qty: "Menge", group: "Duftgruppe", scent: "Duft", extras: "Extras" },
    optional: "Optional",
    tek: "Einlagig",
    tekDesc: "Wirtschaftlicher Karton. Richtig, wenn Sie an viele Menschen verteilen.",
    tekDays: "Hält 3-4 Tage",
    sel: "Zellulose",
    selDesc: "Die Premium-Variante: dicker, mit innerer Duftkarte und länger anhaltendem Duft.",
    selDays: "Hält bis zu 7 Tage",
    size: "Größe",
    sizeText: "Standard 50 cm², z. B. 7x7, 8x6 oder 10x5 cm",
    groups: ["Standard", "Parfüm", "VIP"],
    groupSub: ["Die beliebtesten, wirtschaftlichen Düfte.", "Mehr Charakter, nah an bekannten Düften.", "Besondere Düfte für Marken, die auffallen wollen."],
    likeNote: "Diese Düfte ähneln bekannten Parfüms; zu den genannten Marken besteht keine Verbindung.",
    scents: [
      ["Ozean", "Kaugummi", "Orange", "Erdbeere", "Zitrone", "Frühling", "Fresh", "Menthol", "Geißblatt", "Mango", "Apfel", "Lavendel", "Vanille", "Brombeere", "Latte", "Kiefer", "Melone", "Tropenfrüchte", "Burcu", "Kirschblüte"],
      ["Bambus", "Rain Forest", "Jeune France", "Hollywood", "One Million", "Areon Vanille", "Woody", "Little Trees New Car", "Amerikanische Vanille", "Black Ice"],
      TR_SCENTS[2],
    ],
    allScents: "Alle 40 Düfte",
    extras: ["Sonderform", "3D-Schnitt", "Intensiver / reiner Duft"],
    none: "Keine",
    total: "Gesamt",
    forQty: "für {q} Stück",
    each: "Pro Stück",
    over: "Über 10.000",
    special: "Individuelles Angebot",
    bigOrder: "Über 10.000 Stück kalkulieren wir individuell; schreiben Sie uns einfach per WhatsApp.",
    sampleSet: "Ab 10.000 Stück senden wir ein Musterset mit 40 Düften.",
    vat: "Mit türkischer MwSt. anzeigen",
    vatOut: "zzgl. MwSt.",
    vatIn: "inkl. 20 % MwSt.",
    ready: "Bei Freigabe des Designs heute",
    readyDay: "Versand etwa am {d}",
    cta: "Angebot für diese Auswahl",
    pdf: "PDF-Angebot laden",
    pdfBusy: "Wird erstellt…",
    front: "Vorne",
    back: "Hinten",
    yourLogo: "Ihr Logo",
    compareHead: "Vergleich",
    compare: [["Haltbarkeit", "3-4 Tage", "bis zu 7 Tage"], ["Aufbau", "Einlagiger Karton", "Dicke Zellulose"], ["Größe", "50 cm²", "50 cm²"], ["Minimum", "1.000 Stück", "1.000 Stück"], ["Produktion", "12 Werktage", "12 Werktage"]],
    note: "Den endgültigen Preis bestätigen wir per WhatsApp, sobald wir Ihr Design gesehen haben. Zahlung per Überweisung, Versandkosten trägt der Käufer.",
    msg: "Hallo, ich möchte ein Angebot für:\n• Produkt: {p}\n• Menge: {q}\n• Duftgruppe: {g}\n• Duft: {s}\n• Extras: {e}\n• Preis auf der Website: {t}\n• {own}",
    ownLine: "Ich habe mein Logo in der Vorschau auf Ihrer Website getestet und kann das Bild senden.",
    offer: {
      title: "Unverbindliches Angebot",
      no: "Angebotsnr.",
      date: "Datum",
      unit: "Stückpreis",
      sum: "Zwischensumme",
      vat: "Türkische MwSt. (20 %)",
      grand: "Gesamt inkl. MwSt.",
      time: "Produktion",
      timeText: "12 Werktage nach Designfreigabe",
      pay: "Zahlung",
      payText: "Banküberweisung",
      ship: "Versand",
      shipText: "Trägt der Käufer, je nach Adresse",
      note: "Dieses unverbindliche Angebot wurde mit dem Rechner auf unserer Website erstellt und ist keine Rechnung. Der endgültige Preis wird per WhatsApp bestätigt, sobald das Design vorliegt.",
      preview: "Vorschau ist unverbindlich",
    },
  },
  fr: {
    title: "Composez votre désodorisant, voyez le prix.",
    text: "Le prix change à chaque choix. À la fin, envoyez votre sélection sur WhatsApp d'un geste ou téléchargez-la en devis PDF.",
    steps: { product: "Produit", qty: "Quantité", group: "Famille", scent: "Parfum", extras: "Options" },
    optional: "Facultatif",
    tek: "Simple couche",
    tekDesc: "Carton économique. Le bon choix pour distribuer au plus grand nombre.",
    tekDays: "Tient 3-4 jours",
    sel: "Cellulose",
    selDesc: "L'option premium : plus épaisse, avec carte parfumée intérieure et tenue plus longue.",
    selDays: "Tient jusqu'à 7 jours",
    size: "Taille",
    sizeText: "Standard 50 cm², par ex. 7x7, 8x6 ou 10x5 cm",
    groups: ["Standard", "Parfum", "VIP"],
    groupSub: ["Les parfums économiques les plus demandés.", "Plus de caractère, proches de parfums connus.", "Des parfums à part pour les marques qui veulent se distinguer."],
    likeNote: "Ces parfums rappellent des fragrances connues ; nous n'avons aucun lien avec les marques citées.",
    scents: [
      ["Océan", "Chewing-gum", "Orange", "Fraise", "Citron", "Printemps", "Fresh", "Menthol", "Chèvrefeuille", "Mangue", "Pomme", "Lavande", "Vanille", "Mûre", "Latte", "Pin", "Melon", "Fruits tropicaux", "Burcu", "Fleur de cerisier"],
      ["Bambou", "Rain Forest", "Jeune France", "Hollywood", "One Million", "Vanille Areon", "Woody", "Little Trees New Car", "Vanille américaine", "Black Ice"],
      TR_SCENTS[2],
    ],
    allScents: "Les 40 parfums",
    extras: ["Découpe spéciale", "Découpe 3D", "Parfum intense / pur"],
    none: "Aucune",
    total: "Total",
    forQty: "pour {q} pièces",
    each: "L'unité",
    over: "Plus de 10 000",
    special: "Devis sur mesure",
    bigOrder: "Au-delà de 10 000 pièces, le prix est établi sur mesure ; écrivez-nous sur WhatsApp.",
    sampleSet: "Dès 10 000 pièces, nous envoyons un coffret de 40 parfums.",
    vat: "Afficher avec la TVA turque",
    vatOut: "hors TVA",
    vatIn: "TVA 20 % incluse",
    ready: "Si vous validez la maquette aujourd'hui",
    readyDay: "expédition vers le {d}",
    cta: "Demander un devis",
    pdf: "Télécharger le devis PDF",
    pdfBusy: "En préparation…",
    front: "Recto",
    back: "Verso",
    yourLogo: "Votre logo",
    compareHead: "Comparer",
    compare: [["Tenue", "3-4 jours", "jusqu'à 7 jours"], ["Structure", "Carton simple", "Cellulose épaisse"], ["Taille", "50 cm²", "50 cm²"], ["Minimum", "1 000 pièces", "1 000 pièces"], ["Production", "12 jours ouvrés", "12 jours ouvrés"]],
    note: "Le prix définitif est confirmé sur WhatsApp après examen de votre visuel. Paiement par virement ; frais d'envoi à la charge de l'acheteur.",
    msg: "Bonjour, je souhaite un devis pour :\n• Produit : {p}\n• Quantité : {q}\n• Famille : {g}\n• Parfum : {s}\n• Options : {e}\n• Prix sur le site : {t}\n• {own}",
    ownLine: "J'ai essayé mon logo dans l'aperçu de votre site et je peux envoyer l'image.",
    offer: {
      title: "Devis indicatif",
      no: "Devis n°",
      date: "Date",
      unit: "Prix unitaire",
      sum: "Sous-total",
      vat: "TVA turque (20 %)",
      grand: "Total TVA incluse",
      time: "Production",
      timeText: "12 jours ouvrés après validation de la maquette",
      pay: "Paiement",
      payText: "Virement bancaire",
      ship: "Livraison",
      shipText: "À la charge de l'acheteur, selon l'adresse",
      note: "Ce devis indicatif a été créé avec le calculateur de notre site et ne vaut pas facture. Le prix définitif est confirmé sur WhatsApp après examen du visuel.",
      preview: "Aperçu indicatif",
    },
  },
  ar: {
    title: "صمّم معطرك وشاهد السعر.",
    text: "يتغير السعر مع كل اختيار. عند الانتهاء أرسل اختيارك إلى واتساب بلمسة واحدة أو حمّله كعرض PDF.",
    steps: { product: "المنتج", qty: "الكمية", group: "مجموعة الرائحة", scent: "الرائحة", extras: "الإضافات" },
    optional: "اختياري",
    tek: "طبقة واحدة",
    tekDesc: "كرتون اقتصادي، الخيار المناسب للتوزيع على عدد كبير من الناس.",
    tekDays: "تدوم 3-4 أيام",
    sel: "سليلوز",
    selDesc: "الخيار الفاخر: أسمك، مع بطاقة عطر داخلية ورائحة تدوم أكثر.",
    selDays: "تدوم حتى 7 أيام",
    size: "المقاس",
    sizeText: "القياسي 50 سم²، مثل 7x7 أو 8x6 أو 10x5 سم",
    groups: ["قياسي", "عطري", "VIP"],
    groupSub: ["الروائح الاقتصادية الأكثر طلباً.", "روائح ذات طابع أوضح قريبة من عطور معروفة.", "روائح خاصة للعلامات التي تريد التميز."],
    likeNote: "هذه روائح مشابهة لعطور معروفة، ولا تربطنا أي علاقة بالعلامات المذكورة.",
    scents: [
      ["محيط", "علكة", "برتقال", "فراولة", "ليمون", "ربيع", "فريش", "منثول", "زهر العسل", "مانجو", "تفاح", "لافندر", "فانيليا", "توت أسود", "لاتيه", "صنوبر", "شمام", "فواكه استوائية", "بورجو", "زهر الكرز"],
      ["بامبو", "Rain Forest", "Jeune France", "Hollywood", "One Million", "Areon Vanilla", "Woody", "Little Trees New Car", "American Vanilla", "Black Ice"],
      TR_SCENTS[2],
    ],
    allScents: "كل الروائح الأربعين",
    extras: ["قص خاص", "قص ثلاثي الأبعاد", "رائحة مركزة / نقية"],
    none: "لا شيء",
    total: "المجموع",
    forQty: "لـ {q} قطعة",
    each: "للقطعة",
    over: "أكثر من 10000",
    special: "عرض خاص بك",
    bigOrder: "لأكثر من 10000 قطعة نقدم سعراً خاصاً، راسلنا عبر واتساب.",
    sampleSet: "للطلبات من 10000 قطعة فأكثر نرسل طقم عينات من 40 رائحة.",
    vat: "عرض السعر مع الضريبة التركية",
    vatOut: "دون الضريبة",
    vatIn: "شامل ضريبة 20%",
    ready: "إذا وافقت على التصميم اليوم",
    readyDay: "يُشحن حوالي {d}",
    cta: "اطلب عرضاً لهذا الاختيار",
    pdf: "تحميل عرض PDF",
    pdfBusy: "قيد التحضير…",
    front: "الأمام",
    back: "الخلف",
    yourLogo: "شعارك",
    compareHead: "مقارنة",
    compare: [["المدة", "3-4 أيام", "حتى 7 أيام"], ["التركيب", "كرتون طبقة واحدة", "سليلوز سميك"], ["المقاس", "50 سم²", "50 سم²"], ["الحد الأدنى", "1000 قطعة", "1000 قطعة"], ["الإنتاج", "12 يوم عمل", "12 يوم عمل"]],
    note: "نؤكد السعر النهائي عبر واتساب بعد رؤية التصميم. الدفع بحوالة بنكية وتكلفة الشحن على المشتري.",
    msg: "مرحباً، أريد عرض سعر لـ:\n• المنتج: {p}\n• الكمية: {q}\n• مجموعة الرائحة: {g}\n• الرائحة: {s}\n• الإضافات: {e}\n• السعر على الموقع: {t}\n• {own}",
    ownLine: "جربت شعاري في المعاينة على موقعكم ويمكنني إرسال الصورة.",
    offer: {
      title: "عرض سعر أولي",
      no: "رقم العرض",
      date: "التاريخ",
      unit: "سعر القطعة",
      sum: "المجموع الفرعي",
      vat: "الضريبة التركية (20%)",
      grand: "الإجمالي شامل الضريبة",
      time: "الإنتاج",
      timeText: "12 يوم عمل بعد اعتماد التصميم",
      pay: "الدفع",
      payText: "حوالة بنكية",
      ship: "الشحن",
      shipText: "على المشتري حسب العنوان",
      note: "أُنشئ هذا العرض الأولي بحاسبة موقعنا ولا يُعد فاتورة. يُؤكد السعر النهائي عبر واتساب بعد رؤية التصميم.",
      preview: "المعاينة تقريبية",
    },
  },
};
