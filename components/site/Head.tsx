import Words from "./Words";

type Props = {
  eyebrow?: string;
  title: string;
  text?: string;
  dark?: boolean;
  /** "start": title on the left with the text beside it. "center": one centred column. */
  align?: "center" | "start";
  /** start only: keep the text under the title instead of beside it */
  stack?: boolean;
  className?: string;
};

/** Section heading. */
export default function Head({ eyebrow, title, text, dark, align = "center", stack, className = "" }: Props) {
  const label = eyebrow && (
    <p data-rise className={`label mb-5 ${dark ? "text-violet-hi" : "text-violet"}`}>
      {eyebrow}
    </p>
  );
  const para = (extra: string) =>
    text && (
      <p data-rise className={`text-[17px] leading-relaxed ${dark ? "text-mute-dark" : "text-mute"} ${extra}`}>
        {text}
      </p>
    );
  const h2 = (size: string) => (
    <h2 data-split aria-label={title} className={`display ${size}`}>
      <Words text={title} />
    </h2>
  );
  if (align === "start")
    return (
      <div className={`${stack ? "" : "grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-16"} ${className}`}>
        <div>
          {label}
          {h2(stack ? "text-[clamp(42px,4.6vw,72px)]" : "text-[clamp(44px,6.2vw,96px)]")}
        </div>
        {para(stack ? "mt-6 max-w-[520px]" : "max-w-[460px] lg:pb-2")}
      </div>
    );
  return (
    <div className={`mx-auto max-w-[960px] text-center ${className}`}>
      {label}
      {h2("text-[clamp(44px,6.2vw,96px)]")}
      {para("mx-auto mt-7 max-w-[560px]")}
    </div>
  );
}
