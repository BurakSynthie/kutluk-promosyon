import type { CSSProperties } from "react";
import { languages, wa, type Lang } from "@/components/i18n";
import { site } from "@/components/text";
import Flag from "./Flag";
import HeaderLogic from "./HeaderLogic";
import { Arrow, Chevron, WhatsApp } from "./icons";
import Logo from "./Logo";
import { navFor } from "./nav";

/** The bar on top and the full-screen menu. Plain markup; HeaderLogic opens, hides and closes things. */
export default function Header({ lang, paths }: { lang: Lang; paths?: Partial<Record<Lang, string>> }) {
  const s = site[lang];
  const n = s.nav;
  const nav = navFor(lang, !!paths);
  const home = paths ? `/${lang}` : "#home";
  const to = (l: Lang) => paths?.[l] ?? `/${l}`;
  return (
    <>
      <a href="#icerik" className="fixed start-4 top-2 z-[60] -translate-y-20 rounded-lg bg-white px-4 py-3 font-semibold text-ink focus:translate-y-0">
        {n.skip}
      </a>
      <header id="bar" className="bar fixed inset-x-0 top-0 z-50 text-white">
        <div className="bar-in wrap flex h-[84px] items-center justify-between gap-6 border-b border-white/10 transition-colors duration-500">
          <a href={home} className="flex shrink-0 items-center gap-3" aria-label="Kutluk Promosyon">
            <Logo />
          </a>

          <nav className="hidden items-center gap-1 whitespace-nowrap text-[15px] font-medium xl:flex" aria-label={n.menu}>
            {nav.map((e) => (
              <div key={e.id} className="drop-host relative">
                <a href={e.href} className="flex h-11 items-center gap-1.5 rounded-lg px-3 text-white/85 transition-colors hover:text-white">
                  {e.label}
                  {e.items && <Chevron className="transition-transform duration-300" />}
                </a>
                {e.items && (
                  <div className="drop absolute start-0 top-full w-[340px] pt-3">
                    <ul className="m-0 list-none rounded-2xl border border-ink-line bg-ink p-2 whitespace-normal shadow-[0_30px_60px_-20px_rgba(0,0,0,.7)]">
                      {e.items.map((x) => (
                        <li key={x.href + x.label}>
                          <a href={x.href} className="flex items-center gap-3 rounded-xl p-2 text-white/85 transition-colors hover:bg-white/10 hover:text-white">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            {x.img && <img src={x.img} alt="" width={88} height={88} loading="lazy" className="h-11 w-11 shrink-0 rounded-lg bg-white/5 object-cover" />}
                            <span className="leading-snug">{x.label}</span>
                          </a>
                        </li>
                      ))}
                      {e.all && (
                        <li>
                          <a href={e.href} className="mt-1 block rounded-xl bg-white/5 px-3 py-2.5 text-center text-white transition-colors hover:bg-violet">
                            {e.all}
                          </a>
                        </li>
                      )}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="lang relative" id="lang">
              <button type="button" aria-expanded="false" aria-controls="lang-list" aria-label={`${lang.toUpperCase()}, ${n.language}`} className="flex h-11 items-center gap-2 rounded-full border border-white/15 px-3 text-[14px] font-medium text-white/85 transition-colors hover:text-white sm:border-transparent">
                <Flag lang={lang} />
                {lang.toUpperCase()}
                <Chevron className="transition-transform duration-300" />
              </button>
              <ul id="lang-list" className="lang-list absolute end-0 top-full m-0 mt-1 min-w-[170px] list-none rounded-2xl border border-ink-line bg-ink p-2">
                {languages.map((l) => (
                  <li key={l.code}>
                    <a
                      href={to(l.code)}
                      hrefLang={l.code}
                      lang={l.code}
                      data-lang-link
                      aria-current={lang === l.code ? "true" : undefined}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] hover:bg-white/10 ${lang === l.code ? "text-violet-hi" : "text-white/85"}`}
                    >
                      <Flag lang={l.code} />
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <a href={wa(lang)} data-ev="whatsapp:header" className="btn btn-white !hidden !min-h-11 !px-5 !text-sm md:!inline-flex">
              {s.cta}
              <Arrow className="arrow" />
            </a>

            <button type="button" id="burger" aria-expanded="false" aria-controls="site-menu" aria-label={n.menu} className="flex h-11 items-center gap-3 ps-3 xl:hidden">
              <span className="text-[14px] font-medium max-[439px]:hidden">
                <span className="if-shut">{n.menu}</span>
                <span className="if-open">{n.close}</span>
              </span>
              <span className="burger relative block h-[13px] w-6" aria-hidden="true">
                <span className="absolute inset-x-0 top-0 h-[2px] rounded bg-white" />
                <span className="absolute inset-x-0 bottom-0 h-[2px] rounded bg-white" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div id="site-menu" className="menu fixed inset-0 z-40 flex flex-col bg-ink pt-[84px] text-white" inert>
        <nav data-lenis-prevent className="wrap min-h-0 flex-1 overflow-y-auto overscroll-contain py-6" aria-label={n.menu}>
          {nav.map((e, i) => (
            <div key={e.id} className="border-b border-white/10 py-1" style={{ "--i": i } as CSSProperties}>
              {e.items ? (
                <details className="qa group" name="menu">
                  <summary className="overflow-hidden">
                    <span data-mi className="flex items-center justify-between gap-4">
                      <span className="display text-[clamp(30px,min(9.5vw,5.6svh),56px)] leading-[1.25]">{e.label}</span>
                      <Chevron big className="shrink-0 transition-transform duration-300 group-open:rotate-180" />
                    </span>
                  </summary>
                  <ul className="m-0 grid list-none gap-x-6 gap-y-0.5 p-0 pb-4 pt-1 sm:grid-cols-2">
                    {e.items.map((x) => (
                      <li key={x.href + x.label}>
                        <a href={x.href} className="flex items-center gap-3 rounded-xl py-2 text-[16px] text-white/85">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          {x.img && <img src={x.img} alt="" width={88} height={88} loading="lazy" className="h-11 w-11 shrink-0 rounded-lg bg-white/5 object-cover" />}
                          {x.label}
                        </a>
                      </li>
                    ))}
                    {e.all && (
                      <li>
                        <a href={e.href} className="flex h-[60px] items-center font-semibold text-violet-hi">
                          {e.all}
                        </a>
                      </li>
                    )}
                  </ul>
                </details>
              ) : (
                <a href={e.href} className="block overflow-hidden">
                  <span data-mi className="display block text-[clamp(30px,min(9.5vw,5.6svh),56px)] leading-[1.25]">
                    {e.label}
                  </span>
                </a>
              )}
            </div>
          ))}
        </nav>
        <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-ink-line pb-[max(20px,env(safe-area-inset-bottom))] pt-4">
          <div className="flex w-full justify-between gap-1 sm:w-auto">
            {languages.map((l) => (
              <a key={l.code} href={to(l.code)} hrefLang={l.code} data-lang-link aria-label={l.label} aria-current={lang === l.code ? "true" : undefined} className={`flex h-11 items-center gap-2 text-[14px] font-medium uppercase sm:px-3 ${lang === l.code ? "text-violet-hi" : "text-white/70"}`}>
                <Flag lang={l.code} />
                {l.code}
              </a>
            ))}
          </div>
          <a href={wa(lang)} data-ev="whatsapp:menu" className="btn btn-wa w-full sm:w-auto">
            <WhatsApp />
            {s.ctaWa}
          </a>
        </div>
      </div>
      <HeaderLogic />
    </>
  );
}
