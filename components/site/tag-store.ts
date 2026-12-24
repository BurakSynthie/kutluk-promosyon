"use client";

import { useSyncExternalStore } from "react";
import type { Lang } from "@/components/i18n";
import { layersFor, prepareLogo, type StudioState, type TagLayers } from "./studio-render";

/* One air freshener shared by the whole page: the hero, the preview studio and the price calculator
   all show the same tag, so a logo uploaded in one place appears everywhere. */

export type TagState = {
  logo: HTMLCanvasElement | null;
  /** the visitor's own logo, not the sample */
  own: boolean;
  file: File | null;
  removed: boolean;
  busy: boolean;
  s: StudioState;
};

const initial: TagState = {
  logo: null,
  own: false,
  file: null,
  removed: false,
  busy: false,
  s: { shape: "rect", color: "#ffffff", scale: 0.9, ink: "original", caption: "", thick: false },
};

let state = initial;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());
const subscribe = (f: () => void) => {
  subs.add(f);
  return () => void subs.delete(f);
};

export function setTag(patch: Partial<TagState>) {
  state = { ...state, ...patch };
  emit();
}
export function setStudio(patch: Partial<StudioState>) {
  setTag({ s: { ...state.s, ...patch } });
}
export function useTag() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => initial
  );
}

/** The printed card, made once per change and shared by everything that shows it. */
let layers: TagLayers | null = null;
let key: { logo: HTMLCanvasElement | null; s: StudioState } | null = null;
export function tagLayers() {
  if (!layers || !key || key.logo !== state.logo || key.s !== state.s) {
    key = { logo: state.logo, s: state.s };
    layers = layersFor(state.logo, state.s);
  }
  return layers;
}

export const LOGO_TYPES = "image/png,image/jpeg,image/svg+xml,image/webp";

/** Loads the visitor's logo. Returns false when the file cannot be used. */
export async function loadLogo(f: File, bg: boolean | "auto" = "auto") {
  if (!/^image\/(png|jpe?g|svg\+xml|webp|gif)$/.test(f.type) || f.size > 15 * 1024 * 1024) return false;
  setTag({ busy: true });
  try {
    const r = await prepareLogo(f, bg);
    setTag({ logo: r.canvas, file: f, own: true, removed: r.removed, busy: false, s: { ...state.s, ink: "original" } });
    return true;
  } catch {
    setTag({ busy: false });
    return false;
  }
}

let sampleLang: Lang | null = null;
export function ensureSample(lang: Lang) {
  if (state.own || sampleLang === lang) return;
  sampleLang = lang;
  const word = { tr: "LOGONUZ", en: "YOUR LOGO", de: "IHR LOGO", fr: "VOTRE LOGO", ar: "شعارك" }[lang];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="560" viewBox="0 0 800 560">
<path d="M400 20 556 110v180L400 380 244 290V110Z" fill="none" stroke="#3c09ff" stroke-width="26" stroke-linejoin="round"/>
<path d="M314 112h47v68l63-68h58l-74 78 78 97h-60l-52-67-13 14v53h-47Z" fill="#0028ed"/>
<text x="400" y="515" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="92" letter-spacing="6" fill="#14112b">${word}</text>
</svg>`;
  prepareLogo(new Blob([svg], { type: "image/svg+xml" }), false)
    .then((r) => {
      if (!state.own) setTag({ logo: r.canvas });
    })
    .catch(() => {});
}
