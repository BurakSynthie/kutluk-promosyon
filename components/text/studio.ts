import "server-only";
import type { Lang } from "@/components/i18n";
import type { Ink } from "@/components/site/studio-render";
import type { ShapeId } from "@/components/site/studio-shapes";
import type { TemplateId } from "@/components/site/templates";

/** The preview studio. `{…}` are filled in the browser; a line whose value is empty is left out. */
export type StudioText = {
  title: string;
  text: string;
  tabLogo: string;
  tabName: string;
  upload: string;
  uploadHint: string;
  replace: string;
  privacy: string;
  removeBg: string;
  name: string;
  namePh: string;
  /** the name on the designs until one is typed */
  example: string;
  tel: string;
  telPh: string;
  pick: string;
  templates: Record<TemplateId, string>;
  accent: string;
  view: { wall: string; car: string };
  carHint: string;
  shape: string;
  shapes: Record<ShapeId, string>;
  color: string;
  custom: string;
  size: string;
  ink: string;
  inks: Record<Ink, string>;
  caption: string;
  captionPh: string;
  product: string;
  tek: string;
  sel: string;
  download: string;
  send: string;
  link: string;
  linked: string;
  sample: string;
  bad: string;
  note: string;
  calc: string;
  colors: [string, string, string, string, string, string, string, string];
  msg: string;
};

