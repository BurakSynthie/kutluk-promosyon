import { wa, type Lang } from "@/components/i18n";
import { site } from "@/components/text";
import { Arrow, WhatsApp } from "./icons";
import { TagView } from "./Tag";
import TryLogo from "./TryLogo";
import Words from "./Words";

/** Scent drifting off the tag: soft wisps that rise, widen and thin out. Each is drawn once, only its layer moves. */
const wisps = [
  { d: "M60 400 C 20 330, 104 270, 58 190 S 96 70, 52 0", left: "-6%", top: "18%", late: 0 },
  { d: "M60 400 C 104 330, 18 280, 64 200 S 22 80, 70 0", left: "74%", top: "2%", late: 2.4 },
  { d: "M60 400 C 24 320, 100 262, 60 180 S 92 60, 60 0", left: "86%", top: "20%", late: 4.6 },
];

function Scent() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {wisps.map((p, i) => (
        <svg key={i} viewBox="0 0 120 400" className="wisp absolute w-[30%] overflow-visible" style={{ left: p.left, top: p.top, animationDelay: `${p.late}s` }}>
          <defs>
            <linearGradient id={`wisp${i}`} gradientUnits="userSpaceOnUse" x1="0" y1="400" x2="0" y2="0">
              <stop offset="0" stopColor="#a99dff" stopOpacity="0" />
              <stop offset=".4" stopColor="#a99dff" />
              <stop offset="1" stopColor="#d9d4ff" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[46, 34, 24, 15, 7].map((width) => (
            <path key={width} d={p.d} fill="none" stroke={`url(#wisp${i})`} strokeWidth={width} strokeOpacity={0.055} strokeLinecap="round" />
          ))}
        </svg>
      ))}
    </div>
  );
}

export default function Hero({ lang }: { lang: Lang }) {
  const s = site[lang];
  const [a, b, c] = s.hero;
  const at = (x: string) => x.split(/\s+/).filter(Boolean).length;
  return (
    <section id="home" className="relative overflow-hidden bg-ink text-white">
      {/* brand gradient washing in from the top corner */}
      <div className="brand-bg pointer-events-none absolute inset-0 opacity-90 [mask-image:linear-gradient(170deg,#000_0%,rgba(0,0,0,.65)_35%,transparent_75%)]" aria-hidden="true" />

      <div className="wrap relative grid items-center gap-x-8 pb-10 pt-[84px] lg:min-h-[calc(100svh-122px)] lg:grid-cols-[1.12fr_.88fr] lg:pb-6">
        {/* the tag hangs from the top edge of the page; on phones it comes first */}
        <div className="relative mx-auto w-[220px] sm:w-[300px] lg:order-2 lg:w-[min(100%,calc((100svh-190px)*.8),520px)] lg:self-start">
          <div className="pointer-events-none absolute inset-[4%] rounded-full bg-[radial-gradient(closest-side,rgba(143,130,255,.55),rgba(60,9,255,.25)_55%,transparent)] blur-2xl" aria-hidden="true" />
          <Scent />
          <TagView lang={lang} slot="hero" label={s.h1} up={0.45} header dark still={`/img/tag-${lang}`} />
          <TryLogo label={s.tryLogo} edit={s.editLogo} />
        </div>

        <div className="relative z-10 text-center lg:text-start short:pt-5">
          <h1 data-split="now" aria-label={`${s.h1}. ${s.hero.join(" ")}`} className="m-0 mt-6 lg:mt-0">
            <span data-now aria-hidden="true" className="mb-4 block text-[clamp(16px,1.35vw,20px)] font-semibold text-violet-hi lg:mb-6 short:mb-3">
              {s.h1}
            </span>
            <span className="display block text-[clamp(46px,min(7.6vw,11.4vh),120px)]">
              <Words text={a} /> <Words text={b} from={at(a)} className="text-violet-hi" /> <Words text={c} from={at(a) + at(b)} />
            </span>
          </h1>
          <p data-now className="mx-auto mb-0 mt-6 max-w-[520px] text-[17px] leading-relaxed text-white/80 lg:mx-0 lg:text-[18px] short:mt-4">{s.heroText}</p>
          <div data-now className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:mt-8 lg:justify-start short:mt-5">
            <a href={wa(lang)} data-ev="whatsapp:hero" className="btn btn-white !min-h-[58px] !px-7 !text-[16px]">
              <WhatsApp />
              {s.ctaWa}
            </a>
            <a href="#fiyatlar" className="btn btn-ghost !min-h-[58px] !px-7 !text-[16px]">
              {s.ctaPrices}
              <Arrow className="arrow" />
            </a>
          </div>
          <p data-now className="mb-0 mt-5 flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-1 lg:justify-start short:mt-4">
            <span className="text-[17px] font-semibold text-white">{s.price}</span>
            <span className="text-[15px] text-mute-dark">{s.priceNote}</span>
          </p>
        </div>
      </div>

      <div className="relative border-t border-ink-line">
        <dl className="wrap grid grid-cols-2 text-center md:grid-cols-5">
          {s.stats.map(([v, l], i) => (
            <div
              key={v}
              className={`flex flex-col-reverse justify-end border-ink-line px-3 py-5 ${i % 2 === 0 && i !== 4 ? "border-e" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} md:border-e md:last:border-e-0 ${i === 4 ? "col-span-2 md:col-span-1" : ""}`}
            >
              <dt className="mt-1.5 text-[14px] leading-snug text-mute-dark">{l}</dt>
              <dd className="display m-0 text-[clamp(26px,2.6vw,38px)]">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
