"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { wa, type Lang } from "@/components/i18n";
import type { AssistantText } from "@/components/text";
import { num, phoneDisplay, waLink } from "./data";
import { Mark, WhatsApp } from "./icons";
import { track } from "./track";

type Msg = { role: "user" | "assistant"; content: string };

const SESSION_LIMIT = 20;

const KEYS: RegExp[] = [
  /fiyat|ücret|ucret|kaç tl|kac tl|tl\b|price|cost|how much|preis|kost|prix|coût|combien|سعر|أسعار|كم/i,
  /minimum|en az|kaç adet|kac adet|500|mindest|quantité|الحد الأدنى|كمية/i,
  /süre|sure|kaç gün|kac gun|ne zaman|teslim|how long|time|dauer|wie lange|délai|combien de temps|مدة|كم يوم/i,
  /koku|esans|parfüm|parfum|scent|fragrance|duft|odeur|رائحة|روائح|عطر/i,
  /kargo|yurt ?dışı|teslimat ücret|yurtdisi|ship|deliver|abroad|versand|liefer|ausland|livr|étranger|شحن|توصيل/i,
];

function localAnswer(q: string, chips: [string, string][]) {
  const i = KEYS.findIndex((re) => re.test(q));
  return i >= 0 ? chips[i][1] : null;
}

/** Renders **bold** and line breaks; everything else stays plain text (no HTML from the model). */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
            part.startsWith("**") && part.endsWith("**") ? (
              <strong key={j} className="font-semibold">
                {part.slice(2, -2)}
              </strong>
            ) : (
              <Fragment key={j}>{part}</Fragment>
            )
          )}
        </Fragment>
      ))}
    </>
  );
}

function time() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

