import type { ReactNode } from "react";
import { wa, type Lang } from "@/components/i18n";
import { legalPath } from "@/components/content";
import { consentText, site } from "@/components/text";
import Consent from "./Consent";
import Floating from "./Floating";
import Footer from "./Footer";
import Header from "./Header";
import Motion from "./Motion";

/** What every page has around its content. `paths`: the same page in the other languages; left out on the home page. */
export default function Shell({ lang, paths, children }: { lang: Lang; paths?: Partial<Record<Lang, string>>; children: ReactNode }) {
  const s = site[lang];
  return (
    <>
      <Header lang={lang} paths={paths} />
      <main id="icerik" tabIndex={-1} className="relative overflow-x-clip outline-none">
        {children}
      </main>
      <Footer lang={lang} paths={paths} />
      <Floating href={wa(lang)} label={s.chat.fab} top={s.nav.top} name="Kutluk Promosyon" text={s.chat.bubble} />
      <Consent t={consentText[lang]} privacy={legalPath(lang)} />
      <Motion />
    </>
  );
}
