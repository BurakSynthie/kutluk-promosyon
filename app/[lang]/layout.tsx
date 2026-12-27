import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { fontVars } from "@/app/fonts";
import { alternatesOf, brand, homePaths, isLocale, locales, ogLocale, seo, siteUrl } from "@/components/site/seo";
import "./globals.css";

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
    title: s.title,
    description: s.description,
    applicationName: brand,
    alternates: { canonical: `/${lang}`, languages: alternatesOf(homePaths) },
    openGraph: {
      title: s.title,
      description: s.description,
      url: `/${lang}`,
      siteName: brand,
      locale: ogLocale[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
      type: "website",
      images: [{ url: `/og-${lang}.jpg`, width: 1200, height: 630, alt: s.title }],
    },
    twitter: { card: "summary_large_image" },
    icons: {
      icon: [
        { url: "/favicon.ico" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    manifest: "/site.webmanifest",
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  };
}

export const viewport: Viewport = { themeColor: "#05011f", width: "device-width", initialScale: 1 };

// Runs before anything is drawn. It allows the hidden starting states of the page's motion, and takes that back
// should the script that plays them not arrive within a few seconds, so nothing can stay invisible.
const JS_ON = "var d=document.documentElement;d.classList.add('js');setTimeout(function(){window.__motion||d.classList.remove('js')},4000)";

// Pages of this site are fetched when the pointer rests on a link, so they open at once.
const SPECULATION = JSON.stringify({ prefetch: [{ source: "document", where: { and: [{ href_matches: "/*" }, { not: { href_matches: "/api/*" } }] }, eagerness: "moderate" }] });

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_ON }} />
        {lang === "ar" && [400, 600].map((w) => <link key={w} rel="preload" href={`/fonts/plex-arabic-${w}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />)}
      </head>
      <body>
        {children}
        <script type="speculationrules" dangerouslySetInnerHTML={{ __html: SPECULATION }} />
      </body>
    </html>
  );
}
