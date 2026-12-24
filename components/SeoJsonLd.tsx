"use client";

import type { Lang } from "@/components/i18n";

export default function SeoJsonLd({ lang = "tr" }: { lang?: Lang }) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://kutlukpromosyon.com/#organization",
    name: "Kutluk Promosyon",
    url: "https://kutlukpromosyon.com",
    logo: "https://kutlukpromosyon.com/apple-touch-icon.png",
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
    "@id": "https://kutlukpromosyon.com/#localbusiness",
    name: "Kutluk Promosyon",
    image: "https://kutlukpromosyon.com/og-kutluk.jpg",
    url: "https://kutlukpromosyon.com",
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
    "@id": "https://kutlukpromosyon.com/#product",
    name: "Logo Baskılı Araç Kokusu",
    image: [
      "https://kutlukpromosyon.com/img/hero-floating.webp",
      "https://kutlukpromosyon.com/img/paketli.webp",
    ],
    description:
      "Logo baskılı araç kokusu üretimi. Tek kat ve selüloz araç kokusu seçenekleri, özel kesim ve farklı esans alternatifleri.",
    brand: {
      "@type": "Brand",
      name: "Kutluk Promosyon",
    },
    manufacturer: {
      "@id": "https://kutlukpromosyon.com/#organization",
    },
    category: "Promotional Products",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "TRY",
      lowPrice: "2500",
      highPrice: "3800",
      offerCount: "6",
      availability: "https://schema.org/InStock",
      url: `https://kutlukpromosyon.com/${lang}#urunler`,
    },
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://kutlukpromosyon.com/#faq",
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
    "@id": "https://kutlukpromosyon.com/#breadcrumb",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Ana Sayfa",
        item: "https://kutlukpromosyon.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Ürünler",
        item: `https://kutlukpromosyon.com/${lang}#urunler`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "İletişim",
        item: "https://kutlukpromosyon.com/#iletisim",
      },
    ],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://kutlukpromosyon.com/#website",
    name: "Kutluk Promosyon",
    url: "https://kutlukpromosyon.com",
    publisher: {
      "@id": "https://kutlukpromosyon.com/#organization",
    },
    inLanguage: ["tr", "en", "de", "fr", "ar"],
  };

  const page = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `https://kutlukpromosyon.com/${lang}#webpage`,
    url: `https://kutlukpromosyon.com/${lang}`,
    inLanguage: lang,
    isPartOf: { "@id": "https://kutlukpromosyon.com/#website" },
    about: { "@id": "https://kutlukpromosyon.com/#organization" },
  };

  const data = [organization, localBusiness, product, faq, breadcrumb, website, page];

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
