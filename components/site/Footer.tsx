import { languages, wa, type Lang } from "@/components/i18n";
import { guidesIndex, indexPath, legalPath, pagePath, pagesOf, sectorsIndex, textOf } from "@/components/content";
import { calcText, site } from "@/components/text";
import { company, instagram, mail, mapsOpenUrl, phoneDisplay, phoneHref } from "./data";
import Flag from "./Flag";
import { Arrow, HEX_PATH, Instagram, K_PATH, Mail, Phone, Pin, WhatsApp } from "./icons";
import Logo from "./Logo";

export default function Footer({ lang, paths }: { lang: Lang; paths?: Partial<Record<Lang, string>> }) {
  const s = site[lang];
  const n = s.nav;
  const c = s.contact;
  const f = s.footer;
  const at = (id: string) => (paths ? `/${lang}#${id}` : `#${id}`);
  const offers = pagesOf(lang, "offer");
  const products = [
    ...(offers.length > 4 ? [] : [[calcText[lang].tek, at("fiyatlar")], [calcText[lang].sel, at("fiyatlar")]]),
    ...offers.map((p) => [textOf(p, lang).kicker, pagePath(lang, p)]),
  ];
  const pages = [
    [n.home, paths ? `/${lang}` : "#home"],
    [n.prices, at("fiyatlar")],
    [n.production, at("uretim")],
    [n.sectors, indexPath(lang, "sector")],
    [n.blog, indexPath(lang, "guide")],
    [n.questions, at("sorular")],
    [n.contact, at("iletisim")],
  ];
  const social = [
    { label: "Instagram", href: `https://www.instagram.com/${instagram}`, Icon: Instagram, ext: true },
    { label: "WhatsApp", href: wa(lang), Icon: WhatsApp, ext: true },
    { label: c.phone, href: phoneHref, Icon: Phone },
    { label: c.mail, href: `mailto:${mail}`, Icon: Mail },
    { label: c.directions, href: mapsOpenUrl, Icon: Pin, ext: true },
  ];
  const head = "mb-4 text-[15px] font-semibold text-violet-hi";
  const link = "ulink text-white/80 hover:text-white";

  return (
    <footer className="brand-bg sheet overflow-hidden text-white">
      <div className="wrap pt-20 md:pt-28">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 rounded-[24px] bg-ink p-6 text-[15px] md:rounded-[32px] md:p-12 lg:grid-cols-[1.5fr_1.1fr_.9fr_1.3fr] lg:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <a href={paths ? `/${lang}` : "#home"} className="inline-flex" aria-label="Kutluk Promosyon">
              <Logo size="lg" />
            </a>
            <p className="mb-0 mt-6 max-w-[340px] leading-relaxed text-mute-dark">{f.about}</p>
            <ul className="m-0 mt-7 flex list-none flex-wrap gap-2 p-0">
              {social.map(({ label, href, Icon, ext }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={ext ? "_blank" : undefined}
                    rel={ext ? "noreferrer" : undefined}
                    aria-label={label}
                    data-ev={label === "WhatsApp" ? "whatsapp:footer" : undefined}
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-ink-line text-white transition-colors duration-300 hover:border-violet hover:bg-violet"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label={f.products}>
            <p className={head}>{f.products}</p>
            <ul className="m-0 list-none space-y-2.5 p-0">
              {products.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className={link}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={f.pages}>
            <p className={head}>{f.pages}</p>
            <ul className="m-0 list-none space-y-2.5 p-0">
              {pages.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className={link}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="col-span-2 lg:col-span-1">
            <p className={head}>{f.contact}</p>
            <ul className="m-0 list-none space-y-4 p-0">
              <li>
                <a href={phoneHref} className="flex items-start gap-3 text-white/80 hover:text-white">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-violet-hi" />
                  <bdi dir="ltr">{phoneDisplay}</bdi>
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
                  <span>{c.addressText}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* industry pages and articles */}
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {(["sector", "guide"] as const).map((kind) => (
            <div key={kind}>
              <a href={indexPath(lang, kind)} className="text-[15px] font-semibold text-white/90 hover:text-white">
                {(kind === "sector" ? sectorsIndex : guidesIndex)[lang].title}
              </a>
              <ul className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0">
                {pagesOf(lang, kind).map((p) => (
                  <li key={p.id}>
                    <a href={pagePath(lang, p)} className="block rounded-xl border border-white/20 px-3.5 py-2 text-[14px] text-white/80 transition-colors hover:border-white/60 hover:text-white">
                      {kind === "sector" ? textOf(p, lang).kicker : textOf(p, lang).title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* KUTLUK PROMOSYON, one after another, in black */}
      <div className="mt-14 overflow-hidden bg-gradient-to-r from-[#0028ed] via-[#3c09ff] to-[#5a1dff] py-5 md:mt-20" aria-hidden="true" dir="ltr">
        <div data-marquee className="flex w-max" style={{ "--band": "46s" } as React.CSSProperties}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span key={i} className="brand-word flex shrink-0 items-center gap-[4vw] pe-[4vw] text-[clamp(56px,10vw,170px)] text-ink">
              Kutluk Promosyon
              <svg viewBox="0 0 40 40" className="h-[0.55em] w-[0.55em] shrink-0">
                <path d={HEX_PATH} fill="none" stroke="currentColor" strokeWidth="4" />
                <path d={K_PATH} fill="currentColor" />
              </svg>
            </span>
          ))}
        </div>
      </div>

      <div className="bg-ink">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6 pb-28 text-[14px] text-white/65 md:pb-6">
          <p className="m-0">
            © {new Date().getFullYear()} {company}. {f.rights}
          </p>
          <nav aria-label={f.legal} className="flex flex-wrap items-center gap-x-5">
            <a href={legalPath(lang)} className="flex h-11 items-center hover:text-white">
              {f.privacy}
            </a>
            <button type="button" data-consent className="h-11 cursor-pointer hover:text-white">
              {f.cookies}
            </button>
          </nav>
          <nav aria-label={n.language} className="flex w-full items-center justify-between gap-1 sm:w-auto">
            {languages.map((l) => (
              <a key={l.code} href={paths?.[l.code] ?? `/${l.code}`} hrefLang={l.code} aria-label={l.label} aria-current={lang === l.code ? "true" : undefined} className={`flex h-11 items-center gap-2 font-medium uppercase sm:px-2.5 ${lang === l.code ? "text-white" : "hover:text-white"}`}>
                <Flag lang={l.code} />
                {l.code}
              </a>
            ))}
          </nav>
          <a href="#home" className="flex h-11 items-center gap-2 hover:text-white">
            {n.top}
            <Arrow className="-rotate-90" />
          </a>
        </div>
      </div>
    </footer>
  );
}
