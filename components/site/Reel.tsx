import type { Lang } from "@/components/i18n";
import { site } from "@/components/text";
import Clip, { type ClipName } from "./Clip";
import ReelLogic from "./ReelLogic";
import Words from "./Words";

const CLIPS: { name: ClipName; wide?: boolean }[] = [{ name: "print" }, { name: "cut" }, { name: "ip-makine", wide: true }, { name: "perfume" }, { name: "bant", wide: true }, { name: "depo" }];

/** Real workshop footage. Wide screens: the section stays put while the strip slides past; phones: a strip to swipe. */
export default function Reel({ lang }: { lang: Lang }) {
  const r = site[lang].reel;
  return (
    <section id="uretim" data-own-buttons className="relative bg-ink text-white reel:h-[calc(100svh+2100px)]">
      <div className="flex flex-col overflow-clip pb-24 pt-20 reel:sticky reel:top-0 reel:h-[100svh] reel:pb-[64px] reel:pt-[clamp(92px,12vh,112px)]">
        <div className="wrap mb-8 flex shrink-0 flex-wrap items-end justify-between gap-x-12 gap-y-5 reel:mb-[clamp(16px,3vh,32px)] reel:flex-nowrap">
          <div className="min-w-0">
            <h2 data-split aria-label={r.title} className="display m-0 text-[clamp(42px,5vw,76px)] reel:text-[clamp(34px,min(4.6vw,8vh),76px)]">
              <Words text={r.title} />
            </h2>
            <p data-rise className="mb-0 mt-4 max-w-[600px] text-[17px] leading-relaxed text-white/75 reel:mt-[1.6vh] short:hidden">
              {r.text}
            </p>
          </div>
          <ReelLogic names={r.steps.map(([n]) => n)} />
        </div>

        <div data-reel-scroller className="min-h-0 flex-1 snap-x snap-mandatory scroll-px-5 overflow-x-auto [scrollbar-width:none] reel:snap-none reel:overflow-visible">
          <ol data-reel-track className="m-0 flex h-full list-none gap-5 p-0 px-5 md:px-8 lg:ps-[max(32px,calc((100vw-1280px)/2))] reel:will-change-transform">
            {CLIPS.map((c, i) => (
              <li
                key={c.name}
                data-reel-item
                className={`relative h-[clamp(320px,56svh,560px)] shrink-0 snap-start overflow-hidden rounded-[20px] bg-ink-2 lg:rounded-[24px] reel:h-full reel:max-h-[600px] ${c.wide ? "aspect-[4/5] reel:aspect-[3/2]" : "aspect-[9/16] reel:min-w-[210px]"}`}
              >
                <div data-window className="absolute inset-y-0 -inset-x-[8%]">
                  <Clip name={c.name} label={r.steps[i][0]} className="h-full w-full object-cover" />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 pt-20 md:p-5 md:pt-20">
                  <span className="display block text-[clamp(24px,2.1vw,32px)] [hyphens:auto] [overflow-wrap:anywhere]">{r.steps[i][0]}</span>
                  <span className="mt-1.5 block text-[14px] leading-snug text-white/85">{r.steps[i][1]}</span>
                </div>
              </li>
            ))}
            <li className="flex w-[min(620px,86vw)] shrink-0 snap-start flex-col justify-center pe-10 ps-4 reel:max-h-[600px] reel:pe-24 reel:ps-10">
              <p className="display m-0 text-[clamp(54px,6vw,96px)] text-violet-hi reel:text-[clamp(44px,min(5vw,14vh),92px)]">{r.days}</p>
              <p className="mb-0 mt-3 max-w-[420px] text-[17px] text-white/80">{r.daysText}</p>
              <dl className="m-0 mt-[clamp(18px,4vh,36px)] grid gap-4 border-t border-ink-line pt-[clamp(16px,3vh,28px)]">
                {r.facts.map(([a, b]) => (
                  <div key={a}>
                    <dt className="font-semibold">{a}</dt>
                    <dd className="m-0 mt-0.5 text-[15px] text-white/75">{b}</dd>
                  </div>
                ))}
              </dl>
            </li>
          </ol>
        </div>

        <div className="wrap mt-[clamp(16px,3vh,32px)] shrink-0" aria-hidden="true">
          <div className="h-[3px] overflow-hidden rounded bg-ink-line">
            <div data-reel-bar className="h-full origin-left scale-x-0 rounded bg-violet-hi rtl:origin-right" />
          </div>
        </div>
      </div>
    </section>
  );
}
