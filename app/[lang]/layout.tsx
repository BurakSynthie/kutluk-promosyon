import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "./globals.css";
import { isLocale, languageAlternates, locales, ogLocale, seo, siteUrl } from "@/components/site/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const s = seo[lang];
  return {
    metadataBase: new URL(siteUrl),
    title: { default: s.title, template: "%s | Kutluk Promosyon" },
    description: s.description,
    keywords: s.keywords,
    applicationName: "Kutluk Promosyon",
    authors: [{ name: "Kutluk Promosyon" }],
    creator: "Kutluk Promosyon",
    publisher: "Kutluk Promosyon",
    category: "manufacturing",
    alternates: { canonical: `/${lang}`, languages: languageAlternates },
    openGraph: {
      title: s.title,
      description: s.description,
      url: `${siteUrl}/${lang}`,
      siteName: "Kutluk Promosyon",
      locale: ogLocale[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
      type: "website",
      images: [{ url: "/og-kutluk.jpg", width: 1200, height: 630, alt: s.title }],
    },
    twitter: { card: "summary_large_image", title: s.title, description: s.description, images: ["/og-kutluk.jpg"] },
    icons: {
      icon: [
        { url: "/favicon.ico" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    manifest: "/site.webmanifest",
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  };
}

export const viewport: Viewport = {
  themeColor: "#05011f",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <body>
        {children}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-158R5V3N52" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-158R5V3N52');`,
          }}
        />
      </body>
    </html>
  );
}
