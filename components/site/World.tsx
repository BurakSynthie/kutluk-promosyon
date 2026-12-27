import { wa, type Lang } from "@/components/i18n";
import { site } from "@/components/text";
import Globe from "./Globe";
import { WhatsApp } from "./icons";
import Pic from "./Pic";
import Words from "./Words";

/** The globe with routes out of Istanbul, and real boxes waiting beside it. */
export default function World({ lang }: { lang: Lang }) {
  const s = site[lang];
  const w = s.world;
  return (
    <section id="dunya" className="sheet overflow-hidden bg-ink text-white">
      <div className="wrap relative z-10 pt-20 text-center md:pt-32">
        <h2 data-split aria-label={w.title} className="display mx-auto m-0 max-w-[980px] text-[clamp(46px,7.5vw,116px)]">
          <Words text={w.title} />
        </h2>
        <p data-rise className="mx-auto mb-0 mt-7 max-w-[580px] text-[17px] leading-relaxed text-white/80">
          {w.text}
        </p>
        <a data-rise="0.1" href={wa(lang)} data-ev="whatsapp:world" className="btn btn-white mt-9">
          <WhatsApp />
          {s.ctaWa}
        </a>
      </div>

      <div className="relative mt-2 h-[min(96vw,700px)] overflow-hidden md:mt-6">
        <div className="absolute left-1/2 top-0 w-[min(1100px,150vw)] -translate-x-1/2">
          <Globe />
        </div>
        <p className="pointer-events-none absolute start-6 top-[46%] m-0 hidden max-w-[150px] text-[14px] leading-snug text-white/65 lg:block xl:start-[max(24px,calc((100vw-1280px)/2))]">{w.drag}</p>
        {/* the boxes stand on the line below */}
        <div data-boxes className="pointer-events-none absolute -bottom-px end-[2%] w-[36%] max-w-[330px] md:end-[5%] md:w-[27%] xl:end-[max(5%,calc((100vw-1200px)/2))]">
          <Pic name="kule" alt={s.about.photo} sizes="(min-width: 768px) 330px, 36vw" className="h-auto w-full drop-shadow-[0_0_60px_rgba(5,1,31,.8)]" />
        </div>
      </div>

      <div className="relative z-10 border-t border-ink-line bg-ink pb-[28px] md:pb-[44px]">
        <dl className="wrap grid grid-cols-3 text-center">
          {w.stats.map(([v, l], i) => (
            <div key={l} className={`flex flex-col-reverse justify-end px-1 py-6 sm:py-8 ${i > 0 ? "border-s border-ink-line" : ""}`}>
              <dt className="mt-1.5 text-[14px] leading-snug text-white/70 sm:text-[15px]">{l}</dt>
              <dd className="display m-0 text-[clamp(24px,4vw,52px)]">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
