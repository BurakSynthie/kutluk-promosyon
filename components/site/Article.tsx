import type { ReactNode } from "react";
import type { Lang } from "@/components/i18n";
import { guidesIndex, indexPath, pageById, pagePath, pagesOf, sectorsIndex, textOf, type ContentPage, type Kind } from "@/components/content";
import { legal } from "@/components/content/legal";
import type { Block } from "@/components/content/types";
import { calcText, pagesText, site, studioText, workshopScents } from "@/components/text";
import ChatCta from "./ChatCta";
import Configurator from "./Configurator";
import { base, fill, money, waLink } from "./data";
import { QaList } from "./Faq";
import Head from "./Head";
import { Arrow, Check, Upload, WhatsApp } from "./icons";
import LogoStudio from "./LogoStudio";
import Pic from "./Pic";
import Reel from "./Reel";
import Scents from "./Scents";
import Words from "./Words";

/** product photos stand free on a plain ground; all others fill their frame */
const free = (name: string) => name.endsWith("-hero") || name.endsWith("-back");

function Crumbs({ items }: { items: [string, string?][] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="m-0 flex list-none flex-wrap items-center gap-x-2.5 p-0 text-[14px] text-white/70">
        {items.map(([label, href], i) => (
          <li key={label} className="flex items-center gap-2.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {href ? (
              <a href={href} className="ulink py-1.5 hover:text-white">
                {label}
              </a>
            ) : (
              <span aria-current="page">{label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Dark opening of an inner page. */
function Opening({ crumbs, title, lead, note, children, picture }: { crumbs: [string, string?][]; title: string; lead: string; note?: string; children?: ReactNode; picture?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="brand-bg pointer-events-none absolute inset-0 opacity-90 [mask-image:linear-gradient(170deg,#000_0%,rgba(0,0,0,.6)_40%,transparent_85%)]" aria-hidden="true" />
      <div className={`wrap relative pb-20 pt-[112px] md:pb-28 md:pt-[136px] ${picture ? "grid items-center gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]" : ""}`}>
        <div className="min-w-0">
          <Crumbs items={crumbs} />
          <h1 data-split="now" aria-label={title} className="display m-0 mt-7 text-[clamp(40px,5.4vw,84px)] [overflow-wrap:break-word]">
            <Words text={title} />
          </h1>
          <p data-now className="m-0 mt-6 max-w-[640px] text-[17px] leading-relaxed text-white/80 md:text-[19px]">
            {lead}
          </p>
          {note && <p className="m-0 mt-4 text-[15px] text-white/65">{note}</p>}
          {children}
        </div>
        {picture}
      </div>
    </section>
  );
}

/** `[words](page-id)` in a text becomes a link to that page, `[words](#section)` to a part of the home page */
function Rich({ lang, text }: { lang: Lang; text: string }) {
  return text.split(/(\[[^\]]+\]\([\w#-]+\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([\w#-]+)\)$/);
    if (!m) return part;
    const page = pageById(m[2]);
    const href = m[2].startsWith("#") ? `/${lang}${m[2]}` : page?.t[lang] && pagePath(lang, page);
    if (!href) return m[1];
    return (
      <a key={i} href={href} className="font-medium text-violet underline decoration-violet/35 underline-offset-4 transition-colors hover:decoration-violet">
        {m[1]}
      </a>
    );
  });
}

function Text({ b, i, lang }: { b: Block; i: number; lang: Lang }) {
  return (
    <section id={`b${i + 1}`} className="scroll-mt-28 [&+&]:mt-14">
      <h2 className="m-0 text-[clamp(25px,2.5vw,34px)] font-semibold leading-tight tracking-tight">{b.h}</h2>
      {b.p?.map((t) => (
        <p key={t} className="m-0 mt-4 text-[17px] leading-[1.75] text-ink/80">
          <Rich lang={lang} text={t} />
        </p>
      ))}
      {b.list && (
        <ul className="m-0 mt-5 grid list-none gap-3 p-0">
          {b.list.map((li) => (
            <li key={li} className="flex gap-3 text-[17px] leading-relaxed text-ink/85">
              <Check className="mt-1.5 shrink-0 text-violet" />
              <span className="min-w-0 [overflow-wrap:anywhere]">
                <Rich lang={lang} text={li} />
              </span>
            </li>
          ))}
        </ul>
      )}
      {b.table && (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full border-collapse text-[15px] sm:text-[16px]">
            <thead>
              <tr className="bg-mist">
                {b.table.head.map((h) => (
                  <th key={h} scope="col" className="px-2 py-3 text-start text-[14px] font-semibold first:ps-3.5 last:pe-3 sm:px-4 sm:py-3.5 sm:first:ps-5 sm:last:pe-5">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.table.rows.map((r) => (
                <tr key={r[0]} className="border-t border-line">
                  {r.map((c, k) =>
                    k ? (
                      <td key={k} className="px-2 py-3 tabular-nums text-ink/85 last:pe-3 sm:px-4 sm:py-3.5 sm:last:pe-5">
                        {c}
                      </td>
                    ) : (
                      <th key={k} scope="row" className="py-3 pe-2 ps-3.5 text-start font-medium sm:py-3.5 sm:pe-4 sm:ps-5">
                        {c}
                      </th>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {b.steps && (
        <ol className="m-0 mt-6 list-none border-s-2 border-violet/25 p-0">
          {b.steps.map(([name, what]) => (
            <li key={name} className="relative pb-6 ps-7 last:pb-0">
              <span className="absolute -start-[7px] top-2 h-3 w-3 rounded-full bg-violet" aria-hidden="true" />
              <span className="block text-[18px] font-semibold">{name}</span>
              <span className="mt-1 block text-[17px] leading-relaxed text-ink/80">
                <Rich lang={lang} text={what} />
              </span>
            </li>
          ))}
        </ol>
      )}
      {b.scents && <Scents lang={lang} />}
      {b.fig && (
        <figure className="m-0 mt-7">
          <div data-wipe className={`overflow-hidden rounded-[24px] ${free(b.fig.pic) ? "bg-mist" : ""}`}>
            <Pic name={b.fig.pic} alt={b.fig.alt} sizes="(min-width: 1024px) 720px, 100vw" className={free(b.fig.pic) ? "mx-auto h-[420px] w-auto py-6" : "max-h-[560px] h-auto w-full object-cover"} />
          </div>
          {b.fig.cap && <figcaption className="mt-3 text-[15px] text-mute">{b.fig.cap}</figcaption>}
        </figure>
      )}
    </section>
  );
}

function Card({ lang, p }: { lang: Lang; p: ContentPage }) {
  const x = textOf(p, lang);
  return (
    <a href={pagePath(lang, p)} className="group flex h-full flex-col">
      <span className="relative block aspect-[4/3] overflow-hidden rounded-[20px] bg-mist">
        <Pic name={p.img} alt="" sizes="(min-width: 1024px) 410px, (min-width: 640px) 50vw, 100vw" className={`h-full w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.04] ${free(p.img) ? "object-contain p-5" : "object-cover"}`} />
      </span>
      <span className="mt-4 flex items-start justify-between gap-4">
        <span className="text-[19px] font-semibold leading-snug transition-colors group-hover:text-violet">{x.title}</span>
        <Arrow className="mt-1 h-5 w-5 shrink-0 text-violet transition-transform duration-500 group-hover:translate-x-1 rtl:-scale-x-100" />
      </span>
      <span className="mt-1.5 line-clamp-2 text-[15px] leading-relaxed text-mute">{x.metaDesc}</span>
    </a>
  );
}

function More({ lang, title, href, all, pages }: { lang: Lang; title: string; href?: string; all?: string; pages: ContentPage[] }) {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <h2 className="display m-0 text-[clamp(32px,3.8vw,56px)]">{title}</h2>
        {href && (
          <a href={href} className="ulink py-1 font-semibold text-violet">
            {all}
          </a>
        )}
      </div>
      <div data-stagger className="-mx-5 mt-8 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 sm:overflow-visible sm:px-0 lg:grid-cols-3">
        {pages.map((p) => (
          <div key={p.id} className="w-[76vw] shrink-0 snap-start sm:w-auto">
            <Card lang={lang} p={p} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** the product this page suggests, with its price */
function Offer({ lang, id }: { lang: Lang; id: "tek" | "sel" }) {
  const c = calcText[lang];
  return (
    <div className="border-t border-ink-line py-4 first:border-t-0 first:pt-0 last:pb-0">
      <p className="m-0 flex items-baseline justify-between gap-4">
        <span className="text-[20px] font-semibold">{id === "tek" ? c.tek : c.sel}</span>
        <span className="display whitespace-nowrap text-[30px]">{money(lang, base[id][0])}</span>
      </p>
      <p className="m-0 mt-1.5 text-[15px] leading-relaxed text-white/75">{id === "tek" ? c.tekDesc : c.selDesc}</p>
    </div>
  );
}

export function ArticleView({ lang, page }: { lang: Lang; page: ContentPage }) {
  const s = site[lang];
  const u = pagesText[lang];
  const c = calcText[lang];
  const x = textOf(page, lang);
  const { kind } = page;
  const ask = waLink(fill(u.ask, { t: x.title }));
  const group: [string, string] | null = kind === "sector" ? [s.nav.sectors, indexPath(lang, "sector")] : kind === "guide" ? [s.nav.blog, indexPath(lang, "guide")] : null;
  const crumbs: [string, string?][] = [[s.nav.home, `/${lang}`], ...(group ? [group] : []), [x.kicker]];
  const same = pagesOf(lang, kind).filter((p) => p.id !== page.id);
  const other: Kind = kind === "sector" ? "guide" : "sector";
  const scents = pageById("scents");
  const picks: ("tek" | "sel")[] = page.pick ? [page.pick] : ["tek", "sel"];
  const calcHref = page.calc ? "#fiyatlar" : `/${lang}#fiyatlar`;

  return (
    <>
      <Opening
        crumbs={crumbs}
        title={x.title}
        lead={x.lead}
        note={kind === "guide" && page.read ? fill(u.read, { n: String(page.read) }) : undefined}
        picture={
          <div data-now className="relative overflow-hidden rounded-[20px] lg:rounded-[28px]">
            <Pic name={page.img} alt={x.title} eager="auto" sizes="(min-width: 1024px) 460px, 92vw" className={`aspect-[5/4] w-full lg:aspect-[4/5] ${free(page.img) ? "bg-white/[0.06] object-contain p-8" : "object-cover"}`} />
          </div>
        }
      >
        <div data-now className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-9">
          <a href={ask} data-ev={`whatsapp:${page.id}`} className="btn btn-white !min-h-[56px]">
            <WhatsApp />
            {u.askBtn}
          </a>
          <a href={calcHref} className="btn btn-ghost !min-h-[56px]">
            {u.calc}
            <Arrow className="arrow" />
          </a>
        </div>
      </Opening>

      <div className="sheet bg-white">
        <div className="wrap grid gap-14 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-20">
          <article className="min-w-0 max-w-[760px]">
            {x.blocks.map((b, i) => (
              <Text key={b.h} b={b} i={i} lang={lang} />
            ))}
          </article>

          <aside className="lg:sticky lg:top-[104px] lg:self-start">
            {kind === "guide" ? (
              <nav aria-label={u.toc} className="rounded-[20px] border border-line p-6">
                <p className="m-0 text-[17px] font-semibold">{u.toc}</p>
                <ul className="m-0 mt-3 grid list-none p-0">
                  {x.blocks.map((b, i) => (
                    <li key={b.h}>
                      <a href={`#b${i + 1}`} className="block py-2 text-[15px] leading-snug text-mute transition-colors hover:text-violet">
                        {b.h}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : (
              <div className="rounded-[20px] bg-ink p-6 text-white">
                {page.pick && kind === "sector" && <p className="m-0 mb-4 text-[15px] font-medium text-violet-hi">{u.pick}</p>}
                {picks.map((id) => (
                  <Offer key={id} lang={lang} id={id} />
                ))}
                <p className="m-0 mt-4 text-[14px] text-white/65">{u.from}</p>
                <a href={calcHref} className="btn btn-violet mt-5 w-full">
                  {u.calc}
                  <Arrow className="arrow" />
                </a>
              </div>
            )}
            <a href={page.studio ? "#onizleme" : `/${lang}#onizleme`} className="group mt-4 flex items-center gap-4 rounded-[20px] bg-mist p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet text-white transition-transform duration-500 group-hover:-translate-y-1">
                <Upload />
              </span>
              <span>
                <span className="block font-semibold">{u.studio}</span>
                <span className="mt-0.5 block text-[15px] leading-snug text-mute">{u.studioText}</span>
              </span>
            </a>
            <a href={ask} data-ev={`whatsapp:${page.id}`} className="btn btn-wa mt-4 w-full !min-h-[58px]">
              <WhatsApp />
              {u.askBtn}
            </a>
          </aside>
        </div>
      </div>

      {page.studio && (
        <section id="onizleme" data-own-buttons className="sheet bg-mist">
          <div className="wrap py-20 md:py-28 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14">
            <Head align="start" stack title={studioText[lang].title} text={studioText[lang].text} className="mb-6 lg:mb-9" />
            <LogoStudio lang={lang} t={studioText[lang]} prices={calcHref} />
          </div>
        </section>
      )}

      {page.film && <Reel lang={lang} />}

      {page.calc && (
        <section id="fiyatlar" data-own-buttons className="sheet bg-ink text-white">
          <div className="wrap py-20 md:py-32">
            <Head align="start" dark title={c.title} text={c.text} className="mb-10 md:mb-16" />
            <Configurator lang={lang} t={c} workshop={lang === "tr" ? undefined : workshopScents} scentsHref={scents && scents.id !== page.id && scents.t[lang] ? pagePath(lang, scents) : undefined} start={{ sel: page.pick === "sel" }} />
          </div>
        </section>
      )}

      {x.faq.length > 0 && (
        <section className="sheet bg-mist">
          <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-[.8fr_1.2fr] lg:gap-14">
            <h2 data-split aria-label={u.faq} className="display m-0 text-[clamp(40px,5vw,76px)] lg:sticky lg:top-28 lg:self-start">
              <Words text={u.faq} />
            </h2>
            <QaList items={x.faq} name="page-faq" />
          </div>
        </section>
      )}

      <section className="sheet bg-white">
        <div className="wrap grid gap-20 py-20 md:py-28">
          <More lang={lang} title={kind === "offer" ? u.moreOffers : kind === "sector" ? u.moreSectors : u.moreGuides} href={group?.[1]} all={s.nav.all} pages={same.slice(0, 6)} />
          <More lang={lang} title={other === "sector" ? s.nav.sectors : u.moreGuides} href={indexPath(lang, other)} all={s.nav.all} pages={pagesOf(lang, other).slice(0, 3)} />
        </div>
      </section>

      <ChatCta lang={lang} />
    </>
  );
}

export function IndexView({ lang, kind }: { lang: Lang; kind: "sector" | "guide" }) {
  const s = site[lang];
  const u = pagesText[lang];
  const idx = (kind === "guide" ? guidesIndex : sectorsIndex)[lang];
  const other = kind === "guide" ? "sector" : "guide";
  return (
    <>
      <Opening crumbs={[[s.nav.home, `/${lang}`], [kind === "guide" ? s.nav.blog : s.nav.sectors]]} title={idx.title} lead={idx.lead} />
      <section className="sheet bg-white">
        <div className="wrap py-16 md:py-24">
          <div data-stagger className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {pagesOf(lang, kind).map((p) => (
              <Card key={p.id} lang={lang} p={p} />
            ))}
          </div>
        </div>
      </section>
      <section className="sheet bg-mist">
        <div className="wrap py-20 md:py-28">
          <More lang={lang} title={other === "sector" ? s.nav.sectors : u.moreGuides} href={indexPath(lang, other)} all={s.nav.all} pages={pagesOf(lang, other).slice(0, 3)} />
        </div>
      </section>
      <ChatCta lang={lang} />
    </>
  );
}

export function LegalView({ lang }: { lang: Lang }) {
  const l = legal[lang];
  return (
    <>
      <Opening crumbs={[[site[lang].nav.home, `/${lang}`], [site[lang].footer.privacy]]} title={l.title} lead={l.lead} note={l.updatedText} />
      <div className="sheet bg-white">
        <article className="wrap py-16 md:py-24">
          <div className="max-w-[760px]">
            {l.blocks.map((b, i) => (
              <Text key={b.h} b={b} i={i} lang={lang} />
            ))}
          </div>
        </article>
      </div>
    </>
  );
}
