import { Fragment, type CSSProperties } from "react";

/**
 * Heading text whose words rise out of a mask one after another (see data-split in Motion).
 * Rendered on the server: nothing has to be measured or split in the browser, in any language or width.
 * The heading itself carries the text as aria-label, so it is read as one sentence.
 */
export default function Words({ text, from = 0, className }: { text: string; from?: number; className?: string }) {
  // in Arabic, neighbouring Latin words stay together so they keep their own reading order
  const words = /[\u0600-\u06ff]/.test(text) ? (text.match(/[A-Za-z][\w .&'-]*[\w.]|\S+/g) ?? []) : text.split(/\s+/).filter(Boolean);
  return (
    <span aria-hidden="true" className={className}>
      {words.map((w, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="w">
            <span style={{ "--i": from + i } as CSSProperties}>{w}</span>
          </span>
        </Fragment>
      ))}
    </span>
  );
}
