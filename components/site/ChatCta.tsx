import { wa, type Lang } from "@/components/i18n";
import { assistantText, site } from "@/components/text";
import AssistantGate from "./AssistantGate";
import { phoneDisplay, phoneHref } from "./data";
import { Arrow, WhatsApp } from "./icons";
import Words from "./Words";

export default function ChatCta({ lang }: { lang: Lang }) {
  const c = site[lang].chat;
  return (
    <section id="asistan" data-own-buttons className="brand-bg sheet overflow-hidden text-white">
      <div className="wrap relative grid grid-cols-[minmax(0,1fr)] items-center gap-14 py-20 md:py-32 lg:grid-cols-[repeat(2,minmax(0,1fr))]">
        <div className="min-w-0 text-center lg:text-start">
          <h2 data-split aria-label={c.title} className="display m-0 text-[clamp(36px,11vw,50px)] md:text-[clamp(48px,6.2vw,98px)]">
            <Words text={c.title} />
          </h2>
          <p data-rise className="mx-auto mb-0 mt-7 max-w-[480px] text-[18px] leading-relaxed text-white/85 lg:mx-0">
            {c.text}
          </p>
          <div data-rise className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href={wa(lang)} data-ev="whatsapp:assistant" className="btn btn-white !min-h-[58px] !px-7 !text-[16px]">
              <WhatsApp />
              {c.write}
              <Arrow className="arrow" />
            </a>
            <a href={phoneHref} data-ev="phone:assistant" className="btn btn-ghost !min-h-[58px]" dir="ltr">
              {phoneDisplay}
            </a>
          </div>
        </div>
        <AssistantGate lang={lang} t={assistantText[lang]} />
      </div>
    </section>
  );
}
