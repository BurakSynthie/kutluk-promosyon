import type { Lang } from "@/components/i18n";
import type { PicName } from "@/components/site/pics";

export type Block = {
  h: string;
  p?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
  /** numbered steps: name, what happens */
  steps?: [string, string][];
  fig?: { pic: PicName; alt: string; cap?: string };
  /** the 40 scents with their prices, placed under the text */
  scents?: boolean;
};

export type PageText = {
  slug: string;
  /** H1 */
  title: string;
  /** <title>, without the brand */
  metaTitle: string;
  metaDesc: string;
  /** short name: menus, breadcrumbs */
  kicker: string;
  lead: string;
  blocks: Block[];
  faq: [string, string][];
};

export type Kind = "sector" | "guide" | "offer";

export type ContentPage = {
  id: string;
  kind: Kind;
  img: PicName;
  /** the product this page is about or suggests */
  pick?: "tek" | "sel";
  /** reading time in minutes, guides only */
  read?: number;
  /** day of the last real change to the text, for the sitemap */
  updated: string;
  /** guides: day of first publication */
  published?: string;
  /** the workshop footage is shown on this page */
  film?: boolean;
  /** the price calculator is shown on this page */
  calc?: boolean;
  /** the design preview is shown on this page */
  studio?: boolean;
  /** industry pages and guides exist in every language, offers only where people search for them */
  t: Partial<Record<Lang, PageText>>;
};

export type IndexText = { slug: string; title: string; metaTitle: string; metaDesc: string; lead: string };
