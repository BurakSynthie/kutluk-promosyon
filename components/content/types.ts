import type { Lang } from "@/components/i18n";

export type Block = { h: string; p: string[]; list?: string[] };

export type PageText = {
  slug: string;
  /** H1 */
  title: string;
  /** <title>, without the brand */
  metaTitle: string;
  metaDesc: string;
  /** short line above the H1 */
  kicker: string;
  lead: string;
  blocks: Block[];
  faq: [string, string][];
};

export type ContentPage = {
  id: string;
  kind: "sector" | "guide";
  img: string;
  /** product suggested on sector pages */
  pick?: "tek" | "sel";
  /** reading time in minutes, guides only */
  read?: number;
  t: Record<Lang, PageText>;
};

export type IndexText = { slug: string; title: string; metaTitle: string; metaDesc: string; lead: string };
