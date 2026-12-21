type Props = {
  eyebrow?: string;
  title: string;
  text?: string;
  dark?: boolean;
  className?: string;
};

/** One section heading used everywhere, so every section lines up on the same centre axis. */
export default function Head({ eyebrow, title, text, dark, className = "" }: Props) {
  return (
    <div className={`mx-auto max-w-[960px] text-center ${className}`}>
      {eyebrow && (
        <p data-rise className={`label inline-flex items-center gap-3 ${dark ? "text-violet-hi" : "text-violet"}`}>
          <span className="h-px w-6 bg-current" aria-hidden="true" />
          {eyebrow}
          <span className="h-px w-6 bg-current" aria-hidden="true" />
        </p>
      )}
      <h2 data-split className="display mt-6 text-[clamp(44px,6.4vw,100px)]">
        {title}
      </h2>
      {text && (
        <p data-rise className={`mx-auto mt-7 max-w-[560px] text-[17px] leading-relaxed ${dark ? "text-mute-dark" : "text-mute"}`}>
          {text}
        </p>
      )}
    </div>
  );
}
