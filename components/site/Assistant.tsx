"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { wa, type Lang } from "@/components/i18n";
import { phoneDisplay } from "./ui";
import { gsap } from "./motion";
import { Mark, WhatsApp } from "./icons";

type Msg = { role: "user" | "assistant"; content: string };

const PHONE = "905317234801";
const SESSION_LIMIT = 20;

const T: Record<
  Lang,
  {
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
    city: string;
    note: string;
    make: string;
    ready: string;
    sendLead: string;
    edit: string;
    required: string;
    head: string;
    qLabel: string;
  }
> = {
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
    leadIntro: "Ein paar Angaben – ich mache daraus eine fertige WhatsApp-Nachricht.",
    company: "Firmenname",
    personName: "Ihr Name",
    qty: "Stückzahl",
    product: "Produkt",
    unsure: "Noch offen",
    city: "Stadt / Land",
    note: "Notiz (optional)",
    make: "Anfrage erstellen",
    ready: "Ihre Anfrage ist fertig ✅ Tippen Sie unten, WhatsApp öffnet sich mit der fertigen Nachricht – nur noch senden.",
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

// keywords (all languages) that point to one of the ready answers, used when the AI cannot answer
const KEYS: RegExp[] = [
  /fiyat|ücret|ucret|kaç tl|kac tl|tl\b|price|cost|how much|preis|kost|prix|coût|combien|سعر|أسعار|كم/i,
  /minimum|en az|kaç adet|kac adet|500|mindest|quantité|الحد الأدنى|كمية/i,
  /süre|sure|kaç gün|kac gun|ne zaman|teslim|how long|time|dauer|wie lange|délai|combien de temps|مدة|كم يوم/i,
  /koku|esans|parfüm|parfum|scent|fragrance|duft|odeur|رائحة|روائح|عطر/i,
  /kargo|yurt ?dışı|teslimat ücret|yurtdisi|ship|deliver|abroad|versand|liefer|ausland|livr|étranger|شحن|توصيل/i,
];

function localAnswer(q: string, chips: [string, string][]) {
  const i = KEYS.findIndex((re) => re.test(q));
  return i >= 0 ? chips[i][1] : null;
}

/** Renders **bold** and line breaks; everything else stays plain text (no HTML from the model). */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
            part.startsWith("**") && part.endsWith("**") ? (
              <strong key={j} className="font-semibold">
                {part.slice(2, -2)}
              </strong>
            ) : (
              <Fragment key={j}>{part}</Fragment>
            )
          )}
        </Fragment>
      ))}
    </>
  );
}

function time() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

