import { NextResponse, type NextRequest } from "next/server";

const locales = ["tr", "en", "de", "fr", "ar"];
const defaultLocale = "tr";

/** Picks the visitor's language from the Accept-Language header, falling back to Turkish. */
function pickLocale(req: NextRequest) {
  const header = req.headers.get("accept-language") ?? "";
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
    })
    .filter((x) => x.lang)
    .sort((a, b) => b.q - a.q);
  return ranked.find((x) => locales.includes(x.lang))?.lang ?? defaultLocale;
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;
  const url = req.nextUrl.clone();
  url.pathname = `/${pickLocale(req)}${pathname === "/" ? "" : pathname}`;
  // 307: the choice depends on the visitor, so search engines keep the language URLs themselves
  return NextResponse.redirect(url, 307);
}

export const config = {
  // everything except Next internals, files with an extension, robots and sitemap
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
