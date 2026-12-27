import type { CSSProperties } from "react";
import { pics, type PicName } from "./pics";

/** A picture in the right size and format for the screen. Its place is reserved, so nothing jumps when it arrives. */
export default function Pic({
  name,
  alt,
  sizes,
  className,
  style,
  eager,
}: {
  name: PicName;
  alt: string;
  /** how wide it is shown, e.g. "(min-width: 1024px) 400px, 100vw" */
  sizes: string;
  className?: string;
  style?: CSSProperties;
  /** first screen: load at once; "auto" = without pushing ahead of the rest */
  eager?: boolean | "auto";
}) {
  const p = pics[name];
  const set = (ext: string) => p.widths.map((w) => `/img/${name}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      { }
      <img
        src={`/img/${name}-${p.widths[p.widths.length - 1]}.webp`}
        srcSet={set("webp")}
        sizes={sizes}
        width={p.w}
        height={p.h}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager === true ? "high" : undefined}
        decoding="async"
        className={className}
        style={style}
      />
    </picture>
  );
}
