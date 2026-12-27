import "server-only";
import type { Lang } from "@/components/i18n";
import { base, company, extraCost, mail, money, num, phoneDisplay } from "@/components/site/data";
import type { Block, ContentPage } from "./types";

/* Product pages, one per thing people search for. Prices come from the calculator's own list, so they never disagree.
   In a text, `[words](page-id)` links to another page and `[words](#section)` to a part of the home page. */

const UPDATED = "2026-12-28";

/** price of 1,000 pieces: products down, scent groups across */
const priceTable = (l: Lang, head: string[], tek: string, sel: string): Block["table"] => ({
  head,
  rows: [
    [tek, ...base.tek.map((v) => money(l, v))],
    [sel, ...base.sel.map((v) => money(l, v))],
  ],
});
/** the everyday scent, by quantity */
const quantityTable = (l: Lang, head: string[]): Block["table"] => ({
  head,
  rows: [1000, 2000, 3000, 5000, 10000].map((n) => [num(l, n), money(l, (base.tek[0] * n) / 1000), money(l, (base.sel[0] * n) / 1000)]),
});
const groupsTr = ["Standart", "Parfüm", "VIP"];
/** one product: 1,000 pieces and one piece */
const single = (id: "tek" | "sel"): Block["table"] => ({ head: ["Esans grubu", "1.000 adet", "Tanesi"], rows: groupsTr.map((g, i) => [g, money("tr", base[id][i]), money("tr", base[id][i] / 1000, 2)]) });

