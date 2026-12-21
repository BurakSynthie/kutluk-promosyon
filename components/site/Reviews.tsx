"use client";

import { AE, AT, AZ, BE, CH, DE, DK, ES, FR, GB, IT, NL, PL, SA, SE, TR, US } from "country-flag-icons/react/3x2";

const Flags: Record<string, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = { AE, AT, AZ, BE, CH, DE, DK, ES, FR, GB, IT, NL, PL, SA, SE, TR, US };
import type { Lang } from "@/components/i18n";
import { reviews, type Review } from "./reviews";
import Head from "./Head";

const copy: Record<Lang, { eyebrow: string; title: string; text: string }> = {
  tr: { eyebrow: "Müşteri yorumları", title: "Müşterilerimiz anlatıyor.", text: "Türkiye'den ve yurt dışından sipariş veren işletmelerin yorumları." },
  en: { eyebrow: "Customer reviews", title: "In our customers' words.", text: "Reviews from businesses ordering from Turkey and abroad." },
  de: { eyebrow: "Kundenstimmen", title: "Das sagen unsere Kunden.", text: "Bewertungen von Unternehmen aus der Türkei und dem Ausland." },
  fr: { eyebrow: "Avis clients", title: "Nos clients en parlent.", text: "Avis d’entreprises qui commandent depuis la Turquie et l’étranger." },
  ar: { eyebrow: "آراء العملاء", title: "عملاؤنا يتحدثون.", text: "آراء الشركات التي تطلب من تركيا ومن الخارج." },
};

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${n}/5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill={i < n ? "#a67cff" : "none"} stroke="#a67cff" strokeWidth="1.5">
          <path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" />
        </svg>
      ))}
    </span>
  );
}

function Card({ r }: { r: Review }) {
  const F = Flags[r.country.toUpperCase()];
  return (
    <figure className="m-0 flex w-[min(420px,82vw)] shrink-0 flex-col justify-between gap-8 border border-ink-line bg-ink-2 p-7 text-white transition-colors duration-500 hover:border-violet">
      <div>
        <div className="flex items-center justify-between">
          <Stars n={r.stars} />
          <svg width="34" height="26" viewBox="0 0 34 26" aria-hidden="true" className="text-violet">
            <path fill="currentColor" d="M0 26V15C0 6.6 4.4 1.6 13.2 0l1.4 3.4C9.8 4.8 7.4 7.6 7.2 11.8H14V26Zm19 0V15c0-8.4 4.4-13.4 13.2-15l1.4 3.4c-4.8 1.4-7.2 4.2-7.4 8.4H33V26Z" />
          </svg>
        </div>
        <blockquote className="m-0 mt-6 text-[17px] leading-relaxed text-white/90">{r.text}</blockquote>
      </div>
      <figcaption className="flex items-center gap-3 border-t border-ink-line pt-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-violet font-semibold">{r.name.charAt(0)}</span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate font-medium">{r.name}</span>
          <span className="mt-1 block truncate text-sm text-mute-dark">{[r.company, r.place].filter(Boolean).join(" · ")}</span>
        </span>
        {F && <F aria-hidden className="h-[16px] w-[24px] shrink-0 rounded-[2px]" />}
      </figcaption>
    </figure>
  );
}

/** Real customer reviews on a slow, endless belt; hover pauses it. Hidden until reviews are added. */
export default function Reviews({ lang }: { lang: Lang }) {
  if (reviews.length === 0) return null;
  const c = copy[lang];
  const avg = reviews.reduce((s, r) => s + r.stars, 0) / reviews.length;
  const row = [...reviews, ...reviews, ...reviews];
  return (
    <section id="yorumlar" data-curtain className="overflow-hidden bg-ink py-28 text-white md:py-40">
      <div className="wrap">
        <Head dark eyebrow={c.eyebrow} title={c.title} text={c.text} />
        <div data-rise className="mt-10 flex items-center justify-center gap-4">
          <span className="display text-[64px] text-white">{avg.toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</span>
          <span className="text-start">
            <Stars n={Math.round(avg)} />
            <span className="mt-1 block text-sm text-mute-dark">{reviews.length}</span>
          </span>
        </div>
      </div>
      <div className="group mt-16" dir="ltr">
        <div className="reviews-belt flex w-max gap-5 group-hover:[animation-play-state:paused]">
          {row.map((r, i) => (
            <Card key={i} r={r} />
          ))}
        </div>
      </div>
    </section>
  );
}
