import type { CSSProperties } from "react";
import { pics, type PicName } from "./pics";

export type ClipName = "print" | "cut" | "ip-makine" | "perfume" | "bant" | "depo" | "paketleme" | "paketler";

/** Workshop footage: silent, looped, loaded and played only while it is on screen (see Motion). */
export default function Clip({ name, label, className, style }: { name: ClipName; label: string; className?: string; style?: CSSProperties }) {
  const poster = `poster-${name}` as PicName;
  const p = pics[poster];
  return (
    <video data-autoplay muted loop playsInline preload="none" poster={`/img/${poster}-${p.widths[0]}.webp`} width={p.w} height={p.h} aria-label={label} className={className} style={style}>
      <source src={`/videos/${name}.av1.mp4`} type='video/mp4; codecs="av01.0.05M.08"' />
      <source src={`/videos/${name}.mp4`} type='video/mp4; codecs="avc1.640028"' />
    </video>
  );
}
