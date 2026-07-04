import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kutlukpromosyon.com"),
  title: {
    default: "Logo Baskılı Araç Kokusu Üreticisi | Kutluk Promosyon",
    template: "%s | Kutluk Promosyon",
  },
  description:
    "Kutluk Promosyon; logo baskılı araç kokusu üretimi, tek kat ve selüloz araç kokusu seçenekleri, özel kesim ve esans alternatifleriyle Türkiye geneline hizmet verir.",
  keywords: [
    "logo baskılı araç kokusu",
    "araç kokusu üreticisi",
    "oto kokusu üreticisi",
    "promosyon araç kokusu",
    "logo baskılı oto kokusu",
    "selüloz araç kokusu",
    "tek kat araç kokusu",
    "kurumsal araç kokusu",
    "özel kesim araç kokusu",
    "Kutluk Promosyon",
  ],
  applicationName: "Kutluk Promosyon",
  authors: [{ name: "Kutluk Promosyon" }],
  creator: "Kutluk Promosyon",
  publisher: "Kutluk Promosyon",
  category: "manufacturing",
  alternates: {
    canonical: "/",
    languages: {
      "tr-TR": "/",
      "en": "/",
      "de": "/",
      "fr": "/",
      "ar": "/",
    },
  },
  openGraph: {
    title: "Logo Baskılı Araç Kokusu Üreticisi | Kutluk Promosyon",
    description:
      "12 yıllık üretim tecrübesiyle logo baskılı araç kokusu üretimi. Tek kat, selüloz, özel kesim ve esans seçenekleri.",
    url: "https://www.kutlukpromosyon.com",
    siteName: "Kutluk Promosyon",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Kutluk Promosyon Logo Baskılı Araç Kokusu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Logo Baskılı Araç Kokusu Üreticisi | Kutluk Promosyon",
    description:
      "Kutluk Promosyon ile markanıza özel logo baskılı araç kokusu üretimi.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#9cff00",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
  {children}

  <script
    async
    src="https://www.googletagmanager.com/gtag/js?id=G-158R5V3N52"
  />

  <script
    dangerouslySetInnerHTML={{
      __html: `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-158R5V3N52');
      `,
    }}
  />
</body>
    </html>
  );
}