export const studioText: Record<Lang, StudioText> = {
  tr: {
    title: "Logonuzu yükleyin, kokunuzu görün.",
    text: "Şeklini ve rengini seçin, isterseniz aynada asılı halini de deneyin.",
    tabLogo: "Logom var",
    tabName: "Logom yok",
    upload: "Logonuzu yükleyin",
    uploadHint: "PNG, JPG, SVG veya WebP · sürükleyip bırakabilirsiniz",
    replace: "Logoyu değiştirin",
    privacy: "Logonuz cihazınızdan çıkmaz, sunucuya yüklenmez.",
    removeBg: "Beyaz arka planı kaldır",
    name: "Firma adı",
    namePh: "ör. Yıldız Oto Yıkama",
    example: "Yıldız Oto Yıkama",
    tel: "Telefon",
    telPh: "ör. 0 (5xx) xxx xx xx",
    pick: "Hazır tasarım",
    templates: { siluet: "Silüet", kopuk: "Köpük", hiz: "Hız", rozet: "Rozet", sade: "Sade", retro: "Retro", servis: "Servis", dalga: "Dalga" },
    accent: "Vurgu rengi",
    view: { wall: "Duvarda", car: "Araçta" },
    carHint: "Direksiyon sizde: sağa sola kaydırın",
    shape: "Şekil",
    shapes: { rect: "Etiket", square: "Kare", diamond: "Elmas", hexagon: "Altıgen", circle: "Daire", car: "Araba", custom: "Logo kesim" },
    color: "Zemin rengi",
    custom: "Özel renk",
    size: "Logo boyutu",
    ink: "Logo rengi",
    inks: { original: "Orijinal", white: "Beyaz", black: "Siyah" },
    caption: "Alt yazı",
    captionPh: "ör. telefon numarası veya slogan",
    product: "Ürün",
    tek: "Tek Kat",
    sel: "Selüloz",
    download: "Görseli indir",
    send: "WhatsApp'a gönder",
    link: "Tasarımın bağlantısını kopyala",
    linked: "Bağlantı kopyalandı",
    sample: "Örnek logo",
    bad: "Bu dosya açılamadı. PNG, JPG, SVG veya WebP deneyin.",
    note: "Önizleme temsilidir; baskıdan önce tasarımı sizinle birlikte netleştiririz.",
    calc: "Fiyatını hesapla",
    colors: ["Beyaz", "Siyah", "Mavi", "Lacivert", "Kırmızı", "Sarı", "Yeşil", "Pembe"],
    msg: "Merhaba, sitenizde önizleme yaptım.\nHazır tasarım: {tpl}\nŞekil: {s}\nZemin rengi: {c}\nÜrün: {p}\nAlt yazı: {cap}\nTasarımım: {link}\nFiyat almak istiyorum.",
  },
  en: {
    title: "Upload your logo, see your freshener.",
    text: "Choose a shape and colour, and try it hanging from the mirror too.",
    tabLogo: "I have a logo",
    tabName: "No logo yet",
    upload: "Upload your logo",
    uploadHint: "PNG, JPG, SVG or WebP · or drop it here",
    replace: "Change the logo",
    privacy: "Your logo never leaves your device, nothing is uploaded.",
    removeBg: "Remove white background",
    name: "Company name",
    namePh: "e.g. Star Car Wash",
    example: "Star Car Wash",
    tel: "Phone",
    telPh: "optional",
    pick: "Ready-made design",
    templates: { siluet: "Silhouette", kopuk: "Foam", hiz: "Speed", rozet: "Badge", sade: "Plain", retro: "Retro", servis: "Service", dalga: "Wave" },
    accent: "Accent colour",
    view: { wall: "On the wall", car: "In the car" },
    carHint: "You are driving: slide left and right",
    shape: "Shape",
    shapes: { rect: "Tag", square: "Square", diamond: "Diamond", hexagon: "Hexagon", circle: "Circle", car: "Car", custom: "Logo cut" },
    color: "Card colour",
    custom: "Custom",
    size: "Logo size",
    ink: "Logo colour",
    inks: { original: "Original", white: "White", black: "Black" },
    caption: "Caption",
    captionPh: "e.g. phone number or slogan",
    product: "Product",
    tek: "Single Layer",
    sel: "Cellulose",
    download: "Download picture",
    send: "Send to WhatsApp",
    link: "Copy a link to this design",
    linked: "Link copied",
    sample: "Sample logo",
    bad: "This file could not be opened. Try PNG, JPG, SVG or WebP.",
    note: "The preview is indicative; we finalise the artwork with you before printing.",
    calc: "Calculate the price",
    colors: ["White", "Black", "Blue", "Navy", "Red", "Yellow", "Green", "Pink"],
    msg: "Hello, I made a preview on your website.\nReady-made design: {tpl}\nShape: {s}\nCard colour: {c}\nProduct: {p}\nCaption: {cap}\nMy design: {link}\nI would like a quote.",
  },
  de: {
    title: "Logo hochladen, Duft sehen.",
    text: "Wählen Sie Form und Farbe und sehen Sie ihn auch am Rückspiegel.",
    tabLogo: "Ich habe ein Logo",
    tabName: "Noch kein Logo",
    upload: "Logo hochladen",
    uploadHint: "PNG, JPG, SVG oder WebP · auch per Drag & Drop",
    replace: "Logo ändern",
    privacy: "Ihr Logo verlässt Ihr Gerät nicht, es wird nichts hochgeladen.",
    removeBg: "Weißen Hintergrund entfernen",
    name: "Firmenname",
    namePh: "z. B. Stern Autowäsche",
    example: "Stern Autowäsche",
    tel: "Telefon",
    telPh: "optional",
    pick: "Fertiges Design",
    templates: { siluet: "Silhouette", kopuk: "Schaum", hiz: "Tempo", rozet: "Emblem", sade: "Schlicht", retro: "Retro", servis: "Service", dalga: "Welle" },
    accent: "Akzentfarbe",
    view: { wall: "An der Wand", car: "Im Auto" },
    carHint: "Sie lenken: nach links und rechts ziehen",
    shape: "Form",
    shapes: { rect: "Etikett", square: "Quadrat", diamond: "Raute", hexagon: "Sechseck", circle: "Kreis", car: "Auto", custom: "Logoform" },
    color: "Kartenfarbe",
    custom: "Eigene",
    size: "Logogröße",
    ink: "Logofarbe",
    inks: { original: "Original", white: "Weiß", black: "Schwarz" },
    caption: "Zusatztext",
    captionPh: "z. B. Telefon oder Slogan",
    product: "Produkt",
    tek: "Einlagig",
    sel: "Zellulose",
    download: "Bild herunterladen",
    send: "An WhatsApp senden",
    link: "Link zu diesem Design kopieren",
    linked: "Link kopiert",
    sample: "Beispiellogo",
    bad: "Diese Datei konnte nicht geöffnet werden. Versuchen Sie PNG, JPG, SVG oder WebP.",
    note: "Die Vorschau ist unverbindlich; vor dem Druck stimmen wir das Design mit Ihnen ab.",
    calc: "Preis berechnen",
    colors: ["Weiß", "Schwarz", "Blau", "Dunkelblau", "Rot", "Gelb", "Grün", "Pink"],
    msg: "Hallo, ich habe auf Ihrer Website eine Vorschau erstellt.\nFertiges Design: {tpl}\nForm: {s}\nKartenfarbe: {c}\nProdukt: {p}\nZusatztext: {cap}\nMein Design: {link}\nIch hätte gern ein Angebot.",
  },
  fr: {
    title: "Importez votre logo, voyez votre désodorisant.",
    text: "Choisissez la forme et la couleur, et essayez-le aussi au rétroviseur.",
    tabLogo: "J'ai un logo",
    tabName: "Pas encore de logo",
    upload: "Importez votre logo",
    uploadHint: "PNG, JPG, SVG ou WebP · ou glissez-le ici",
    replace: "Changer le logo",
    privacy: "Votre logo reste sur votre appareil, rien n'est envoyé.",
    removeBg: "Supprimer le fond blanc",
    name: "Nom de l'entreprise",
    namePh: "ex. Lavage de l'Étoile",
    example: "Lavage de l'Étoile",
    tel: "Téléphone",
    telPh: "facultatif",
    pick: "Modèle prêt",
    templates: { siluet: "Silhouette", kopuk: "Mousse", hiz: "Vitesse", rozet: "Blason", sade: "Sobre", retro: "Rétro", servis: "Service", dalga: "Vague" },
    accent: "Couleur d'accent",
    view: { wall: "Au mur", car: "En voiture" },
    carHint: "Vous conduisez : glissez à gauche et à droite",
    shape: "Forme",
    shapes: { rect: "Étiquette", square: "Carré", diamond: "Losange", hexagon: "Hexagone", circle: "Cercle", car: "Voiture", custom: "Forme logo" },
    color: "Couleur du fond",
    custom: "Autre",
    size: "Taille du logo",
    ink: "Couleur du logo",
    inks: { original: "Original", white: "Blanc", black: "Noir" },
    caption: "Texte",
    captionPh: "ex. téléphone ou slogan",
    product: "Produit",
    tek: "Simple couche",
    sel: "Cellulose",
    download: "Télécharger l'image",
    send: "Envoyer sur WhatsApp",
    link: "Copier le lien de ce design",
    linked: "Lien copié",
    sample: "Logo d'exemple",
    bad: "Ce fichier n'a pas pu être ouvert. Essayez PNG, JPG, SVG ou WebP.",
    note: "Aperçu indicatif ; nous finalisons le visuel avec vous avant l'impression.",
    calc: "Calculer le prix",
    colors: ["Blanc", "Noir", "Bleu", "Bleu marine", "Rouge", "Jaune", "Vert", "Rose"],
    msg: "Bonjour, j'ai fait un aperçu sur votre site.\nModèle : {tpl}\nForme : {s}\nCouleur : {c}\nProduit : {p}\nTexte : {cap}\nMon design : {link}\nJe souhaite un devis.",
  },
  ar: {
    title: "ارفع شعارك وشاهد معطرك.",
    text: "اختر الشكل واللون، وجرّبه معلّقاً على المرآة أيضاً.",
    tabLogo: "لدي شعار",
    tabName: "ليس لدي شعار",
    upload: "ارفع شعارك",
    uploadHint: "PNG أو JPG أو SVG أو WebP · أو اسحبه إلى هنا",
    replace: "غيّر الشعار",
    privacy: "شعارك لا يغادر جهازك ولا يُرفع إلى أي خادم.",
    removeBg: "إزالة الخلفية البيضاء",
    name: "اسم الشركة",
    namePh: "مثال: مغسلة النجمة",
    example: "مغسلة النجمة",
    tel: "الهاتف",
    telPh: "اختياري",
    pick: "تصميم جاهز",
    templates: { siluet: "ظل سيارة", kopuk: "رغوة", hiz: "سرعة", rozet: "شارة", sade: "بسيط", retro: "كلاسيكي", servis: "صيانة", dalga: "موجة" },
    accent: "لون التمييز",
    view: { wall: "على الجدار", car: "في السيارة" },
    carHint: "أنت تقود: اسحب يميناً ويساراً",
    shape: "الشكل",
    shapes: { rect: "بطاقة", square: "مربع", diamond: "معيّن", hexagon: "سداسي", circle: "دائرة", car: "سيارة", custom: "شكل الشعار" },
    color: "لون البطاقة",
    custom: "لون آخر",
    size: "حجم الشعار",
    ink: "لون الشعار",
    inks: { original: "أصلي", white: "أبيض", black: "أسود" },
    caption: "نص أسفل الشعار",
    captionPh: "مثال: رقم الهاتف",
    product: "المنتج",
    tek: "طبقة واحدة",
    sel: "سليلوز",
    download: "تحميل الصورة",
    send: "إرسال إلى واتساب",
    link: "انسخ رابط هذا التصميم",
    linked: "تم نسخ الرابط",
    sample: "شعار تجريبي",
    bad: "تعذر فتح هذا الملف. جرّب PNG أو JPG أو SVG أو WebP.",
    note: "المعاينة تقريبية؛ نعتمد التصميم معك قبل الطباعة.",
    calc: "احسب السعر",
    colors: ["أبيض", "أسود", "أزرق", "كحلي", "أحمر", "أصفر", "أخضر", "وردي"],
    msg: "مرحباً، أنشأت معاينة على موقعكم.\nتصميم جاهز: {tpl}\nالشكل: {s}\nاللون: {c}\nالمنتج: {p}\nالنص: {cap}\nتصميمي: {link}\nأرغب في عرض سعر.",
  },
};
