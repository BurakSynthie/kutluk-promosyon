import "server-only";
import type { Lang } from "@/components/i18n";

export type AssistantText = {
  name: string;
  status: string;
  hello: string;
  placeholder: string;
  send: string;
  suggest: string;
  chips: [string, string][];
  fail: string;
  limit: string;
  continueWa: string;
  disclaimer: string;
  reset: string;
  badgeFast: string;
  badgeLive: string;
  quote: string;
  leadTitle: string;
  leadIntro: string;
  company: string;
  personName: string;
  qty: string;
  product: string;
  unsure: string;
  /** "pieces" after a number */
  pcs: string;
  tek: string;
  sel: string;
  city: string;
  note: string;
  make: string;
  ready: string;
  sendLead: string;
  edit: string;
  required: string;
  head: string;
  qLabel: string;
};

export const assistantText: Record<Lang, AssistantText> = {
  tr: {
    name: "Kutluk Asistan",
    status: "Çevrimiçi · anında yanıt",
    hello: "Merhaba! 👋 Ben Kutluk Asistan. Fiyatlar, esanslar, minimum sipariş, üretim süresi ya da kargo hakkında ne merak ediyorsanız sorun.",
    placeholder: "Sorunuzu yazın…",
    send: "Gönder",
    suggest: "Sık sorulanlar",
    chips: [
      ["Fiyatlar ne kadar?", "Tek Kat 1.000 adet: **2.500 TL** (Standart), 2.700 TL (Parfüm), 2.900 TL (VIP).\nSelüloz 1.000 adet: **3.500 TL**, 3.700 TL, 3.800 TL.\nÖzel kesim +200 TL, 3D kesim +75 TL, yoğun koku +900 TL. Fiyatlar detaylara göre değişebilir."],
      ["Minimum kaç adet?", "Minimum sipariş **1.000 adet**. Daha düşük adetlerde üretim yapmıyoruz."],
      ["Üretim ne kadar sürer?", "Tasarım onayından sonra **12 iş günü**, yani yaklaşık 2 hafta. Baskı, kesim, esans ve paketleme kendi atölyemizde yapılır."],
      ["Hangi kokular var?", "3 grupta 40 koku var:\n• **Standart**: Okyanus, Vanilya, Çilek, Lavanta, Çam…\n• **Parfüm**: Black Ice, One Million, Little Trees New Car…\n• **VIP**: Sauvage, Invictus, Bleu de Chanel esintisi…"],
      ["Yurt dışına gönderiyor musunuz?", "Evet. Türkiye'nin 81 iline ve yurt dışına, Avrupa başta olmak üzere dünya geneline gönderim yapıyoruz."],
    ],
    fail: "Şu an yanıt veremedim. Sorunuzu WhatsApp'tan iletirseniz ekibimiz hemen dönüş yapar.",
    limit: "Bu oturumdaki soru hakkınız doldu. Devamı için WhatsApp'tan yazabilirsiniz.",
    continueWa: "WhatsApp'ta devam et",
    disclaimer: "Yapay zekâ asistanı; kesin teklif WhatsApp'tan verilir.",
    reset: "Sohbeti temizle",
    badgeFast: "Anında yanıt",
    badgeLive: "7/24 çevrimiçi",
    quote: "Teklif almak istiyorum",
    leadTitle: "Teklif talebi",
    leadIntro: "Birkaç bilgi verin, talebinizi hazır bir WhatsApp mesajı yapayım.",
    company: "Firma adı",
    personName: "Adınız",
    qty: "Adet",
    product: "Ürün",
    unsure: "Henüz karar vermedim",
    pcs: "adet",
    tek: "Tek Kat",
    sel: "Selüloz",
    city: "Şehir / ülke",
    note: "Not (isteğe bağlı)",
    make: "Talebi hazırla",
    ready: "Talebiniz hazır ✅ Aşağıdaki butona basınca WhatsApp'ta mesajınız hazır açılır, sadece göndermeniz yeterli.",
    sendLead: "Talebi WhatsApp'tan gönder",
    edit: "Düzenle",
    required: "Firma adı ve adet gerekli.",
    head: "Merhaba, Kutluk Promosyon sitesinden teklif talebi:",
    qLabel: "Sorduğum konular",
  },
  en: {
    name: "Kutluk Assistant",
    status: "Online · instant replies",
    hello: "Hi! 👋 I'm the Kutluk Assistant. Ask me about prices, scents, minimum order, production time or shipping.",
    placeholder: "Type your question…",
    send: "Send",
    suggest: "Popular questions",
    chips: [
      ["How much does it cost?", "Single layer, 1,000 pcs: **2,500 TL** (Standard), 2,700 TL (Perfume), 2,900 TL (VIP).\nCellulose, 1,000 pcs: **3,500 TL**, 3,700 TL, 3,800 TL.\nCustom cut +200 TL, 3D cut +75 TL, intense scent +900 TL. Prices may vary with details."],
      ["What is the minimum order?", "The minimum order is **1,000 pieces**. We don't produce smaller quantities."],
      ["How long does production take?", "**12 business days** after design approval, about 2 weeks. Printing, cutting, scenting and packing all happen in our own workshop."],
      ["Which scents do you have?", "40 scents in 3 groups:\n• **Standard**: Ocean, Vanilla, Strawberry, Lavender, Pine…\n• **Perfume**: Black Ice, One Million, Little Trees New Car…\n• **VIP**: inspired by Sauvage, Invictus, Bleu de Chanel…"],
      ["Do you ship abroad?", "Yes. We ship across Turkey and worldwide, especially to Europe."],
    ],
    fail: "I couldn't answer right now. Send your question on WhatsApp and our team will reply quickly.",
    limit: "You've reached the question limit for this session. Please continue on WhatsApp.",
    continueWa: "Continue on WhatsApp",
    disclaimer: "AI assistant; final quotes are given on WhatsApp.",
    reset: "Clear chat",
    badgeFast: "Instant replies",
    badgeLive: "Online 24/7",
    quote: "I'd like a quote",
    leadTitle: "Quote request",
    leadIntro: "Share a few details and I'll turn your request into a ready WhatsApp message.",
    company: "Company name",
    personName: "Your name",
    qty: "Quantity",
    product: "Product",
    unsure: "Not decided yet",
    pcs: "pcs",
    tek: "Single Layer",
    sel: "Cellulose",
    city: "City / country",
    note: "Note (optional)",
    make: "Prepare request",
    ready: "Your request is ready ✅ Tap the button below and WhatsApp opens with your message filled in; just hit send.",
    sendLead: "Send request on WhatsApp",
    edit: "Edit",
    required: "Company name and quantity are required.",
    head: "Hello, quote request from the Kutluk Promosyon website:",
    qLabel: "Topics I asked about",
  },
  de: {
    name: "Kutluk Assistent",
    status: "Online · sofortige Antwort",
    hello: "Hallo! 👋 Ich bin der Kutluk Assistent. Fragen Sie mich zu Preisen, Düften, Mindestmenge, Produktionszeit oder Versand.",
    placeholder: "Ihre Frage…",
    send: "Senden",
    suggest: "Häufige Fragen",
    chips: [
      ["Was kostet es?", "Einlagig, 1.000 Stück: **2.500 TL** (Standard), 2.700 TL (Parfüm), 2.900 TL (VIP).\nZellulose, 1.000 Stück: **3.500 TL**, 3.700 TL, 3.800 TL.\nSonderform +200 TL, 3D-Schnitt +75 TL, intensiver Duft +900 TL. Preise können je nach Details variieren."],
      ["Was ist die Mindestmenge?", "Die Mindestbestellmenge beträgt **1.000 Stück**. Kleinere Mengen produzieren wir nicht."],
      ["Wie lange dauert die Produktion?", "**12 Werktage** nach Designfreigabe, also etwa 2 Wochen. Druck, Schnitt, Duft und Verpackung erfolgen in unserer eigenen Werkstatt."],
      ["Welche Düfte gibt es?", "40 Düfte in 3 Gruppen:\n• **Standard**: Ozean, Vanille, Erdbeere, Lavendel, Kiefer…\n• **Parfüm**: Black Ice, One Million, Little Trees New Car…\n• **VIP**: inspiriert von Sauvage, Invictus, Bleu de Chanel…"],
      ["Liefern Sie ins Ausland?", "Ja. Wir liefern in die ganze Türkei und weltweit, vor allem nach Europa."],
    ],
    fail: "Ich konnte gerade nicht antworten. Schreiben Sie uns auf WhatsApp, unser Team meldet sich schnell.",
    limit: "Das Fragenlimit für diese Sitzung ist erreicht. Bitte schreiben Sie uns auf WhatsApp.",
    continueWa: "Auf WhatsApp weiter",
    disclaimer: "KI-Assistent; verbindliche Angebote gibt es per WhatsApp.",
    reset: "Chat leeren",
    badgeFast: "Sofortige Antwort",
    badgeLive: "24/7 online",
    quote: "Ich möchte ein Angebot",
    leadTitle: "Angebotsanfrage",
    leadIntro: "Ein paar Angaben genügen, daraus wird eine fertige WhatsApp-Nachricht.",
    company: "Firmenname",
    personName: "Ihr Name",
    qty: "Stückzahl",
    product: "Produkt",
    unsure: "Noch offen",
    pcs: "Stück",
    tek: "Einlagig",
    sel: "Zellulose",
    city: "Stadt / Land",
    note: "Notiz (optional)",
    make: "Anfrage erstellen",
    ready: "Ihre Anfrage ist fertig ✅ Tippen Sie unten, WhatsApp öffnet sich mit der fertigen Nachricht. Sie müssen sie nur noch senden.",
    sendLead: "Anfrage per WhatsApp senden",
    edit: "Bearbeiten",
    required: "Firmenname und Stückzahl sind erforderlich.",
    head: "Hallo, Angebotsanfrage über die Website von Kutluk Promosyon:",
    qLabel: "Meine Fragen",
  },
  fr: {
    name: "Assistant Kutluk",
    status: "En ligne · réponse immédiate",
    hello: "Bonjour ! 👋 Je suis l'assistant Kutluk. Posez-moi vos questions sur les prix, les parfums, la quantité minimum, les délais ou la livraison.",
    placeholder: "Votre question…",
    send: "Envoyer",
    suggest: "Questions fréquentes",
    chips: [
      ["Quels sont les prix ?", "Simple couche, 1 000 pièces : **2 500 TL** (Standard), 2 700 TL (Parfum), 2 900 TL (VIP).\nCellulose, 1 000 pièces : **3 500 TL**, 3 700 TL, 3 800 TL.\nDécoupe sur mesure +200 TL, découpe 3D +75 TL, parfum intense +900 TL. Les prix peuvent varier selon les détails."],
      ["Quelle est la quantité minimum ?", "La commande minimum est de **1 000 pièces**. Nous ne produisons pas de plus petites quantités."],
      ["Quel est le délai de production ?", "**12 jours ouvrés** après validation du design, soit environ 2 semaines. Impression, découpe, parfum et emballage sont faits dans notre propre atelier."],
      ["Quels parfums proposez-vous ?", "40 parfums en 3 groupes :\n• **Standard** : Océan, Vanille, Fraise, Lavande, Pin…\n• **Parfum** : Black Ice, One Million, Little Trees New Car…\n• **VIP** : inspirés de Sauvage, Invictus, Bleu de Chanel…"],
      ["Livrez-vous à l'étranger ?", "Oui. Nous livrons dans toute la Turquie et dans le monde entier, surtout en Europe."],
    ],
    fail: "Je n'ai pas pu répondre. Envoyez votre question sur WhatsApp, notre équipe vous répondra rapidement.",
    limit: "Vous avez atteint la limite de questions pour cette session. Continuez sur WhatsApp.",
    continueWa: "Continuer sur WhatsApp",
    disclaimer: "Assistant IA ; les devis définitifs sont donnés sur WhatsApp.",
    reset: "Effacer",
    badgeFast: "Réponse immédiate",
    badgeLive: "En ligne 24h/24",
    quote: "Je veux un devis",
    leadTitle: "Demande de devis",
    leadIntro: "Quelques informations et je prépare votre demande en message WhatsApp.",
    company: "Nom de l'entreprise",
    personName: "Votre nom",
    qty: "Quantité",
    product: "Produit",
    unsure: "Pas encore décidé",
    pcs: "pièces",
    tek: "Simple couche",
    sel: "Cellulose",
    city: "Ville / pays",
    note: "Remarque (facultatif)",
    make: "Préparer la demande",
    ready: "Votre demande est prête ✅ Appuyez ci-dessous : WhatsApp s'ouvre avec le message rempli, il suffit d'envoyer.",
    sendLead: "Envoyer sur WhatsApp",
    edit: "Modifier",
    required: "Le nom de l'entreprise et la quantité sont requis.",
    head: "Bonjour, demande de devis depuis le site Kutluk Promosyon :",
    qLabel: "Mes questions",
  },
  ar: {
    name: "مساعد كوتلوك",
    status: "متصل · رد فوري",
    hello: "مرحباً! 👋 أنا مساعد كوتلوك. اسألني عن الأسعار والروائح والحد الأدنى للطلب ومدة الإنتاج والشحن.",
    placeholder: "اكتب سؤالك…",
    send: "إرسال",
    suggest: "أسئلة شائعة",
    chips: [
      ["كم الأسعار؟", "طبقة واحدة، 1000 قطعة: **2500 ليرة** (عادي)، 2700 (عطر)، 2900 (VIP).\nسليلوز، 1000 قطعة: **3500 ليرة**، 3700، 3800.\nقص خاص +200، قص ثلاثي الأبعاد +75، رائحة مركزة +900. قد تختلف الأسعار حسب التفاصيل."],
      ["ما الحد الأدنى للطلب؟", "الحد الأدنى للطلب **1000 قطعة**. لا ننتج كميات أقل."],
      ["كم تستغرق مدة الإنتاج؟", "**12 يوم عمل** بعد اعتماد التصميم، أي حوالي أسبوعين. الطباعة والقص والعطر والتغليف تتم في ورشتنا."],
      ["ما الروائح المتوفرة؟", "40 رائحة في 3 مجموعات:\n• **عادي**: محيط، فانيليا، فراولة، لافندر، صنوبر…\n• **عطر**: Black Ice، One Million، Little Trees New Car…\n• **VIP**: مستوحاة من Sauvage وInvictus وBleu de Chanel…"],
      ["هل تشحنون للخارج؟", "نعم. نشحن إلى جميع أنحاء تركيا وإلى العالم، خاصة أوروبا."],
    ],
    fail: "لم أتمكن من الرد الآن. أرسل سؤالك عبر واتساب وسيرد فريقنا بسرعة.",
    limit: "وصلت إلى حد الأسئلة لهذه الجلسة. تابع عبر واتساب من فضلك.",
    continueWa: "تابع عبر واتساب",
    disclaimer: "مساعد ذكاء اصطناعي؛ العروض النهائية عبر واتساب.",
    reset: "مسح المحادثة",
    badgeFast: "رد فوري",
    badgeLive: "متصل على مدار الساعة",
    quote: "أريد عرض سعر",
    leadTitle: "طلب عرض سعر",
    leadIntro: "شارك بعض المعلومات وسأجهز طلبك كرسالة واتساب جاهزة.",
    company: "اسم الشركة",
    personName: "اسمك",
    qty: "الكمية",
    product: "المنتج",
    unsure: "لم أقرر بعد",
    pcs: "قطعة",
    tek: "طبقة واحدة",
    sel: "سليلوز",
    city: "المدينة / الدولة",
    note: "ملاحظة (اختياري)",
    make: "جهّز الطلب",
    ready: "طلبك جاهز ✅ اضغط الزر أدناه وسيفتح واتساب برسالتك جاهزة، فقط أرسلها.",
    sendLead: "أرسل الطلب عبر واتساب",
    edit: "تعديل",
    required: "اسم الشركة والكمية مطلوبان.",
    head: "مرحباً، طلب عرض سعر من موقع كوتلوك بروموسيون:",
    qLabel: "الأسئلة التي طرحتها",
  },
};