/** The phone in the WhatsApp section: a live assistant that answers questions about the products. */
export default function Assistant({ lang, t }: { lang: Lang; t: AssistantText }) {
  const [msgs, setMsgs] = useState<(Msg & { at: string; local?: boolean })[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [sent, setSent] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const abort = useRef<AbortController | null>(null);
  const [clock, setClock] = useState("12:04");
  useEffect(() => {
    const tick = () => setClock(time());
    tick();
    const id = window.setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  // keep the newest message in view
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [msgs, waiting]);

  useEffect(() => () => abort.current?.abort(), []);

  const [lead, setLead] = useState<"off" | "form" | "ready">("off");
  const [form, setForm] = useState({ company: "", personName: "", qty: num(lang, 1000), product: "", city: "", note: "" });
  const [formErr, setFormErr] = useState(false);
  const openLead = () => {
    if (lead === "off") setLead("form");
  };

  const push = (m: Msg & { local?: boolean }) => setMsgs((list) => [...list, { ...m, at: time() }]);

  async function ask(question: string, preset?: string) {
    const q = question.trim().slice(0, 400);
    if (!q || busy) return;
    if (sent >= SESSION_LIMIT) {
      push({ role: "user", content: q });
      push({ role: "assistant", content: t.limit, local: true });
      return;
    }
    setInput("");
    setSent((n) => n + 1);
    if (!sent) track("assistant_question", { ready: preset ? 1 : 0 });
    const history = [...msgs.filter((m) => !m.local).map(({ role, content }) => ({ role, content })), { role: "user" as const, content: q }];
    push({ role: "user", content: q });
    setBusy(true);
    setWaiting(true);

    // ready answers for the suggested questions: instant, no AI needed
    if (preset) {
      await new Promise((r) => setTimeout(r, 650 + Math.random() * 400));
      setWaiting(false);
      push({ role: "assistant", content: preset });
      setBusy(false);
      return;
    }

    try {
      abort.current = new AbortController();
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, messages: history.slice(-8) }),
        signal: abort.current.signal,
      });
      if (!res.ok || !res.body) throw new Error(String(res.status));
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let raw = "";
      let text = "";
      let started = false;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        raw += dec.decode(value, { stream: true });
        if (raw.includes("[[TEKLIF]]")) openLead();
        // the model may end with [[TEKLIF]] to open the quote form; never show it (also not half-received)
        text = raw.replace(/\s*\[\[TEKLIF\]\]\s*/g, " ").replace(/\s*\[\[?T?E?K?L?I?F?\]?$/, "").trim();
        if (!text) continue;
        if (!started) {
          started = true;
          setWaiting(false);
          push({ role: "assistant", content: text });
        } else {
          setMsgs((list) => {
            const next = list.slice();
            next[next.length - 1] = { ...next[next.length - 1], content: text };
            return next;
          });
        }
      }
      if (!started) throw new Error("empty");
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
      setWaiting(false);
      const known = localAnswer(q, t.chips);
      if (known) push({ role: "assistant", content: known });
      else push({ role: "assistant", content: t.fail, local: true });
    } finally {
      setWaiting(false);
      setBusy(false);
    }
  }

  const userQs = msgs.filter((m) => m.role === "user").map((m) => m.content);
  const leadText = [
    t.head,
    `${t.company}: ${form.company.trim()}`,
    form.personName.trim() && `${t.personName}: ${form.personName.trim()}`,
    `${t.qty}: ${form.qty}`,
    form.product && `${t.product}: ${form.product}`,
    form.city.trim() && `${t.city}: ${form.city.trim()}`,
    form.note.trim() && `${t.note.replace(/\s*\(.*\)$/, "")}: ${form.note.trim()}`,
    userQs.filter((q) => q !== t.quote).length ? `${t.qLabel}: ${userQs.filter((q) => q !== t.quote).slice(-3).join(" / ")}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  const leadHref = waLink(leadText);
  const waText = userQs.length
    ? `${lang === "tr" ? "Merhaba, sitedeki asistana şunu sordum" : "Hello, I asked the site assistant"}: "${userQs[userQs.length - 1]}"`
    : null;
  const waHref = waText ? waLink(waText) : wa(lang);
  const answered = msgs.some((m) => m.role === "assistant");
  const unused = t.chips.filter(([q]) => !userQs.includes(q));

  return (
    <div className="relative mx-auto w-full max-w-[380px]">
      {/* soft glow behind the phone */}
      <div className="pointer-events-none absolute -inset-12 rounded-[90px] bg-[radial-gradient(closest-side,rgba(255,255,255,.55),rgba(143,130,255,.35)_55%,transparent)] blur-2xl" aria-hidden="true" />
      {/* floating badges (wide screens) */}
      <span className="absolute -start-32 top-24 z-10 hidden floaty items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-semibold text-ink shadow-[0_18px_40px_-12px_rgba(5,1,31,.45)] xl:flex" aria-hidden="true">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#0028ed] to-[#3c09ff] text-white">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></svg>
        </span>
        {t.badgeFast}
      </span>
      <span className="absolute -end-28 bottom-44 z-10 hidden floaty [animation-delay:-3s] items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-semibold text-ink shadow-[0_18px_40px_-12px_rgba(5,1,31,.45)] xl:flex" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e] shadow-[0_0_0_4px_rgba(34,197,94,.2)]" />
        {t.badgeLive}
      </span>
      <div className="phone-frame">
        <div>
          <div className="phone-screen">
            {/* status bar + island */}
            <div className="relative flex h-11 shrink-0 items-center justify-between px-7 pt-1 text-[12px] font-semibold text-ink" aria-hidden="true">
              <span>{clock}</span>
              <span className="absolute start-1/2 top-2.5 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black rtl:translate-x-1/2" />
              <span className="flex items-center gap-1">
                <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor"><rect x="0" y="6" width="3" height="4" rx="1" /><rect x="4.3" y="4" width="3" height="6" rx="1" /><rect x="8.6" y="2" width="3" height="8" rx="1" /><rect x="12.9" y="0" width="3" height="10" rx="1" /></svg>
                <svg width="22" height="11" viewBox="0 0 22 11" fill="none"><rect x=".5" y=".5" width="18" height="10" rx="3" stroke="currentColor" opacity=".5" /><rect x="2" y="2" width="13" height="7" rx="1.5" fill="currentColor" /><rect x="19.5" y="3.5" width="1.5" height="4" rx=".75" fill="currentColor" opacity=".5" /></svg>
              </span>
            </div>

            {/* chat header */}
            <div className="flex shrink-0 items-center gap-3 border-b border-[#e6e3fb] bg-white px-4 py-3">
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0028ed] to-[#3c09ff]">
                <Mark className="h-6 w-6" />
                <span className="absolute -bottom-0.5 -end-0.5 h-3 w-3 rounded-full border-2 border-white bg-[#22c55e]" />
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate text-[15px] font-semibold text-ink">{t.name}</span>
                <span className="block truncate text-[12px] font-medium text-[#15803d]">{waiting ? "…" : t.status}</span>
              </span>
              {msgs.length > 0 && (
                <button
                  type="button"
                  onClick={() => (abort.current?.abort(), setMsgs([]), setBusy(false), setWaiting(false), setLead("off"))}
                  aria-label={t.reset}
                  title={t.reset}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-ink/60 transition-colors hover:bg-[#f1effc] hover:text-ink"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 12a9 9 0 1 0 3-6.7L3 8 M3 3v5h5" />
                  </svg>
                </button>
              )}
              <a
                href={waHref}
                target="_blank"
                rel="noopener"
                aria-label={t.continueWa}
                title={t.continueWa}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25d366] text-white transition-transform hover:scale-110"
              >
                <WhatsApp className="h-5 w-5" />
              </a>
            </div>

            {/* messages */}
            <div
              ref={scroller}
              data-lenis-prevent
              role="log"
              aria-live="polite"
              className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto overscroll-contain px-3.5 py-4 [scrollbar-width:none]"
              style={{
                backgroundImage: "radial-gradient(rgba(60,9,255,.07) 1px, transparent 1px), linear-gradient(180deg,#f4f3ff,#ebe8ff)",
                backgroundSize: "14px 14px, 100% 100%",
              }}
            >
              <Bubble role="assistant" at="">
                {t.hello}
              </Bubble>

              {msgs.map((m, i) => (
                <Bubble key={i} role={m.role} at={m.at}>
                  <Rich text={m.content} />
                  {m.local && m.role === "assistant" && (
                    <a href={waHref} target="_blank" rel="noopener" className="mt-2 flex items-center gap-1.5 font-semibold text-[#128c4a]">
                      <WhatsApp className="h-4 w-4" /> {phoneDisplay}
                    </a>
                  )}
                </Bubble>
              ))}

              {waiting && (
                <div className="flex w-fit items-center gap-1 rounded-2xl rounded-es-sm bg-white px-4 py-3.5 shadow-[0_2px_8px_rgba(60,9,255,.08)]" aria-label="…">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8f82ff]" style={{ animationDelay: `${d * 0.15}s` }} />
                  ))}
                </div>
              )}

              {lead !== "off" && (
                <LeadCard
                  lang={lang}
                  t={t}
                  form={form}
                  setForm={setForm}
                  state={lead}
                  err={formErr}
                  href={leadHref}
                  onMake={() => {
                    if (!form.company.trim() || !form.qty) return setFormErr(true);
                    setFormErr(false);
                    setLead("ready");
                  }}
                  onEdit={() => setLead("form")}
                />
              )}

              {!busy && lead === "off" && msgs.length < 8 && (
                <div className="mt-1">
                  <p className="m-0 mb-2 text-[13px] font-medium text-ink/65">{t.suggest}</p>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        push({ role: "user", content: t.quote, local: true });
                        setTimeout(() => setLead("form"), 350);
                      }}
                      className="flex items-center gap-1.5 rounded-full bg-gradient-to-br from-[#0028ed] to-[#3c09ff] px-3 py-1.5 text-start text-[13px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(60,9,255,.7)] transition-transform hover:-translate-y-px"
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></svg>
                      {t.quote}
                    </button>
                    {unused.map(([q, a]) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => ask(q, a)}
                        className="rounded-full border border-[#cfc8ff] bg-white px-3 py-1.5 text-start text-[13px] font-medium text-[#3c09ff] shadow-[0_2px_6px_rgba(60,9,255,.06)] transition-all hover:-translate-y-px hover:border-[#3c09ff] hover:bg-[#3c09ff] hover:text-white"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {answered && !busy && lead === "off" && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener"
                  className="mx-auto mt-1 flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_8px_24px_rgba(37,211,102,.35)] transition-transform hover:scale-[1.03]"
                >
                  <WhatsApp className="h-4 w-4" />
                  {t.continueWa}
                </a>
              )}
            </div>

            {/* composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="shrink-0 border-t border-[#e6e3fb] bg-white px-3 pb-3 pt-2.5"
            >
              <div className="flex items-center gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={400}
                  placeholder={t.placeholder}
                  aria-label={t.placeholder}
                  enterKeyHint="send"
                  autoComplete="off"
                  className="min-h-[44px] min-w-0 flex-1 rounded-full bg-[#f1effc] px-4 text-[16px] text-ink outline-none ring-[#3c09ff] placeholder:text-ink/60 focus:ring-2"
                />
                <button
                  type="submit"
                  disabled={busy || !input.trim()}
                  aria-label={t.send}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0028ed] to-[#3c09ff] text-white shadow-[0_6px_16px_rgba(60,9,255,.35)] transition-all enabled:hover:scale-105 disabled:opacity-35 disabled:shadow-none"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="rtl:-scale-x-100">
                    <path d="M2 21 23 12 2 3v7l15 2-15 2z" />
                  </svg>
                </button>
              </div>
              <p className="m-0 mt-2 text-center text-[12px] text-ink/60">{t.disclaimer}</p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

type LeadForm = { company: string; personName: string; qty: string; product: string; city: string; note: string };

function LeadCard({
  lang,
  t,
  form,
  setForm,
  state,
  err,
  href,
  onMake,
  onEdit,
}: {
  lang: Lang;
  t: AssistantText;
  form: LeadForm;
  setForm: React.Dispatch<React.SetStateAction<LeadForm>>;
  state: "form" | "ready";
  err: boolean;
  href: string;
  onMake: () => void;
  onEdit: () => void;
}) {
  const f = (k: keyof LeadForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm((p) => ({ ...p, [k]: e.target.value }));
  const input = "h-10 w-full rounded-xl border border-[#e2defa] bg-[#f8f7ff] px-3 text-[16px] text-ink outline-none placeholder:text-ink/60 focus:border-[#3c09ff] sm:text-[14px]";
  if (state === "ready")
    return (
      <div className="animate-[bubble_.35s_cubic-bezier(.16,1,.3,1)] rounded-2xl rounded-es-sm bg-white p-3.5 text-[14px] leading-[1.45] text-ink shadow-[0_2px_8px_rgba(60,9,255,.08)]">
        <p className="m-0">{t.ready}</p>
        <div className="mt-3 rounded-xl bg-[#f4f3ff] px-3 py-2.5 text-[13px] leading-relaxed">
          <p className="m-0 font-semibold">{form.company}</p>
          <p className="m-0 text-ink/70">
            {[`${form.qty} ${t.pcs}`, form.product, form.city].filter(Boolean).join(", ")}
          </p>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener"
          onClick={() => track("generate_lead", { place: "assistant" })}
          className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25d366] px-4 py-3 text-[14px] font-semibold text-white shadow-[0_8px_24px_rgba(37,211,102,.35)] transition-transform hover:scale-[1.02]"
        >
          <WhatsApp className="h-5 w-5" />
          {t.sendLead}
        </a>
        <button type="button" onClick={onEdit} className="mt-2 w-full text-center text-[14px] font-medium text-[#3c09ff] min-h-9 cursor-pointer">
          {t.edit}
        </button>
      </div>
    );
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onMake();
      }}
      className="animate-[bubble_.35s_cubic-bezier(.16,1,.3,1)] rounded-2xl rounded-es-sm bg-white p-3.5 text-ink shadow-[0_2px_8px_rgba(60,9,255,.08)]"
    >
      <p className="m-0 text-[15px] font-semibold">{t.leadTitle}</p>
      <p className="m-0 mt-0.5 text-[13px] leading-snug text-ink/70">{t.leadIntro}</p>
      <div className="mt-3 grid gap-2">
        <input className={input} placeholder={`${t.company} *`} value={form.company} onChange={f("company")} maxLength={80} autoComplete="organization" />
        <input className={input} placeholder={t.personName} value={form.personName} onChange={f("personName")} maxLength={60} autoComplete="name" />
        <div className="grid grid-cols-2 gap-2">
          <select className={input} value={form.qty} onChange={f("qty")} aria-label={t.qty}>
            {[1000, 2000, 3000, 5000, 10000, 20000].map((n) => num(lang, n) + (n === 20000 ? "+" : "")).map((q) => (
              <option key={q} value={q}>
                {q} {t.pcs}
              </option>
            ))}
          </select>
          <select className={input} value={form.product} onChange={f("product")} aria-label={t.product}>
            <option value="">{t.product}…</option>
            <option value={t.tek}>{t.tek}</option>
            <option value={t.sel}>{t.sel}</option>
            <option value={t.unsure}>{t.unsure}</option>
          </select>
        </div>
        <input className={input} placeholder={t.city} value={form.city} onChange={f("city")} maxLength={60} autoComplete="address-level2" />
        <input className={input} placeholder={t.note} value={form.note} onChange={f("note")} maxLength={160} />
      </div>
      {err && <p className="m-0 mt-2 text-[13px] text-red-700">{t.required}</p>}
      <button
        type="submit"
        className="mt-3 w-full rounded-xl bg-gradient-to-br from-[#0028ed] to-[#3c09ff] py-2.5 text-[14px] font-semibold text-white shadow-[0_6px_16px_rgba(60,9,255,.35)] transition-transform hover:scale-[1.02]"
      >
        {t.make}
      </button>
    </form>
  );
}

function Bubble({ role, at, children }: { role: "user" | "assistant"; at: string; children: React.ReactNode }) {
  const mine = role === "user";
  return (
    <div
      className={`max-w-[86%] animate-[bubble_.35s_cubic-bezier(.16,1,.3,1)] px-3.5 py-2.5 text-[14px] leading-[1.45] shadow-sm ${
        mine ? "ms-auto rounded-2xl rounded-ee-sm bg-gradient-to-br from-[#0028ed] to-[#3c09ff] text-white" : "rounded-2xl rounded-es-sm bg-white text-ink shadow-[0_2px_8px_rgba(60,9,255,.08)]"
      }`}
    >
      {children}
      {at && <span className={`ms-2 inline-block translate-y-0.5 text-[11px] ${mine ? "text-white/80" : "text-ink/60"}`}>{at}</span>}
    </div>
  );
}
