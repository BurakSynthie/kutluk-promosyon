"use client";

import { useEffect, useRef, useState } from "react";
import type { ConsentText } from "@/components/text";
import { idle } from "./ticker";
import { track } from "./track";

const GA = "G-158R5V3N52";
const KEY = "kp-cookies";

const saved = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

/** Google Analytics is fetched only after the visitor has agreed. */
function startAnalytics() {
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };
  if (w.gtag) return;
  w.dataLayer = [];
  w.gtag = function () {
    // Google's library reads the arguments object itself, not an array
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
  w.gtag("js", new Date());
  w.gtag("config", GA);
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA}`;
  document.head.append(s);
}

/** Withdrawing: the measurement stops at once and its cookies are removed. */
function stopAnalytics() {
  (window as unknown as Record<string, boolean>)[`ga-disable-${GA}`] = true;
  document.cookie.split("; ").forEach((c) => {
    const name = c.split("=")[0];
    if (!name.startsWith("_ga")) return;
    for (const d of ["", `; domain=${location.hostname}`, `; domain=.${location.hostname}`]) document.cookie = `${name}=; max-age=0; path=/${d}`;
  });
}

/**
 * The cookie question and the counting of clicks.
 * Any link with data-ev="whatsapp:hero" is reported as whatsapp_click with place "hero"; phone and mail links count too.
 */
export default function Consent({ t, privacy }: { t: ConsentText; privacy: string }) {
  const [ask, setAsk] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const was = saved();
    if (was === "yes") idle(3000).then(startAnalytics);
    // asked once the visitor has seen the first screen and moves on
    let later = 0;
    const show = () => {
      clearTimeout(later);
      window.removeEventListener("scroll", onScroll);
      setAsk(true);
    };
    const onScroll = () => window.scrollY > window.innerHeight * 0.5 && show();
    if (!was) {
      later = window.setTimeout(show, 15000);
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const onClick = (e: MouseEvent) => {
      const el = e.target as Element;
      if (el.closest?.("[data-consent]")) {
        setAsk(true);
        requestAnimationFrame(() => box.current?.querySelector("button")?.focus());
        return;
      }
      const a = el.closest?.<HTMLAnchorElement>("a[href]");
      if (!a) return;
      const [kind, place] = a.dataset.ev?.split(":") ?? [a.protocol === "tel:" ? "phone" : a.protocol === "mailto:" ? "email" : "", "text"];
      if (kind) track(`${kind}_click`, { place });
    };
    document.addEventListener("click", onClick, true);
    return () => {
      clearTimeout(later);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  const choose = (yes: boolean) => {
    try {
      localStorage.setItem(KEY, yes ? "yes" : "no");
    } catch {}
    if (yes) startAnalytics();
    else stopAnalytics();
    setAsk(false);
  };

  if (!ask) return null;
  const btn = "h-11 flex-1 cursor-pointer rounded-xl bg-mist px-5 text-[15px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white";
  return (
    <div ref={box} role="region" aria-label={t.label} className="consent fixed bottom-[max(12px,env(safe-area-inset-bottom))] start-3 end-3 z-[45] rounded-2xl bg-white p-3.5 text-ink shadow-[0_24px_70px_-10px_rgba(5,1,31,.45)] sm:end-auto sm:start-5 sm:max-w-[380px] sm:p-4">
      <p className="m-0 px-0.5 text-[14px] leading-snug">
        {t.text}{" "}
        <a href={privacy} className="font-semibold text-violet underline underline-offset-4">
          {t.more}
        </a>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => choose(false)} className={btn}>
          {t.no}
        </button>
        <button type="button" onClick={() => choose(true)} className={btn}>
          {t.yes}
        </button>
      </div>
    </div>
  );
}
