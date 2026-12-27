import "server-only";
import type { Lang } from "@/components/i18n";
import { company, mail, phoneDisplay } from "@/components/site/data";
import type { Block } from "./types";

type LegalText = { slug: string; title: string; metaTitle: string; metaDesc: string; updated: string; updatedText: string; lead: string; blocks: Block[] };

const address = "Maltepe, Davutpaşa Cd. Güven İş Merkezi No:83 C Blok No:251, 34010 Zeytinburnu / İstanbul";

/** Data protection notice and cookies. The Turkish text is the original. */
export const legal: Record<Lang, LegalText> = {
  tr: {
    slug: "kvkk-gizlilik",
    title: "KVKK aydınlatma metni, gizlilik ve çerezler",
    metaTitle: "KVKK Aydınlatma Metni, Gizlilik ve Çerezler",
    metaDesc: "Kutluk Promosyon web sitesinde hangi bilgilerin işlendiği, neden işlendiği, ne kadar saklandığı ve haklarınız.",
    updated: "2026-12-27",
    updatedText: "Son güncelleme: 27 Aralık 2026",
    lead: "Bu sayfa, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında sizi bilgilendirmek için hazırlandı. Kısaca: sitede hesap açmazsınız, logonuz tarayıcınızdan çıkmaz, ziyaret ölçümü yalnızca siz izin verirseniz çalışır.",
    blocks: [
      { h: "Veri sorumlusu", list: [`Unvan: ${company}`, `Adres: ${address}`, `Telefon: ${phoneDisplay}`, `E-posta: ${mail}`] },
      {
        h: "Bize yazdığınızda",
        p: [
          "WhatsApp, telefon veya e-posta ile ulaştığınızda adınızı, iletişim bilgilerinizi, mesajınızı, gönderdiğiniz logoyu ve sipariş verirseniz teslimat ile fatura bilgilerinizi işleriz.",
          "Amacımız teklif hazırlamak, siparişinizi üretmek, göndermek ve yasal kayıtları tutmaktır. Dayanağımız sözleşmenin kurulması ve yerine getirilmesi, hukuki yükümlülüklerimiz ve meşru menfaatimizdir (KVKK m. 5/2-c, ç, f).",
        ],
      },
      { h: "Logo önizlemesi", p: ["Önizlemeye yüklediğiniz logo yalnızca kendi tarayıcınızda işlenir, bize veya başka bir sunucuya gönderilmez. Bize ulaşması için görseli WhatsApp'tan sizin göndermeniz gerekir."] },
      {
        h: "Site asistanı",
        p: [
          "Asistana yazdığınız mesajlar, cevap üretilebilmesi için Vercel altyapısı üzerinden bir yapay zekâ hizmetine (Anthropic) iletilir. Bu yazışmaları biz kaydetmiyoruz. Asistana kimlik, sağlık veya banka bilgisi yazmayın.",
          "Kötüye kullanımı önlemek için IP adresiniz kısa süreyle, yalnızca sunucu belleğinde sayılır. Talep formuna yazdıklarınız sitede saklanmaz, WhatsApp mesajına dönüştürülür ve gönderip göndermemek size kalır.",
        ],
      },
      { h: "Barındırma", p: ["Site Vercel Inc. sunucularında çalışır. Sayfaların size ulaşması ve güvenlik için IP adresi, tarayıcı türü ve istek zamanı gibi teknik kayıtlar bu hizmet tarafından işlenir."] },
      {
        h: "Çerezler ve ölçüm",
        p: ["Zorunlu olmayan hiçbir çerez izniniz olmadan yüklenmez. İzin verirseniz Google Analytics hangi sayfaların görüntülendiğini ve hangi düğmelere basıldığını ölçer. Dayanağımız açık rızanızdır. Kararınızı sayfanın altındaki \"Çerez tercihleri\" bağlantısından istediğiniz zaman değiştirebilirsiniz."],
        table: {
          head: ["Ad", "Ne işe yarar", "Süre"],
          rows: [
            ["kp-cookies", "Çerez tercihinizi hatırlar (tarayıcı belleği)", "Siz silene kadar"],
            ["_ga, _ga_*", "Google Analytics, yalnızca izinle", "2 yıla kadar"],
          ],
        },
      },
      { h: "Harita", p: ["İletişim bölümündeki Google Haritalar siz düğmeye basana kadar yüklenmez. Bastığınızda IP adresiniz Google'a iletilir."] },
      { h: "Kimlerle paylaşılır", p: ["Verilerinizi satmayız. Siparişin teslimi için kargo firmasıyla, yasal yükümlülükler için mali müşavirimiz ve yetkili kurumlarla, teknik altyapı için yukarıda adı geçen hizmet sağlayıcılarla (Meta/WhatsApp, Vercel, Anthropic, Google) gerektiği kadar paylaşırız. Bu sağlayıcıların sunucuları yurt dışında olabilir."] },
      { h: "Ne kadar saklanır", p: ["Sipariş ve fatura kayıtları vergi ve ticaret mevzuatındaki süreler boyunca saklanır. Siparişe dönüşmeyen yazışmalar ihtiyaç kalmadığında silinir."] },
      {
        h: "Haklarınız",
        p: ["KVKK'nın 11. maddesine göre verilerinizin işlenip işlenmediğini öğrenebilir, bilgi isteyebilir, düzeltilmesini veya silinmesini talep edebilir, işlemeye itiraz edebilirsiniz. Başvurunuzu yukarıdaki e-posta veya posta adresine gönderin; en geç 30 gün içinde cevaplarız. Sonuçtan memnun kalmazsanız Kişisel Verileri Koruma Kurulu'na şikâyet hakkınız vardır."],
      },
    ],
  },
  en: {
    slug: "privacy",
    title: "Privacy and cookies",
    metaTitle: "Privacy and Cookies",
    metaDesc: "Which information the Kutluk Promosyon website processes, why, how long it is kept and what your rights are.",
    updated: "2026-12-27",
    updatedText: "Last updated: 27 December 2026",
    lead: "In short: you do not need an account here, your logo never leaves your browser, and visits are measured only if you allow it. This notice follows the Turkish data protection law (KVKK, no. 6698) and, for visitors from the EU, the GDPR.",
    blocks: [
      { h: "Who is responsible", list: [`Company: ${company}`, `Address: ${address}, Turkey`, "Phone: +90 531 723 48 01", `Email: ${mail}`] },
      {
        h: "When you write to us",
        p: [
          "When you contact us by WhatsApp, phone or email we process your name, contact details, message, the logo you send and, if you order, your delivery and invoice details.",
          "We use them to prepare a quote, make and ship your order and keep the records the law requires. The legal bases are the contract with you, our legal obligations and our legitimate interest in answering you (KVKK art. 5/2-c, ç, f; GDPR art. 6(1)(b), (c), (f)).",
        ],
      },
      { h: "Logo preview", p: ["A logo you load into the preview is processed only in your own browser. It is not sent to us or to any server. It reaches us only if you send us the picture yourself on WhatsApp."] },
      {
        h: "Site assistant",
        p: [
          "What you write to the assistant is passed through Vercel to an AI service (Anthropic) so that it can answer. We do not store these conversations. Please do not enter identity, health or bank details.",
          "To prevent abuse, your IP address is counted for a short time in server memory only. What you enter in the request form is not stored on the site: it becomes a WhatsApp message, and you decide whether to send it.",
        ],
      },
      { h: "Hosting", p: ["The site runs on servers of Vercel Inc. To deliver the pages and keep them secure, this service processes technical records such as IP address, browser type and time of request."] },
      {
        h: "Cookies and measurement",
        p: ["No optional cookie is loaded without your permission. If you allow it, Google Analytics measures which pages are viewed and which buttons are pressed. The legal basis is your consent. You can change your mind at any time with \"Cookie settings\" at the bottom of every page."],
        table: {
          head: ["Name", "What it does", "Kept for"],
          rows: [
            ["kp-cookies", "Remembers your cookie choice (browser storage)", "Until you delete it"],
            ["_ga, _ga_*", "Google Analytics, only with permission", "Up to 2 years"],
          ],
        },
      },
      { h: "Map", p: ["Google Maps in the contact section is not loaded until you press the button. When you do, your IP address is sent to Google."] },
      { h: "Who receives data", p: ["We do not sell your data. We share only what is needed: with the carrier to deliver your order, with our accountant and the authorities where the law requires it, and with the technical providers named above (Meta/WhatsApp, Vercel, Anthropic, Google). Their servers may be outside your country."] },
      { h: "How long we keep it", p: ["Order and invoice records are kept for the periods set by tax and commercial law. Conversations that do not lead to an order are deleted when they are no longer needed."] },
      { h: "Your rights", p: ["You can ask whether we process your data, receive information about it, have it corrected or deleted and object to its use. Write to the email or postal address above; we answer within 30 days. You also have the right to complain to the Turkish data protection board or to the authority in your country."] },
    ],
  },
  de: {
    slug: "datenschutz",
    title: "Datenschutz und Cookies",
    metaTitle: "Datenschutz und Cookies",
    metaDesc: "Welche Daten die Website von Kutluk Promosyon verarbeitet, warum, wie lange sie gespeichert werden und welche Rechte Sie haben.",
    updated: "2026-12-27",
    updatedText: "Stand: 27. Dezember 2026",
    lead: "Kurz gesagt: Sie brauchen hier kein Konto, Ihr Logo verlässt Ihren Browser nicht, und Besuche werden nur gemessen, wenn Sie es erlauben. Diese Hinweise folgen dem türkischen Datenschutzgesetz (KVKK, Nr. 6698) und für Besucher aus der EU der DSGVO.",
    blocks: [
      { h: "Verantwortlich", list: [`Firma: ${company}`, `Anschrift: ${address}, Türkei`, "Telefon: +90 531 723 48 01", `E-Mail: ${mail}`] },
      {
        h: "Wenn Sie uns schreiben",
        p: [
          "Wenn Sie uns per WhatsApp, Telefon oder E-Mail kontaktieren, verarbeiten wir Ihren Namen, Ihre Kontaktdaten, Ihre Nachricht, das gesendete Logo und bei einer Bestellung Ihre Liefer- und Rechnungsdaten.",
          "Damit erstellen wir Ihr Angebot, produzieren und versenden Ihre Bestellung und führen die gesetzlich vorgeschriebenen Unterlagen. Rechtsgrundlagen sind der Vertrag mit Ihnen, unsere rechtlichen Pflichten und unser berechtigtes Interesse an der Beantwortung (KVKK Art. 5/2-c, ç, f; DSGVO Art. 6 Abs. 1 lit. b, c, f).",
        ],
      },
      { h: "Logo-Vorschau", p: ["Ein Logo, das Sie in die Vorschau laden, wird nur in Ihrem eigenen Browser verarbeitet. Es wird weder an uns noch an einen Server gesendet. Wir erhalten es erst, wenn Sie uns das Bild selbst per WhatsApp schicken."] },
      {
        h: "Assistent auf der Website",
        p: [
          "Was Sie dem Assistenten schreiben, wird über Vercel an einen KI-Dienst (Anthropic) übermittelt, damit er antworten kann. Wir speichern diese Unterhaltungen nicht. Bitte geben Sie keine Ausweis-, Gesundheits- oder Bankdaten ein.",
          "Gegen Missbrauch wird Ihre IP-Adresse kurzzeitig nur im Arbeitsspeicher des Servers gezählt. Angaben im Anfrageformular werden nicht auf der Website gespeichert: Daraus entsteht eine WhatsApp-Nachricht, und Sie entscheiden, ob Sie sie senden.",
        ],
      },
      { h: "Hosting", p: ["Die Website läuft auf Servern der Vercel Inc. Für die Auslieferung und Sicherheit der Seiten verarbeitet dieser Dienst technische Protokolle wie IP-Adresse, Browsertyp und Zeitpunkt der Anfrage."] },
      {
        h: "Cookies und Messung",
        p: ["Ohne Ihre Erlaubnis wird kein optionales Cookie geladen. Wenn Sie zustimmen, misst Google Analytics, welche Seiten aufgerufen und welche Schaltflächen benutzt werden. Rechtsgrundlage ist Ihre Einwilligung. Sie können Ihre Wahl jederzeit über „Cookie-Einstellungen“ am Ende jeder Seite ändern."],
        table: {
          head: ["Name", "Zweck", "Dauer"],
          rows: [
            ["kp-cookies", "Merkt sich Ihre Cookie-Auswahl (Browserspeicher)", "Bis Sie sie löschen"],
            ["_ga, _ga_*", "Google Analytics, nur mit Einwilligung", "Bis zu 2 Jahre"],
          ],
        },
      },
      { h: "Karte", p: ["Google Maps im Kontaktbereich wird erst geladen, wenn Sie auf die Schaltfläche klicken. Dann wird Ihre IP-Adresse an Google übermittelt."] },
      { h: "Wer Daten erhält", p: ["Wir verkaufen Ihre Daten nicht. Wir geben nur das Nötige weiter: an den Paketdienst für die Lieferung, an unsere Steuerberatung und Behörden, soweit gesetzlich vorgeschrieben, und an die oben genannten technischen Anbieter (Meta/WhatsApp, Vercel, Anthropic, Google). Deren Server können außerhalb Ihres Landes stehen."] },
      { h: "Speicherdauer", p: ["Bestell- und Rechnungsunterlagen bewahren wir so lange auf, wie es das Steuer- und Handelsrecht vorschreibt. Unterhaltungen ohne Bestellung löschen wir, wenn sie nicht mehr gebraucht werden."] },
      { h: "Ihre Rechte", p: ["Sie können erfragen, ob wir Ihre Daten verarbeiten, Auskunft erhalten, sie berichtigen oder löschen lassen und der Verarbeitung widersprechen. Schreiben Sie an die oben genannte E-Mail- oder Postanschrift; wir antworten innerhalb von 30 Tagen. Außerdem können Sie sich bei der türkischen Datenschutzbehörde oder der Aufsichtsbehörde Ihres Landes beschweren."] },
    ],
  },
  fr: {
    slug: "confidentialite",
    title: "Confidentialité et cookies",
    metaTitle: "Confidentialité et cookies",
    metaDesc: "Quelles données le site Kutluk Promosyon traite, pourquoi, combien de temps elles sont conservées et quels sont vos droits.",
    updated: "2026-12-27",
    updatedText: "Dernière mise à jour : 27 décembre 2026",
    lead: "En bref : aucun compte n'est nécessaire, votre logo ne quitte pas votre navigateur et les visites ne sont mesurées que si vous l'acceptez. Cette page suit la loi turque sur la protection des données (KVKK, n° 6698) et, pour les visiteurs de l'UE, le RGPD.",
    blocks: [
      { h: "Responsable du traitement", list: [`Société : ${company}`, `Adresse : ${address}, Turquie`, "Téléphone : +90 531 723 48 01", `E-mail : ${mail}`] },
      {
        h: "Quand vous nous écrivez",
        p: [
          "Lorsque vous nous contactez par WhatsApp, téléphone ou e-mail, nous traitons votre nom, vos coordonnées, votre message, le logo envoyé et, en cas de commande, vos informations de livraison et de facturation.",
          "Elles servent à préparer un devis, à fabriquer et expédier votre commande et à tenir les documents exigés par la loi. Les bases légales sont le contrat avec vous, nos obligations légales et notre intérêt légitime à vous répondre (KVKK art. 5/2-c, ç, f ; RGPD art. 6(1)(b), (c), (f)).",
        ],
      },
      { h: "Aperçu du logo", p: ["Le logo chargé dans l'aperçu est traité uniquement dans votre navigateur. Il n'est envoyé ni à nous ni à un serveur. Nous ne le recevons que si vous nous envoyez l'image vous-même par WhatsApp."] },
      {
        h: "Assistant du site",
        p: [
          "Ce que vous écrivez à l'assistant est transmis via Vercel à un service d'IA (Anthropic) afin qu'il puisse répondre. Nous n'enregistrons pas ces conversations. N'y saisissez pas de données d'identité, de santé ou bancaires.",
          "Pour éviter les abus, votre adresse IP est comptée brièvement, uniquement dans la mémoire du serveur. Les informations du formulaire ne sont pas conservées sur le site : elles deviennent un message WhatsApp que vous choisissez d'envoyer ou non.",
        ],
      },
      { h: "Hébergement", p: ["Le site fonctionne sur les serveurs de Vercel Inc. Pour afficher les pages et assurer leur sécurité, ce service traite des données techniques comme l'adresse IP, le type de navigateur et l'heure de la requête."] },
      {
        h: "Cookies et mesure",
        p: ["Aucun cookie facultatif n'est chargé sans votre accord. Si vous acceptez, Google Analytics mesure les pages vues et les boutons utilisés. La base légale est votre consentement. Vous pouvez changer d'avis à tout moment via « Préférences cookies » en bas de chaque page."],
        table: {
          head: ["Nom", "Utilité", "Durée"],
          rows: [
            ["kp-cookies", "Mémorise votre choix (stockage du navigateur)", "Jusqu'à ce que vous le supprimiez"],
            ["_ga, _ga_*", "Google Analytics, seulement avec votre accord", "Jusqu'à 2 ans"],
          ],
        },
      },
      { h: "Carte", p: ["Google Maps, dans la section contact, n'est chargé que lorsque vous appuyez sur le bouton. Votre adresse IP est alors transmise à Google."] },
      { h: "Destinataires", p: ["Nous ne vendons pas vos données. Nous partageons seulement le nécessaire : avec le transporteur pour la livraison, avec notre comptable et les autorités lorsque la loi l'exige, et avec les prestataires techniques cités ci-dessus (Meta/WhatsApp, Vercel, Anthropic, Google). Leurs serveurs peuvent se trouver hors de votre pays."] },
      { h: "Durée de conservation", p: ["Les documents de commande et de facturation sont conservés pendant les durées prévues par le droit fiscal et commercial. Les échanges sans commande sont supprimés lorsqu'ils ne sont plus utiles."] },
      { h: "Vos droits", p: ["Vous pouvez demander si nous traitons vos données, y accéder, les faire corriger ou supprimer et vous opposer à leur utilisation. Écrivez à l'adresse e-mail ou postale ci-dessus ; nous répondons sous 30 jours. Vous pouvez aussi saisir l'autorité turque de protection des données ou celle de votre pays."] },
    ],
  },
  ar: {
    slug: "privacy",
    title: "الخصوصية وملفات الارتباط",
    metaTitle: "الخصوصية وملفات الارتباط",
    metaDesc: "ما البيانات التي يعالجها موقع Kutluk Promosyon ولماذا، وكم من الوقت تُحفظ، ومع من تُشارك، وما هي حقوقك وكيف تطلبها.",
    updated: "2026-12-27",
    updatedText: "آخر تحديث: 27 ديسمبر 2026",
    lead: "باختصار: لا تحتاج إلى حساب هنا، وشعارك لا يغادر متصفحك، ولا نقيس الزيارات إلا بموافقتك. تتبع هذه الصفحة قانون حماية البيانات التركي (KVKK رقم 6698)، وبالنسبة لزوار الاتحاد الأوروبي اللائحة العامة GDPR.",
    blocks: [
      { h: "المسؤول عن البيانات", list: [`الشركة: ${company}`, `العنوان: ${address}`, "الهاتف: ‎+90 531 723 48 01", `البريد: ${mail}`] },
      {
        h: "عندما تراسلنا",
        p: [
          "عند تواصلك معنا عبر واتساب أو الهاتف أو البريد نعالج اسمك وبيانات الاتصال ورسالتك والشعار الذي ترسله، وعند الطلب بيانات التسليم والفاتورة.",
          "نستخدمها لإعداد العرض وإنتاج طلبك وشحنه وحفظ السجلات التي يفرضها القانون. الأساس القانوني هو العقد معك والتزاماتنا القانونية ومصلحتنا المشروعة في الرد عليك.",
        ],
      },
      { h: "معاينة الشعار", p: ["الشعار الذي تحمّله في المعاينة يُعالج داخل متصفحك فقط ولا يُرسل إلينا أو إلى أي خادم. لا يصلنا إلا إذا أرسلت الصورة بنفسك عبر واتساب."] },
      {
        h: "مساعد الموقع",
        p: [
          "ما تكتبه للمساعد يُنقل عبر Vercel إلى خدمة ذكاء اصطناعي (Anthropic) ليتمكن من الرد. لا نحفظ هذه المحادثات. نرجو عدم كتابة بيانات الهوية أو الصحة أو البنك.",
          "لمنع إساءة الاستخدام يُحتسب عنوان IP لفترة قصيرة في ذاكرة الخادم فقط. ما تكتبه في نموذج الطلب لا يُحفظ في الموقع، بل يتحول إلى رسالة واتساب وأنت من يقرر إرسالها.",
        ],
      },
      { h: "الاستضافة", p: ["يعمل الموقع على خوادم Vercel Inc. ولعرض الصفحات وحمايتها تعالج هذه الخدمة سجلات تقنية مثل عنوان IP ونوع المتصفح ووقت الطلب."] },
      {
        h: "ملفات الارتباط والقياس",
        p: ["لا يُحمّل أي ملف ارتباط اختياري دون إذنك. إن وافقت يقيس Google Analytics الصفحات التي تُعرض والأزرار التي تُستخدم، والأساس القانوني هو موافقتك. يمكنك تغيير رأيك في أي وقت من «إعدادات ملفات الارتباط» أسفل كل صفحة."],
        table: {
          head: ["الاسم", "الوظيفة", "المدة"],
          rows: [
            ["kp-cookies", "يتذكر اختيارك (ذاكرة المتصفح)", "حتى تحذفه"],
            ["_ga, _ga_*", "Google Analytics، بموافقتك فقط", "حتى سنتين"],
          ],
        },
      },
      { h: "الخريطة", p: ["لا تُحمّل خرائط Google في قسم التواصل حتى تضغط الزر، وعندها يُرسل عنوان IP الخاص بك إلى Google."] },
      { h: "من يستلم البيانات", p: ["لا نبيع بياناتك. نشارك الضروري فقط: مع شركة الشحن للتسليم، ومع المحاسب والجهات الرسمية حيث يفرض القانون، ومع مزودي الخدمات التقنية المذكورين أعلاه (Meta/WhatsApp وVercel وAnthropic وGoogle). قد تكون خوادمهم خارج بلدك."] },
      { h: "مدة الحفظ", p: ["تُحفظ سجلات الطلبات والفواتير للمدد التي يحددها قانون الضرائب والتجارة. أما المراسلات التي لا تنتهي بطلب فتُحذف عند انتفاء الحاجة إليها."] },
      { h: "حقوقك", p: ["يمكنك أن تسأل إن كنا نعالج بياناتك وأن تطلع عليها وتطلب تصحيحها أو حذفها وأن تعترض على استخدامها. راسلنا على البريد أو العنوان أعلاه ونجيبك خلال 30 يوماً. كما يحق لك تقديم شكوى إلى هيئة حماية البيانات التركية أو إلى الجهة المختصة في بلدك."] },
    ],
  },
};
