import type { Lang } from "@/components/i18n";
import { site } from "@/components/text";

/** The industries, passing by. */
export default function Band({ lang }: { lang: Lang }) {
  const s = site[lang];
  return (
    <section aria-label={s.bandLabel} dir="ltr" className="overflow-hidden bg-white pb-[52px] pt-6 md:pb-[70px]">
      <div data-marquee className="flex w-max">
        {[0, 1, 2, 3].map((k) => (
          <ul key={k} aria-hidden={k > 0} className="m-0 flex list-none p-0">
            {s.band.map((x) => (
              <li key={x} className="display flex items-center gap-10 pe-10 text-[28px] text-ink">
                {x}
                <span className="inline-block h-2 w-2 rotate-45 bg-violet" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
