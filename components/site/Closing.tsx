"use client";

import { useState } from "react";
import { dict, wa, type Lang } from "@/components/i18n";
import { instagram, mail, mapsEmbedUrl, mapsOpenUrl, phoneDisplay, ui } from "./ui";
import { scrollToId } from "./motion";
import { sectionIds } from "./Header";
import { Arrow, Plus, WhatsApp } from "./icons";

export function Faq({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="sorular" className="bg-white">
      <div className="wrap grid gap-12 py-28 md:py-40 lg:grid-cols-[.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p data-rise className="label mb-6 text-violet">{t.questionsEyebrow}</p>
          <h2 data-split className="display text-[clamp(44px,6vw,92px)]">{t.questionsTitle}</h2>
          <p data-rise className="mt-6 max-w-[380px] text-[17px] leading-relaxed text-mute">{t.questionsText}</p>
          <div data-rise className="mt-10 border-t border-line pt-6">
            <p className="font-medium">{t.missingQuestion}</p>
            <a href={wa(lang, "waQuestion")} className="btn btn-ink mt-5">
              <WhatsApp />
              {t.askQuestion}
            </a>
          </div>
        </div>
        <div data-stagger className="border-t border-ink">
          {t.questions.map(([q, a]: string[], i: number) => {
            const isOpen = open === i;
            return (
              <div key={q} className="acc border-b border-line" data-open={isOpen}>
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    id={`faq-q-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-start text-[18px] font-medium md:text-[20px]"
                  >
                    <span className="flex gap-5">
                      <span className="label mt-1.5 w-6 shrink-0 text-[11px] text-mute">{String(i + 1).padStart(2, "0")}</span>
                      {q}
                    </span>
                    <Plus className={`acc-icon shrink-0 ${isOpen ? "text-violet" : "text-ink"}`} />
                  </button>
                </h3>
                <div id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="acc-body">
                  <div>
                    <p className="m-0 max-w-[620px] pb-7 ps-11 text-[16px] leading-relaxed text-mute">{a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function About({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const u = ui[lang];
  const contacts = [
    { k: t.contactPhone, v: phoneDisplay, href: "tel:+905317234801" },
    { k: t.contactWhatsapp, v: phoneDisplay, href: wa(lang) },
    { k: t.contactEmail, v: mail, href: `mailto:${mail}` },
    { k: t.contactInstagram, v: `@${instagram}`, href: `https://www.instagram.com/${instagram}` },
  ];
  return (
    <section id="iletisim" className="bg-mist">
      <div className="wrap grid gap-16 py-28 md:py-40 lg:grid-cols-2">
        <div>
          <p data-rise className="label mb-6 text-violet">{t.aboutBadge}</p>
          <h2 data-split className="display text-[clamp(40px,5vw,76px)]">{t.aboutTitle}</h2>
          <p data-rise className="mt-8 max-w-[520px] text-[17px] leading-relaxed text-mute">{t.aboutText}</p>
          <div data-wipe className="relative mt-12 aspect-[4/5] overflow-hidden bg-ink sm:aspect-[4/3]">
            <video data-autoplay src="/videos/kartli-paket.mp4" poster="/img/poster-kartli-paket.webp" muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover" aria-label={u.reel[4][0]} />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-gradient-to-t from-black/80 to-transparent p-5 pt-16 text-white">
              <span className="label inline-flex items-center gap-2 text-[11px]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#ff4d4d] motion-reduce:animate-none" aria-hidden="true" />
                {u.liveFrom} · Zeytinburnu
              </span>
              <span className="label text-[11px] text-white/70">{u.reel[4][0]}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col">
          <h3 data-rise className="display text-[clamp(36px,4vw,60px)]">{t.contactTitle}</h3>
          <p data-rise className="mt-4 text-mute">{t.contactDescription}</p>
          <div data-stagger className="mt-10 border-t border-ink">
            {contacts.map((c) => (
              <a
                key={c.k}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center justify-between gap-6 border-b border-line py-5 transition-[padding] duration-500 hover:ps-3"
              >
                <span>
                  <span className="label block text-[11px] text-mute">{c.k}</span>
                  <span className="mt-1 block text-[19px] font-medium">{c.v}</span>
                </span>
                <Arrow className="text-mute transition-transform duration-500 group-hover:translate-x-1 group-hover:text-violet" />
              </a>
            ))}
            <div className="border-b border-line py-5">
              <p className="label m-0 text-[11px] text-mute">{u.address}</p>
              <p className="m-0 mt-1 max-w-[460px] text-[17px] leading-relaxed">{t.addressText}</p>
              <p className="mt-1 text-sm text-mute">{t.shippingText}</p>
            </div>
          </div>
          <div data-rise className="relative mt-8 min-h-[280px] flex-1 overflow-hidden bg-line grayscale">
            <iframe src={mapsEmbedUrl} title="Kutluk Promosyon — Google Maps" loading="lazy" className="absolute inset-0 h-full w-full border-0" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <a href={mapsOpenUrl} target="_blank" rel="noreferrer" className="btn btn-ink mt-4 self-start">
            {t.directionsButton}
            <Arrow className="arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const u = ui[lang];
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToId(id);
  };
  return (
    <footer className="bg-violet text-white">
      <div className="wrap pt-24 md:pt-36">
        <div className="text-center">
        <h2 data-split className="display mx-auto max-w-[1100px] text-[clamp(48px,8vw,136px)]">{t.footerTitle}</h2>
        <p data-rise className="mx-auto mt-8 max-w-[520px] text-[17px] leading-relaxed text-white/80">{t.footerText}</p>
        <div data-rise className="mt-10 flex flex-wrap justify-center gap-3">
          <a data-magnetic href={wa(lang)} className="btn btn-white">
            <WhatsApp />
            {t.footerQuote}
          </a>
          <a href={mapsOpenUrl} target="_blank" rel="noreferrer" className="btn btn-ghost !shadow-[inset_0_0_0_1px_rgba(255,255,255,.4)] hover:!text-violet">
            {t.footerDirections}
            <Arrow className="arrow" />
          </a>
        </div>
        </div>

        <div className="mt-24 grid gap-10 border-t border-white/25 pt-10 text-[15px] sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="max-w-[340px] leading-relaxed text-white/80">{t.footerAbout}</p>
          </div>
          <nav aria-label={t.footerMenu}>
            <p className="label mb-4 text-[11px] text-white/60">{t.footerMenu}</p>
            <ul className="space-y-2">
              {t.nav.map((n: string, i: number) => (
                <li key={n}>
                  <a href={`#${sectionIds[i]}`} onClick={go(sectionIds[i])} className="ulink">
                    {n}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="label mb-4 text-[11px] text-white/60">{t.footerProducts}</p>
            <ul className="space-y-2">
              {t.footerProductLinks.map((n: string, i: number) => (
                <li key={n}>
                  <a href={i < 2 ? "#urunler" : "#esanslar"} onClick={go(i < 2 ? "urunler" : "esanslar")} className="ulink">
                    {n}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label mb-4 text-[11px] text-white/60">{t.footerContact}</p>
            <ul className="space-y-2">
              <li><a href="tel:+905317234801" className="ulink">{phoneDisplay}</a></li>
              <li><a href={`mailto:${mail}`} className="ulink">{mail}</a></li>
              <li><a href={`https://www.instagram.com/${instagram}`} target="_blank" rel="noreferrer" className="ulink">@{instagram}</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div data-fillword className="relative mt-24 overflow-hidden" aria-hidden="true" dir="ltr">
        <p className="display m-0 select-none whitespace-nowrap text-center text-[24vw] leading-[.8] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,.35)]">
          Kutluk
        </p>
        <p data-fill className="display absolute inset-0 m-0 select-none whitespace-nowrap text-center text-[24vw] leading-[.8] text-white" style={{ clipPath: "inset(100% 0 0 0)" }}>
          Kutluk
        </p>
      </div>

      <div className="bg-ink">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 pb-24 pt-5 text-[13px] text-white/60 md:pb-5">
          <p>© {new Date().getFullYear()} Kutluk Promosyon. {t.footerRights}</p>
          <button type="button" onClick={() => scrollToId("home")} className="label flex h-11 items-center gap-2 hover:text-white">
            {u.backTop}
            <Arrow className="-rotate-90" />
          </button>
        </div>
      </div>
    </footer>
  );
}
