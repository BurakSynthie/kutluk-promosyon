import type { StudioState } from "./studio-render";
import type { ShapeId } from "./studio-shapes";
import { templateIds, type TemplateId } from "./templates";

/* A ready-made design as a link: everything needed to draw it again travels in the part after #,
   which browsers never send to a server. */

const SHAPES: ShapeId[] = ["square", "rect", "diamond", "hexagon", "circle", "car", "custom"];
const HEX = /^#[0-9a-f]{6}$/i;

export function designHash(s: StudioState) {
  if (!s.art) return "";
  const data = [s.shape, s.color, s.thick ? 1 : 0, s.art.id, s.art.accent, s.art.name, s.art.tel];
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  return `#d=${btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")}`;
}

/** Reads a design back out of the address. Anything unexpected is ignored. */
export function readDesign(hash: string): Partial<StudioState> | null {
  const m = hash.match(/^#d=([\w-]{8,600})$/);
  if (!m) return null;
  try {
    const raw = atob(m[1].replace(/-/g, "+").replace(/_/g, "/"));
    const d: unknown = JSON.parse(new TextDecoder().decode(Uint8Array.from(raw, (c) => c.charCodeAt(0))));
    if (!Array.isArray(d) || d.length !== 7) return null;
    const [shape, color, thick, id, accent, name, tel] = d;
    if (!SHAPES.includes(shape) || !templateIds.includes(id) || !HEX.test(color) || !HEX.test(accent) || typeof name !== "string" || typeof tel !== "string") return null;
    return { shape, color, thick: !!thick, art: { id: id as TemplateId, accent, name: name.slice(0, 40), tel: tel.slice(0, 24) } };
  } catch {
    return null;
  }
}