/** The phone in the WhatsApp section: a live assistant that answers questions about the products. */
export default function Assistant({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [msgs, setMsgs] = useState<(Msg & { at: string; local?: boolean })[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [sent, setSent] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const abort = useRef<AbortController | null>(null);
  const [clock, setClock] = useState("12:04");
  useEffect(() => {
    const tick = () => setClock(time());
    tick();
    const id = window.setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  // keep the newest message in view
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [msgs, waiting]);

  // gentle entrance only; the phone stays still while people use it
  useEffect(() => {
    const el = box.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tw = gsap.from(el, { y: 60, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
    return () => {
      tw.scrollTrigger?.kill();
      tw.kill();
    };
  }, []);

  useEffect(() => () => abort.current?.abort(), []);

  const [lead, setLead] = useState<"off" | "form" | "ready">("off");
  const [form, setForm] = useState({ company: "", personName: "", qty: "1.000", product: "", city: "", note: "" });
  const [formErr, setFormErr] = useState(false);
  const openLead = () => {
    if (lead === "off") setLead("form");
  };

  const push = (m: Msg & { local?: boolean }) => setMsgs((list) => [...list, { ...m, at: time() }]);

  async function ask(question: string, preset?: string) {
    const q = question.trim().slice(0, 400);
    if (!q || busy) return;
    if (sent >= SESSION_LIMIT) {
      push({ role: "user", content: q });
      push({ role: "assistant", content: t.limit, local: true });
      return;
    }
    setInput("");
    setSent((n) => n + 1);
    const history = [...msgs.filter((m) => !m.local).map(({ role, content }) => ({ role, content })), { role: "user" as const, content: q }];
    push({ role: "user", content: q });
    setBusy(true);
    setWaiting(true);

    // ready answers for the suggested questions: instant, no AI needed
    if (preset) {
      await new Promise((r) => setTimeout(r, 650 + Math.random() * 400));
      setWaiting(false);
      push({ role: "assistant", content: preset });
      setBusy(false);
      return;
    }

    try {
      abort.current = new AbortController();
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, messages: history.slice(-8) }),
        signal: abort.current.signal,
      });
      if (!res.ok || !res.body) throw new Error(String(res.status));
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let raw = "";
      let text = "";
      let started = false;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        raw += dec.decode(value, { stream: true });
        if (raw.includes("[[TEKLIF]]")) openLead();
        // the model may end with [[TEKLIF]] to open the quote form; never show it (also not half-received)
        text = raw.replace(/\s*\[\[TEKLIF\]\]\s*/g, " ").replace(/\s*\[\[?T?E?K?L?I?F?\]?$/, "").trim();
        if (!text) continue;
        if (!started) {
          started = true;
          setWaiting(false);
          push({ role: "assistant", content: text });
        } else {
          setMsgs((list) => {
            const next = list.slice();
            next[next.length - 1] = { ...next[next.length - 1], content: text };
            return next;
          });
        }
      }
      if (!started) throw new Error("empty");
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
      setWaiting(false);
      const known = localAnswer(q, t.chips);
      if (known) push({ role: "assistant", content: known });
      else push({ role: "assistant", content: t.fail, local: true });
    } finally {
      setWaiting(false);
      setBusy(false);
    }
  }

  const userQs = msgs.filter((m) => m.role === "user").map((m) => m.content);
  const leadText = [
    t.head,
    `${t.company}: ${form.company.trim()}`,
    form.personName.trim() && `${t.personName}: ${form.personName.trim()}`,
    `${t.qty}: ${form.qty}`,
    form.product && `${t.product}: ${form.product}`,
    form.city.trim() && `${t.city}: ${form.city.trim()}`,
    form.note.trim() && `${t.note.replace(/\s*\(.*\)$/, "")}: ${form.note.trim()}`,
    userQs.filter((q) => q !== t.quote).length ? `${t.qLabel}: ${userQs.filter((q) => q !== t.quote).slice(-3).join(" / ")}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  const leadHref = `https://wa.me/${PHONE}?text=${encodeURIComponent(leadText)}`;
  const waText = userQs.length
    ? `${lang === "tr" ? "Merhaba, sitedeki asistana şunu sordum" : "Hello, I asked the site assistant"}: "${userQs[userQs.length - 1]}"`
    : null;
  const waHref = waText ? `https://wa.me/${PHONE}?text=${encodeURIComponent(waText)}` : wa(lang);
  const answered = msgs.some((m) => m.role === "assistant");
  const unused = t.chips.filter(([q]) => !userQs.includes(q));

  return (
    <div ref={box} className="relative mx-auto w-full max-w-[380px]">
      {/* soft glow behind the phone */}
      <div className="pointer-events-none absolute -inset-12 rounded-[90px] bg-[radial-gradient(closest-side,rgba(255,255,255,.55),rgba(143,130,255,.35)_55%,transparent)] blur-2xl" aria-hidden="true" />
      {/* floating badges (wide screens) */}
      <span className="absolute -start-32 top-24 z-10 hidden animate-[floaty_6s_ease-in-out_infinite] items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-semibold text-ink shadow-[0_18px_40px_-12px_rgba(5,1,31,.45)] xl:flex" aria-hidden="true">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#0028ed] to-[#3c09ff] text-white">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></svg>
        </span>
        {t.badgeFast}
      </span>
      <span className="absolute -end-28 bottom-44 z-10 hidden animate-[floaty_7s_ease-in-out_-3s_infinite] items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-semibold text-ink shadow-[0_18px_40px_-12px_rgba(5,1,31,.45)] xl:flex" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e] shadow-[0_0_0_4px_rgba(34,197,94,.2)]" />
        {t.badgeLive}
      </span>
      <div className="relative rounded-[54px] bg-gradient-to-br from-white via-[#e4e1fb] to-[#a9a2ec] p-[3px] shadow-[0_70px_120px_-30px_rgba(5,1,31,.75),inset_0_0_0_1px_rgba(255,255,255,.6)]">
        <div className="rounded-[51px] bg-[#0a0720] p-[7px]">
          <div className="relative flex h-[640px] max-h-[78svh] min-h-[540px] flex-col overflow-hidden rounded-[44px] bg-[#f4f3ff]">
            {/* status bar + island */}
            <div className="relative flex h-11 shrink-0 items-center justify-between px-7 pt-1 text-[12px] font-semibold text-ink" aria-hidden="true">
              <span>{clock}</span>
              <span className="absolute start-1/2 top-2.5 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black rtl:translate-x-1/2" />
              <span className="flex items-center gap-1">
                <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor"><rect x="0" y="6" width="3" height="4" rx="1" /><rect x="4.3" y="4" width="3" height="6" rx="1" /><rect x="8.6" y="2" width="3" height="8" rx="1" /><rect x="12.9" y="0" width="3" height="10" rx="1" /></svg>
                <svg width="22" height="11" viewBox="0 0 22 11" fill="none"><rect x=".5" y=".5" width="18" height="10" rx="3" stroke="currentColor" opacity=".5" /><rect x="2" y="2" width="13" height="7" rx="1.5" fill="currentColor" /><rect x="19.5" y="3.5" width="1.5" height="4" rx=".75" fill="currentColor" opacity=".5" /></svg>
              </span>
            </div>

            {/* chat header */}
            <div className="flex shrink-0 items-center gap-3 border-b border-[#e6e3fb] bg-white px-4 py-3">
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0028ed] to-[#3c09ff]">
                <Mark className="h-6 w-6" />
                <span className="absolute -bottom-0.5 -end-0.5 h-3 w-3 rounded-full border-2 border-white bg-[#22c55e]" />
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate text-[15px] font-semibold text-ink">{t.name}</span>
                <span className="block truncate text-[12px] font-medium text-[#16a34a]">{waiting ? "…" : t.status}</span>
              </span>
              {msgs.length > 0 && (
                <button
                  type="button"
                  onClick={() => (abort.current?.abort(), setMsgs([]), setBusy(false), setWaiting(false), setLead("off"))}
                  aria-label={t.reset}
                  title={t.reset}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-ink/40 transition-colors hover:bg-[#f1effc] hover:text-ink"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 12a9 9 0 1 0 3-6.7L3 8 M3 3v5h5" />
                  </svg>
                </button>
              )}
              <a
                href={waHref}
                target="_blank"
                rel="noopener"
                aria-label={t.continueWa}
                title={t.continueWa}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25d366] text-white transition-transform hover:scale-110"
              >
                <WhatsApp className="h-5 w-5" />
              </a>
            </div>

            {/* messages */}
            <div
              ref={scroller}
              data-lenis-prevent
              role="log"
              aria-live="polite"
              className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto overscroll-contain px-3.5 py-4 [scrollbar-width:none]"
              style={{
                backgroundImage: "radial-gradient(rgba(60,9,255,.07) 1px, transparent 1px), linear-gradient(180deg,#f4f3ff,#ebe8ff)",
                backgroundSize: "14px 14px, 100% 100%",
              }}
            >
              <Bubble role="assistant" at="">
                {t.hello}
              </Bubble>

              {msgs.map((m, i) => (
                <Bubble key={i} role={m.role} at={m.at}>
                  <Rich text={m.content} />
                  {m.local && m.role === "assistant" && (
                    <a href={waHref} target="_blank" rel="noopener" className="mt-2 flex items-center gap-1.5 font-semibold text-[#128c4a]">
                      <WhatsApp className="h-4 w-4" /> {phoneDisplay}
                    </a>
                  )}
                </Bubble>
              ))}

              {waiting && (
                <div className="flex w-fit items-center gap-1 rounded-2xl rounded-es-sm bg-white px-4 py-3.5 shadow-[0_2px_8px_rgba(60,9,255,.08)]" aria-label="…">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8f82ff]" style={{ animationDelay: `${d * 0.15}s` }} />
                  ))}
                </div>
              )}

              {lead !== "off" && (
                <LeadCard
                  t={t}
                  form={form}
                  setForm={setForm}
                  state={lead}
                  err={formErr}
                  href={leadHref}
                  onMake={() => {
                    if (!form.company.trim() || !form.qty) return setFormErr(true);
                    setFormErr(false);
                    setLead("ready");
                  }}
                  onEdit={() => setLead("form")}
                />
              )}

              {!busy && lead === "off" && msgs.length < 8 && (
                <div className="mt-1">
                  <p className="label mb-2 text-[10px] text-ink/45">{t.suggest}</p>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        push({ role: "user", content: t.quote, local: true });
                        setTimeout(() => setLead("form"), 350);
                      }}
                      className="flex items-center gap-1.5 rounded-full bg-gradient-to-br from-[#0028ed] to-[#3c09ff] px-3 py-1.5 text-start text-[13px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(60,9,255,.7)] transition-transform hover:-translate-y-px"
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></svg>
                      {t.quote}
                    </button>
                    {unused.map(([q, a]) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => ask(q, a)}
                        className="rounded-full border border-[#cfc8ff] bg-white px-3 py-1.5 text-start text-[13px] font-medium text-[#3c09ff] shadow-[0_2px_6px_rgba(60,9,255,.06)] transition-all hover:-translate-y-px hover:border-[#3c09ff] hover:bg-[#3c09ff] hover:text-white"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {answered && !busy && lead === "off" && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener"
                  className="mx-auto mt-1 flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_8px_24px_rgba(37,211,102,.35)] transition-transform hover:scale-[1.03]"
                >
                  <WhatsApp className="h-4 w-4" />
                  {t.continueWa}
                </a>
              )}
            </div>

            {/* composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="shrink-0 border-t border-[#e6e3fb] bg-white px-3 pb-3 pt-2.5"
            >
              <div className="flex items-center gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={400}
                  placeholder={t.placeholder}
                  aria-label={t.placeholder}
                  enterKeyHint="send"
                  autoComplete="off"
                  className="min-h-[44px] min-w-0 flex-1 rounded-full bg-[#f1effc] px-4 text-[16px] text-ink outline-none ring-[#3c09ff] placeholder:text-ink/40 focus:ring-2"
                />
                <button
                  type="submit"
                  disabled={busy || !input.trim()}
                  aria-label={t.send}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0028ed] to-[#3c09ff] text-white shadow-[0_6px_16px_rgba(60,9,255,.35)] transition-all enabled:hover:scale-105 disabled:opacity-35 disabled:shadow-none"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="rtl:-scale-x-100">
                    <path d="M2 21 23 12 2 3v7l15 2-15 2z" />
                  </svg>
                </button>
              </div>
              <p className="mt-2 text-center text-[10.5px] text-ink/40">{t.disclaimer}</p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

type LeadForm = { company: string; personName: string; qty: string; product: string; city: string; note: string };

function LeadCard({
  t,
  form,
  setForm,
  state,
  err,
  href,
  onMake,
  onEdit,
}: {
  t: (typeof T)[Lang];
  form: LeadForm;
  setForm: React.Dispatch<React.SetStateAction<LeadForm>>;
  state: "form" | "ready";
  err: boolean;
  href: string;
  onMake: () => void;
  onEdit: () => void;
}) {
  const f = (k: keyof LeadForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm((p) => ({ ...p, [k]: e.target.value }));
  const input = "h-10 w-full rounded-xl border border-[#e2defa] bg-[#f8f7ff] px-3 text-[16px] text-ink outline-none placeholder:text-ink/35 focus:border-[#3c09ff] sm:text-[14px]";
  if (state === "ready")
    return (
      <div className="animate-[bubble_.35s_cubic-bezier(.16,1,.3,1)] rounded-2xl rounded-es-sm bg-white p-3.5 text-[14px] leading-[1.45] text-ink shadow-[0_2px_8px_rgba(60,9,255,.08)]">
        <p>{t.ready}</p>
        <div className="mt-3 rounded-xl bg-[#f4f3ff] px-3 py-2.5 text-[13px] leading-relaxed">
          <p className="font-semibold">{form.company}</p>
          <p className="text-ink/65">
            {[`${form.qty} ${t.qty.toLowerCase()}`, form.product, form.city].filter(Boolean).join(" · ")}
          </p>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener"
          className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25d366] px-4 py-3 text-[14px] font-semibold text-white shadow-[0_8px_24px_rgba(37,211,102,.35)] transition-transform hover:scale-[1.02]"
        >
          <WhatsApp className="h-5 w-5" />
          {t.sendLead}
        </a>
        <button type="button" onClick={onEdit} className="mt-2 w-full text-center text-[12px] font-medium text-[#3c09ff]">
          {t.edit}
        </button>
      </div>
    );
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onMake();
      }}
      className="animate-[bubble_.35s_cubic-bezier(.16,1,.3,1)] rounded-2xl rounded-es-sm bg-white p-3.5 text-ink shadow-[0_2px_8px_rgba(60,9,255,.08)]"
    >
      <p className="text-[14px] font-semibold">{t.leadTitle}</p>
      <p className="mt-0.5 text-[12.5px] leading-snug text-ink/60">{t.leadIntro}</p>
      <div className="mt-3 grid gap-2">
        <input className={input} placeholder={`${t.company} *`} value={form.company} onChange={f("company")} maxLength={80} autoComplete="organization" />
        <input className={input} placeholder={t.personName} value={form.personName} onChange={f("personName")} maxLength={60} autoComplete="name" />
        <div className="grid grid-cols-2 gap-2">
          <select className={input} value={form.qty} onChange={f("qty")} aria-label={t.qty}>
            {["1.000", "2.000", "3.000", "5.000", "10.000", "20.000+"].map((q) => (
              <option key={q} value={q}>
                {q} {t.qty.toLowerCase()}
              </option>
            ))}
          </select>
          <select className={input} value={form.product} onChange={f("product")} aria-label={t.product}>
            <option value="">{t.product}…</option>
            <option value="Tek Kat">Tek Kat</option>
            <option value="Selüloz">Selüloz</option>
            <option value={t.unsure}>{t.unsure}</option>
          </select>
        </div>
        <input className={input} placeholder={t.city} value={form.city} onChange={f("city")} maxLength={60} autoComplete="address-level2" />
        <input className={input} placeholder={t.note} value={form.note} onChange={f("note")} maxLength={160} />
      </div>
      {err && <p className="mt-2 text-[12px] text-red-600">{t.required}</p>}
      <button
        type="submit"
        className="mt-3 w-full rounded-xl bg-gradient-to-br from-[#0028ed] to-[#3c09ff] py-2.5 text-[14px] font-semibold text-white shadow-[0_6px_16px_rgba(60,9,255,.35)] transition-transform hover:scale-[1.02]"
      >
        {t.make}
      </button>
    </form>
  );
}

function Bubble({ role, at, children }: { role: "user" | "assistant"; at: string; children: React.ReactNode }) {
  const mine = role === "user";
  return (
    <div
      className={`max-w-[86%] animate-[bubble_.35s_cubic-bezier(.16,1,.3,1)] px-3.5 py-2.5 text-[14px] leading-[1.45] shadow-sm ${
        mine ? "ms-auto rounded-2xl rounded-ee-sm bg-gradient-to-br from-[#0028ed] to-[#3c09ff] text-white" : "rounded-2xl rounded-es-sm bg-white text-ink shadow-[0_2px_8px_rgba(60,9,255,.08)]"
      }`}
    >
      {children}
      {at && <span className={`ms-2 inline-block translate-y-0.5 text-[10px] ${mine ? "text-white/60" : "text-ink/35"}`}>{at}</span>}
    </div>
  );
}
