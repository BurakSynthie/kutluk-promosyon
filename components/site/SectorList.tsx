import type { Lang } from "@/components/i18n";
import { pagePath, pagesOf, textOf } from "@/components/content";
import { site } from "@/components/text";
import Head from "./Head";
import { Arrow } from "./icons";
import Pic from "./Pic";
import SectorPeek from "./SectorPeek";

/** Industry index: big rows; with a mouse, the matching photo follows the pointer. */
export default function SectorList({ lang }: { lang: Lang }) {
  const s = site[lang];
  const pages = pagesOf(lang, "sector");
  return (
    <section id="sektorler" className="sheet bg-white">
      <div className="wrap py-20 md:py-32">
        <Head align="start" title={s.sectorsTitle} text={s.sectorsText} className="mb-10 md:mb-14" />
        <div className="relative">
          <ul data-stagger className="m-0 list-none border-t border-ink/15 p-0">
            {pages.map((p, i) => {
              const x = textOf(p, lang);
              return (
                <li key={p.id} data-row={i} className="border-b border-ink/15">
                  <a href={pagePath(lang, p)} className="group flex items-center gap-5 py-4 md:py-6">
                    <Pic name={p.img} alt="" sizes="64px" className="h-16 w-16 shrink-0 rounded-xl object-cover lg:hidden" />
                    <span className="display min-w-0 flex-1 text-[clamp(24px,3.6vw,52px)] transition-[translate,color] duration-500 ease-out-expo group-hover:text-violet lg:group-hover:translate-x-5 rtl:lg:group-hover:-translate-x-5">{x.kicker}</span>
                    <span className="hidden max-w-[320px] text-[16px] leading-snug text-mute lg:block">{x.title}</span>
                    <Arrow className="h-6 w-6 shrink-0 text-violet transition-transform duration-500 group-hover:translate-x-1 rtl:-scale-x-100" />
                  </a>
                </li>
              );
            })}
          </ul>
          <SectorPeek>
            {pages.map((p) => (
              <Pic key={p.id} name={p.img} alt="" sizes="240px" className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300" />
            ))}
          </SectorPeek>
        </div>
      </div>
    </section>
  );
}
