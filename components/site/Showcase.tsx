import type { Lang } from "@/components/i18n";
import { site } from "@/components/text";
import Head from "./Head";
import Pic from "./Pic";
import type { PicName } from "./pics";
import ShowRail from "./ShowRail";

const PACK: { pic: PicName; cls: string; sizes: string }[] = [
  { pic: "paket", cls: "aspect-[4/5] md:aspect-auto", sizes: "(min-width: 1280px) 330px, (min-width: 768px) 26vw, 50vw" },
  { pic: "kartli", cls: "aspect-[4/5] md:aspect-auto", sizes: "(min-width: 1280px) 330px, (min-width: 768px) 26vw, 50vw" },
  { pic: "masa", cls: "col-span-2 aspect-[7/5] md:col-span-1 md:aspect-auto", sizes: "(min-width: 1280px) 580px, (min-width: 768px) 46vw, 100vw" },
];

export default function Showcase({ lang }: { lang: Lang }) {
  const s = site[lang].show;
  return (
    <section id="isler" className="sheet overflow-clip bg-[linear-gradient(#ffffff,#f4f2fd_62%,#ffffff)]">
      <div className="wrap pt-20 md:pt-32">
        <Head align="start" title={s.title} text={s.text} className="mb-6 md:mb-10" />
      </div>
      <ShowRail names={s.names} alt={site[lang].h1} />
      <p className="m-0 mt-1 text-center text-[14px] text-mute lg:hidden" aria-hidden="true">
        {s.hint}
      </p>

      <div className="wrap pb-20 pt-16 md:pb-32 md:pt-24">
        <h3 data-rise className="m-0 mb-6 text-[clamp(24px,2.4vw,34px)] font-semibold tracking-tight md:mb-8">
          {s.packTitle}
        </h3>
        <div data-stagger className="grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-[.8fr_.8fr_1.42fr] md:gap-6">
          {PACK.map((p, i) => (
            <figure key={p.pic} className={`m-0 ${p.cls.includes("col-span-2") ? "col-span-2 md:col-span-1" : ""}`}>
              <div className={`relative overflow-hidden rounded-[20px] bg-mist md:h-[clamp(300px,33vw,430px)] md:rounded-[24px] ${p.cls.replace("col-span-2 ", "").replace("md:col-span-1 ", "")}`}>
                <div data-drift className="absolute inset-0">
                  <Pic name={p.pic} alt={`${s.pack[i][0]} · ${site[lang].h1}`} sizes={p.sizes} className="h-full w-full object-cover" />
                </div>
              </div>
              <figcaption className="mt-3 md:mt-4">
                <span className="block font-semibold leading-snug">{s.pack[i][0]}</span>
                <span className="mt-1 block text-[15px] leading-relaxed text-mute">{s.pack[i][1]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
