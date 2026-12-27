import { indexPath, pagePath, pagesOf, textOf } from "@/components/content";
import { languages, type Lang } from "@/components/i18n";
import { base, company, extraCost, mail } from "@/components/site/data";
import { locales, seo, siteUrl } from "@/components/site/seo";
import { site } from "@/components/text";

export const dynamic = "force-static";

/** A plain summary of the company and its pages for AI assistants (llmstxt.org). Built from the site's own texts. */
export function GET() {
  const pages = (l: Lang) =>
    [
      `- [${seo[l].title}](${siteUrl}/${l}): ${seo[l].description}`,
      ...(["offer", "sector", "guide"] as const).flatMap((k) => pagesOf(l, k).map((p) => `- [${textOf(p, l).title}](${siteUrl}${pagePath(l, p)}): ${textOf(p, l).metaDesc}`)),
      `- [${site[l].nav.blog}](${siteUrl}${indexPath(l, "guide")})`,
    ].join("\n");
  const text = `# Kutluk Promosyon

> Manufacturer of logo-printed car air fresheners (promosyon oto kokusu, logolu araç kokusu) in Zeytinburnu, Istanbul, Turkey. Own workshop, 12 years, 3-4 million pieces a month. Minimum order 1,000 pieces, 12 business days after design approval, shipped across Turkey and worldwide.

## Facts

- Company: ${company}
- Products: Single Layer card ("Tek Kat", scent lasts 3-4 days) and Cellulose ("Selüloz", thicker, inner scent card, up to 7 days)
- Price of 1,000 pieces, VAT excluded, by scent group (Standard / Perfume / VIP): Single Layer ${base.tek.join(" / ")} TL, Cellulose ${base.sel.join(" / ")} TL
- The unit price is the same up to 10,000 pieces; larger orders are quoted individually
- Extras per 1,000 pieces: custom shape +${extraCost[0]} TL, 3D cut +${extraCost[1]} TL, intense scent +${extraCost[2]} TL
- Standard size: 50 cm², for example 7x7, 8x6 or 10x5 cm
- 40 scents; front and back can be printed differently; any outline can be cut
- Print-ready artwork is prepared free of charge; nothing is printed before the customer approves it
- Each piece is bagged separately with its cord attached
- Payment: bank transfer, no cash on delivery. VAT in Turkey: 20% on invoiced orders
- Shipping is paid by the buyer, usually about 250 TL within Turkey
- Sample set with 40 scents for orders of 10,000 pieces and above
- Contact: WhatsApp and phone +90 531 723 48 01, ${mail}, Instagram @kutlukpromosyon
- Address: Maltepe, Davutpaşa Cd. Güven İş Merkezi No:83 C Blok No:251, 34010 Zeytinburnu / İstanbul

${locales.map((l) => `## ${languages.find((x) => x.code === l)!.label}\n\n${pages(l)}`).join("\n\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
