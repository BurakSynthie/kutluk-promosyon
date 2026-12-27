import type { ContentPage, IndexText } from "./types";
import type { Lang } from "@/components/i18n";

export const sectorsIndex: Record<Lang, IndexText> = {
  tr: {
    slug: "sektorler",
    title: "Sektörünüze göre logolu araç kokusu",
    metaTitle: "Sektörlere Göre Logolu Araç Kokusu",
    metaDesc: "Oto yıkama, galeri, rent a car, oto servis, kurumsal firmalar ve ajanslar için logo baskılı araç kokusu çözümleri. Üreticiden, minimum 1.000 adet.",
    lead: "Her işletme araç kokusunu farklı kullanır. Sektörünüzü seçin; hangi ürünün, hangi adedin ve hangi tasarımın size uyduğunu görün.",
  },
  en: {
    slug: "industries",
    title: "Custom logo car air fresheners by industry",
    metaTitle: "Custom Logo Car Air Fresheners by Industry",
    metaDesc: "Logo car air fresheners for car washes, dealerships, rental companies, auto services, corporate gifts and agencies. Direct from the manufacturer, from 1,000 pieces.",
    lead: "Every business uses air fresheners differently. Pick your industry to see which product, quantity and design work best for you.",
  },
  de: {
    slug: "branchen",
    title: "Auto-Lufterfrischer mit Logo für Ihre Branche",
    metaTitle: "Duftbäume mit Logo nach Branche",
    metaDesc: "Lufterfrischer mit Logo für Waschanlagen, Autohäuser, Autovermietungen, Werkstätten, Firmen und Agenturen. Direkt vom Hersteller, ab 1.000 Stück.",
    lead: "Jedes Unternehmen setzt Duftanhänger anders ein. Wählen Sie Ihre Branche und sehen Sie, welches Produkt, welche Menge und welches Design passen.",
  },
  fr: {
    slug: "secteurs",
    title: "Désodorisants auto personnalisés par secteur",
    metaTitle: "Désodorisants auto personnalisés par secteur",
    metaDesc: "Désodorisants avec logo pour stations de lavage, concessions, loueurs, garages, entreprises et agences. Directement du fabricant, dès 1 000 pièces.",
    lead: "Chaque entreprise utilise les désodorisants à sa façon. Choisissez votre secteur pour voir le produit, la quantité et le design qui vous conviennent.",
  },
  ar: {
    slug: "industries",
    title: "معطرات سيارات بشعارك حسب قطاعك",
    metaTitle: "معطرات سيارات بالشعار حسب القطاع",
    metaDesc: "معطرات سيارات مطبوعة بالشعار لمغاسل السيارات والمعارض وشركات التأجير والصيانة والشركات والوكالات. من المصنع مباشرة، بحد أدنى 1000 قطعة.",
    lead: "كل نشاط يستخدم المعطرات بطريقته. اختر قطاعك لترى المنتج والكمية والتصميم الأنسب لك.",
  },
};

