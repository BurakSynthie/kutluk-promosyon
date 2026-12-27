import { wa, type Lang } from "@/components/i18n";
import { site } from "@/components/text";
import { instagram, mail, mapsEmbedUrl, mapsOpenUrl, phoneDisplay, phoneHref } from "./data";
import { Arrow } from "./icons";
import MapBox from "./MapBox";
import Pic from "./Pic";
import Words from "./Words";

/** Who we are, and every way to reach us. */
export default function About({ lang }: { lang: Lang }) {
  const s = site[lang];
  const c = s.contact;
  const ways = [
    { k: "WhatsApp", v: phoneDisplay, href: wa(lang), ev: "whatsapp:contact", ltr: true },
    { k: c.phone, v: phoneDisplay, href: phoneHref, ev: "phone:contact", ltr: true },
    { k: c.mail, v: mail, href: `mailto:${mail}`, ev: "email:contact" },
    { k: "Instagram", v: `@${instagram}`, href: `https://www.instagram.com/${instagram}`, ev: "instagram:contact", ltr: true },
  ];
  return (
    <section id="iletisim" className="sheet bg-mist">
      <div className="wrap grid gap-14 py-20 md:py-32 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 data-split aria-label={s.about.title} className="display m-0 text-[clamp(40px,5vw,74px)]">
            <Words text={s.about.title} />
          </h2>
          <p data-rise className="mb-0 mt-7 max-w-[560px] text-[17px] leading-relaxed text-mute">
            {s.about.text}
          </p>
          <figure className="m-0 mt-10">
            <div data-wipe className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-ink sm:aspect-[1/1]">
              <div data-drift className="absolute inset-0">
                <Pic name="depo" alt={s.about.photo} sizes="(min-width: 1024px) 610px, 100vw" className="h-full w-full object-cover" />
              </div>
            </div>
            <figcaption className="mt-3 text-[15px] text-mute">{s.about.photo}</figcaption>
          </figure>
        </div>
        <div className="flex flex-col">
          <h2 data-rise className="display m-0 text-[clamp(36px,4vw,58px)]">
            {c.title}
          </h2>
          <p data-rise className="mb-0 mt-3 text-[17px] text-mute">
            {c.text}
          </p>
          <div data-stagger className="mt-8 border-t border-ink">
            {ways.map((w) => (
              <a key={w.k} href={w.href} data-ev={w.ev} target={w.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group flex items-center justify-between gap-6 border-b border-line py-5">
                <span>
                  <span className="block text-[14px] text-mute">{w.k}</span>
                  <span className="mt-0.5 block text-[20px] font-semibold transition-colors group-hover:text-violet [overflow-wrap:anywhere]" dir={w.ltr ? "ltr" : undefined}>
                    {w.v}
                  </span>
                </span>
                <Arrow className="h-5 w-5 shrink-0 text-mute transition-transform duration-500 group-hover:translate-x-1 group-hover:text-violet rtl:-scale-x-100" />
              </a>
            ))}
            <div className="border-b border-line py-5">
              <p className="m-0 text-[14px] text-mute">{c.address}</p>
              <address className="m-0 mt-0.5 max-w-[460px] text-[17px] font-medium not-italic leading-relaxed">{c.addressText}</address>
              <p className="m-0 mt-1 text-[15px] text-mute">{c.shipping}</p>
            </div>
          </div>
          <div data-rise className="relative mt-8 min-h-[300px] flex-1 overflow-hidden rounded-[24px] bg-ink">
            <MapBox src={mapsEmbedUrl} open={c.map} note={c.mapNote} />
          </div>
          <a href={mapsOpenUrl} target="_blank" rel="noreferrer" data-ev="directions:contact" className="btn btn-ink mt-4 self-start">
            {c.directions}
            <Arrow className="arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}
