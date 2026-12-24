"use client";

import type { Lang } from "@/components/i18n";
import type { ContentPage } from "@/components/content/types";
import { guides, guidesIndex, indexPath, pagePath, sectors, sectorsIndex } from "@/components/content";
import Header from "./Header";
import { Footer } from "./Closing";
import { BackToTop, ChatCta, WhatsAppFab } from "./Chat";
import { SmoothScroll, useSiteMotion } from "./motion";
import { WhatsApp } from "./icons";

const PHONE = "905317234801";

const U: Record<
  Lang,
  {
    home: string;
    read: (n: number) => string;
    toc: string;
    pickTitle: string;
    from: string;
    per: string;
    calc: string;
    studio: string;
    studioText: string;
    faq: string;
    moreSectors: string;
    moreGuides: string;
    all: string;
    ask: (title: string) => string;
    askBtn: string;
    tek: string;
    sel: string;
    tekText: string;
    selText: string;
    sectorsShort: string;
    guidesShort: string;
  }
> = {
  tr: {
    home: "Ana sayfa",
    read: (n) => `${n} dk okuma`,
    toc: "Bu yazıda",
    pickTitle: "Önerimiz",
    from: "1.000 adet",
    per: "başlayan fiyat",
    calc: "Fiyatını hesapla",
    studio: "Logonuzu yükleyin, kokunuzu görün",
    studioText: "Logonuzu farklı şekil ve renklerde anında görün.",
    faq: "Sık sorulan sorular",
    moreSectors: "Diğer sektörler",
    moreGuides: "Blog",
    all: "Tümünü gör",
    ask: (t) => `Merhaba, "${t}" sayfasını inceledim, bilgi almak istiyorum.`,
    askBtn: "WhatsApp'tan sor",
    tek: "Tek Kat",
    sel: "Selüloz",
    tekText: "Ekonomik, geniş dağıtım için ideal.",
    selText: "Kalın yapı, daha uzun kalıcılık, premium his.",
    sectorsShort: "Sektörler",
    guidesShort: "Blog",
  },
  en: {
    home: "Home",
    read: (n) => `${n} min read`,
    toc: "In this guide",
    pickTitle: "Our pick",
    from: "1,000 pcs",
    per: "starting price",
    calc: "Calculate your price",
    studio: "Upload your logo, see it",
    studioText: "See your logo in different shapes and colours instantly.",
    faq: "Frequently asked questions",
    moreSectors: "Other industries",
    moreGuides: "Blog",
    all: "See all",
    ask: (t) => `Hello, I read your page "${t}" and would like more information.`,
    askBtn: "Ask on WhatsApp",
    tek: "Single Layer",
    sel: "Cellulose",
    tekText: "Economical, ideal for wide distribution.",
    selText: "Thicker body, longer scent, premium feel.",
    sectorsShort: "Industries",
    guidesShort: "Blog",
  },
  de: {
    home: "Startseite",
    read: (n) => `${n} Min. Lesezeit`,
    toc: "In diesem Ratgeber",
    pickTitle: "Unsere Empfehlung",
    from: "1.000 Stück",
    per: "ab",
    calc: "Preis berechnen",
    studio: "Logo hochladen, Duft sehen",
    studioText: "Sehen Sie Ihr Logo sofort in verschiedenen Formen und Farben.",
    faq: "Häufige Fragen",
    moreSectors: "Weitere Branchen",
    moreGuides: "Blog",
    all: "Alle ansehen",
    ask: (t) => `Hallo, ich habe Ihre Seite „${t}“ gelesen und hätte gern mehr Informationen.`,
    askBtn: "Per WhatsApp fragen",
    tek: "Einlagig",
    sel: "Zellulose",
    tekText: "Wirtschaftlich, ideal für breite Verteilung.",
    selText: "Dickere Struktur, längerer Duft, hochwertig.",
    sectorsShort: "Branchen",
    guidesShort: "Blog",
  },
  fr: {
    home: "Accueil",
    read: (n) => `${n} min de lecture`,
    toc: "Dans ce guide",
    pickTitle: "Notre choix",
    from: "1 000 pièces",
    per: "à partir de",
    calc: "Calculer le prix",
    studio: "Importez votre logo",
    studioText: "Voyez votre logo en plusieurs formes et couleurs.",
    faq: "Questions fréquentes",
    moreSectors: "Autres secteurs",
    moreGuides: "Blog",
    all: "Tout voir",
    ask: (t) => `Bonjour, j'ai lu votre page « ${t} » et souhaite plus d'informations.`,
    askBtn: "Demander sur WhatsApp",
    tek: "Simple couche",
    sel: "Cellulose",
    tekText: "Économique, idéal pour une large distribution.",
    selText: "Plus épais, tenue plus longue, rendu premium.",
    sectorsShort: "Secteurs",
    guidesShort: "Blog",
  },
  ar: {
    home: "الرئيسية",
    read: (n) => `قراءة ${n} دقائق`,
    toc: "في هذا الدليل",
    pickTitle: "اختيارنا",
    from: "1000 قطعة",
    per: "يبدأ من",
    calc: "احسب السعر",
    studio: "ارفع شعارك وشاهده",
    studioText: "شاهد شعارك بأشكال وألوان مختلفة فوراً.",
    faq: "الأسئلة الشائعة",
    moreSectors: "قطاعات أخرى",
    moreGuides: "المدونة",
    all: "عرض الكل",
    ask: (t) => `مرحباً، قرأت صفحتكم «${t}» وأرغب في مزيد من المعلومات.`,
    askBtn: "اسأل عبر واتساب",
    tek: "طبقة واحدة",
    sel: "سليلوز",
    tekText: "اقتصادي ومثالي للتوزيع الواسع.",
    selText: "أسمك وثبات أطول وإحساس فاخر.",
    sectorsShort: "القطاعات",
    guidesShort: "المدونة",
  },
};

