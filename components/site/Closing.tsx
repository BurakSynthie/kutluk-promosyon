"use client";

import { useState } from "react";
import { dict, languages, wa, type Lang } from "@/components/i18n";
import { instagram, mail, mapsEmbedUrl, mapsOpenUrl, phoneDisplay, ui } from "./ui";
import { scrollToId } from "./motion";
import { sectionIds } from "./Header";
import { guides, guidesIndex, indexPath, pagePath, sectors, sectorsIndex } from "@/components/content";
import { Arrow, Instagram, Mail, Phone, Pin, Plus, WhatsApp } from "./icons";
import Flag from "./Flag";
import Logo from "./Logo";

export function Faq({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="sorular" className="bg-white">
      <div className="wrap grid gap-12 py-20 md:py-32 lg:grid-cols-[.8fr_1.2fr]">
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
      <div className="wrap grid gap-16 py-20 md:py-32 lg:grid-cols-2">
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

export function Footer({ lang, paths }: { lang: Lang; paths?: Partial<Record<Lang, string>> }) {
  const t = dict[lang];
  const u = ui[lang];
  const sec = (id: string) => (paths ? `/${lang}#${id}` : `#${id}`);
  const go = (id: string) => (e: React.MouseEvent) => {
    if (!document.getElementById(id)) return;
    e.preventDefault();
    scrollToId(id);
  };
  const socials = [
    { label: "Instagram", href: `https://www.instagram.com/${instagram}`, Icon: Instagram, ext: true },
    { label: "WhatsApp", href: wa(lang), Icon: WhatsApp, ext: true },
    { label: t.contactPhone, href: "tel:+905317234801", Icon: Phone, ext: false },
    { label: t.contactEmail, href: `mailto:${mail}`, Icon: Mail, ext: false },
    { label: t.directionsButton, href: mapsOpenUrl, Icon: Pin, ext: true },
  ];
  const words = Array.from({ length: 4 });

  return (
    <footer className="brand-bg relative overflow-hidden text-white">
      {/* closing call to action */}
      <div className="wrap pt-24 text-center md:pt-36">
        <h2 data-split className="display mx-auto max-w-[1100px] text-[clamp(48px,8vw,136px)]">{t.footerTitle}</h2>
        <p data-rise className="mx-auto mt-8 max-w-[520px] text-[17px] leading-relaxed text-white/80">{t.footerText}</p>
        <div data-rise className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={wa(lang)} className="btn btn-white !min-h-[58px] !px-7">
            <WhatsApp />
            {t.footerQuote}
          </a>
          <a href={mapsOpenUrl} target="_blank" rel="noreferrer" className="btn btn-ghost !min-h-[58px] !px-7 !shadow-[inset_0_0_0_1px_rgba(255,255,255,.45)] hover:!text-violet">
            {t.footerDirections}
            <Arrow className="arrow" />
          </a>
        </div>
      </div>

      {/* link panel on ink */}
      <div className="wrap mt-16 md:mt-24">
        <div data-rise className="grid grid-cols-2 gap-x-6 gap-y-10 bg-ink p-6 text-[15px] md:p-12 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <a href={sec("home")} onClick={go("home")} className="inline-flex items-center gap-3" aria-label="Kutluk Promosyon">
              <Logo size="lg" />
            </a>
            <p className="mt-6 max-w-[340px] leading-relaxed text-mute-dark">{t.footerAbout}</p>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Sosyal medya ve iletişim">
              {socials.map(({ label, href, Icon, ext }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={ext ? "_blank" : undefined}
                    rel={ext ? "noreferrer" : undefined}
                    aria-label={label}
                    title={label}
                    className="group relative flex h-12 w-12 items-center justify-center overflow-hidden border border-ink-line text-white transition-colors duration-500 hover:border-violet"
                  >
                    <span className="absolute inset-0 translate-y-full bg-violet transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" aria-hidden="true" />
                    <Icon className="relative h-5 w-5 transition-transform duration-500 group-hover:scale-110" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label={t.footerMenu}>
            <p className="label mb-5 text-[11px] text-violet-hi">{t.footerMenu}</p>
            <ul className="space-y-2.5">
              {t.nav.map((n: string, i: number) => (
                <li key={n}>
                  <a href={sec(sectionIds[i])} onClick={go(sectionIds[i])} className="ulink text-white/80 hover:text-white">
                    {n}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="label mb-5 text-[11px] text-violet-hi">{t.footerProducts}</p>
            <ul className="space-y-2.5">
              {t.footerProductLinks.map((n: string, i: number) => (
                <li key={n}>
                  <a href={sec(i < 2 ? "urunler" : "esanslar")} onClick={go(i < 2 ? "urunler" : "esanslar")} className="ulink text-white/80 hover:text-white">
                    {n}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 lg:col-span-1">
            <p className="label mb-5 text-[11px] text-violet-hi">{t.footerContact}</p>
            <ul className="space-y-4">
              <li>
                <a href="tel:+905317234801" className="flex items-start gap-3 text-white/80 hover:text-white">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-violet-hi" />
                  {phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${mail}`} className="flex items-start gap-3 break-all text-white/80 hover:text-white">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-violet-hi" />
                  {mail}
                </a>
              </li>
              <li>
                <a href={mapsOpenUrl} target="_blank" rel="noreferrer" className="flex items-start gap-3 text-white/80 hover:text-white">
                  <Pin className="mt-0.5 h-4 w-4 shrink-0 text-violet-hi" />
                  <span>{t.addressText}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* industry pages and guides */}
        <div className="mt-12 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-2">
          {(["sector", "guide"] as const).map((kind) => (
            <div key={kind}>
              <a href={indexPath(lang, kind)} className="label text-[11px] text-violet-hi hover:text-white">
                {(kind === "sector" ? sectorsIndex : guidesIndex)[lang].title} <span className="inline-block rtl:-scale-x-100">→</span>
              </a>
              <ul className="mt-4 flex flex-wrap gap-2">
                {(kind === "sector" ? sectors : guides).map((pg) => (
                  <li key={pg.id}>
                    <a href={pagePath(lang, pg)} className="block rounded-full border border-white/15 px-3.5 py-1.5 text-[13px] text-white/75 transition-colors hover:border-white/50 hover:text-white">
                      {kind === "sector" ? pg.t[lang].kicker : pg.t[lang].title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* KUTLUK PROMOSYON, one after another, in black */}
      <div className="mt-14 overflow-hidden bg-gradient-to-r from-[#0028ed] via-[#3c09ff] to-[#5a1dff] py-5 md:mt-24" aria-hidden="true" dir="ltr">
        <div data-marquee className="flex w-max">
          {[...words, ...words].map((_, i) => (
            <span key={i} className="brand-word flex shrink-0 items-center gap-[4vw] pe-[4vw] text-[clamp(56px,10vw,170px)] text-ink">
              Kutluk Promosyon
              <svg viewBox="0 0 40 40" className="h-[0.55em] w-[0.55em] shrink-0">
                <path d="M20 2.5 35.2 11.25v17.5L20 37.5 4.8 28.75v-17.5Z" fill="none" stroke="currentColor" strokeWidth="4" />
                <path d="M14.5 11.5h4.6v6.6l6.1-6.6h5.6l-7.2 7.6 7.6 9.4h-5.8l-5-6.5-1.3 1.4v5.1h-4.6Z" fill="currentColor" />
              </svg>
            </span>
          ))}
        </div>
      </div>

      <div className="bg-ink">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-6 pb-28 text-[13px] text-white/55 md:pb-6">
          <p className="m-0">© {new Date().getFullYear()} Kutluk Promosyon. {t.footerRights}</p>
          <nav aria-label={u.language} className="flex flex-wrap items-center gap-1">
            {languages.map((l) => (
              <a key={l.code} href={paths?.[l.code] ?? `/${l.code}`} hrefLang={l.code} aria-current={lang === l.code ? "true" : undefined} className={`label flex h-11 items-center gap-2 px-2.5 text-[11px] ${lang === l.code ? "text-white" : "hover:text-white"}`}>
                <Flag lang={l.code as Lang} />
                {l.code}
              </a>
            ))}
          </nav>
          <button type="button" onClick={() => scrollToId("home")} className="label flex h-11 items-center gap-2 hover:text-white">
            {u.backTop}
            <Arrow className="-rotate-90" />
          </button>
        </div>
      </div>
    </footer>
  );
}
