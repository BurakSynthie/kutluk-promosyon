/**
 * Customer reviews shown on the site. Only real reviews go here, copied from where
 * customers left them (Google, WhatsApp, e-mail), with their permission.
 * The section stays hidden while this list is empty.
 *
 * country: two-letter country code for the flag, e.g. "TR", "DE", "NL".
 */
export type Review = {
  name: string;
  company?: string;
  place: string;
  country: string;
  text: string;
  stars: 1 | 2 | 3 | 4 | 5;
};

export const reviews: Review[] = [];
