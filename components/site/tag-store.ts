"use client";

import { useSyncExternalStore } from "react";
import type { Lang } from "@/components/i18n";
import { drawSample, layersFor, prepareLogo, type StudioState, type TagLayers } from "./studio-render";
import { idle } from "./ticker";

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
  s: { shape: "rect", color: "#ffffff", scale: 1, ink: "original", caption: "", thick: false, art: null },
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

/** phones never show the card larger than this fraction of its full size */
export const fineness = () => (window.innerWidth < 768 ? 0.6 : 1);

/** The printed card, made once per change and shared by everything that shows it. Null until there is something to print. */
let layers: TagLayers | null = null;
let key: { logo: HTMLCanvasElement | null; s: StudioState } | null = null;
export function tagLayers(logo = state.logo) {
  if (!logo && !state.s.art) return null;
  if (!layers || !key || key.logo !== logo || key.s !== state.s) {
    key = { logo, s: state.s };
    layers = layersFor(logo, state.s, fineness());
  }
  return layers;
}

/** the card at full size, for pictures that are saved, sent or printed */
export const fullLayers = () => (fineness() === 1 || (!state.logo && !state.s.art) ? tagLayers() : layersFor(state.logo, state.s));

export const LOGO_TYPES = "image/png,image/jpeg,image/svg+xml,image/webp";

/** Loads the visitor's logo. Returns false when the file cannot be used. */
export async function loadLogo(f: File, bg: boolean | "auto" = "auto") {
  if (!/^image\/(png|jpe?g|svg\+xml|webp|gif)$/.test(f.type) || f.size > 15 * 1024 * 1024) return false;
  setTag({ busy: true });
  try {
    const r = await prepareLogo(f, bg);
    setTag({ logo: r.canvas, file: f, own: true, removed: r.removed, busy: false, s: { ...state.s, ink: "original", art: null } });
    return true;
  } catch {
    setTag({ busy: false });
    return false;
  }
}

let sampleLang: Lang | null = null;
/** The example print that hangs there until the visitor brings a logo or picks a design. */
export function ensureSample(lang: Lang) {
  if (state.own || sampleLang === lang) return;
  sampleLang = lang;
  fetch(`/img/ornek-${lang}.svg`)
    .then((r) => r.blob())
    .then(drawSample)
    .then(async (logo) => {
      // in small helpings, so the page answers to touches in between: print it, then show it
      await idle(400);
      if (state.own) return;
      tagLayers(logo);
      await idle(400);
      if (!state.own) setTag({ logo });
    })
    .catch(() => {
      sampleLang = null;
    });
}
