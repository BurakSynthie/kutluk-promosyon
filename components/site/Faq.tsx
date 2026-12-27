import { wa, type Lang } from "@/components/i18n";
import { site } from "@/components/text";
import { Plus, WhatsApp } from "./icons";
import Words from "./Words";

/** Questions and answers. Native disclosure elements: every answer is in the page, open or not, with or without scripts. */
export function QaList({ items, name }: { items: [string, string][]; name: string }) {
  return (
    <div className="border-t border-ink">
      {items.map(([q, a], i) => (
        <details key={q} name={name} open={i === 0} className="qa border-b border-line">
          <summary className="flex items-center justify-between gap-6 py-5 text-[18px] font-semibold leading-snug md:py-6 md:text-[20px]">
            {q}
            <Plus className="qa-icon shrink-0" />
          </summary>
          <p className="m-0 max-w-[640px] pb-6 pe-10 text-[17px] leading-relaxed text-mute">{a}</p>
        </details>
      ))}
    </div>
  );
}

export default function Faq({ lang }: { lang: Lang }) {
  const f = site[lang].faq;
  return (
    <section id="sorular" className="sheet bg-white">
      <div className="wrap grid gap-10 py-20 md:py-32 lg:grid-cols-[.8fr_1.2fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 data-split aria-label={f.title} className="display m-0 text-[clamp(44px,6vw,88px)]">
            <Words text={f.title} />
          </h2>
          <p data-rise className="mb-0 mt-5 max-w-[380px] text-[17px] leading-relaxed text-mute">
            {f.text}
          </p>
          <div data-rise className="mt-8">
            <p className="m-0 font-semibold">{f.missing}</p>
            <a href={wa(lang, "waQuestion")} data-ev="whatsapp:faq" className="btn btn-ink mt-4">
              <WhatsApp />
              {f.ask}
            </a>
          </div>
        </div>
        <QaList items={f.items} name="faq" />
      </div>
    </section>
  );
}
