"use client";

export default function SeoJsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.kutlukpromosyon.com/#organization",
    name: "Kutluk Promosyon",
    url: "https://www.kutlukpromosyon.com",
    logo: "https://www.kutlukpromosyon.com/apple-touch-icon.png",
    sameAs: ["https://www.instagram.com/kutlukpromosyon"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+90 531 723 48 01",
        contactType: "sales",
        availableLanguage: ["Turkish", "English", "German", "French", "Arabic"],
      },
    ],
  };

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.kutlukpromosyon.com/#localbusiness",
    name: "Kutluk Promosyon",
    image: "https://www.kutlukpromosyon.com/og-image.jpg",
    url: "https://www.kutlukpromosyon.com",
    telephone: "+90 531 723 48 01",
    email: "burak.kutluk2@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Maltepe, Davutpaşa Cd. Güven İş Merkezi No:83 C Blok No:251",
      addressLocality: "Zeytinburnu",
      addressRegion: "İstanbul",
      postalCode: "34010",
      addressCountry: "TR",
    },
    areaServed: {
      "@type": "Country",
      name: "Türkiye",
    },
    priceRange: "$$",
    sameAs: ["https://www.instagram.com/kutlukpromosyon"],
  };

  const product = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": "https://www.kutlukpromosyon.com/#product",
    name: "Logo Baskılı Araç Kokusu",
    image: [
      "https://www.kutlukpromosyon.com/products/hero-floating.png",
      "https://www.kutlukpromosyon.com/products/paketli.png",
    ],
    description:
      "Logo baskılı araç kokusu üretimi. Tek kat ve selüloz araç kokusu seçenekleri, özel kesim ve farklı esans alternatifleri.",
    brand: {
      "@type": "Brand",
      name: "Kutluk Promosyon",
    },
    manufacturer: {
      "@id": "https://www.kutlukpromosyon.com/#organization",
    },
    category: "Promotional Products",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "TRY",
      lowPrice: "2500",
      highPrice: "3800",
      offerCount: "6",
      availability: "https://schema.org/InStock",
      url: "https://www.kutlukpromosyon.com/#urunler",
    },
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.kutlukpromosyon.com/#faq",
    mainEntity: [
      {
        "@type": "Question",
        name: "Minimum kaç adet sipariş verebilirim?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Minimum sipariş miktarı 1.000 adettir.",
        },
      },
      {
        "@type": "Question",
        name: "Üretim ne kadar sürüyor?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Tasarım onayından sonra üretim süresi 12 iş günüdür.",
        },
      },
      {
        "@type": "Question",
        name: "Kapıda ödeme var mı?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ürünler firmaya özel üretildiği için kapıda ödeme seçeneği yoktur.",
        },
      },
      {
        "@type": "Question",
        name: "Türkiye geneli gönderim var mı?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Türkiye'nin 81 iline gönderim yapılır.",
        },
      },
      {
        "@type": "Question",
        name: "Tek Kat ile Selüloz farkı nedir?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Tek Kat daha ekonomik, Selüloz ise daha kalın yapı ve daha uzun kalıcılık sunan premium seçenektir.",
        },
      },
    ],
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.kutlukpromosyon.com/#breadcrumb",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Ana Sayfa",
        item: "https://www.kutlukpromosyon.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Ürünler",
        item: "https://www.kutlukpromosyon.com/#urunler",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "İletişim",
        item: "https://www.kutlukpromosyon.com/#iletisim",
      },
    ],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.kutlukpromosyon.com/#website",
    name: "Kutluk Promosyon",
    url: "https://www.kutlukpromosyon.com",
    publisher: {
      "@id": "https://www.kutlukpromosyon.com/#organization",
    },
    inLanguage: "tr-TR",
  };

  const data = [organization, localBusiness, product, faq, breadcrumb, website];

  return (
    <>
      {data.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}
