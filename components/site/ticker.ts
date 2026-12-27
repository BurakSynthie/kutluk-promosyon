/* One animation loop for the whole page. It runs only while something needs it and stops by itself. */

type Tick = (now: number, dt: number) => void;

let list: [Tick, number][] = [];
let raf = 0;
let last = 0;

function loop(now: number) {
  const dt = last ? Math.min(120, now - last) : 16.7;
  last = now;
  for (const [f] of list) f(now, dt);
  if (list.length) raf = requestAnimationFrame(loop);
  else raf = last = 0;
}

/** `order`: 0 moves the page, 1 follows it, 2 draws. Lower ones run first, so one frame shows one moment. */
export function addTick(f: Tick, order: 0 | 1 | 2 = 2) {
  if (list.some(([x]) => x === f)) return;
  list = [...list, [f, order] as [Tick, number]].sort((a, b) => a[1] - b[1]);
  raf ||= requestAnimationFrame(loop);
}

export function removeTick(f: Tick) {
  if (list.some(([x]) => x === f)) list = list.filter(([x]) => x !== f);
}

export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export const easeOut = (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));
export const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Runs `on(eased 0..1)` for `ms` milliseconds. Returns a stop function. */
export function tween(ms: number, on: (p: number) => void, done?: () => void, ease = easeOut) {
  let t = 0;
  const f: Tick = (_, dt) => {
    t += dt;
    const p = Math.min(1, t / ms);
    on(ease(p));
    if (p >= 1) {
      removeTick(f);
      done?.();
    }
  };
  addTick(f);
  return () => removeTick(f);
}

/** Waits for a quiet moment (Safari has no such signal: a short pause instead). */
export const idle = (timeout = 1500) => new Promise<void>((r) => void ("requestIdleCallback" in window ? requestIdleCallback(() => r(), { timeout }) : setTimeout(r, 200)));