/** an arrow that turns around in right-to-left languages */
const Ar = () => <span className="inline-block rtl:-scale-x-100" aria-hidden="true">→</span>;

const PRICE = { tek: "2.500 TL", sel: "3.500 TL" };

function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-[3px] shrink-0 text-violet">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function Crumbs({ items }: { items: [string, string?][] }) {
  return (
    <nav aria-label="breadcrumb" className="label flex flex-wrap items-center gap-2 text-[11px] text-white/55">
      {items.map(([label, href], i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden="true">/</span>}
          {href ? (
            <a href={href} className="hover:text-white">
              {label}
            </a>
          ) : (
            <span className="text-white/85">{label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

function Card({ lang, p }: { lang: Lang; p: ContentPage }) {
  const x = p.t[lang];
  return (
    <a href={pagePath(lang, p)} className="group flex flex-col overflow-hidden rounded-[22px] border border-line bg-white transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(30,10,120,.35)]">
      <span className="relative block aspect-[16/10] overflow-hidden bg-mist">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.img} alt="" loading="lazy" className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${p.img.includes("-hero") ? "object-contain p-4" : "object-cover"}`} />
      </span>
      <span className="flex flex-1 flex-col p-5">
        <span className="label text-[10.5px] text-violet">{x.kicker}</span>
        <span className="mt-2 text-[18px] font-semibold leading-snug text-ink">{x.title}</span>
        <span className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-mute">{x.metaDesc}</span>
        <span className="mt-auto pt-4 text-[13px] font-semibold text-violet">
          <span className="inline-block transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">→</span>
        </span>
      </span>
    </a>
  );
}

export function ContentArticle({ lang, page, paths }: { lang: Lang; page: ContentPage; paths: Record<Lang, string> }) {
  useSiteMotion(lang);
  const u = U[lang];
  const x = page.t[lang];
  const isGuide = page.kind === "guide";
  const ask = `https://wa.me/${PHONE}?text=${encodeURIComponent(u.ask(x.title))}`;
  const related = (isGuide ? guides : sectors).filter((p) => p.id !== page.id);
  const other = isGuide ? sectors : guides;

  return (
    <main className="relative overflow-x-clip">
      <SmoothScroll />
      <Header lang={lang} paths={paths} />

      {/* hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="brand-bg pointer-events-none absolute inset-0 opacity-90" aria-hidden="true" />
        <div className="wrap relative grid items-center gap-10 pb-16 pt-[128px] md:pb-24 md:pt-[150px] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)]">
          <div>
            <Crumbs items={[[u.home, `/${lang}`], [isGuide ? u.guidesShort : u.sectorsShort, indexPath(lang, page.kind)], [x.kicker]]} />
            <p data-rise className="label mt-8 inline-flex items-center gap-3 text-[12px] text-violet-hi">
              <span className="h-px w-6 bg-current" aria-hidden="true" />
              {x.kicker}
              {isGuide && page.read ? <span className="text-white/50">· {u.read(page.read)}</span> : null}
            </p>
            <h1 data-split className="display mt-5 text-[clamp(38px,5.4vw,80px)]">
              {x.title}
            </h1>
            <p data-rise className="mt-6 max-w-[620px] text-[17px] leading-relaxed text-white/75 md:text-[18px]">
              {x.lead}
            </p>
            <div data-rise className="mt-9 flex flex-wrap gap-3">
              <a href={ask} target="_blank" rel="noopener" className="btn btn-white">
                <WhatsApp className="h-5 w-5" />
                {u.askBtn}
              </a>
              <a href={`/${lang}#onizleme`} className="btn btn-ghost">
                {u.studio} <Ar />
              </a>
            </div>
          </div>
          <div data-rise className="relative hidden lg:block">
            <div className="overflow-hidden rounded-[28px] shadow-[0_50px_100px_-40px_rgba(0,0,0,.7)] ring-1 ring-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={page.img} alt={x.title} className={`aspect-[4/5] w-full ${page.img.includes("-hero") ? "bg-mist object-contain p-8" : "object-cover"}`} />
            </div>
          </div>
        </div>
      </section>

      {/* body */}
      <section className="bg-white">
        <div className="wrap grid gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          <article className="max-w-[720px]">
            {x.blocks.map((b, i) => (
              <div key={i} id={`b${i + 1}`} className="scroll-mt-28 border-t border-line py-9 first:border-t-0 first:pt-0">
                <h2 className="text-[clamp(24px,2.4vw,32px)] font-semibold leading-tight tracking-tight text-ink">{b.h}</h2>
                {b.p.map((t, j) => (
                  <p key={j} className="mt-4 text-[17px] leading-[1.75] text-ink/75">
                    {t}
                  </p>
                ))}
                {b.list && (
                  <ul className="mt-5 grid gap-2.5">
                    {b.list.map((li) => (
                      <li key={li} className="flex gap-3 text-[16px] leading-relaxed text-ink/85">
                        <Check />
                        {li}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </article>

          <aside className="lg:sticky lg:top-[110px] lg:self-start">
            {isGuide ? (
              <div className="rounded-[22px] border border-line p-6">
                <p className="label text-[11px] text-mute">{u.toc}</p>
                <ol className="mt-4 grid gap-1">
                  {x.blocks.map((b, i) => (
                    <li key={i}>
                      <a href={`#b${i + 1}`} className="flex gap-3 rounded-lg px-2 py-1.5 text-[14px] leading-snug text-ink/80 hover:bg-mist hover:text-ink">
                        <span className="label text-[11px] text-violet">{String(i + 1).padStart(2, "0")}</span>
                        {b.h}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            ) : (
              page.pick && (
                <div className="rounded-[22px] bg-ink p-6 text-white">
                  <p className="label text-[11px] text-violet-hi">{u.pickTitle}</p>
                  <p className="mt-3 text-[24px] font-semibold">{u[page.pick]}</p>
                  <p className="mt-1 text-[14px] text-white/65">{page.pick === "tek" ? u.tekText : u.selText}</p>
                  <p className="mt-5 text-[13px] text-white/55">
                    {u.from} · {u.per}
                  </p>
                  <p className="brand-word mt-1 text-[34px]">{PRICE[page.pick]}</p>
                  <a href={`/${lang}#fiyatlar`} className="btn btn-white mt-5 w-full justify-center">
                    {u.calc} <Ar />
                  </a>
                </div>
              )
            )}
            <a href={`/${lang}#onizleme`} className="group mt-4 flex items-center gap-4 rounded-[22px] border border-line bg-mist p-5 transition-colors hover:border-violet">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0028ed] to-[#3c09ff] text-white">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 16V4 M6 10l6-6 6 6 M4 20h16" />
                </svg>
              </span>
              <span>
                <span className="block font-semibold text-ink">{u.studio}</span>
                <span className="block text-[13px] text-mute">{u.studioText}</span>
              </span>
            </a>
            <a href={ask} target="_blank" rel="noopener" className="mt-4 flex items-center justify-center gap-2 rounded-[22px] bg-[#25d366] px-5 py-4 font-semibold text-[#05210f] transition-transform hover:scale-[1.02]">
              <WhatsApp className="h-5 w-5" />
              {u.askBtn}
            </a>
          </aside>
        </div>
      </section>

      {/* faq */}
      <section className="bg-mist">
        <div className="wrap max-w-[900px] py-16 md:py-24">
          <h2 className="display text-center text-[clamp(34px,4.4vw,60px)]">{u.faq}</h2>
          <div className="mt-10 border-t border-ink/15">
            {x.faq.map(([q, a]) => (
              <details key={q} className="group border-b border-ink/15 py-1 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[18px] font-semibold text-ink">
                  {q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/20 transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="pb-6 text-[16px] leading-relaxed text-ink/70">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* related */}
      <section className="bg-white">
        <div className="wrap py-16 md:py-24">
          <div className="flex items-end justify-between gap-6">
            <h2 className="display text-[clamp(30px,3.6vw,52px)]">{isGuide ? u.moreGuides : u.moreSectors}</h2>
            <a href={indexPath(lang, page.kind)} className="ulink shrink-0 text-[14px] font-semibold text-violet">
              {u.all} <Ar />
            </a>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <Card key={p.id} lang={lang} p={p} />
            ))}
          </div>
          <div className="mt-14 flex items-end justify-between gap-6">
            <h3 className="text-[22px] font-semibold text-ink">{isGuide ? sectorsIndex[lang].title : guidesIndex[lang].title}</h3>
            <a href={indexPath(lang, isGuide ? "sector" : "guide")} className="ulink shrink-0 text-[14px] font-semibold text-violet">
              {u.all} <Ar />
            </a>
          </div>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {other.map((p) => (
              <li key={p.id}>
                <a href={pagePath(lang, p)} className="flex h-full items-center justify-between gap-3 rounded-xl border border-line px-4 py-3.5 text-[15px] text-ink hover:border-violet">
                  {p.t[lang].title}
                  <span className="text-violet"><Ar /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ChatCta lang={lang} />
      <Footer lang={lang} paths={paths} />
      <BackToTop lang={lang} />
      <WhatsAppFab lang={lang} />
    </main>
  );
}

export function ContentIndex({ lang, kind, paths }: { lang: Lang; kind: "sector" | "guide"; paths: Record<Lang, string> }) {
  useSiteMotion(lang);
  const u = U[lang];
  const idx = kind === "guide" ? guidesIndex[lang] : sectorsIndex[lang];
  const list = kind === "guide" ? guides : sectors;
  const other = kind === "guide" ? sectorsIndex[lang] : guidesIndex[lang];
  return (
    <main className="relative overflow-x-clip">
      <SmoothScroll />
      <Header lang={lang} paths={paths} />
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="brand-bg pointer-events-none absolute inset-0 opacity-90" aria-hidden="true" />
        <div className="wrap relative pb-16 pt-[128px] text-center md:pb-24 md:pt-[160px]">
          <div className="flex justify-center">
            <Crumbs items={[[u.home, `/${lang}`], [kind === "guide" ? u.guidesShort : u.sectorsShort]]} />
          </div>
          <h1 data-split className="display mx-auto mt-8 max-w-[1000px] text-[clamp(40px,6vw,92px)]">
            {idx.title}
          </h1>
          <p data-rise className="mx-auto mt-6 max-w-[640px] text-[17px] leading-relaxed text-white/75 md:text-[18px]">
            {idx.lead}
          </p>
        </div>
      </section>
      <section className="bg-mist">
        <div className="wrap py-16 md:py-24">
          <div data-cards className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <Card key={p.id} lang={lang} p={p} />
            ))}
          </div>
          <a href={indexPath(lang, kind === "guide" ? "sector" : "guide")} className="mx-auto mt-12 flex w-fit items-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3 text-[15px] font-semibold text-ink hover:border-violet">
            {other.title} <Ar />
          </a>
        </div>
      </section>
      <ChatCta lang={lang} />
      <Footer lang={lang} paths={paths} />
      <BackToTop lang={lang} />
      <WhatsAppFab lang={lang} />
    </main>
  );
}
