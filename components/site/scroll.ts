import type Lenis from "lenis";

/* Page scrolling. With a mouse wheel Lenis smooths it; touch screens keep their own native scrolling. */

let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => void (lenis = l);

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scrolls to a section. Unknown "home" (inner pages) means the top of the page. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el && id !== "home") return false;
  const top = el && id !== "home" ? el.getBoundingClientRect().top + window.scrollY : 0;
  if (lenis) lenis.scrollTo(top, { duration: 1.3 });
  else window.scrollTo({ top, behavior: still() ? "auto" : "smooth" });
  return true;
}

/** Freezes the page behind the full-screen menu. */
export function stopScroll(stop: boolean) {
  if (lenis) {
    if (stop) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = stop ? "hidden" : "";
}