export const offers: ContentPage[] = [
  {
    id: "prices",
    kind: "offer",
    img: "paket",
    updated: UPDATED,
    calc: true,
    t: {
      tr: {
        slug: "oto-kokusu-fiyatlari",
        kicker: "Oto kokusu fiyatları",
        title: "Logolu oto kokusu fiyatları",
        metaTitle: "Oto Kokusu Fiyatları: 1.000 Adet Logolu Fiyat Listesi",
        metaDesc: "1.000 adet logolu oto kokusu Tek Kat 2.500 TL, Selüloz 3.500 TL'den başlar (KDV hariç). Esansa, adede ve ekstralara göre fiyat tabloları ve hesaplayıcı.",
        lead: "Logonuzla basılan 1.000 adet oto kokusu 2.500 TL'den başlıyor, yani tanesi 2,50 TL. Ürüne, esansa ve adede göre bütün fiyatlarımız aşağıda. KDV hariçtir.",
        blocks: [
          {
            h: "1.000 adet oto kokusu fiyatı",
            p: ["Fiyatı önce iki şey belirler: hangi ürünü seçtiğiniz ve hangi esans grubunu istediğiniz. [Tek Kat](single) ekonomik karton üründür, [Selüloz](cellulose) daha kalındır ve kokusu daha uzun sürer."],
            table: priceTable("tr", ["Ürün", ...groupsTr], "Tek Kat", "Selüloz"),
          },
          {
            h: "Adede göre toplam",
            p: ["10.000 adede kadar birim fiyat değişmez: 5.000 adet, 1.000 adedin tam beş katıdır. 10.000 adedin üzerinde size özel fiyat veriyoruz, WhatsApp'tan adedi yazmanız yeterli. Tablo Standart esans içindir."],
            table: quantityTable("tr", ["Adet", "Tek Kat", "Selüloz"]),
          },
          {
            h: "Ekstralar",
            p: ["Kare, dikdörtgen gibi düz şekillerde ek ücret yoktur. Özel kesimde ürün logonuzun, bir arabanın ya da istediğiniz şeklin dış hattından kesilir. Yoğun / SAF koku, esansın daha güçlü olduğu seçenektir."],
            table: { head: ["Ekstra", "1.000 adet için"], rows: [["Özel kesim", `+${money("tr", extraCost[0])}`], ["3D kesim", `+${money("tr", extraCost[1])}`], ["Yoğun / SAF koku", `+${money("tr", extraCost[2])}`]] },
          },
          {
            h: "KDV, kargo ve ödeme",
            list: [
              "Faturalı siparişlerde fiyata %20 KDV eklenir. 2.500 TL'lik sipariş KDV ile 3.000 TL olur.",
              "Kargo alıcıya aittir, Türkiye içinde genelde 250 TL civarında tutar.",
              "Ödeme havale ile yapılır. Ürün size özel basıldığı için kapıda ödeme yoktur.",
              "Logonuzu baskıya hazırlamak ücretsizdir.",
            ],
          },
          {
            h: "Örnek hesap",
            p: ["Bir oto yıkama 3.000 adet Tek Kat, Standart esans ve özel kesim istiyor. 1.000 adedi 2.500 + 200 = 2.700 TL, üç bini 8.100 TL eder. Yani araç başına 2,70 TL. KDV ile toplam 9.720 TL, kargo hariç."],
          },
          {
            h: "Kesin fiyatı nasıl alırım?",
            steps: [
              ["Seçin", "Aşağıdaki hesaplayıcıda ürünü, adedi ve kokuyu işaretleyin. Fiyat siz seçtikçe değişir."],
              ["Gönderin", "Seçiminiz hazır mesaj olarak WhatsApp'a gider. İsterseniz PDF teklif olarak da indirebilirsiniz."],
              ["Onaylayın", "Logonuzu gönderin, tasarımı hazırlayalım. Siz onayladıktan 12 iş günü sonra siparişiniz kargoda."],
            ],
          },
        ],
        faq: [
          ["Oto kokusunun tanesi kaça geliyor?", "Tek Kat, Standart esansla 2,50 TL. Selüloz 3,50 TL. En üst seçenek olan VIP esanslı Selüloz 3,80 TL. Hepsi KDV hariçtir, ekstralar ayrıca eklenir."],
          ["500 adet yaptırabilir miyim?", "Hayır, en küçük siparişimiz 1.000 adet."],
          ["Çok alınca fiyat düşüyor mu?", "10.000 adede kadar birim fiyat aynıdır. Daha yüksek adetlerde size özel teklif veririz."],
          ["Tasarım için ayrıca ödeme yapıyor muyum?", "Hayır. Logonuzu göndermeniz yeterli, baskıya uygun tasarımı ücretsiz hazırlıyoruz. Siz onaylamadan baskıya geçmiyoruz."],
        ],
      },
    },
  },
  {
    id: "wholesale",
    kind: "offer",
    img: "kule",
    updated: UPDATED,
    t: {
      tr: {
        slug: "toptan-oto-kokusu",
        kicker: "Toptan oto kokusu",
        title: "Toptan oto kokusu, kendi markanızla",
        metaTitle: "Toptan Oto Kokusu: Üreticiden, Kendi Markanızla",
        metaDesc: "Toptan oto kokusunu doğrudan üreticiden, kendi logonuzla alın. 1.000 adet 2.500 TL + KDV'den, 12 iş gününde hazır. Ayda 3-4 milyon adet kapasite, 81 ile kargo.",
        lead: "Toptan araç kokusu alırken iki yol var: hazır markalı ürün almak ya da kendi markanızla bastırmak. Biz ikincisini yapıyoruz. Üretici olduğumuz için arada toptancı payı ödemezsiniz.",
        blocks: [
          {
            h: "Hazır ürün mü, kendi markanız mı?",
            p: [
              "Hazır markalı kokuyu herkes aynı raftan alır. Müşteriniz sizi değil, o markayı hatırlar. Logonuzla basılan koku ise elinizden çıktığı anda sizin reklamınız olur ve aynada kaldığı sürece çalışır.",
              "Raftan hazır ürün satmıyoruz. Her sipariş, sahibinin tasarımıyla üretilir. Buna rağmen fiyat toptan seviyesindedir: 1.000 adet Tek Kat 2.500 TL + KDV'den başlar.",
            ],
          },
          {
            h: "Toptan fiyat listesi",
            p: ["10.000 adede kadar birim fiyat sabittir, üzerinde size özel teklif veririz. Parfüm ve VIP esansların fiyatı için [fiyat sayfasına](prices) bakın."],
            table: quantityTable("tr", ["Adet", "Tek Kat", "Selüloz"]),
          },
          {
            h: "Kimler toptan alıyor?",
            list: [
              "[Oto yıkama](car-wash), [galeri](dealership), [rent a car](rental) ve [servisler](service): müşterisine dağıtmak için",
              "[Ajanslar ve matbaalar](agency): kendi müşterileri adına",
              "Oto aksesuar satıcıları: kendi markasıyla satmak için",
              "Yurt dışındaki firmalar: Avrupa'ya ve diğer ülkelere gönderiyoruz",
            ],
          },
          {
            h: "Kendi markanızla satacaksanız",
            p: ["Ürünü dağıtmak yerine satmak istiyorsanız baskılı askı kartıyla paketliyoruz. Ürün, stantta asılmaya hazır halde gelir. Askı kartlı ambalajın fiyatını tasarımınıza göre WhatsApp'tan bildiriyoruz."],
            fig: { pic: "kartli", alt: "Baskılı askı kartıyla paketlenmiş logolu oto kokuları", cap: "Bir müşterimizin kendi markasıyla sattığı askı kartlı ürünler." },
          },
          {
            h: "Kapasite ve teslim süresi",
            p: ["Ayda 3-4 milyon adet üretebiliyoruz. Süre, tasarım onayından sonra 12 iş günü. Üretimin nasıl ilerlediğini [imalat sayfamızda](manufacturer) videolarıyla görebilirsiniz."],
          },
          {
            h: "Önce kokuyu denemek isterseniz",
            p: ["10.000 adet ve üzeri siparişlerde [40 kokuluk](scents) numune seti gönderiyoruz. Kararınızı kokuları deneyerek verirsiniz."],
          },
        ],
        faq: [
          ["Toptan alım için en az kaç adet gerekiyor?", "1.000 adet. Adet arttıkça 1.000'erli hesaplanır, 10.000 adedin üzerinde özel fiyat veriyoruz."],
          ["Logosuz, hazır ürün satıyor musunuz?", "Hayır, her siparişi müşterimizin kendi tasarımıyla üretiyoruz. Logonuz yoksa firma adınızla bir tasarım hazırlayabiliriz."],
          ["Yurt dışına gönderiyor musunuz?", "Evet, Avrupa'ya ve dünyanın diğer ülkelerine gönderiyoruz. Kargo ücretini adresinize göre bildiriyoruz."],
          ["Ödeme ve fatura nasıl?", "Ödeme havale ile yapılır. Faturalı siparişlerde fiyata %20 KDV eklenir."],
        ],
      },
    },
  },
  {
    id: "printed",
    kind: "offer",
    img: "masa",
    updated: UPDATED,
    studio: true,
    t: {
      tr: {
        slug: "baskili-oto-kokusu",
        kicker: "Baskılı ve özel kesim",
        title: "Baskılı ve özel kesim oto kokusu",
        metaTitle: "Baskılı Oto Kokusu: Özel Tasarım ve Özel Kesim",
        metaDesc: "Firmanıza özel oto kokusu baskı: ön ve arka yüze ayrı tasarım, karekod, logonuzun şeklinde kesim. 1.000 adetten, üreticiden. Logonuzu yükleyip ekranda deneyin.",
        lead: "Logonuz, rengi, telefonunuz, hatta ürünün şekli: hepsini siz belirlersiniz. Hazır tasarımınız yoksa firma adınız yeter, gerisini ücretsiz hazırlarız.",
        blocks: [
          {
            h: "Neleri değiştirebilirsiniz?",
            list: [
              "Ön yüz: logo, zemin rengi, kısa bir slogan",
              "Arka yüz: telefon, adres, sosyal medya ya da karekod. İki yüz ayrı ayrı tasarlanır",
              "Şekil: kare, dikdörtgen, daire, altıgen, elmas, araba, tır, arma ya da logonuzun dış hattı",
              "Koku: Standart, Parfüm ve VIP gruplarından [40 esans](scents)",
              "Ürün: ekonomik [Tek Kat](single) ya da daha kalın [Selüloz](cellulose)",
            ],
          },
          {
            h: "Özel kesim",
            p: [
              "Ürün, seçtiğiniz şeklin dış hattından kesilir. Oto detailing firması araba siluetini, nakliyeci tırını, dernek kendi armasını seçiyor. Aşağıdaki fotoğraftakilerin hepsi bu atölyeden çıktı.",
              "Özel kesim 1.000 adette 200 TL ekler. Logonuzda çok ince çıkıntılar varsa kesime uygun hale getirmek için küçük düzeltmeler öneririz.",
            ],
            fig: { pic: "masa", alt: "Araba, tır, arma ve kare şeklinde kesilmiş baskılı oto kokuları", cap: "Özel kesim siparişler, poşetlenmiş halde." },
          },
          { h: "Ölçü", p: ["Standart ölçümüz 50 cm². Bu alanı istediğiniz orana göre kullanabilirsiniz: 7x7, 8x6 ya da 10x5 cm gibi. Özel şekillerde ölçüyü tasarıma bakarak birlikte belirleriz."] },
          {
            h: "Hangi dosyayı göndermeliyim?",
            p: ["En iyisi vektör dosyadır: AI, PDF ya da SVG. Yoksa büyük ve net bir PNG de iş görür. Elinizde yalnızca tabela ya da kartvizit fotoğrafı varsa onu gönderin, bakıp söyleyelim. Ayrıntılar [logo hazırlama yazımızda](artwork)."],
          },
          {
            h: "Siparişten kargoya",
            steps: [
              ["Logo", "Logonuzu ve istediğiniz kokuyu WhatsApp'tan gönderirsiniz."],
              ["Tasarım", "Ön ve arka yüzü baskıya hazırlayıp size gösteririz."],
              ["Onay", "Düzeltmek istediğiniz bir şey varsa bu aşamada değiştiririz. Onayınız olmadan baskıya geçmeyiz."],
              ["Üretim", "Baskı, kesim, ip, esans ve paketleme. Onaydan sonra 12 iş günü."],
              ["Kargo", "Tek tek poşetlenmiş ürünler kolilenip adresinize gönderilir."],
            ],
          },
        ],
        faq: [
          ["Tek bir kişi için oto kokusu yapıyor musunuz?", "Hayır. Kişiye özel tek ürün yapmıyoruz, en az 1.000 adet üretiyoruz."],
          ["Baskıdan önce tasarımı görecek miyim?", "Evet. Tasarımı WhatsApp'tan gönderiyoruz, siz onaylamadan baskıya geçmiyoruz."],
          ["Karekod basılabilir mi?", "Evet. Menü, Google yorum sayfası, WhatsApp ya da web adresiniz için arka yüze karekod koyabilirsiniz."],
          ["Logomun şeklinde kesilebilir mi?", "Evet. Özel kesim 1.000 adette 200 TL ekler."],
        ],
      },
      en: {
        slug: "custom-shaped-air-fresheners",
        kicker: "Custom print and shape",
        title: "Custom printed and shaped air fresheners",
        metaTitle: "Custom Shaped Air Fresheners with Your Logo",
        metaDesc: "Car air fresheners printed with your logo and cut to any shape: a car, a badge or your own outline. Two printed sides, QR code, 40 scents, from 1,000 pieces.",
        lead: "Your logo, your colours, your phone number, even the outline: you decide all of it. No artwork yet? A company name is enough and we prepare the design free of charge.",
        blocks: [
          {
            h: "What you can change",
            list: [
              "Front: logo, background colour, a short line of text",
              "Back: phone, address, social media or a QR code. The two sides are designed separately",
              "Shape: square, rectangle, circle, hexagon, diamond, car, truck, badge or the outline of your logo",
              "Scent: [40 scents](scents) in three groups",
              "Product: economical Single Layer or thicker Cellulose. [How they compare](compare)",
            ],
          },
          {
            h: "Cut to your own shape",
            p: [
              "The card is cut along the outline you choose. A detailing company picks a car, a haulier picks its truck, a club picks its crest. Everything in the picture below was made in our workshop.",
              "Custom cutting adds 200 TL per 1,000 pieces. If your logo has very thin parts, we suggest small changes so they cut cleanly.",
            ],
            fig: { pic: "masa", alt: "Printed air fresheners cut in the shape of a car, a truck, a crest and a square", cap: "Custom shapes, bagged and ready to go." },
          },
          { h: "Size", p: ["Our standard is 50 cm². Use that area in the proportion you like: 7x7, 8x6 or 10x5 cm, for example. For custom shapes we settle the size together once we see the design."] },
          { h: "Which file should I send?", p: ["A vector file is best: AI, PDF or SVG. A large, sharp PNG works too. If all you have is a photo of your sign or business card, send that and we will tell you whether it is enough. More in [our artwork guide](artwork)."] },
          {
            h: "From order to dispatch",
            steps: [
              ["Logo", "Send your logo and the scent you want on WhatsApp."],
              ["Artwork", "We prepare the front and back for print and show them to you."],
              ["Approval", "Anything you want changed is changed now. Nothing is printed without your approval."],
              ["Production", "Printing, cutting, cords, scent and bagging: 12 business days after approval."],
              ["Shipping", "Bagged one by one, boxed and sent to your address, in Turkey or abroad."],
            ],
          },
        ],
        faq: [
          ["Can I order just a few pieces?", "No, the minimum is 1,000 pieces per order."],
          ["Will I see the design before printing?", "Yes. We send it on WhatsApp and print only after you approve it."],
          ["Can you print a QR code?", "Yes. The back is a good place for a code that opens your menu, review page, WhatsApp or website."],
          ["How long do they last?", "Single Layer keeps its scent for 3-4 days, Cellulose for up to 7."],
        ],
      },
      fr: {
        slug: "desodorisant-voiture-sur-mesure",
        kicker: "Impression et forme sur mesure",
        title: "Désodorisant voiture sur mesure",
        metaTitle: "Désodorisant voiture sur mesure : votre logo, votre forme",
        metaDesc: "Désodorisants voiture imprimés avec votre logo et découpés à la forme voulue : voiture, blason ou contour du logo. Recto verso, QR code, 40 parfums, dès 1 000 pièces.",
        lead: "Votre logo, vos couleurs, votre téléphone et même le contour : c'est vous qui décidez. Pas encore de maquette ? Le nom de votre entreprise suffit, nous préparons le visuel gratuitement.",
        blocks: [
          {
            h: "Ce que vous pouvez choisir",
            list: [
              "Recto : logo, couleur de fond, un court texte",
              "Verso : téléphone, adresse, réseaux sociaux ou QR code. Les deux faces sont différentes si vous le souhaitez",
              "Forme : carré, rectangle, rond, hexagone, losange, voiture, camion, blason ou contour de votre logo",
              "Parfum : [40 senteurs](scents) en trois gammes",
              "Produit : simple couche, économique, ou cellulose, plus épaisse. [Comparer les deux](compare)",
            ],
          },
          {
            h: "Découpé à votre forme",
            p: [
              "La carte est découpée en suivant le contour choisi. Un centre de detailing prend une voiture, un transporteur son camion, un club son blason. Tout ce que montre la photo sort de notre atelier.",
              "La découpe spéciale ajoute 200 TL pour 1 000 pièces. Si votre logo a des parties très fines, nous proposons de petites retouches pour une découpe nette.",
            ],
            fig: { pic: "masa", alt: "Désodorisants imprimés découpés en forme de voiture, camion, blason et carré", cap: "Formes spéciales, ensachées et prêtes à partir." },
          },
          { h: "Dimensions", p: ["Notre format standard est de 50 cm². Vous répartissez cette surface comme vous voulez : 7x7, 8x6 ou 10x5 cm par exemple. Pour une forme spéciale, nous fixons la taille ensemble d'après le visuel."] },
          { h: "Quel fichier envoyer ?", p: ["L'idéal est un fichier vectoriel : AI, PDF ou SVG. Un grand PNG net convient aussi. Si vous n'avez qu'une photo de votre enseigne ou de votre carte de visite, envoyez-la, nous vous dirons si elle suffit. Plus de détails dans [notre guide sur le logo](artwork)."] },
          {
            h: "De la commande à l'expédition",
            steps: [
              ["Logo", "Vous envoyez votre logo et le parfum choisi par WhatsApp."],
              ["Visuel", "Nous préparons le recto et le verso et vous les montrons."],
              ["Validation", "Les corrections se font à ce moment. Rien n'est imprimé sans votre accord."],
              ["Fabrication", "Impression, découpe, cordon, parfum et ensachage : 12 jours ouvrés après validation."],
              ["Expédition", "Ensachés un par un, mis en cartons et envoyés à votre adresse, en Turquie ou à l'étranger."],
            ],
          },
        ],
        faq: [
          ["Puis-je commander quelques pièces seulement ?", "Non, la commande minimale est de 1 000 pièces."],
          ["Verrai-je le visuel avant l'impression ?", "Oui. Nous l'envoyons par WhatsApp et n'imprimons qu'après votre accord."],
          ["Peut-on imprimer un QR code ?", "Oui. Le verso est idéal pour un code qui ouvre votre carte, votre page d'avis, WhatsApp ou votre site."],
          ["Combien de temps le parfum dure-t-il ?", "3 à 4 jours pour le simple couche, jusqu'à 7 jours pour la cellulose."],
        ],
      },
      ar: {
        slug: "custom-shaped-air-fresheners",
        kicker: "طباعة وقص حسب الطلب",
        title: "معطرات سيارات بطباعة وشكل خاص",
        metaTitle: "معطرات سيارات بشعارك وبالشكل الذي تريده",
        metaDesc: "معطرات سيارات مطبوعة بشعارك ومقصوصة بأي شكل: سيارة أو درع أو حدود شعارك. وجهان مختلفان، رمز QR، 40 رائحة، من 1000 قطعة مباشرة من المصنع.",
        lead: "شعارك وألوانك ورقم هاتفك وحتى شكل القطعة: كلها من اختيارك. ليس لديك تصميم جاهز؟ يكفي اسم شركتك ونجهز التصميم مجاناً.",
        blocks: [
          {
            h: "ما الذي يمكنك تغييره؟",
            list: [
              "الوجه الأمامي: الشعار ولون الخلفية وعبارة قصيرة",
              "الوجه الخلفي: الهاتف أو العنوان أو حسابات التواصل أو رمز QR، ويُصمَّم كل وجه على حدة",
              "الشكل: مربع أو مستطيل أو دائرة أو سداسي أو معيّن أو سيارة أو شاحنة أو درع أو حدود شعارك",
              "الرائحة: [40 رائحة](scents) في ثلاث مجموعات",
              "المنتج: طبقة واحدة اقتصادية أو سليلوز أكثر سماكة. [قارن بينهما](compare)",
            ],
          },
          {
            h: "قص بالشكل الذي تريده",
            p: [
              "تُقص القطعة على حدود الشكل المختار. مركز العناية بالسيارات يختار سيارة، وشركة النقل شاحنتها، والنادي درعه. كل ما في الصورة أدناه خرج من ورشتنا.",
              "يضيف القص الخاص 200 ليرة لكل 1000 قطعة. وإن كانت في شعارك أجزاء دقيقة جداً نقترح تعديلات بسيطة ليكون القص نظيفاً.",
            ],
            fig: { pic: "masa", alt: "معطرات مطبوعة مقصوصة بشكل سيارة وشاحنة ودرع ومربع", cap: "أشكال خاصة مغلفة وجاهزة للشحن." },
          },
          { h: "المقاس", p: ["مقاسنا القياسي 50 سم². يمكنك توزيع هذه المساحة كما تشاء: 7×7 أو 8×6 أو 10×5 سم مثلاً. وفي الأشكال الخاصة نحدد المقاس معك بعد رؤية التصميم."] },
          { h: "أي ملف أرسل؟", p: ["الأفضل ملف متجهي: AI أو PDF أو SVG. وتصلح أيضاً صورة PNG كبيرة وواضحة. إن لم يكن لديك سوى صورة للوحة المحل أو بطاقة العمل فأرسلها ونخبرك إن كانت كافية. التفاصيل في [دليل تجهيز الشعار](artwork)."] },
          {
            h: "من الطلب إلى الشحن",
            steps: [
              ["الشعار", "ترسل شعارك والرائحة التي تريدها عبر واتساب."],
              ["التصميم", "نجهز الوجهين للطباعة ونعرضهما عليك."],
              ["الموافقة", "نعدّل ما تريد في هذه المرحلة، ولا نطبع شيئاً دون موافقتك."],
              ["الإنتاج", "طباعة وقص وخيط وتعطير وتغليف خلال 12 يوم عمل بعد الموافقة."],
              ["الشحن", "تُغلف القطع واحدة واحدة وتُعبأ في كراتين وتُرسل إلى عنوانك داخل تركيا أو خارجها."],
            ],
          },
        ],
        faq: [
          ["هل يمكنني طلب بضع قطع فقط؟", "لا، الحد الأدنى للطلب 1000 قطعة."],
          ["هل أرى التصميم قبل الطباعة؟", "نعم. نرسله عبر واتساب ولا نطبع إلا بعد موافقتك."],
          ["هل يمكن طباعة رمز QR؟", "نعم. الوجه الخلفي مناسب لرمز يفتح قائمتك أو صفحة التقييمات أو واتساب أو موقعك."],
          ["كم تدوم الرائحة؟", "3 إلى 4 أيام للطبقة الواحدة وحتى 7 أيام للسليلوز."],
        ],
      },
    },
  },
  {
    id: "manufacturer",
    kind: "offer",
    img: "poster-ip-makine",
    updated: UPDATED,
    film: true,
    t: {
      tr: {
        slug: "oto-kokusu-imalati",
        kicker: "Oto kokusu imalatı",
        title: "Oto kokusu imalatı, kendi atölyemizde",
        metaTitle: "Oto Kokusu İmalatı: İstanbul'da Araç Kokusu Üreticisi",
        metaDesc: "12 yıldır Zeytinburnu'nda araç kokusu imalatı yapıyoruz. Baskı, kesim, ip, esans ve paketleme aynı atölyede, ayda 3-4 milyon adet kapasite. Atölyeden videolarla.",
        lead: "Kutluk Promosyon bayi ya da toptancı değil, üretici. Baskıdan kolilemeye her adım İstanbul Zeytinburnu'ndaki kendi atölyemizde yapılıyor.",
        blocks: [
          {
            h: "Üreticiyle çalışmak neyi değiştirir?",
            list: [
              "Fiyat: araya giren bir satıcı yok, 1.000 adet 2.500 TL + KDV'den başlıyor.",
              "Süre: baskı, kesim ve esans için kimseyi beklemiyoruz. Onaydan sonra 12 iş günü.",
              "İletişim: tasarımdaki bir değişikliği doğrudan üretimi yapan ekibe söylersiniz.",
            ],
          },
          {
            h: "Atölyede sırayla ne oluyor?",
            steps: [
              ["Baskı", "Onayladığınız tasarım, çok sayıda ürün bir arada olacak şekilde tabakaya basılır."],
              ["Kesim", "Ürünler seçtiğiniz şekle göre kesilir."],
              ["İp takma", "Askı ipi makinede takılır."],
              ["Esans", "Seçtiğiniz koku ürüne uygulanır."],
              ["Paketleme", "Ürünler banttan geçer ve tek tek poşetlenir."],
              ["Sevkiyat", "Kolilenen sipariş kargoya verilir."],
            ],
            p: ["Her adımın ayrıntısını [nasıl üretilir yazımızda](production) anlattık. Aşağıda aynı adımların atölyeden videoları var."],
          },
          {
            h: "Kapasite",
            p: ["Ayda 3-4 milyon adet üretebiliyoruz. 1.000 adetlik bir siparişi de yüksek adetli işleri de aynı atölyede yapıyoruz."],
            fig: { pic: "depo", alt: "Kutluk Promosyon atölyesinde sevkiyatı bekleyen koliler", cap: "Sevkiyatı bekleyen siparişler, Zeytinburnu." },
          },
          {
            h: "Kendi markası için ürettirenler",
            p: ["Oto aksesuar markaları, ajanslar ve matbaalar ürünü bizde yaptırıp kendi adıyla satıyor. Ürünün üzerinde sizin tasarımınız olur, isterseniz baskılı askı kartıyla paketleriz. Ayrıntılar [toptan oto kokusu](wholesale) sayfasında."],
          },
          { h: "Firma bilgileri", list: [`Unvan: ${company}`, "Adres: Maltepe, Davutpaşa Cd. Güven İş Merkezi No:83 C Blok No:251, 34010 Zeytinburnu / İstanbul", `Telefon ve WhatsApp: ${phoneDisplay}`, `E-posta: ${mail}`] },
        ],
        faq: [
          ["Fason araç kokusu üretimi yapıyor musunuz?", "Evet. Tasarım ve marka sizin olur, üretimi biz yaparız. En az 1.000 adet."],
          ["Üretim nerede yapılıyor?", "İstanbul Zeytinburnu'nda, Davutpaşa Caddesi üzerindeki kendi atölyemizde."],
          ["Üretim ne kadar sürüyor?", "Tasarımı onayladıktan sonra 12 iş günü, yani yaklaşık 2 hafta."],
          ["Yurt dışındaki firmalar için üretiyor musunuz?", "Evet. Avrupa'ya ve diğer ülkelere gönderiyoruz, kargo ücretini adrese göre bildiriyoruz."],
        ],
      },
      en: {
        slug: "car-air-freshener-manufacturer",
        kicker: "Manufacturer and wholesale",
        title: "Car air freshener manufacturer in Istanbul",
        metaTitle: "Car Air Freshener Manufacturer in Turkey, Private Label",
        metaDesc: "Private label and promotional car air fresheners from our own workshop in Istanbul. 1,000 pieces minimum, 3-4 million a month capacity, ready in 12 business days, shipped worldwide.",
        lead: "Kutluk Promosyon makes paper and cellulose car air fresheners in its own workshop in Zeytinburnu, Istanbul. You deal with the people who print, cut and pack your order.",
        blocks: [
          {
            h: "Who we produce for",
            list: [
              "Car washes, dealerships, rental companies and garages that hand them out to customers",
              "Agencies and print shops that order for their own clients",
              "Accessory brands that sell them under their own name",
              "Importers and companies abroad: we ship to Europe and worldwide",
            ],
          },
          {
            h: "Prices for 1,000 pieces",
            p: ["Prices are in Turkish lira, VAT excluded. The unit price stays the same up to 10,000 pieces; above that we quote individually. The [calculator](#fiyatlar) on the home page works out any combination."],
            table: priceTable("en", ["Product", "Standard", "Perfume", "VIP"], "Single Layer", "Cellulose"),
          },
          {
            h: "Selling under your own brand",
            p: ["Your design is on the product, not ours. If you want to sell rather than give away, we pack with a printed header card so the product can go straight onto a display hook. Ask us on WhatsApp for the price of header cards."],
            fig: { pic: "kartli", alt: "Private label air fresheners packed with printed header cards", cap: "Header-card packs made for a customer's own brand." },
          },
          {
            h: "What happens in the workshop",
            steps: [
              ["Printing", "The approved design is printed on sheets, many pieces at a time."],
              ["Cutting", "Pieces are cut to a standard shape or to your own outline."],
              ["Cords", "The hanging cord is fitted by machine."],
              ["Scent", "The scent you picked from [40 options](scents) is applied."],
              ["Packing", "Each piece is bagged separately, then boxed."],
            ],
            p: ["The clips further down were filmed in our own production."],
          },
          {
            h: "Terms for orders from abroad",
            list: [
              "Minimum order: 1,000 pieces",
              "Production: 12 business days after you approve the design",
              "Capacity: 3-4 million pieces a month",
              "Payment: bank transfer",
              "Shipping: paid by the buyer, quoted for your address",
              "Samples: a set with 40 scents for orders of 10,000 pieces and above",
            ],
          },
          { h: "Company", list: [`Name: ${company}`, "Address: Maltepe, Davutpaşa Cd. Güven İş Merkezi No:83 C Blok No:251, 34010 Zeytinburnu / Istanbul, Turkey", "Phone and WhatsApp: +90 531 723 48 01", `Email: ${mail}`] },
        ],
        faq: [
          ["Do you make private label air fresheners?", "Yes. The brand and design are yours, we do the production. The minimum is 1,000 pieces."],
          ["What are they made of?", "Single Layer is economical card. Cellulose is thicker and has an inner scent card, so the scent lasts up to 7 days."],
          ["Can I order in English?", "Yes. Write to us on WhatsApp in English, German, French or Arabic."],
          ["Is artwork included?", "Yes. Send your logo and we prepare the print-ready design free of charge."],
        ],
      },
      fr: {
        slug: "fabricant-desodorisant-voiture",
        kicker: "Fabricant et vente en gros",
        title: "Fabricant de désodorisants voiture à Istanbul",
        metaTitle: "Fabricant de désodorisants voiture, marque blanche",
        metaDesc: "Désodorisants voiture personnalisés ou en marque blanche, fabriqués dans notre atelier à Istanbul. Dès 1 000 pièces, 3-4 millions par mois, prêts en 12 jours ouvrés.",
        lead: "Kutluk Promosyon fabrique des désodorisants voiture en carton et en cellulose dans son propre atelier à Zeytinburnu, Istanbul. Vous parlez directement à ceux qui impriment, découpent et emballent votre commande.",
        blocks: [
          {
            h: "Pour qui nous fabriquons",
            list: [
              "Stations de lavage, concessions, loueurs et garages qui les offrent à leurs clients",
              "Agences et imprimeurs qui commandent pour leurs propres clients",
              "Marques d'accessoires qui les vendent sous leur nom",
              "Importateurs et entreprises à l'étranger : nous expédions en Europe et dans le monde entier",
            ],
          },
          {
            h: "Prix pour 1 000 pièces",
            p: ["Prix en livres turques, hors TVA. Le prix unitaire reste le même jusqu'à 10 000 pièces ; au-delà, nous établissons un devis. Le [calculateur](#fiyatlar) de la page d'accueil donne le prix de chaque combinaison."],
            table: priceTable("fr", ["Produit", "Standard", "Parfum", "VIP"], "Simple couche", "Cellulose"),
          },
          {
            h: "Vendre sous votre marque",
            p: ["Votre visuel figure sur le produit, pas le nôtre. Si vous voulez le vendre plutôt que l'offrir, nous l'emballons avec une carte d'accroche imprimée, prête à suspendre en présentoir. Demandez le prix de cette carte par WhatsApp."],
            fig: { pic: "kartli", alt: "Désodorisants en marque blanche emballés avec carte d'accroche imprimée", cap: "Emballages avec carte d'accroche réalisés pour la marque d'un client." },
          },
          {
            h: "Les étapes dans l'atelier",
            steps: [
              ["Impression", "Le visuel validé est imprimé sur des feuilles, plusieurs pièces à la fois."],
              ["Découpe", "Les pièces sont découpées à la forme standard ou selon votre contour."],
              ["Cordon", "Le cordon est posé à la machine."],
              ["Parfum", "Le parfum choisi parmi [40 senteurs](scents) est appliqué."],
              ["Emballage", "Chaque pièce est ensachée séparément, puis mise en carton."],
            ],
            p: ["Les vidéos plus bas ont été tournées dans notre atelier."],
          },
          {
            h: "Conditions pour l'étranger",
            list: [
              "Commande minimale : 1 000 pièces",
              "Fabrication : 12 jours ouvrés après validation du visuel",
              "Capacité : 3 à 4 millions de pièces par mois",
              "Paiement : virement bancaire",
              "Livraison : à la charge de l'acheteur, tarif selon votre adresse",
              "Échantillons : coffret de 40 parfums à partir de 10 000 pièces",
            ],
          },
          { h: "Société", list: [`Raison sociale : ${company}`, "Adresse : Maltepe, Davutpaşa Cd. Güven İş Merkezi No:83 C Blok No:251, 34010 Zeytinburnu / Istanbul, Turquie", "Téléphone et WhatsApp : +90 531 723 48 01", `E-mail : ${mail}`] },
        ],
        faq: [
          ["Faites-vous de la marque blanche ?", "Oui. La marque et le visuel sont les vôtres, nous assurons la fabrication. Minimum 1 000 pièces."],
          ["De quoi sont-ils faits ?", "Le simple couche est en carton économique. La cellulose est plus épaisse et contient une carte parfumée : le parfum tient jusqu'à 7 jours."],
          ["Puis-je commander en français ?", "Oui. Écrivez-nous sur WhatsApp en français, anglais, allemand ou arabe."],
          ["La création du visuel est-elle comprise ?", "Oui. Envoyez votre logo, nous préparons gratuitement le fichier d'impression."],
        ],
      },
      ar: {
        slug: "car-air-freshener-manufacturer",
        kicker: "المصنع والبيع بالجملة",
        title: "مصنع معطرات سيارات في إسطنبول",
        metaTitle: "مصنع معطرات سيارات في تركيا، بعلامتك التجارية",
        metaDesc: "معطرات سيارات دعائية أو بعلامتك الخاصة من ورشتنا في إسطنبول. الحد الأدنى 1000 قطعة، طاقة 3-4 ملايين شهرياً، جاهزة خلال 12 يوم عمل مع شحن دولي.",
        lead: "تصنع Kutluk Promosyon معطرات السيارات من الكرتون والسليلوز في ورشتها الخاصة في زيتون بورنو بإسطنبول. تتعامل مباشرة مع من يطبع طلبك ويقصه ويغلفه.",
        blocks: [
          {
            h: "لمن ننتج؟",
            list: [
              "مغاسل السيارات والمعارض وشركات التأجير ومراكز الصيانة التي توزعها على عملائها",
              "الوكالات والمطابع التي تطلب لعملائها",
              "علامات الإكسسوارات التي تبيعها باسمها",
              "المستوردون والشركات خارج تركيا: نشحن إلى أوروبا والعالم",
            ],
          },
          {
            h: "أسعار 1000 قطعة",
            p: ["الأسعار بالليرة التركية بدون الضريبة. يبقى سعر القطعة ثابتاً حتى 10000 قطعة، وفوق ذلك نقدم عرضاً خاصاً. تحسب لك [حاسبة الأسعار](#fiyatlar) في الصفحة الرئيسية أي تركيبة تختارها."],
            table: priceTable("ar", ["المنتج", "قياسي", "عطري", "VIP"], "طبقة واحدة", "سليلوز"),
          },
          {
            h: "البيع بعلامتك التجارية",
            p: ["يحمل المنتج تصميمك أنت. وإن أردت بيعه بدلاً من توزيعه نغلفه ببطاقة تعليق مطبوعة ليكون جاهزاً للعرض. اسألنا عن سعر بطاقة التعليق عبر واتساب."],
            fig: { pic: "kartli", alt: "معطرات بعلامة خاصة مغلفة ببطاقات تعليق مطبوعة", cap: "عبوات ببطاقة تعليق أُنتجت لعلامة أحد عملائنا." },
          },
          {
            h: "مراحل العمل في الورشة",
            steps: [
              ["الطباعة", "يُطبع التصميم المعتمد على ألواح تضم قطعاً كثيرة."],
              ["القص", "تُقص القطع بشكل قياسي أو على حدود شكلك الخاص."],
              ["الخيط", "يُركب خيط التعليق آلياً."],
              ["التعطير", "تُضاف الرائحة التي اخترتها من [40 رائحة](scents)."],
              ["التغليف", "تُغلف كل قطعة على حدة ثم تُعبأ في كراتين."],
            ],
            p: ["المقاطع في الأسفل صُورت داخل ورشتنا."],
          },
          {
            h: "شروط الطلب من الخارج",
            list: [
              "الحد الأدنى: 1000 قطعة",
              "الإنتاج: 12 يوم عمل بعد اعتماد التصميم",
              "الطاقة: 3 إلى 4 ملايين قطعة شهرياً",
              "الدفع: حوالة بنكية",
              "الشحن: على المشتري ونحدد السعر حسب عنوانك",
              "العينات: مجموعة من 40 رائحة للطلبات من 10000 قطعة فأكثر",
            ],
          },
          { h: "بيانات الشركة", list: [`الاسم: ${company}`, "العنوان: Maltepe, Davutpaşa Cd. Güven İş Merkezi No:83 C Blok No:251, 34010 Zeytinburnu / İstanbul", "الهاتف وواتساب: ‎+90 531 723 48 01", `البريد: ${mail}`] },
        ],
        faq: [
          ["هل تنتجون بعلامة تجارية خاصة؟", "نعم. العلامة والتصميم لك ونحن نتولى الإنتاج، بحد أدنى 1000 قطعة."],
          ["مم تُصنع؟", "الطبقة الواحدة من كرتون اقتصادي. أما السليلوز فأكثر سماكة وبداخله بطاقة عطرية، وتدوم رائحته حتى 7 أيام."],
          ["هل يمكنني الطلب بالعربية؟", "نعم. راسلنا عبر واتساب بالعربية أو الإنجليزية أو الألمانية أو الفرنسية."],
          ["هل التصميم مشمول؟", "نعم. أرسل شعارك ونجهز ملف الطباعة مجاناً."],
        ],
      },
    },
  },
  {
    id: "single",
    kind: "offer",
    img: "tek-kat-hero",
    updated: UPDATED,
    pick: "tek",
    calc: true,
    t: {
      tr: {
        slug: "karton-oto-kokusu",
        kicker: "Karton oto kokusu (Tek Kat)",
        title: "Karton oto kokusu: Tek Kat",
        metaTitle: "Karton Oto Kokusu: İpli, Asma, Logo Baskılı",
        metaDesc: "İpli, asma karton oto kokusu logonuzla basılır ve tek tek poşetlenir. 1.000 adet 2.500 TL + KDV'den, 50 cm² ölçü, 3-4 gün kalıcılık. Doğrudan üreticiden.",
        lead: "Dikiz aynasına ipiyle asılan karton koku, promosyonun en ekonomik hali. Bizdeki adı Tek Kat. Çok kişiye dağıtacaksanız doğru ürün bu.",
        blocks: [
          {
            h: "Tek Kat nedir?",
            p: ["Kağıt koku, karton koku, asma koku, ipli oto kokusu: hepsi aynı ürünü anlatır. Kartona logonuz basılır, istediğiniz şekilde kesilir, ipi takılır, esansı uygulanır ve poşetlenir. Müşteriniz poşeti açıp aynaya asar."],
          },
          {
            h: "Özellikleri",
            table: {
              head: ["Özellik", "Tek Kat"],
              rows: [
                ["Yapı", "Tek kat karton"],
                ["Ölçü", "50 cm²: 7x7, 8x6 veya 10x5 cm gibi"],
                ["Kalıcılık", "3-4 gün"],
                ["Baskı", "Ön ve arka yüz, ayrı tasarımla"],
                ["Koku", "40 esans"],
                ["Paket", "İpi takılı, tek tek poşetli"],
                ["En küçük sipariş", "1.000 adet"],
                ["Üretim", "Onaydan sonra 12 iş günü"],
              ],
            },
          },
          { h: "Fiyatı", p: ["Fiyatlar KDV hariçtir ve 10.000 adede kadar 1.000'erli aynı şekilde artar."], table: single("tek") },
          {
            h: "Tek Kat mı, Selüloz mu?",
            p: [
              "Her yıkamada bir tane veriyorsanız, fuarda ya da kampanyada dağıtacaksanız Tek Kat yeterlidir. Müşteriniz kokuyu daha uzun hissetsin, ürün elde daha dolgun dursun istiyorsanız [Selüloz](cellulose) seçin. Aradaki fark 1.000 adette 1.000 TL, yani tanesinde 1 TL.",
              "İkisini yan yana anlattığımız bir [karşılaştırma yazımız](compare) da var.",
            ],
          },
          {
            h: "Kokusu daha güçlü olsun isterseniz",
            p: ["Yoğun / SAF koku seçeneği 1.000 adette 900 TL ekler. Kullanan için küçük bir ipucu: poşeti tamamen çıkarmak yerine üstten biraz açmak, kokunun daha yavaş yayılmasını sağlar."],
          },
        ],
        faq: [
          ["Karton oto kokusu kaç gün kokar?", "Tek Kat 3-4 gün kokar. Daha uzun süre istiyorsanız 7 güne kadar kalıcı olan Selülozu seçebilirsiniz."],
          ["İpi takılı mı geliyor?", "Evet. Her ürün ipi takılı ve ayrı poşette gelir, dağıtmaya hazırdır."],
          ["Arkasına telefon ve adres basılıyor mu?", "Evet, ön ve arka yüz ayrı tasarlanabilir. Arka yüze telefon, adres ya da karekod koyabilirsiniz."],
          ["Araba şeklinde olur mu?", "Olur. Özel kesim 1.000 adette 200 TL ekler."],
        ],
      },
    },
  },
  {
    id: "cellulose",
    kind: "offer",
    img: "seluloz-hero",
    updated: UPDATED,
    pick: "sel",
    calc: true,
    t: {
      tr: {
        slug: "seluloz-oto-kokusu",
        kicker: "Selüloz oto kokusu",
        title: "Selüloz oto kokusu",
        metaTitle: "Selüloz Oto Kokusu: Kalın, 7 Güne Kadar Kalıcı",
        metaDesc: "Selüloz araç kokusu: kalın yapı, iç koku kartı ve 7 güne kadar kalıcılık. Logonuzla baskılı, 1.000 adet 3.500 TL + KDV'den, doğrudan üreticiden.",
        lead: "Elde dolgun duran, kokusu daha uzun süren üst seçenek. Müşterinize promosyon değil, küçük bir hediye verdiğinizi hissettirmek istiyorsanız bunu seçin.",
        blocks: [
          { h: "Selülozu farklı yapan ne?", p: ["Selüloz, [Tek Kat](single) karton üründen daha kalındır ve içinde ayrı bir koku kartı bulunur. Koku bu kart sayesinde daha uzun kalır: Tek Kat'ta 3-4 gün, Selülozda 7 güne kadar."] },
          {
            h: "Özellikleri",
            table: {
              head: ["Özellik", "Selüloz"],
              rows: [
                ["Yapı", "Kalın selüloz, iç koku kartı"],
                ["Ölçü", "50 cm²: 7x7, 8x6 veya 10x5 cm gibi"],
                ["Kalıcılık", "7 güne kadar"],
                ["Baskı", "Ön ve arka yüz, ayrı tasarımla"],
                ["Koku", "40 esans"],
                ["Paket", "İpi takılı, tek tek poşetli"],
                ["En küçük sipariş", "1.000 adet"],
                ["Üretim", "Onaydan sonra 12 iş günü"],
              ],
            },
          },
          { h: "Fiyatı", p: ["Fiyatlar KDV hariçtir. Standart esansta Tek Kat ile arasındaki fark 1.000 adette 1.000 TL, yani tanesinde 1 TL."], table: single("sel") },
          {
            h: "Kimler Selüloz seçiyor?",
            list: [
              "[Galeriler](dealership): satılan aracın içinde, anahtarla birlikte teslim edilen küçük hediye",
              "[Kurumsal firmalar](corporate): bayi ve müşteri ziyaretlerinde bırakılan ürün",
              "Detailing ve seramik kaplama yapanlar: pahalı bir hizmetin son dokunuşu",
              "Kendi markasıyla satanlar: askı kartıyla paketlenmiş ürün",
            ],
          },
          { h: "Hangi esansla?", p: ["Selülozun iyi yanı kokuyu taşıması, bu yüzden Parfüm ve VIP gruplarıyla iyi gider. Standart ile VIP arasındaki fark 1.000 adette yalnızca 300 TL. Bütün listeyi [oto kokusu çeşitleri](scents) sayfasında bulabilirsiniz."] },
        ],
        faq: [
          ["Selüloz oto kokusu kaç gün kokar?", "7 güne kadar. Daha güçlü koku isterseniz 1.000 adette 900 TL ekleyen Yoğun / SAF koku seçeneği var."],
          ["Selülozda özel kesim yapılıyor mu?", "Evet, araba, arma ya da logonuzun şeklinde kesilebilir. 1.000 adette 200 TL ekler."],
          ["En az kaç adet?", "1.000 adet."],
        ],
      },
    },
  },
  {
    id: "scents",
    kind: "offer",
    img: "kartli",
    updated: UPDATED,
    t: {
      tr: {
        slug: "oto-kokusu-cesitleri",
        kicker: "Oto kokusu çeşitleri",
        title: "Oto kokusu çeşitleri: 40 koku",
        metaTitle: "Oto Kokusu Çeşitleri: 40 Esansın Tam Listesi",
        metaDesc: "Okyanus, sakız, vanilya, lavanta ve 36 koku daha: Standart, Parfüm ve VIP esansların tam listesi, 1.000 adet fiyatları ve işletmenize uygun kokuyu seçme önerileri.",
        lead: "Logonuzla basılacak araç kokusu için 40 esans arasından seçiyorsunuz. Üç gruba ayırdık, çünkü fark yalnızca kokuda değil fiyatta da.",
        blocks: [
          { h: "Bütün liste", scents: true },
          {
            h: "Hangisini seçmeliyim?",
            p: ["Ürünü alan kişiyi tanımıyorsanız ferah kokularla başlayın, daha az itiraz alırlar. Birkaç öneri:"],
            list: [
              "[Oto yıkama](car-wash): Okyanus, Fresh, Limon. Temizlik hissiyle örtüşür.",
              "[Oto galeri](dealership): yeni araç hissi veren ya da odunsu kokular.",
              "[Rent a car](rental): Fresh, Bahar, Elma. Her müşteriye uyacak kadar hafif.",
              "[Kurumsal hediye](corporate): Parfüm ve VIP grupları.",
              "Çocuklu ailelere: Sakız, Çilek, Tropik Meyve gibi tatlı kokular.",
            ],
          },
          { h: "Koku ne kadar kalıyor?", p: ["Kalıcılığı esanstan çok ürün belirler: [Tek Kat](single) 3-4 gün, [Selüloz](cellulose) 7 güne kadar. Yoğun / SAF koku seçeneği 1.000 adette 900 TL ekler ve kokuyu güçlendirir."] },
          { h: "Denemeden karar vermek istemiyorsanız", p: ["10.000 adet ve üzeri siparişlerde 40 kokuluk numune seti gönderiyoruz. Daha küçük siparişlerde işletmenizi WhatsApp'tan anlatın, birlikte seçelim."] },
        ],
        faq: [
          ["En çok hangi grup tercih ediliyor?", "Standart grup. Hem en ekonomik olanı hem de herkesin bildiği kokular bu grupta."],
          ["Parfüm ve VIP kokular orijinal parfüm mü?", "Hayır. Bilinen parfümlere benzer esanslardır, adı geçen markalarla bağlantımız yoktur."],
          ["Listede olmayan bir koku olur mu?", "WhatsApp'tan yazın, yapıp yapamayacağımızı söyleyelim."],
        ],
      },
      en: {
        slug: "air-freshener-scents",
        kicker: "All 40 scents",
        title: "Car air freshener scents: 40 to choose from",
        metaTitle: "Car Air Freshener Scents: the Full List of 40",
        metaDesc: "Ocean, vanilla, lavender, bubblegum and 36 more: every scent we make custom car air fresheners with, in three groups, with prices for 1,000 pieces and tips for choosing.",
        lead: "For your logo air freshener you choose one of 40 scents. They come in three groups, because they differ in price as well as in smell.",
        blocks: [
          { h: "The full list", scents: true },
          {
            h: "Which one should I choose?",
            p: ["If you do not know the person who will get it, start with fresh scents: fewer people object to them. A few suggestions:"],
            list: [
              "[Car wash](car-wash): Ocean, Fresh, Lemon. They match the feeling of a clean car.",
              "[Dealership](dealership): woody scents or those that recall a new car.",
              "[Car rental](rental): Fresh, Spring, Apple. Light enough for everyone.",
              "[Corporate gifts](corporate): the Perfume and VIP groups.",
              "Families: sweet ones such as Bubblegum, Strawberry or Tropical Fruit.",
            ],
          },
          { h: "How long does it last?", p: ["That depends on the product more than on the scent: Single Layer 3-4 days, Cellulose up to 7. The Intense / Pure Scent option adds 900 TL per 1,000 pieces and makes it stronger. [How the two products compare](compare)."] },
          { h: "Want to smell them first?", p: ["For orders of 10,000 pieces and above we send a sample set with all 40 scents. For smaller orders, tell us about your business on WhatsApp and we will choose together."] },
        ],
        faq: [
          ["Which group is most popular?", "Standard. It is the most economical, and everybody knows these scents."],
          ["Are the Perfume and VIP scents original perfumes?", "No. They resemble well-known fragrances; we have no connection to the brands named."],
          ["Can you make a scent that is not on the list?", "Ask us on WhatsApp and we will tell you whether it is possible."],
        ],
      },
      fr: {
        slug: "parfum-voiture-personnalise",
        kicker: "Les 40 parfums",
        title: "Parfum voiture personnalisé : 40 senteurs",
        metaTitle: "Parfum voiture personnalisé : 40 senteurs au choix",
        metaDesc: "Océan, vanille, lavande, chewing-gum et 36 autres : la liste complète des parfums pour vos désodorisants avec logo, en trois gammes, avec les prix pour 1 000 pièces.",
        lead: "Pour votre parfum voiture avec logo, vous choisissez parmi 40 senteurs. Elles sont réparties en trois gammes, car le prix change autant que l'odeur.",
        blocks: [
          { h: "La liste complète", scents: true },
          {
            h: "Laquelle choisir ?",
            p: ["Si vous ne connaissez pas la personne qui le recevra, commencez par les senteurs fraîches : elles plaisent au plus grand nombre. Quelques idées :"],
            list: [
              "[Station de lavage](car-wash) : Océan, Fresh, Citron. Elles rappellent la voiture propre.",
              "[Concession](dealership) : senteurs boisées ou « voiture neuve ».",
              "[Location](rental) : Fresh, Printemps, Pomme. Assez légères pour tous.",
              "[Cadeau d'entreprise](corporate) : les gammes Parfum et VIP.",
              "Familles : senteurs douces comme Chewing-gum, Fraise ou Fruits tropicaux.",
            ],
          },
          { h: "Combien de temps dure le parfum ?", p: ["Cela dépend plus du produit que de la senteur : simple couche 3 à 4 jours, cellulose jusqu'à 7. L'option parfum intense ajoute 900 TL pour 1 000 pièces. [Comparer les deux produits](compare)."] },
          { h: "Envie de sentir avant de choisir ?", p: ["À partir de 10 000 pièces, nous envoyons un coffret d'échantillons avec les 40 senteurs. Pour une commande plus petite, décrivez votre activité sur WhatsApp et choisissons ensemble."] },
        ],
        faq: [
          ["Quelle gamme est la plus demandée ?", "La gamme Standard. C'est la plus économique et tout le monde connaît ces senteurs."],
          ["Les gammes Parfum et VIP sont-elles des parfums originaux ?", "Non. Elles ressemblent à des parfums connus ; nous n'avons aucun lien avec les marques citées."],
          ["Peut-on demander une senteur absente de la liste ?", "Écrivez-nous sur WhatsApp, nous vous dirons si c'est possible."],
        ],
      },
      ar: {
        slug: "air-freshener-scents",
        kicker: "الروائح الأربعون",
        title: "روائح معطرات السيارات: 40 رائحة",
        metaTitle: "روائح معطرات السيارات: القائمة الكاملة",
        metaDesc: "المحيط والفانيليا واللافندر والعلكة و36 رائحة أخرى: القائمة الكاملة لروائح معطرات السيارات بشعارك في ثلاث مجموعات مع أسعار 1000 قطعة ونصائح للاختيار.",
        lead: "تختار لمعطر سيارتك المطبوع بشعارك واحدة من 40 رائحة. قسمناها إلى ثلاث مجموعات لأن الفرق في السعر كما هو في الرائحة.",
        blocks: [
          { h: "القائمة الكاملة", scents: true },
          {
            h: "أيها أختار؟",
            p: ["إن كنت لا تعرف من سيستلم المعطر فابدأ بالروائح المنعشة فهي الأقل اعتراضاً عليها. بعض الاقتراحات:"],
            list: [
              "[مغسلة سيارات](car-wash): المحيط، فريش، الليمون. تناسب إحساس النظافة.",
              "[معرض سيارات](dealership): روائح خشبية أو رائحة السيارة الجديدة.",
              "[تأجير سيارات](rental): فريش، الربيع، التفاح. خفيفة وتناسب الجميع.",
              "[هدايا الشركات](corporate): المجموعة العطرية ومجموعة VIP.",
              "للعائلات: روائح حلوة مثل العلكة والفراولة والفواكه الاستوائية.",
            ],
          },
          { h: "كم تدوم الرائحة؟", p: ["يعتمد ذلك على المنتج أكثر من الرائحة: الطبقة الواحدة 3 إلى 4 أيام، والسليلوز حتى 7 أيام. يضيف خيار الرائحة المركزة 900 ليرة لكل 1000 قطعة. [قارن بين المنتجين](compare)."] },
          { h: "تريد تجربتها أولاً؟", p: ["للطلبات من 10000 قطعة فأكثر نرسل مجموعة عينات من 40 رائحة. وللطلبات الأصغر حدثنا عن نشاطك عبر واتساب ونختار معاً."] },
        ],
        faq: [
          ["ما المجموعة الأكثر طلباً؟", "المجموعة القياسية. هي الأوفر وروائحها معروفة للجميع."],
          ["هل روائح المجموعة العطرية وVIP عطور أصلية؟", "لا. هي روائح تشبه عطوراً معروفة ولا علاقة لنا بالعلامات المذكورة."],
          ["هل يمكن صنع رائحة غير موجودة في القائمة؟", "راسلنا عبر واتساب ونخبرك إن كان ذلك ممكناً."],
        ],
      },
    },
  },
];
