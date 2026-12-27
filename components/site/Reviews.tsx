import { DE, GB, TR } from "country-flag-icons/react/3x2";
import type { Lang } from "@/components/i18n";
import { reviewText } from "@/components/text";
import { num } from "./data";
import Head from "./Head";
import { reviews } from "./review-data";
import ReviewStage from "./ReviewStage";
import Stars from "./Stars";

const FLAGS = { TR, DE, GB };

export default function Reviews({ lang }: { lang: Lang }) {
  const t = reviewText[lang];
  const names = new Intl.DisplayNames([lang], { type: "region" });
  const avg = reviews.reduce((s, r) => s + r.stars, 0) / reviews.length;
  const list = reviews.map((r) => {
    const F = FLAGS[r.country];
    return {
      name: r.name,
      text: r.text,
      stars: r.stars,
      lang: r.country === "TR" ? "tr" : r.country === "DE" ? "de" : "en",
      from: names.of(r.country) ?? r.country,
      flag: <F aria-hidden="true" className="h-full w-full scale-150 object-cover" />,
    };
  });
  return (
    <section id="yorumlar" className="sheet bg-mist py-20 text-ink md:py-32">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <Head align="start" stack title={t.title} text={t.text} className="max-w-[760px]" />
          <div data-rise className="flex items-center gap-4 lg:pb-2" role="img" aria-label={`${num(lang, avg, 1)} / 5`}>
            <span className="brand-word text-[56px]">{num(lang, avg, 1)}</span>
            <Stars n={Math.round(avg)} size={24} />
          </div>
        </div>
        <ReviewStage list={list} prev={t.prev} next={t.next} />
      </div>
    </section>
  );
}