export const sectors: ContentPage[] = [
  {
    id: "car-wash",
    kind: "sector",
    img: "ref-elmas",
    updated: "2026-12-28",
    pick: "tek",
    t: {
      tr: {
        slug: "oto-yikama-logolu-arac-kokusu",
        kicker: "Oto yıkama & detailing",
        title: "Oto yıkama için logolu araç kokusu",
        metaTitle: "Oto Yıkama İçin Logolu Araç Kokusu",
        metaDesc: "Oto yıkama ve detailing işletmeleri için logo baskılı araç kokusu. Her yıkamada müşterinin aracında markanız. Minimum 1.000 adet, 12 iş günü üretim.",
        lead: "Yıkamadan çıkan her araç temiz kokmalı ve sizi hatırlatmalı. Aynanın önünde asılı duran logolu bir koku, müşterinin bir sonraki yıkamada sizi seçmesi için en ucuz ve en kalıcı hatırlatıcıdır.",
        blocks: [
          {
            h: "Neden oto yıkamalar logolu koku kullanır?",
            p: [
              "Yıkama sonrası araca asılan koku, hizmetin 'tamamlandı' hissini verir ve müşteri aracına her bindiğinde işletmenizin adını görür. Kartvizit çekmecede kalır; araç kokusu gözün önünde durur.",
              "Ürünü üreticiden aldığınız için birim maliyet düşüktür. Bu yüzden her yıkamaya hediye olarak eklemek ya da paket yıkamalara dahil etmek kolaydır.",
            ],
            list: [
              "Her yıkamada müşteriye küçük bir ikram",
              "Logonuz, telefonunuz ve adresiniz aracın içinde",
              "Paket ve abonelik yıkamalarda ek değer",
              "Detailing hizmetinde premium bir son dokunuş",
            ],
          },
          {
            h: "Hangi ürün ve kaç adet?",
            p: [
              "Yüksek araç trafiği olan yıkamalar için Tek Kat en ekonomik seçenektir; geniş dağıtım için tasarlanmıştır. Detailing ve seramik kaplama gibi üst segment hizmetlerde Selüloz, daha kalın yapısı ve daha uzun kalıcılığıyla daha premium bir izlenim bırakır.",
              "Minimum sipariş 1.000 adettir. Günde ortalama kaç araç yıkadığınızı düşünün: günde 30 araç yıkayan bir işletme 1.000 adetle yaklaşık bir ayı karşılar.",
            ],
          },
          {
            h: "Tasarım ipuçları",
            p: [
              "Logonuzun yanında telefon numaranızı ya da Instagram adresinizi yazmanızı öneririz. Ön ve arka yüz farklı olabilir: önde logo, arkada kampanya ('5 yıkamaya 1 bedava' gibi) iyi çalışır. Araba ya da damla gibi özel kesimler sektörü ilk bakışta anlatır.",
            ],
          },
        ],
        faq: [
          ["Yıkamaya gelen her müşteriye vermek pahalı olmaz mı?", "Hayır. Üreticiden 1.000 adet Tek Kat, Standart esansla 2.500 TL'dir; yani araç başına 2,50 TL + KDV. Bir yıkama ücretinin yanında küçük bir tutar."],
          ["Oto yıkama için hangi kokuyu önerirsiniz?", "Okyanus, Fresh ve Limon gibi ferah kokular temizlik hissiyle iyi örtüşür. 40 esansın tamamını ürün sayfalarımızda bulabilirsiniz."],
          ["Logomuzu araç şeklinde kestirebilir miyiz?", "Evet. Özel kesim ile araç, damla veya logonuzun kendi şekli gibi formlar üretilebilir; 1.000 adet için ek ücreti 200 TL'dir."],
        ],
      },
      en: {
        slug: "car-wash-air-fresheners",
        kicker: "Car wash & detailing",
        title: "Custom logo air fresheners for car washes",
        metaTitle: "Custom Logo Air Fresheners for Car Washes",
        metaDesc: "Logo printed car air fresheners for car washes and detailers. Your brand in every customer's car after every wash. From 1,000 pieces, made in 12 business days.",
        lead: "Every car leaving your wash should smell clean and remind the driver of you. A logo air freshener hanging from the mirror is the cheapest and longest-lasting reminder to come back for the next wash.",
        blocks: [
          {
            h: "Why car washes use logo air fresheners",
            p: [
              "An air freshener hung after the wash makes the service feel finished, and the driver sees your name every time they get in. A business card ends up in a drawer; an air freshener stays in sight.",
              "Buying directly from the manufacturer keeps the unit cost low, so it is easy to add one to every wash or include it in wash packages.",
            ],
            list: [
              "A small thank-you with every wash",
              "Your logo, phone number and address inside the car",
              "Extra value for packages and memberships",
              "A premium finishing touch for detailing",
            ],
          },
          {
            h: "Which product and how many?",
            p: [
              "For high-volume washes, Single Layer is the most economical option and is made for wide distribution. For detailing and ceramic coating customers, Cellulose leaves a more premium impression with its thicker body and longer-lasting scent.",
              "The minimum order is 1,000 pieces. A wash that handles about 30 cars a day covers roughly a month with 1,000 pieces.",
            ],
          },
          {
            h: "Design tips",
            p: [
              "Add your phone number or Instagram handle next to the logo. Front and back can be different: logo on the front and an offer on the back (such as 'every 6th wash free') works well. Custom shapes like a car or a drop tell your story at first glance.",
            ],
          },
        ],
        faq: [
          ["Isn't it expensive to give one to every customer?", "No. 1,000 Single Layer pieces with Standard scent cost 2,500 TL direct from the manufacturer: 2.50 TL per car, VAT excluded."],
          ["Which scents do car wash customers like most?", "Clean, fresh scents such as Ocean, Fresh, Vanilla and Black Ice are usually the favourites. You can choose from 40 scents in 3 groups."],
          ["Can we have our air freshener cut in the shape of a car?", "Yes. Custom cutting can produce a car, a drop or the shape of your own logo; it adds 200 TL per 1,000 pieces."],
        ],
      },
      de: {
        slug: "autowaschanlage-duftbaum-mit-logo",
        kicker: "Waschanlage & Fahrzeugaufbereitung",
        title: "Duftbäume mit Logo für Waschanlagen",
        metaTitle: "Duftbaum mit Logo für Waschanlagen",
        metaDesc: "Auto-Lufterfrischer mit Logo für Waschanlagen und Aufbereiter. Ihre Marke nach jeder Wäsche im Auto Ihrer Kunden. Ab 1.000 Stück, Produktion in 12 Werktagen.",
        lead: "Jedes Auto, das Ihre Waschanlage verlässt, soll sauber riechen und an Sie erinnern. Ein Duftanhänger mit Logo am Spiegel ist die günstigste und dauerhafteste Erinnerung an die nächste Wäsche.",
        blocks: [
          {
            h: "Warum Waschanlagen Duftanhänger mit Logo nutzen",
            p: [
              "Ein nach der Wäsche aufgehängter Duft lässt den Service vollständig wirken, und der Fahrer sieht Ihren Namen bei jeder Fahrt. Eine Visitenkarte landet in der Schublade, der Duftanhänger bleibt im Blick.",
              "Direkt vom Hersteller bleibt der Stückpreis niedrig. So lässt er sich jeder Wäsche beilegen oder in Waschpakete einrechnen.",
            ],
            list: [
              "Ein kleines Dankeschön bei jeder Wäsche",
              "Logo, Telefonnummer und Adresse im Auto",
              "Mehrwert für Pakete und Abos",
              "Ein hochwertiger Abschluss bei der Aufbereitung",
            ],
          },
          {
            h: "Welches Produkt und welche Menge?",
            p: [
              "Für Anlagen mit vielen Fahrzeugen ist das einlagige Modell die wirtschaftlichste Wahl für die breite Verteilung. Bei Aufbereitung und Keramikversiegelung wirkt Zellulose mit dickerer Struktur und längerem Duft hochwertiger.",
              "Die Mindestmenge beträgt 1.000 Stück. Bei rund 30 Fahrzeugen pro Tag reichen 1.000 Stück etwa einen Monat.",
            ],
          },
          {
            h: "Design-Tipps",
            p: [
              "Ergänzen Sie neben dem Logo Ihre Telefonnummer oder Ihren Instagram-Namen. Vorder- und Rückseite können unterschiedlich sein: vorne das Logo, hinten ein Angebot wie „jede 6. Wäsche gratis“. Sonderformen wie ein Auto oder ein Tropfen erzählen Ihre Geschichte auf den ersten Blick.",
            ],
          },
        ],
        faq: [
          ["Ist es nicht teuer, jedem Kunden einen zu geben?", "Nein. 1.000 einlagige Duftanhänger mit Standardduft kosten direkt beim Hersteller 2.500 TL, also 2,50 TL pro Auto zzgl. MwSt."],
          ["Welche Düfte mögen Waschanlagen-Kunden am liebsten?", "Frische, saubere Düfte wie Ozean, Fresh, Vanille und Black Ice sind meist die Favoriten. Zur Wahl stehen 40 Düfte in 3 Gruppen."],
          ["Können wir den Duftbaum in Autoform schneiden lassen?", "Ja. Mit Sonderzuschnitt sind Auto, Tropfen oder die Form Ihres Logos möglich; Aufpreis 200 TL pro 1.000 Stück."],
        ],
      },
      fr: {
        slug: "desodorisant-station-de-lavage",
        kicker: "Station de lavage & detailing",
        title: "Désodorisants personnalisés pour stations de lavage",
        metaTitle: "Désodorisant avec logo pour station de lavage",
        metaDesc: "Désodorisants auto avec logo pour stations de lavage et detailers. Votre marque dans la voiture du client après chaque lavage. Dès 1 000 pièces, fabriqués en 12 jours ouvrés.",
        lead: "Chaque voiture qui sort de votre station doit sentir le propre et rappeler votre nom. Un désodorisant à votre logo accroché au rétroviseur est le rappel le moins cher et le plus durable.",
        blocks: [
          {
            h: "Pourquoi les stations de lavage utilisent des désodorisants à leur logo",
            p: [
              "Un désodorisant accroché après le lavage donne un sentiment de service complet, et le conducteur voit votre nom à chaque trajet. Une carte de visite finit dans un tiroir ; le désodorisant reste sous les yeux.",
              "En achetant directement au fabricant, le coût unitaire reste bas : facile d'en offrir un à chaque lavage ou de l'inclure dans vos formules.",
            ],
            list: [
              "Un petit cadeau à chaque lavage",
              "Votre logo, téléphone et adresse dans la voiture",
              "Une valeur ajoutée pour les formules et abonnements",
              "Une touche finale premium pour le detailing",
            ],
          },
          {
            h: "Quel produit et quelle quantité ?",
            p: [
              "Pour les stations à fort passage, la simple couche est l'option la plus économique, pensée pour une large distribution. Pour le detailing et le traitement céramique, la cellulose, plus épaisse et plus durable, donne une image plus haut de gamme.",
              "La commande minimum est de 1 000 pièces. Une station qui lave environ 30 voitures par jour couvre à peu près un mois avec 1 000 pièces.",
            ],
          },
          {
            h: "Conseils de design",
            p: [
              "Ajoutez votre numéro ou votre compte Instagram à côté du logo. Le recto et le verso peuvent être différents : logo devant, offre derrière (« le 6e lavage offert »). Les formes sur mesure comme une voiture ou une goutte parlent d'elles-mêmes.",
            ],
          },
        ],
        faq: [
          ["N'est-ce pas cher d'en offrir un à chaque client ?", "Non. 1 000 désodorisants simple couche en parfum Standard coûtent 2 500 TL chez le fabricant, soit 2,50 TL par voiture hors TVA."],
          ["Quels parfums plaisent le plus aux clients ?", "Les parfums frais comme Océan, Fresh, Vanille et Black Ice sont généralement les favoris. Vous choisissez parmi 40 parfums en 3 groupes."],
          ["Peut-on découper le désodorisant en forme de voiture ?", "Oui. La découpe sur mesure permet une voiture, une goutte ou la forme de votre logo ; supplément de 200 TL pour 1 000 pièces."],
        ],
      },
      ar: {
        slug: "car-wash-air-fresheners",
        kicker: "مغاسل السيارات والعناية بها",
        title: "معطرات سيارات بشعارك لمغاسل السيارات",
        metaTitle: "معطرات سيارات بالشعار لمغاسل السيارات",
        metaDesc: "معطرات سيارات مطبوعة بالشعار لمغاسل ومراكز العناية بالسيارات. علامتك في سيارة العميل بعد كل غسيل. بحد أدنى 1000 قطعة، وإنتاج خلال 12 يوم عمل.",
        lead: "كل سيارة تخرج من مغسلتك يجب أن تفوح منها رائحة نظيفة وأن تذكّر صاحبها بك. معطر بشعارك معلّق على المرآة هو أرخص وأدوم وسيلة تذكير بالغسلة القادمة.",
        blocks: [
          {
            h: "لماذا تستخدم المغاسل معطرات بشعارها؟",
            p: [
              "المعطر المعلّق بعد الغسيل يمنح شعوراً باكتمال الخدمة، ويرى السائق اسمك في كل مرة يركب فيها. بطاقة العمل تُنسى في الدرج، أما المعطر فيبقى أمام العين.",
              "الشراء من المصنع مباشرة يبقي تكلفة القطعة منخفضة، فيسهل تقديمه مع كل غسلة أو ضمن الباقات.",
            ],
            list: ["هدية صغيرة مع كل غسلة", "شعارك ورقمك وعنوانك داخل السيارة", "قيمة إضافية للباقات والاشتراكات", "لمسة ختامية فاخرة لخدمات العناية"],
          },
          {
            h: "أي منتج وكم قطعة؟",
            p: [
              "للمغاسل ذات الإقبال الكبير، الطبقة الواحدة هي الخيار الأوفر والمصمم للتوزيع الواسع. أما لخدمات العناية والطلاء السيراميكي فالسليلوز أسمك وأطول ثباتاً ويعطي انطباعاً أرقى.",
              "الحد الأدنى للطلب 1000 قطعة. مغسلة تغسل نحو 30 سيارة يومياً تكفيها 1000 قطعة لشهر تقريباً.",
            ],
          },
          {
            h: "نصائح للتصميم",
            p: [
              "أضف رقم هاتفك أو حسابك على إنستغرام بجانب الشعار. يمكن أن يختلف الوجهان: الشعار في الأمام وعرض في الخلف. الأشكال الخاصة مثل السيارة أو القطرة تعبّر عن نشاطك من النظرة الأولى.",
            ],
          },
        ],
        faq: [
          ["أليس مكلفاً تقديم معطر لكل عميل؟", "لا. 1000 قطعة طبقة واحدة برائحة عادية تكلف 2500 ليرة من المصنع، أي 2.50 ليرة لكل سيارة بدون الضريبة."],
          ["ما الروائح الأكثر تفضيلاً لدى عملاء المغاسل؟", "الروائح المنعشة مثل المحيط وFresh والفانيليا وBlack Ice هي الأكثر طلباً عادة. يمكنك الاختيار من 40 رائحة في 3 مجموعات."],
          ["هل يمكن قص المعطر على شكل سيارة؟", "نعم. القص الخاص يتيح شكل سيارة أو قطرة أو شكل شعارك، بتكلفة إضافية 200 ليرة لكل 1000 قطعة."],
        ],
      },
    },
  },
  {
    id: "dealership",
    kind: "sector",
    img: "ref-araba",
    updated: "2026-12-28",
    pick: "sel",
    t: {
      tr: {
        slug: "oto-galeri-arac-kokusu",
        kicker: "Oto galeri & bayi",
        title: "Oto galeriler için logolu araç kokusu",
        metaTitle: "Oto Galeri İçin Logolu Araç Kokusu",
        metaDesc: "Satılan her araçta galerinizin logosu. Oto galeri ve bayiler için logo baskılı, premium Selüloz araç kokusu. Minimum 1.000 adet, tasarım desteği ücretsiz.",
        lead: "Araç teslimi, müşteriyle ilişkinin en heyecanlı anıdır. Teslim edilen araçta asılı duran galeri logolu bir koku, müşterinin sizi hatırlamasını ve tavsiye etmesini kolaylaştırır.",
        blocks: [
          {
            h: "Teslimatta bırakılan iz",
            p: [
              "İkinci el ya da sıfır araç fark etmez: temiz, hoş kokan ve galerinizin adını taşıyan bir araç, müşterinin sizi arkadaşlarına önermesini kolaylaştırır. Aynı müşteri aracını yenilemek istediğinde ilk aklına gelen yine siz olursunuz.",
              "Showroomdaki araçlara asılan kokular da sergilenen araçların temiz ve bakımlı görünmesine yardım eder.",
            ],
            list: ["Teslim edilen her araçta galeri logosu", "Showroom araçlarında ferah bir koku", "Servis ve ekspertiz sonrası küçük bir jest", "Yeni araç sahiplerine hoş geldin hediyesi"],
          },
          {
            h: "Önerimiz: Selüloz",
            p: [
              "Galeri müşterisi için koku, ilk izlenimin bir parçasıdır. Selüloz daha kalın yapısı, iç koku kartı ve daha uzun kalıcılığıyla daha premium bir his verir. Parfüm ya da VIP esans grubuyla birleştiğinde teslimat deneyimini yukarı taşır.",
              "Daha geniş dağıtım planlıyorsanız (fuar, kampanya günü gibi) Tek Kat ile maliyeti düşük tutabilirsiniz.",
            ],
          },
          {
            h: "Tasarım ipuçları",
            p: [
              "Ön yüzde galeri logosu, arka yüzde telefon numarası, adres veya QR kodu iyi bir kombinasyondur. Marka bayisiyseniz kurumsal renklerinizi kullanabilir, araç silüeti şeklinde özel kesim yaptırabilirsiniz.",
            ],
          },
        ],
        faq: [
          ["Galeri için hangi esansları önerirsiniz?", "Teslimatta premium bir his için Parfüm grubundan Little Trees New Car veya Black Ice, VIP gruptan Sauvage ya da Bleu de Chanel benzeri kokuları öneririz."],
          ["Kaç adet sipariş vermeliyiz?", "Minimum 1.000 adettir. Aylık teslimat ve showroom kullanımınıza göre birkaç aylık ihtiyacı tek seferde üretirseniz kargoyu bir kez ödersiniz ve ürün elinizde hazır olur."],
          ["Logomuz yoksa ya da dosyamız uygun değilse?", "Sorun değil. Tasarım desteği veriyoruz; logonuzu gönderin, baskıya uygun hale getirelim."],
        ],
      },
      en: {
        slug: "car-dealership-air-fresheners",
        kicker: "Car dealerships",
        title: "Custom logo air fresheners for car dealerships",
        metaTitle: "Custom Logo Air Fresheners for Car Dealerships",
        metaDesc: "Your dealership's logo in every car you sell. Premium cellulose logo car air fresheners for dealers and used car lots. From 1,000 pieces, free design help.",
        lead: "Handing over the keys is the most exciting moment with a customer. An air freshener with your dealership's logo in that car keeps your name in front of them long after the drive home.",
        blocks: [
          {
            h: "The mark you leave at delivery",
            p: [
              "New or used, a clean, fresh-smelling car that carries your name makes it easier for customers to recommend you. When they want to replace the car, you are the first name they think of.",
              "Air fresheners in showroom cars also help the cars on display feel clean and well kept.",
            ],
            list: ["Your logo in every delivered car", "A fresh scent in showroom cars", "A small gesture after service and inspections", "A welcome gift for new owners"],
          },
          {
            h: "Our pick: Cellulose",
            p: [
              "For a dealership customer, scent is part of the first impression. Cellulose, with its thicker body, inner scent card and longer-lasting fragrance, feels more premium. Combined with a Perfume or VIP scent it lifts the whole delivery experience.",
              "If you plan wide distribution, such as fairs or campaign days, Single Layer keeps the cost down.",
            ],
          },
          {
            h: "Design tips",
            p: [
              "Logo on the front and your phone number, address or a QR code on the back is a strong combination. Brand dealers can use their corporate colours and choose a custom cut in the shape of a car.",
            ],
          },
        ],
        faq: [
          ["Which scents do you recommend for dealerships?", "For a premium feel at delivery, Little Trees New Car or Black Ice from the Perfume group and Sauvage or Bleu de Chanel-inspired scents from the VIP group are popular."],
          ["How many should we order?", "The minimum is 1,000 pieces. If you order several months of deliveries and showroom use at once, you pay for shipping once and always have stock."],
          ["What if we don't have a print-ready logo?", "No problem. We offer design help: send your logo and we prepare it for print."],
        ],
      },
      de: {
        slug: "autohaus-lufterfrischer-mit-logo",
        kicker: "Autohäuser & Händler",
        title: "Lufterfrischer mit Logo für Autohäuser",
        metaTitle: "Lufterfrischer mit Logo für Autohäuser",
        metaDesc: "Ihr Autohaus-Logo in jedem verkauften Fahrzeug. Hochwertige Zellulose-Duftanhänger mit Logo für Händler. Ab 1.000 Stück, kostenlose Designhilfe.",
        lead: "Die Schlüsselübergabe ist der schönste Moment mit dem Kunden. Ein Duftanhänger mit Ihrem Logo hält Ihren Namen auch nach der ersten Fahrt präsent.",
        blocks: [
          {
            h: "Der Eindruck bei der Übergabe",
            p: [
              "Ob Neu- oder Gebrauchtwagen: Ein sauberes, frisch duftendes Auto mit Ihrem Namen macht Empfehlungen leichter. Wenn der Kunde wechseln will, denkt er zuerst an Sie.",
              "Duftanhänger in Ausstellungsfahrzeugen lassen die Autos zudem gepflegt und sauber wirken.",
            ],
            list: ["Ihr Logo in jedem übergebenen Fahrzeug", "Frischer Duft im Showroom", "Kleine Geste nach Service und Prüfung", "Willkommensgeschenk für neue Besitzer"],
          },
          {
            h: "Unsere Empfehlung: Zellulose",
            p: [
              "Für Autohauskunden ist Duft Teil des ersten Eindrucks. Zellulose wirkt mit dickerer Struktur, innerer Duftkarte und längerem Duft hochwertiger. Mit einem Parfüm- oder VIP-Duft wird die Übergabe zum Erlebnis.",
              "Für breite Verteilung, etwa auf Messen oder Aktionstagen, hält das einlagige Modell die Kosten niedrig.",
            ],
          },
          {
            h: "Design-Tipps",
            p: [
              "Vorne das Logo, hinten Telefonnummer, Adresse oder QR-Code ist eine starke Kombination. Markenhändler können ihre Unternehmensfarben nutzen und einen Sonderzuschnitt in Autoform wählen.",
            ],
          },
        ],
        faq: [
          ["Welche Düfte empfehlen Sie für Autohäuser?", "Für ein hochwertiges Gefühl bei der Übergabe sind Little Trees New Car oder Black Ice aus der Parfüm-Gruppe sowie Sauvage- oder Bleu-de-Chanel-inspirierte VIP-Düfte beliebt."],
          ["Wie viele sollten wir bestellen?", "Mindestens 1.000 Stück. Wer den Bedarf mehrerer Monate auf einmal bestellt, zahlt den Versand nur einmal und hat immer Vorrat."],
          ["Und wenn wir kein druckfertiges Logo haben?", "Kein Problem. Wir helfen beim Design: Senden Sie Ihr Logo, wir bereiten es für den Druck vor."],
        ],
      },
      fr: {
        slug: "desodorisant-concession-automobile",
        kicker: "Concessions automobiles",
        title: "Désodorisants personnalisés pour concessions",
        metaTitle: "Désodorisant avec logo pour concession automobile",
        metaDesc: "Le logo de votre concession dans chaque voiture vendue. Désodorisants cellulose premium personnalisés pour concessionnaires. Dès 1 000 pièces, aide au design gratuite.",
        lead: "La remise des clés est le plus beau moment avec un client. Un désodorisant à votre logo rappelle votre nom bien après le premier trajet.",
        blocks: [
          {
            h: "L'empreinte laissée à la livraison",
            p: [
              "Neuve ou d'occasion, une voiture propre, qui sent bon et porte votre nom facilite le bouche-à-oreille. Le jour où le client veut changer de voiture, il pense d'abord à vous.",
              "Dans le showroom, les désodorisants aident aussi les voitures exposées à paraître propres et soignées.",
            ],
            list: ["Votre logo dans chaque voiture livrée", "Un parfum frais dans le showroom", "Un petit geste après l'entretien", "Un cadeau de bienvenue pour les nouveaux propriétaires"],
          },
          {
            h: "Notre choix : la cellulose",
            p: [
              "Pour un client de concession, le parfum fait partie de la première impression. La cellulose, plus épaisse, avec carte parfumée intérieure et tenue plus longue, paraît plus haut de gamme, surtout avec un parfum Parfum ou VIP.",
              "Pour une large distribution (salons, journées promotionnelles), la simple couche limite le coût.",
            ],
          },
          {
            h: "Conseils de design",
            p: [
              "Logo au recto, téléphone, adresse ou QR code au verso : une combinaison efficace. Les concessionnaires de marque peuvent utiliser leurs couleurs et une découpe en forme de voiture.",
            ],
          },
        ],
        faq: [
          ["Quels parfums recommandez-vous pour une concession ?", "Pour une livraison haut de gamme, Little Trees New Car ou Black Ice (groupe Parfum) et les parfums inspirés de Sauvage ou Bleu de Chanel (VIP) sont très demandés."],
          ["Combien faut-il commander ?", "Minimum 1 000 pièces. En commandant plusieurs mois de besoins en une fois, vous payez la livraison une seule fois et gardez du stock."],
          ["Et si notre logo n'est pas prêt pour l'impression ?", "Aucun problème : nous vous aidons. Envoyez votre logo, nous le préparons pour l'impression."],
        ],
      },
      ar: {
        slug: "car-dealership-air-fresheners",
        kicker: "معارض السيارات والوكلاء",
        title: "معطرات سيارات بشعارك لمعارض السيارات",
        metaTitle: "معطرات سيارات بالشعار لمعارض السيارات",
        metaDesc: "شعار معرضك في كل سيارة تبيعها. معطرات سليلوز فاخرة مطبوعة بالشعار للمعارض والوكلاء. بحد أدنى 1000 قطعة، مع مساعدة مجانية في التصميم.",
        lead: "تسليم المفاتيح أجمل لحظة مع العميل. معطر يحمل شعار معرضك في تلك السيارة يبقي اسمك أمامه بعد رحلته الأولى إلى المنزل.",
        blocks: [
          {
            h: "الأثر الذي تتركه عند التسليم",
            p: [
              "جديدة كانت أم مستعملة، السيارة النظيفة ذات الرائحة الطيبة التي تحمل اسمك تسهّل التوصية بك. وعندما يرغب العميل بتغيير سيارته يكون اسمك أول ما يتذكره.",
              "المعطرات في سيارات صالة العرض تجعلها تبدو نظيفة ومعتنى بها.",
            ],
            list: ["شعارك في كل سيارة تُسلَّم", "رائحة منعشة في صالة العرض", "لفتة صغيرة بعد الصيانة والفحص", "هدية ترحيب للمالكين الجدد"],
          },
          {
            h: "اختيارنا: السليلوز",
            p: [
              "لعميل المعرض، الرائحة جزء من الانطباع الأول. السليلوز أسمك وفيه بطاقة عطر داخلية وثبات أطول، فيبدو أرقى، خاصة مع روائح مجموعة العطور أو VIP.",
              "للتوزيع الواسع مثل المعارض والأيام الترويجية، تبقي الطبقة الواحدة التكلفة منخفضة.",
            ],
          },
          {
            h: "نصائح للتصميم",
            p: ["الشعار في الأمام والهاتف أو العنوان أو رمز QR في الخلف تركيبة قوية. يمكن لوكلاء العلامات استخدام ألوانهم المؤسسية والقص على شكل سيارة."],
          },
        ],
        faq: [
          ["ما الروائح التي تنصحون بها للمعارض؟", "للمسة فاخرة عند التسليم، تحظى Little Trees New Car وBlack Ice من مجموعة العطور والروائح المستوحاة من Sauvage وBleu de Chanel من مجموعة VIP بإقبال كبير."],
          ["كم قطعة نطلب؟", "الحد الأدنى 1000 قطعة. إن طلبت احتياج عدة أشهر دفعة واحدة تدفع الشحن مرة واحدة ويبقى لديك مخزون جاهز."],
          ["ماذا لو لم يكن شعارنا جاهزاً للطباعة؟", "لا مشكلة. نقدم دعماً في التصميم: أرسل شعارك ونجهزه للطباعة."],
        ],
      },
    },
  },
  {
    id: "rental",
    kind: "sector",
    img: "ref-kare",
    updated: "2026-12-28",
    pick: "tek",
    t: {
      tr: {
        slug: "rent-a-car-arac-kokusu",
        kicker: "Rent a car & filo",
        title: "Rent a car firmaları için logolu araç kokusu",
        metaTitle: "Rent a Car İçin Logolu Araç Kokusu",
        metaDesc: "Kiralık araçlarda temiz koku ve görünür marka. Rent a car ve filo firmaları için logo baskılı araç kokusu; ekonomik Tek Kat, minimum 1.000 adet, toplu üretim.",
        lead: "Kiralık araca binen müşterinin ilk fark ettiği şey kokudur. Her teslimde yenilenen logolu bir koku, aracın temizlendiğini gösterir ve firmanızın adını yolculuk boyunca görünür tutar.",
        blocks: [
          {
            h: "Her kiralamada yeni bir koku",
            p: [
              "Rent a car firmaları için koku bir hijyen göstergesidir: araç iade edilip temizlendikten sonra yeni bir koku asmak, bir sonraki müşteriye 'bu araç hazırlandı' mesajı verir.",
              "Logonuz ve iletişim bilgileriniz aracın içinde durduğu için, müşteri yolda bir sorun yaşadığında ya da tekrar araç kiralamak istediğinde size nasıl ulaşacağını bilir.",
            ],
            list: ["Her teslimde hijyen ve özen mesajı", "Acil durum veya rezervasyon numarası aracın içinde", "Turistler için akılda kalan bir marka", "Filo genelinde tutarlı bir kurumsal görünüm"],
          },
          {
            h: "Hangi ürün ve kaç adet?",
            p: [
              "Her kiralamada değiştirilen bir ürün için Tek Kat, maliyet açısından en mantıklı seçenektir. Premium ya da uzun dönem kiralama araçlarında Selüloz tercih edilebilir.",
              "Filonuzdaki araç sayısını ve aylık kiralama adedini hesaplayın. Minimum sipariş 1.000 adettir. 10.000 adede kadar birim fiyat aynıdır, üzerinde size özel teklif veriyoruz.",
            ],
          },
          {
            h: "Tasarım ipuçları",
            p: [
              "Arka yüze 7/24 destek hattınızı, rezervasyon sitenizi ya da 'aracı temiz iade edin' gibi kısa bir not koymak işe yarar. Yabancı müşterileriniz çoksa iki dilli metin kullanabilirsiniz.",
            ],
          },
        ],
        faq: [
          ["Yurt dışındaki şubelerimize de gönderebilir misiniz?", "Evet. Türkiye'nin 81 iline ve yurt dışına gönderim yapıyoruz. Kargo ücreti alıcıya aittir."],
          ["Filo için kalıcılığı uzun olan hangisi?", "Selüloz, daha kalın yapısı ve iç koku kartıyla daha uzun kalıcılık sunar. Her kiralamada değişecekse Tek Kat yeterlidir."],
          ["Fatura kesiyor musunuz?", "Evet. Faturalı siparişlerde fiyata %20 KDV eklenir."],
        ],
      },
      en: {
        slug: "car-rental-air-fresheners",
        kicker: "Car rental & fleets",
        title: "Custom logo air fresheners for car rental companies",
        metaTitle: "Custom Logo Air Fresheners for Car Rentals",
        metaDesc: "A clean scent and a visible brand in every rental car. Logo car air fresheners for rental and fleet companies; economical Single Layer, from 1,000 pieces.",
        lead: "The first thing a renter notices is the smell. A fresh logo air freshener at every handover shows the car was cleaned and keeps your name in view for the whole trip.",
        blocks: [
          {
            h: "A new scent for every rental",
            p: [
              "For rental companies, scent signals hygiene: hanging a new air freshener after the car is returned and cleaned tells the next customer the car has been prepared.",
              "With your logo and contact details inside the car, customers know how to reach you if something happens on the road, or when they want to rent again.",
            ],
            list: ["A clear message of care at every handover", "Your emergency or booking number inside the car", "A memorable brand for tourists", "A consistent look across the fleet"],
          },
          {
            h: "Which product and how many?",
            p: [
              "For an item replaced with every rental, Single Layer is the most cost-effective option. For premium or long-term rentals, Cellulose is a good upgrade.",
              "Count your fleet size and monthly rentals. The minimum order is 1,000 pieces. The unit price stays the same up to 10,000; above that we quote individually.",
            ],
          },
          {
            h: "Design tips",
            p: [
              "Put your 24/7 support line or booking website on the back, or a short note such as 'please return the car clean'. If you serve many foreign customers, use bilingual text.",
            ],
          },
        ],
        faq: [
          ["Can you deliver to our branches abroad?", "Yes. We ship across Turkey and worldwide. Shipping is paid by the recipient."],
          ["Which lasts longer for a fleet?", "Cellulose lasts longer thanks to its thicker body and inner scent card. If it is replaced at every rental, Single Layer is enough."],
          ["Do you issue invoices?", "Yes. Prices exclude VAT; in Turkey 20% is added."],
        ],
      },
      de: {
        slug: "autovermietung-lufterfrischer",
        kicker: "Autovermietung & Flotten",
        title: "Lufterfrischer mit Logo für Autovermietungen",
        metaTitle: "Lufterfrischer mit Logo für Autovermietungen",
        metaDesc: "Sauberer Duft und sichtbare Marke in jedem Mietwagen. Duftanhänger mit Logo für Vermieter und Flotten; wirtschaftlich einlagig, ab 1.000 Stück.",
        lead: "Das Erste, was ein Mieter bemerkt, ist der Geruch. Ein frischer Duftanhänger mit Logo bei jeder Übergabe zeigt, dass das Auto gereinigt wurde, und hält Ihren Namen die ganze Fahrt über sichtbar.",
        blocks: [
          {
            h: "Ein neuer Duft für jede Miete",
            p: [
              "Für Vermieter ist Duft ein Hygienesignal: Ein neuer Anhänger nach Rückgabe und Reinigung sagt dem nächsten Kunden, dass das Auto vorbereitet wurde.",
              "Mit Logo und Kontaktdaten im Auto wissen Kunden, wie sie Sie bei einer Panne oder für die nächste Buchung erreichen.",
            ],
            list: ["Klare Botschaft von Sorgfalt bei jeder Übergabe", "Notfall- oder Buchungsnummer im Auto", "Einprägsame Marke für Touristen", "Einheitlicher Auftritt in der ganzen Flotte"],
          },
          {
            h: "Welches Produkt und welche Menge?",
            p: [
              "Für einen Artikel, der bei jeder Miete gewechselt wird, ist das einlagige Modell am wirtschaftlichsten. Für Premium- oder Langzeitmieten lohnt sich Zellulose.",
              "Rechnen Sie mit Flottengröße und monatlichen Mieten. Mindestmenge 1.000 Stück. Bis 10.000 Stück bleibt der Stückpreis gleich, darüber erstellen wir ein eigenes Angebot.",
            ],
          },
          {
            h: "Design-Tipps",
            p: ["Auf die Rückseite passen Ihre 24/7-Hotline, Ihre Buchungsseite oder ein kurzer Hinweis wie „Bitte sauber zurückgeben“. Bei vielen internationalen Kunden lohnt sich zweisprachiger Text."],
          },
        ],
        faq: [
          ["Liefern Sie auch an Filialen im Ausland?", "Ja. Wir liefern in die ganze Türkei und weltweit. Die Versandkosten trägt der Empfänger."],
          ["Was hält für eine Flotte länger?", "Zellulose hält dank dickerer Struktur und innerer Duftkarte länger. Wird bei jeder Miete gewechselt, reicht einlagig."],
          ["Stellen Sie Rechnungen aus?", "Ja. Die Preise verstehen sich ohne MwSt.; in der Türkei kommen 20 % hinzu."],
        ],
      },
      fr: {
        slug: "desodorisant-location-voiture",
        kicker: "Location & flottes",
        title: "Désodorisants personnalisés pour loueurs de voitures",
        metaTitle: "Désodorisant avec logo pour location de voiture",
        metaDesc: "Un parfum propre et une marque visible dans chaque voiture de location. Désodorisants avec logo pour loueurs et flottes ; simple couche économique, dès 1 000 pièces.",
        lead: "La première chose que remarque un client, c'est l'odeur. Un désodorisant neuf à votre logo à chaque remise de clés montre que la voiture a été nettoyée et garde votre nom en vue pendant tout le trajet.",
        blocks: [
          {
            h: "Un nouveau parfum à chaque location",
            p: [
              "Pour un loueur, le parfum est un signal d'hygiène : un désodorisant neuf après le retour et le nettoyage indique au client suivant que la voiture a été préparée.",
              "Avec votre logo et vos coordonnées dans la voiture, le client sait comment vous joindre en cas de problème ou pour une prochaine location.",
            ],
            list: ["Un message de soin à chaque remise", "Votre numéro d'urgence ou de réservation dans la voiture", "Une marque mémorable pour les touristes", "Une image cohérente sur toute la flotte"],
          },
          {
            h: "Quel produit et quelle quantité ?",
            p: [
              "Pour un article remplacé à chaque location, la simple couche est la plus rentable. Pour les locations premium ou longue durée, la cellulose est un bon choix.",
              "Calculez selon la taille de la flotte et le nombre de locations par mois. Minimum 1 000 pièces. Le prix unitaire reste le même jusqu'à 10 000 pièces ; au-delà, nous établissons un devis.",
            ],
          },
          {
            h: "Conseils de design",
            p: ["Au verso : votre assistance 24h/24, votre site de réservation ou un petit message comme « merci de rendre la voiture propre ». Avec beaucoup de clients étrangers, pensez au texte bilingue."],
          },
        ],
        faq: [
          ["Livrez-vous nos agences à l'étranger ?", "Oui. Nous livrons dans toute la Turquie et dans le monde. Les frais d'envoi sont à la charge du destinataire."],
          ["Lequel dure le plus longtemps pour une flotte ?", "La cellulose dure plus longtemps grâce à sa structure plus épaisse et sa carte parfumée intérieure. S'il est changé à chaque location, la simple couche suffit."],
          ["Émettez-vous des factures ?", "Oui. Les prix sont hors TVA ; en Turquie, 20 % s'ajoutent."],
        ],
      },
      ar: {
        slug: "car-rental-air-fresheners",
        kicker: "تأجير السيارات والأساطيل",
        title: "معطرات سيارات بشعارك لشركات التأجير",
        metaTitle: "معطرات سيارات بالشعار لشركات تأجير السيارات",
        metaDesc: "رائحة نظيفة وعلامة ظاهرة في كل سيارة مؤجرة. معطرات بالشعار لشركات التأجير والأساطيل؛ طبقة واحدة اقتصادية، بحد أدنى 1000 قطعة.",
        lead: "أول ما يلاحظه المستأجر هو الرائحة. معطر جديد بشعارك عند كل تسليم يُظهر أن السيارة نُظفت ويبقي اسمك أمام العين طوال الرحلة.",
        blocks: [
          {
            h: "رائحة جديدة مع كل تأجير",
            p: [
              "لشركات التأجير، الرائحة علامة على النظافة: تعليق معطر جديد بعد إرجاع السيارة وتنظيفها يخبر العميل التالي بأنها جُهزت له.",
              "وجود شعارك وبيانات التواصل داخل السيارة يعرّف العميل كيف يصل إليك عند أي طارئ أو عند رغبته بالتأجير مجدداً.",
            ],
            list: ["رسالة عناية واضحة عند كل تسليم", "رقم الطوارئ أو الحجز داخل السيارة", "علامة يتذكرها السياح", "مظهر موحد في كامل الأسطول"],
          },
          {
            h: "أي منتج وكم قطعة؟",
            p: [
              "لمنتج يُستبدل مع كل تأجير، الطبقة الواحدة هي الأوفر. وللتأجير الفاخر أو الطويل يمكن اختيار السليلوز.",
              "احسب حسب حجم الأسطول وعدد التأجيرات الشهرية. الحد الأدنى 1000 قطعة. يبقى سعر القطعة ثابتاً حتى 10000 قطعة، وفوق ذلك نقدم عرضاً خاصاً.",
            ],
          },
          {
            h: "نصائح للتصميم",
            p: ["ضع على الوجه الخلفي خط الدعم على مدار الساعة أو موقع الحجز أو ملاحظة قصيرة. ومع كثرة العملاء الأجانب يمكنك استخدام نص بلغتين."],
          },
        ],
        faq: [
          ["هل تشحنون إلى فروعنا في الخارج؟", "نعم. نشحن إلى جميع أنحاء تركيا وإلى العالم، وتكلفة الشحن على المستلم."],
          ["أيهما يدوم أطول للأسطول؟", "السليلوز يدوم أطول بفضل سماكته وبطاقة العطر الداخلية. وإذا كان سيُستبدل مع كل تأجير فالطبقة الواحدة كافية."],
          ["هل تصدرون فواتير؟", "نعم. الأسعار بدون الضريبة، وتضاف في تركيا 20%."],
        ],
      },
    },
  },
  {
    id: "service",
    kind: "sector",
    img: "ref-kfz",
    updated: "2026-12-28",
    pick: "tek",
    t: {
      tr: {
        slug: "oto-servis-ekspertiz-arac-kokusu",
        kicker: "Oto servis, ekspertiz & lastikçi",
        title: "Oto servis ve ekspertiz için logolu araç kokusu",
        metaTitle: "Oto Servis ve Ekspertiz İçin Logolu Araç Kokusu",
        metaDesc: "Servisten çıkan her araçta işletmenizin logosu. Oto servis, ekspertiz, lastikçi ve oto elektrik için logo baskılı araç kokusu. Minimum 1.000 adet.",
        lead: "Bakım ya da ekspertiz sonrası araç teslim ederken bırakılan küçük bir koku, müşteriye özen gösterildiğini hissettirir ve bir sonraki bakımda işletmenizin numarasını hemen bulmasını sağlar.",
        blocks: [
          {
            h: "Bir sonraki bakımı şimdiden hatırlatın",
            p: [
              "Servis müşterisi aylar sonra tekrar gelir. O süre boyunca araçta asılı duran logolu koku, telefon numaranızı ve adresinizi her gün gözünün önünde tutar.",
              "Ekspertiz firmaları için ise raporla birlikte araca asılan koku, alıcı ve satıcıda kurumsal bir izlenim bırakır.",
            ],
            list: ["Bakım sonrası teşekkür jesti", "Bir sonraki bakım için numaranız hazır", "Ekspertiz raporuna kurumsal bir eşlik", "Lastik değişimi ve oto elektrik işlerinde ek değer"],
          },
          {
            h: "Hangi ürün ve kaç adet?",
            p: [
              "Her araca bırakılacak bir ürün için Tek Kat ekonomik ve yeterlidir. Yetkili servis veya premium marka servisleri için Selüloz daha üst düzey bir his verir.",
              "Aylık iş emri sayınızı baz alın. Minimum 1.000 adetle başlayıp tüketiminize göre yeniden sipariş verebilirsiniz; üretim tasarım onayından sonra 12 iş günü sürer.",
            ],
          },
          {
            h: "Tasarım ipuçları",
            p: ["Arka yüze 'Sonraki bakım: ____ km' yazabileceğiniz bir alan bırakmak pratik ve akılda kalıcıdır. Altıgen veya anahtar şeklinde özel kesimler servis temasını güçlendirir."],
          },
        ],
        faq: [
          ["Arka yüze bakım hatırlatma alanı koyabilir miyiz?", "Evet. Ön ve arka yüz farklı tasarlanabilir; arka yüze yazılabilir bir bakım alanı ekleyebiliriz."],
          ["Teslim süresi ne kadar?", "Tasarım onayından sonra 12 iş günü içinde üretilir, ardından kargoya verilir."],
          ["Kapıda ödeme var mı?", "Hayır. Ürünler firmaya özel üretildiği için kapıda ödeme seçeneğimiz bulunmuyor."],
        ],
      },
      en: {
        slug: "auto-service-air-fresheners",
        kicker: "Auto service, inspection & tyres",
        title: "Custom logo air fresheners for auto services",
        metaTitle: "Custom Logo Air Fresheners for Auto Services",
        metaDesc: "Your logo in every car leaving your workshop. Logo car air fresheners for garages, vehicle inspection, tyre and auto electrics businesses. From 1,000 pieces.",
        lead: "A small air freshener left in the car after a service or inspection shows the customer you care, and puts your number right in front of them for the next service.",
        blocks: [
          {
            h: "Remind them of the next service today",
            p: [
              "Service customers come back months later. Until then, a logo air freshener in the car keeps your phone number and address in sight every day.",
              "For inspection companies, an air freshener hung with the report leaves a professional impression on both buyer and seller.",
            ],
            list: ["A thank-you after every service", "Your number ready for the next booking", "A professional touch with inspection reports", "Extra value for tyre and auto electrics jobs"],
          },
          {
            h: "Which product and how many?",
            p: [
              "For an item left in every car, Single Layer is economical and more than enough. For authorised or premium brand services, Cellulose feels more upmarket.",
              "Base it on your monthly work orders. Start with the 1,000-piece minimum and reorder as you go; production takes 12 business days after design approval.",
            ],
          },
          {
            h: "Design tips",
            p: ["Leaving a field on the back such as 'Next service: ____ km' is practical and memorable. Custom shapes like a hexagon or a key reinforce the service theme."],
          },
        ],
        faq: [
          ["Can we add a service reminder field on the back?", "Yes. Front and back can be designed differently; we can add a writable service field on the back."],
          ["How long is the lead time?", "Production takes 12 business days after design approval, then it is shipped."],
          ["Is cash on delivery available?", "No. Because every order is produced for your company, we don't offer cash on delivery."],
        ],
      },
      de: {
        slug: "kfz-werkstatt-lufterfrischer",
        kicker: "Werkstatt, Prüfstelle & Reifen",
        title: "Lufterfrischer mit Logo für Kfz-Werkstätten",
        metaTitle: "Lufterfrischer mit Logo für Kfz-Werkstätten",
        metaDesc: "Ihr Logo in jedem Auto, das Ihre Werkstatt verlässt. Duftanhänger mit Logo für Werkstätten, Prüfstellen, Reifen- und Autoelektrik-Betriebe. Ab 1.000 Stück.",
        lead: "Ein kleiner Duftanhänger nach Inspektion oder Prüfung zeigt dem Kunden Wertschätzung und legt ihm Ihre Nummer für den nächsten Termin direkt vor Augen.",
        blocks: [
          {
            h: "Schon heute an den nächsten Service erinnern",
            p: [
              "Werkstattkunden kommen Monate später wieder. Bis dahin hält ein Duftanhänger mit Logo Ihre Telefonnummer und Adresse täglich im Blick.",
              "Für Prüf- und Gutachterfirmen hinterlässt ein mit dem Bericht aufgehängter Duft einen professionellen Eindruck bei Käufer und Verkäufer.",
            ],
            list: ["Ein Dankeschön nach jedem Service", "Ihre Nummer bereit für den nächsten Termin", "Professionelle Ergänzung zum Prüfbericht", "Mehrwert bei Reifenwechsel und Autoelektrik"],
          },
          {
            h: "Welches Produkt und welche Menge?",
            p: [
              "Für einen Artikel in jedem Auto ist das einlagige Modell wirtschaftlich und völlig ausreichend. Für Vertrags- oder Premiumwerkstätten wirkt Zellulose hochwertiger.",
              "Orientieren Sie sich an Ihren monatlichen Aufträgen. Starten Sie mit 1.000 Stück und bestellen Sie nach Bedarf nach; Produktion 12 Werktage nach Designfreigabe.",
            ],
          },
          {
            h: "Design-Tipps",
            p: ["Ein Feld auf der Rückseite wie „Nächster Service: ____ km“ ist praktisch und einprägsam. Sonderformen wie Sechseck oder Schlüssel stärken das Werkstatt-Thema."],
          },
        ],
        faq: [
          ["Können wir ein Service-Feld auf die Rückseite setzen?", "Ja. Vorder- und Rückseite können unterschiedlich gestaltet werden; ein beschreibbares Service-Feld ist möglich."],
          ["Wie lang ist die Lieferzeit?", "Produktion in 12 Werktagen nach Designfreigabe, danach Versand."],
          ["Ist Nachnahme möglich?", "Nein. Da jede Bestellung individuell gefertigt wird, bieten wir keine Nachnahme an."],
        ],
      },
      fr: {
        slug: "desodorisant-garage-automobile",
        kicker: "Garage, contrôle technique & pneus",
        title: "Désodorisants personnalisés pour garages",
        metaTitle: "Désodorisant avec logo pour garage automobile",
        metaDesc: "Votre logo dans chaque voiture qui sort de l'atelier. Désodorisants avec logo pour garages, contrôle technique, centres pneus et électricité auto. Dès 1 000 pièces.",
        lead: "Un petit désodorisant laissé après un entretien ou un contrôle montre au client que vous prenez soin de lui, et met votre numéro sous ses yeux pour le prochain rendez-vous.",
        blocks: [
          {
            h: "Rappeler le prochain entretien dès aujourd'hui",
            p: [
              "Les clients d'un garage reviennent des mois plus tard. Entre-temps, le désodorisant à votre logo garde votre numéro et votre adresse sous leurs yeux chaque jour.",
              "Pour les sociétés d'expertise, un désodorisant accroché avec le rapport laisse une impression professionnelle à l'acheteur comme au vendeur.",
            ],
            list: ["Un merci après chaque entretien", "Votre numéro prêt pour le prochain rendez-vous", "Une touche professionnelle avec le rapport d'expertise", "Une valeur ajoutée pour les pneus et l'électricité auto"],
          },
          {
            h: "Quel produit et quelle quantité ?",
            p: [
              "Pour un article laissé dans chaque voiture, la simple couche est économique et suffisante. Pour les garages agréés ou premium, la cellulose paraît plus haut de gamme.",
              "Basez-vous sur vos ordres de réparation mensuels. Commencez par 1 000 pièces et recommandez selon vos besoins ; fabrication en 12 jours ouvrés après validation du design.",
            ],
          },
          {
            h: "Conseils de design",
            p: ["Un champ au verso comme « Prochain entretien : ____ km » est pratique et mémorable. Les formes hexagone ou clé renforcent l'univers garage."],
          },
        ],
        faq: [
          ["Peut-on ajouter un champ de rappel d'entretien au verso ?", "Oui. Recto et verso peuvent être différents ; nous pouvons ajouter un champ inscriptible."],
          ["Quel est le délai ?", "Fabrication en 12 jours ouvrés après validation du design, puis expédition."],
          ["Le paiement à la livraison est-il possible ?", "Non. Chaque commande étant fabriquée pour votre entreprise, nous ne proposons pas le paiement à la livraison."],
        ],
      },
      ar: {
        slug: "auto-service-air-fresheners",
        kicker: "مراكز الصيانة والفحص والإطارات",
        title: "معطرات سيارات بشعارك لمراكز الصيانة",
        metaTitle: "معطرات سيارات بالشعار لمراكز الصيانة والفحص",
        metaDesc: "شعارك في كل سيارة تخرج من ورشتك. معطرات بالشعار لمراكز الصيانة والفحص والإطارات وكهرباء السيارات. بحد أدنى 1000 قطعة.",
        lead: "معطر صغير يُترك في السيارة بعد الصيانة أو الفحص يُشعر العميل بالاهتمام، ويضع رقمك أمامه للموعد القادم.",
        blocks: [
          {
            h: "ذكّر بالصيانة القادمة من اليوم",
            p: [
              "يعود عميل الصيانة بعد أشهر، وحتى ذلك الحين يبقي المعطر بشعارك رقمك وعنوانك أمام عينيه كل يوم.",
              "ولشركات الفحص، المعطر المعلّق مع التقرير يترك انطباعاً احترافياً لدى البائع والمشتري.",
            ],
            list: ["شكر بعد كل صيانة", "رقمك جاهز للحجز القادم", "لمسة احترافية مع تقرير الفحص", "قيمة إضافية لأعمال الإطارات والكهرباء"],
          },
          {
            h: "أي منتج وكم قطعة؟",
            p: [
              "لمنتج يُترك في كل سيارة، الطبقة الواحدة اقتصادية وكافية. ولمراكز الصيانة المعتمدة أو الفاخرة يبدو السليلوز أرقى.",
              "اعتمد على عدد أوامر العمل الشهرية. ابدأ بالحد الأدنى 1000 قطعة وأعد الطلب حسب الحاجة؛ الإنتاج خلال 12 يوم عمل بعد اعتماد التصميم.",
            ],
          },
          {
            h: "نصائح للتصميم",
            p: ["ترك حقل في الخلف مثل «الصيانة القادمة: ____ كم» عملي ولا يُنسى. الأشكال الخاصة مثل السداسي أو المفتاح تعزز طابع الصيانة."],
          },
        ],
        faq: [
          ["هل يمكن إضافة حقل تذكير بالصيانة في الخلف؟", "نعم. يمكن تصميم الوجهين بشكل مختلف وإضافة حقل قابل للكتابة."],
          ["كم مدة التسليم؟", "الإنتاج خلال 12 يوم عمل بعد اعتماد التصميم ثم الشحن."],
          ["هل يتوفر الدفع عند الاستلام؟", "لا. لأن كل طلب يُنتج خصيصاً لشركتك، لا نقدم الدفع عند الاستلام."],
        ],
      },
    },
  },
  {
    id: "corporate",
    kind: "sector",
    img: "ref-kutular",
    updated: "2026-12-28",
    pick: "sel",
    t: {
      tr: {
        slug: "kurumsal-promosyon-arac-kokusu",
        kicker: "Kurumsal firmalar & markalar",
        title: "Kurumsal promosyon araç kokusu",
        metaTitle: "Kurumsal Promosyon Araç Kokusu",
        metaDesc: "Fuar, bayi toplantısı, kampanya ve müşteri hediyeleri için logo baskılı promosyon araç kokusu. Tek tek poşetli, 40 esans, minimum 1.000 adet.",
        lead: "Promosyon ürünlerinin çoğu bir kenara konur. Araç kokusu ise her gün kullanılır, gözün önünde durur ve aynada kaldığı sürece markanızı gösterir.",
        blocks: [
          {
            h: "Neden promosyon olarak araç kokusu?",
            p: [
              "Düşük birim maliyetle çok sayıda kişiye ulaşırsınız ve ürün gerçekten kullanılır. Kalem ya da ajanda gibi ürünlerin aksine araç kokusu, sahibinin her araca binişinde markanızı tekrar gösterir.",
              "Bayisi, sahada ekibi ya da çok müşterisi olan her firmaya uyar: sigorta, akaryakıt, lojistik, otomotiv yan sanayi, perakende.",
            ],
            list: ["Fuar ve etkinliklerde stand hediyesi", "Bayi ve saha ekibine kurumsal ürün", "Kampanya ve sadakat programlarında hediye", "Filo araçlarında kurumsal görünüm"],
          },
          {
            h: "Hangi ürün?",
            p: [
              "Çok sayıda dağıtım yapacaksanız Tek Kat bütçeyi korur. Müşteri hediyesi, VIP davet ya da bayi ödülü gibi daha seçkin kullanımlarda Selüloz ve VIP esanslar kurumsal algıyı güçlendirir.",
              "Her ürün tek tek poşetlenir; dağıtıma hazır gelir. Yüklü siparişlerde (ör. 10.000 adet ve üzeri) 40 kokuluk numune seti de gönderiyoruz.",
            ],
          },
          {
            h: "Marka uyumu",
            p: ["Kurumsal renklerinizi ve logonuzu baskıya uygun hale getiriyoruz. Logonuzun kendi silüetinde özel kesim, ürünü ilk bakışta markanıza ait kılar. Ön ve arka yüz farklı olabilir; arka yüze kampanya mesajı veya QR kod ekleyebilirsiniz."],
          },
        ],
        faq: [
          ["Numune gönderiyor musunuz?", "Yüklü siparişlerde (ör. 10.000 adet ve üzeri) 40 kokuluk numune seti gönderiyoruz. Daha küçük siparişlerde detay için WhatsApp'tan yazabilirsiniz."],
          ["Fatura kesiyor musunuz?", "Evet. Faturalı siparişlerde fiyata %20 KDV eklenir."],
          ["Kurumsal renklerimiz birebir tutar mı?", "Baskı öncesi tasarımı sizinle birlikte netleştiriyoruz. Kurumsal renk kodlarınızı (Pantone, CMYK) iletirseniz en yakın sonucu hedefliyoruz."],
        ],
      },
      en: {
        slug: "corporate-promotional-air-fresheners",
        kicker: "Corporate & brands",
        title: "Corporate promotional car air fresheners",
        metaTitle: "Corporate Promotional Car Air Fresheners",
        metaDesc: "Logo car air fresheners for trade fairs, dealer meetings, campaigns and client gifts. Individually bagged, 40 scents, from 1,000 pieces.",
        lead: "Most promotional items get put aside. A car air freshener is used every day, stays in sight and shows your brand for as long as it hangs there.",
        blocks: [
          {
            h: "Why a car air freshener as a giveaway?",
            p: [
              "You reach many people at a low unit cost and the product actually gets used. Unlike pens or notebooks, an air freshener shows your brand again every time its owner gets into the car.",
              "They suit any company with dealers, a field team or many customers: insurance, fuel, logistics, automotive suppliers, retail.",
            ],
            list: ["Stand gifts at fairs and events", "Branded items for dealers and field teams", "Rewards in campaigns and loyalty programmes", "A corporate look in fleet vehicles"],
          },
          {
            h: "Which product?",
            p: [
              "For large distributions, Single Layer protects your budget. For client gifts, VIP invitations or dealer awards, Cellulose with VIP scents strengthens your brand image.",
              "Every piece is individually bagged and arrives ready to hand out. For large orders (e.g. 10,000 pieces and above) we also send a 40-scent sample set.",
            ],
          },
          {
            h: "On-brand design",
            p: ["We prepare your corporate colours and logo for print. A custom cut in the silhouette of your logo makes the product unmistakably yours. Front and back can differ; add a campaign message or a QR code on the back."],
          },
        ],
        faq: [
          ["Do you send samples?", "For large orders (e.g. 10,000 pieces and above) we send a 40-scent sample set. For smaller orders, message us on WhatsApp for details."],
          ["Do you issue invoices?", "Yes. Prices exclude VAT; in Turkey 20% is added."],
          ["Will our corporate colours match exactly?", "We finalise the artwork with you before printing. Share your colour codes (Pantone, CMYK) and we aim for the closest result."],
        ],
      },
      de: {
        slug: "werbeartikel-lufterfrischer-firmen",
        kicker: "Unternehmen & Marken",
        title: "Werbe-Lufterfrischer für Unternehmen",
        metaTitle: "Werbe-Lufterfrischer mit Logo für Unternehmen",
        metaDesc: "Duftanhänger mit Logo für Messen, Händlertreffen, Kampagnen und Kundengeschenke. Einzeln verpackt, 40 Düfte, ab 1.000 Stück.",
        lead: "Die meisten Werbeartikel landen in der Ecke. Ein Auto-Lufterfrischer wird täglich genutzt, bleibt im Blick und zeigt Ihre Marke, solange er dort hängt.",
        blocks: [
          {
            h: "Warum ein Duftbaum als Werbeartikel?",
            p: [
              "Sie erreichen viele Menschen zu geringen Stückkosten, und das Produkt wird wirklich benutzt. Anders als Kugelschreiber oder Notizbücher zeigt der Duftanhänger Ihre Marke bei jeder Fahrt erneut.",
              "Er passt zu jeder Firma mit Händlern, Außendienst oder vielen Kunden: Versicherung, Tankstelle, Logistik, Zulieferer, Handel.",
            ],
            list: ["Standgeschenk auf Messen und Events", "Markenartikel für Händler und Außendienst", "Prämie in Kampagnen und Treueprogrammen", "Einheitlicher Auftritt in Flottenfahrzeugen"],
          },
          {
            h: "Welches Produkt?",
            p: [
              "Für große Verteilungen schont das einlagige Modell das Budget. Für Kundengeschenke, VIP-Einladungen oder Händlerprämien stärkt Zellulose mit VIP-Düften das Markenbild.",
              "Jedes Stück ist einzeln verpackt und kommt verteilfertig. Bei großen Aufträgen (z. B. ab 10.000 Stück) senden wir zusätzlich ein Musterset mit 40 Düften.",
            ],
          },
          {
            h: "Markengerechtes Design",
            p: ["Wir bereiten Unternehmensfarben und Logo druckfertig auf. Ein Sonderzuschnitt in der Silhouette Ihres Logos macht das Produkt unverwechselbar. Vorder- und Rückseite können sich unterscheiden; hinten passen Kampagnenbotschaft oder QR-Code."],
          },
        ],
        faq: [
          ["Senden Sie Muster?", "Bei großen Aufträgen (z. B. ab 10.000 Stück) senden wir ein Musterset mit 40 Düften. Für kleinere Mengen schreiben Sie uns auf WhatsApp."],
          ["Stellen Sie Rechnungen aus?", "Ja. Die Preise verstehen sich ohne MwSt.; in der Türkei kommen 20 % hinzu."],
          ["Werden unsere Unternehmensfarben exakt getroffen?", "Wir stimmen das Design vor dem Druck mit Ihnen ab. Mit Ihren Farbcodes (Pantone, CMYK) zielen wir auf das bestmögliche Ergebnis."],
        ],
      },
      fr: {
        slug: "desodorisant-publicitaire-entreprise",
        kicker: "Entreprises & marques",
        title: "Désodorisants publicitaires pour entreprises",
        metaTitle: "Désodorisant publicitaire personnalisé pour entreprises",
        metaDesc: "Désodorisants avec logo pour salons, réunions de distributeurs, campagnes et cadeaux clients. Emballés à l'unité, 40 parfums, dès 1 000 pièces.",
        lead: "La plupart des objets publicitaires finissent dans un coin. Un désodorisant auto sert tous les jours, reste visible et montre votre marque tant qu'il est accroché.",
        blocks: [
          {
            h: "Pourquoi un désodorisant comme objet publicitaire ?",
            p: [
              "Vous touchez beaucoup de monde à faible coût unitaire, et le produit est vraiment utilisé. Contrairement à un stylo ou un carnet, il montre votre marque à chaque trajet.",
              "Il convient à toute entreprise qui a des revendeurs, une équipe de terrain ou beaucoup de clients : assurance, carburant, logistique, équipement, distribution.",
            ],
            list: ["Cadeau de stand pour salons et événements", "Objet de marque pour distributeurs et équipes terrain", "Récompense dans les campagnes et programmes de fidélité", "Image cohérente dans les véhicules de flotte"],
          },
          {
            h: "Quel produit ?",
            p: [
              "Pour une large distribution, la simple couche préserve le budget. Pour des cadeaux clients, invitations VIP ou primes, la cellulose avec parfums VIP renforce votre image.",
              "Chaque pièce est emballée individuellement, prête à distribuer. Pour les grosses commandes (par ex. 10 000 pièces et plus), nous envoyons un coffret de 40 parfums.",
            ],
          },
          {
            h: "Un design fidèle à votre marque",
            p: ["Nous préparons vos couleurs et votre logo pour l'impression. Une découpe selon la silhouette de votre logo rend le produit reconnaissable entre tous. Le verso peut porter un message de campagne ou un QR code."],
          },
        ],
        faq: [
          ["Envoyez-vous des échantillons ?", "Pour les grosses commandes (par ex. 10 000 pièces et plus), nous envoyons un coffret de 40 parfums. Pour les plus petites, écrivez-nous sur WhatsApp."],
          ["Émettez-vous des factures ?", "Oui. Les prix sont hors TVA ; en Turquie, 20 % s'ajoutent."],
          ["Nos couleurs seront-elles exactement respectées ?", "Nous validons le visuel avec vous avant impression. Avec vos références (Pantone, CMYK), nous visons le résultat le plus proche."],
        ],
      },
      ar: {
        slug: "corporate-promotional-air-fresheners",
        kicker: "الشركات والعلامات التجارية",
        title: "معطرات سيارات دعائية للشركات",
        metaTitle: "معطرات سيارات دعائية بالشعار للشركات",
        metaDesc: "معطرات بالشعار للمعارض واجتماعات الوكلاء والحملات وهدايا العملاء. مغلفة كل قطعة على حدة، 40 رائحة، بحد أدنى 1000 قطعة.",
        lead: "معظم الهدايا الدعائية تُركن جانباً. أما معطر السيارة فيُستخدم يومياً ويبقى أمام العين ويعرض علامتك ما دام معلقاً.",
        blocks: [
          {
            h: "لماذا معطر السيارة كهدية دعائية؟",
            p: [
              "تصل إلى عدد كبير من الناس بتكلفة منخفضة للقطعة، والمنتج يُستخدم فعلاً. وعلى عكس القلم أو الدفتر، يعرض المعطر علامتك في كل مرة يركب فيها صاحبه السيارة.",
              "يناسب كل شركة لديها وكلاء أو فريق ميداني أو عملاء كثيرون: التأمين والوقود والنقل وقطع الغيار والتجزئة.",
            ],
            list: ["هدية جناح في المعارض والفعاليات", "منتج مؤسسي للوكلاء وفرق المبيعات", "مكافأة في الحملات وبرامج الولاء", "مظهر مؤسسي في سيارات الأسطول"],
          },
          {
            h: "أي منتج؟",
            p: [
              "للتوزيع الكبير تحافظ الطبقة الواحدة على الميزانية. ولهدايا العملاء ودعوات كبار الشخصيات يعزز السليلوز مع روائح VIP صورة علامتك.",
              "كل قطعة مغلفة على حدة وجاهزة للتوزيع. وفي الطلبات الكبيرة (مثل 10000 قطعة فأكثر) نرسل طقم عينات من 40 رائحة.",
            ],
          },
          {
            h: "تصميم متوافق مع علامتك",
            p: ["نجهز ألوانك المؤسسية وشعارك للطباعة. القص على هيئة شعارك يجعل المنتج مميزاً لك من النظرة الأولى، ويمكن وضع رسالة حملة أو رمز QR في الخلف."],
          },
        ],
        faq: [
          ["هل ترسلون عينات؟", "في الطلبات الكبيرة (مثل 10000 قطعة فأكثر) نرسل طقم عينات من 40 رائحة. للطلبات الأصغر راسلنا عبر واتساب."],
          ["هل تصدرون فواتير؟", "نعم. الأسعار بدون الضريبة، وتضاف في تركيا 20%."],
          ["هل تتطابق ألواننا المؤسسية تماماً؟", "نعتمد التصميم معك قبل الطباعة، وبإرسال رموز الألوان (Pantone وCMYK) نسعى لأقرب نتيجة."],
        ],
      },
    },
  },
  {
    id: "agency",
    kind: "sector",
    img: "masa",
    updated: "2026-12-28",
    pick: "tek",
    t: {
      tr: {
        slug: "ajans-matbaa-toptan-arac-kokusu",
        kicker: "Reklam ajansları & matbaalar",
        title: "Ajans ve matbaalar için toptan logolu araç kokusu",
        metaTitle: "Ajans ve Matbaalar İçin Toptan Logolu Araç Kokusu",
        metaDesc: "Müşterilerinize logo baskılı araç kokusu satın: üretici fiyatıyla toptan üretim, tasarım desteği, tek tek poşetleme ve Türkiye geneli gönderim.",
        lead: "Promosyon ve baskı işi yapan ajanslar için araç kokusu, müşteri portföyüne kolayca eklenebilen, tekrar siparişi yüksek bir üründür. Üretimi biz yapalım, müşteri ilişkisi sizde kalsın.",
        blocks: [
          {
            h: "Neden doğrudan üreticiyle çalışmalısınız?",
            p: [
              "Aracı olmadan, kendi atölyemizde üretiyoruz. Bu sayede fiyat, süre ve kaliteyi doğrudan konuşabilir, müşterinize net bir teklif sunabilirsiniz.",
              "Aylık 3-4 milyon adet üretim kapasitemiz, aynı anda birden fazla müşteri siparişini karşılamamızı sağlar.",
            ],
            list: ["Üretici fiyatı, net teslim süresi", "Birden fazla müşteri işini paralel üretim", "Tasarım desteği ve baskı öncesi kontrol", "Tek tek poşetlenmiş, teslime hazır ürün"],
          },
          {
            h: "Süreç nasıl işler?",
            p: [
              "Müşterinizin logosunu ve tercihlerini (ürün, esans, şekil) iletirsiniz; biz baskıya uygun tasarımı hazırlayıp onayınıza sunarız. Onaydan sonra 12 iş günü içinde üretip istediğiniz adrese gönderiyoruz.",
              "Minimum sipariş her tasarım için 1.000 adettir. Kargo ücreti alıcıya aittir. Ayrıntılı fiyatlar için [toptan oto kokusu](wholesale) sayfasına bakabilirsiniz.",
            ],
          },
          {
            h: "Satışınızı kolaylaştıran araçlar",
            p: ["Sitemizdeki fiyat hesaplayıcı ve logo önizleme aracı, müşterinize hızlı bir görsel ve fiyat fikri vermenize yardımcı olur. Önizleme görselini indirip müşterinize sunabilirsiniz."],
          },
        ],
        faq: [
          ["Ürünlerde sizin markanız görünür mü?", "Hayır. Ürünlerde yalnızca müşterinizin tasarımı yer alır."],
          ["Birden fazla tasarımı tek siparişte birleştirebilir miyiz?", "Minimum adet tasarım başınadır. Farklı tasarımlar için ayrı ayrı 1.000 adet gerekir; detay için WhatsApp'tan yazabilirsiniz."],
          ["Ödeme ve fatura nasıl?", "Ödeme havale ile yapılır, kapıda ödeme yoktur. Faturalı siparişlerde fiyata %20 KDV eklenir."],
        ],
      },
      en: {
        slug: "wholesale-air-fresheners-for-agencies",
        kicker: "Advertising agencies & printers",
        title: "Wholesale logo air fresheners for agencies and printers",
        metaTitle: "Wholesale Logo Air Fresheners for Agencies",
        metaDesc: "Sell logo car air fresheners to your clients: wholesale production at manufacturer prices, design help, individual bagging and worldwide shipping.",
        lead: "For agencies in print and promotional products, air fresheners are an easy add-on with high reorder rates. We handle production; you keep the client relationship.",
        blocks: [
          {
            h: "Why work directly with the manufacturer?",
            p: [
              "We produce in our own workshop, with no middlemen. You can discuss price, lead time and quality directly and give your client a clear quote.",
              "Our capacity of 3-4 million pieces a month lets us run several client orders at the same time.",
            ],
            list: ["Manufacturer prices and clear lead times", "Several client jobs produced in parallel", "Design help and pre-press checks", "Individually bagged, ready-to-deliver products"],
          },
          {
            h: "How it works",
            p: [
              "Send your client's logo and preferences (product, scent, shape); we prepare print-ready artwork for your approval. After approval we produce within 12 business days and ship to the address you choose.",
              "The minimum is 1,000 pieces per design. Shipping is paid by the recipient.",
            ],
          },
          {
            h: "Tools that help you sell",
            p: ["The price calculator and logo preview on our site help you give clients a quick visual and price idea. Download the preview image and present it to your client."],
          },
        ],
        faq: [
          ["Is your brand visible on the products?", "No. Only your client's design appears on the products."],
          ["Can we combine several designs in one order?", "The minimum applies per design, so each design needs 1,000 pieces. Message us on WhatsApp for details."],
          ["How do payment and invoicing work?", "Payment is by bank transfer, not on delivery. Prices exclude VAT; in Turkey 20% is added."],
        ],
      },
      de: {
        slug: "lufterfrischer-grosshandel-agenturen",
        kicker: "Werbeagenturen & Druckereien",
        title: "Duftbäume mit Logo im Großhandel für Agenturen",
        metaTitle: "Lufterfrischer mit Logo im Großhandel für Agenturen",
        metaDesc: "Verkaufen Sie Duftbäume mit Logo an Ihre Kunden: Großhandelsproduktion zu Herstellerpreisen, Designhilfe, Einzelverpackung und weltweiter Versand.",
        lead: "Für Agenturen im Bereich Druck und Werbeartikel ist der Duftanhänger eine einfache Ergänzung mit hoher Nachbestellquote. Wir produzieren, die Kundenbeziehung bleibt bei Ihnen.",
        blocks: [
          {
            h: "Warum direkt mit dem Hersteller?",
            p: [
              "Wir fertigen in unserer eigenen Werkstatt, ohne Zwischenhändler. Preis, Lieferzeit und Qualität klären Sie direkt und geben Ihrem Kunden ein klares Angebot.",
              "Mit 3–4 Millionen Stück Kapazität pro Monat bearbeiten wir mehrere Kundenaufträge parallel.",
            ],
            list: ["Herstellerpreise und klare Lieferzeiten", "Mehrere Kundenjobs parallel", "Designhilfe und Druckvorstufe", "Einzeln verpackt und lieferfertig"],
          },
          {
            h: "So läuft es ab",
            p: [
              "Sie senden Logo und Wünsche Ihres Kunden (Produkt, Duft, Form); wir erstellen die Druckdaten zur Freigabe. Nach Freigabe produzieren wir in 12 Werktagen und versenden an die gewünschte Adresse.",
              "Mindestmenge 1.000 Stück pro Design. Die Versandkosten trägt der Empfänger.",
            ],
          },
          {
            h: "Werkzeuge für Ihren Verkauf",
            p: ["Preisrechner und Logo-Vorschau auf unserer Website geben Ihren Kunden schnell ein Bild und eine Preisvorstellung. Das Vorschaubild können Sie herunterladen und präsentieren."],
          },
        ],
        faq: [
          ["Ist Ihre Marke auf den Produkten sichtbar?", "Nein. Auf den Produkten steht nur das Design Ihres Kunden."],
          ["Können mehrere Designs in einer Bestellung kombiniert werden?", "Die Mindestmenge gilt pro Design, also je 1.000 Stück. Details per WhatsApp."],
          ["Wie laufen Zahlung und Rechnung?", "Bezahlt wird per Banküberweisung, nicht per Nachnahme. Die Preise verstehen sich ohne MwSt.; in der Türkei kommen 20 % hinzu."],
        ],
      },
      fr: {
        slug: "desodorisant-gros-agences",
        kicker: "Agences de communication & imprimeurs",
        title: "Désodorisants personnalisés en gros pour agences",
        metaTitle: "Désodorisants avec logo en gros pour agences",
        metaDesc: "Vendez des désodorisants à logo à vos clients : production en gros au prix fabricant, aide au design, emballage individuel et livraison internationale.",
        lead: "Pour les agences d'impression et d'objets publicitaires, le désodorisant est un produit facile à ajouter, avec beaucoup de recommandes. Nous produisons, la relation client reste la vôtre.",
        blocks: [
          {
            h: "Pourquoi travailler directement avec le fabricant ?",
            p: [
              "Nous fabriquons dans notre propre atelier, sans intermédiaire. Prix, délais et qualité se discutent directement, pour un devis clair à votre client.",
              "Notre capacité de 3 à 4 millions de pièces par mois permet de traiter plusieurs commandes en parallèle.",
            ],
            list: ["Prix fabricant et délais clairs", "Plusieurs projets clients en parallèle", "Aide au design et contrôle avant impression", "Produits emballés à l'unité, prêts à livrer"],
          },
          {
            h: "Comment ça marche",
            p: [
              "Envoyez le logo et les choix de votre client (produit, parfum, forme) ; nous préparons le fichier d'impression pour validation. Après validation, fabrication en 12 jours ouvrés et expédition à l'adresse de votre choix.",
              "Minimum 1 000 pièces par design. Les frais d'envoi sont à la charge du destinataire.",
            ],
          },
          {
            h: "Des outils pour vendre",
            p: ["Le calculateur de prix et l'aperçu du logo sur notre site donnent rapidement une idée visuelle et un prix. Téléchargez l'aperçu et présentez-le à votre client."],
          },
        ],
        faq: [
          ["Votre marque apparaît-elle sur les produits ?", "Non. Seul le design de votre client figure sur les produits."],
          ["Peut-on regrouper plusieurs designs dans une commande ?", "Le minimum s'applique par design, soit 1 000 pièces chacun. Détails sur WhatsApp."],
          ["Paiement et facturation ?", "Paiement par virement bancaire, pas à la livraison. Les prix sont hors TVA ; en Turquie, 20 % s'ajoutent."],
        ],
      },
      ar: {
        slug: "wholesale-air-fresheners-agencies",
        kicker: "وكالات الإعلان والمطابع",
        title: "معطرات سيارات بالشعار بالجملة للوكالات والمطابع",
        metaTitle: "معطرات بالشعار بالجملة لوكالات الإعلان",
        metaDesc: "بع معطرات السيارات بالشعار لعملائك: إنتاج بالجملة بسعر المصنع، دعم في التصميم، تغليف فردي وشحن عالمي.",
        lead: "للوكالات العاملة في الطباعة والهدايا الدعائية، معطر السيارة منتج سهل الإضافة ومعدل إعادة طلبه مرتفع. نحن ننتج، وتبقى العلاقة مع العميل لك.",
        blocks: [
          {
            h: "لماذا تتعامل مع المصنع مباشرة؟",
            p: [
              "ننتج في ورشتنا دون وسطاء، فتناقش السعر والمدة والجودة مباشرة وتقدم لعميلك عرضاً واضحاً.",
              "طاقتنا الإنتاجية 3-4 ملايين قطعة شهرياً تتيح تنفيذ عدة طلبات في الوقت نفسه.",
            ],
            list: ["سعر المصنع ومدة تسليم واضحة", "تنفيذ أعمال عدة عملاء بالتوازي", "دعم في التصميم وتدقيق قبل الطباعة", "منتجات مغلفة فردياً وجاهزة للتسليم"],
          },
          {
            h: "كيف تسير العملية؟",
            p: [
              "ترسل شعار عميلك وتفضيلاته (المنتج، الرائحة، الشكل) فنجهز التصميم للطباعة ونعرضه عليك. بعد الموافقة ننتج خلال 12 يوم عمل ونشحن إلى العنوان الذي تحدده.",
              "الحد الأدنى 1000 قطعة لكل تصميم، وتكلفة الشحن على المستلم.",
            ],
          },
          {
            h: "أدوات تسهّل البيع",
            p: ["حاسبة الأسعار ومعاينة الشعار على موقعنا تمنح عميلك فكرة سريعة عن الشكل والسعر، ويمكنك تنزيل صورة المعاينة وعرضها عليه."],
          },
        ],
        faq: [
          ["هل تظهر علامتكم على المنتجات؟", "لا. يظهر تصميم عميلك فقط."],
          ["هل يمكن دمج عدة تصاميم في طلب واحد؟", "الحد الأدنى لكل تصميم 1000 قطعة. راسلنا عبر واتساب للتفاصيل."],
          ["كيف يتم الدفع والفوترة؟", "الدفع بحوالة بنكية وليس عند الاستلام. الأسعار بدون الضريبة، وتضاف في تركيا 20%."],
        ],
      },
    },
  },
];
