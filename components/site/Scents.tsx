import type { Lang } from "@/components/i18n";
import { calcText, pagesText } from "@/components/text";
import { base, money } from "./data";

/** what the everyday scents look like in people's minds */
const DOTS = ["#1c8fd6", "#ff8fc0", "#ff8a1f", "#e8283c", "#ffd91a", "#7bc96b", "#5fd0d8", "#35c9a0", "#f3d98b", "#ffae2b", "#6cbf3c", "#9a7be0", "#f4e3b2", "#4a2c78", "#b98a5e", "#1f7a4d", "#b9d66a", "#ff6a4d", "#d7a6d9", "#f7a9c4"];

/** All 40 scents in their three groups. */
export default function Scents({ lang }: { lang: Lang }) {
  const c = calcText[lang];
  return (
    <div className="mt-6 grid gap-5">
      {c.scents.map((list, g) => (
        <section key={c.groups[g]} className="rounded-[20px] border border-line p-5 md:p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="display m-0 text-[34px]">{c.groups[g]}</h3>
            <p className="m-0 text-[15px] text-mute">
              {pagesText[lang].per}: {c.tek} <strong className="font-semibold text-ink">{money(lang, base.tek[g])}</strong>
              {lang === "ar" ? "، " : ", "}
              {c.sel} <strong className="font-semibold text-ink">{money(lang, base.sel[g])}</strong>
            </p>
          </div>
          <p className="m-0 mt-2 text-[16px] text-ink/80">{c.groupSub[g]}</p>
          <ul className="m-0 mt-5 grid list-none grid-cols-2 gap-x-6 p-0 sm:grid-cols-3">
            {list.map((s, i) => (
              <li key={s} className="flex items-center gap-2.5 border-t border-line py-2.5 text-[16px]">
                {g === 0 && <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: DOTS[i] }} aria-hidden="true" />}
                {s}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="m-0 text-[15px] leading-relaxed text-mute">{c.likeNote}</p>
    </div>
  );
}
