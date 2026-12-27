import localFont from "next/font/local";

/* Only the weights and letters the site uses; sources and licences are in app/fonts. */

/** Condensed, heavy: headings and prices. */
const display = localFont({ src: "./fonts/archivo-condensed.woff2", weight: "800", variable: "--f-display", display: "swap" });
/** Wide, heavy: the logo and the closing wordmark. */
const brand = localFont({ src: "./fonts/unbounded-brand.woff2", weight: "600 800", variable: "--f-brand", display: "swap" });
/** Everything you read. */
const sans = localFont({ src: "./fonts/geist.woff2", weight: "400 700", variable: "--f-sans", display: "swap" });

export const fontVars = `${display.variable} ${brand.variable} ${sans.variable}`;
