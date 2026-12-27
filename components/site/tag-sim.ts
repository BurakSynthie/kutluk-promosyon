import { addTick, clamp, reduced, removeTick } from "./ticker";

/* ---------- physics of a card on a cord ----------
   A card on a slightly elastic cord: the cord swings slowly, the card rocks on the cord's end,
   the cord bellies out behind the movement, stretches when the page brakes, and unwinds when twisted.
   `Sim` is one hanging card; the hero, the studio and the calculator share `mine`, the visitor's own. */

export class Sim {
  swing = 0;
  vSwing = 0;
  tilt = 0;
  vTilt = 0;
  bow = 0;
  vBow = 0;
  /** stretch of the cord, fraction of the width */
  pull = 0;
  vPull = 0;
  spin = 0.12;
  vSpin = 0;
  held: { swing: number; pull: number } | null = null;
  /** where it turns to when left alone */
  aim = 0;
  /** sideways push from outside, e.g. a car in a bend */
  push = 0;
  private left = 0;

  /** `cord`: 1 = the usual length; longer cords swing more slowly. `phase` keeps neighbours out of step. */
  constructor(
    private cord = 1,
    private phase = 0
  ) {}

  private step(h: number, wind: number, jolt: number, t: number, air: number) {
    t += this.phase;
    // a faint draught keeps it alive when nobody touches it
    const draught = (Math.sin(t * 0.83) * 0.045 + Math.sin(t * 1.37 + 1.3) * 0.03) * air;
    let aSwing = (-7.2 / this.cord) * Math.sin(this.swing) - 0.62 * this.vSwing + draught + wind + this.push;
    if (this.held) aSwing = (this.held.swing - this.swing) * 260 - this.vSwing * 26;
    this.vSwing += aSwing * h;
    this.swing += this.vSwing * h;
    // the card lags behind the cord's end, overshoots, and rocks back
    const aTilt = -44 * (this.tilt - this.swing * 0.55) - 2.3 * (this.vTilt - this.vSwing * 0.4) - aSwing * 0.85;
    this.vTilt += aTilt * h;
    this.tilt += this.vTilt * h;
    this.vBow += (-95 * this.bow - 7 * this.vBow - aSwing * 0.5) * h;
    this.bow += this.vBow * h;
    let aPull = -150 * this.pull - 8.5 * this.vPull + jolt;
    if (this.held) aPull = (this.held.pull - this.pull) * 260 - this.vPull * 26;
    this.vPull += aPull * h;
    this.pull += this.vPull * h;
    this.vSpin += (-5.2 * (this.spin - this.aim - Math.sin(t * 0.47) * 0.13 * air) - 0.85 * this.vSpin + this.vSwing * 0.5) * h;
    this.spin += this.vSpin * h;
  }

  run(dt: number, wind: number, jolt: number, now: number, air: number) {
    this.left = Math.min(0.12, this.left + dt);
    const h = 1 / 240;
    while (this.left >= h) {
      this.step(h, wind, jolt, now / 1000, air);
      this.left -= h;
    }
    this.swing = clamp(this.swing, -0.6, 0.6);
    this.tilt = clamp(this.tilt, -0.75, 0.75);
    this.bow = clamp(this.bow, -0.09, 0.09);
    this.pull = clamp(this.pull, -1.6, 0.16);
    this.spin = clamp(this.spin, -1.1, 1.1);
  }

  /** hanging still enough that nobody would see the next frame differ */
  get calm() {
    return !this.held && !this.push && Math.abs(this.vSwing) + Math.abs(this.vTilt) + Math.abs(this.vPull) + Math.abs(this.vSpin) < 0.004 && Math.abs(this.swing) < 0.003;
  }

  /** a nudge, as if a finger brushed the card */
  flick(v: number) {
    this.vSpin += v * 0.075;
    this.vSwing += v * 0.011;
    this.vPull += 0.35;
    wake();
  }
}

/** the visitor's own tag, the same one everywhere on the page */
export const mine = new Sim();
export const flick = (v: number) => mine.flick(v);

/* ---------- who is on screen, and when to sleep ---------- */

type Entry = { on: boolean; sim: Sim; draw: () => void };
const live = new Map<Element, Entry>();
let lastY = 0;
let lastV = 0;
let lastInput = 0;
let touch = false;
let still = false;
let drawn = 0;
let slow = 0;
/** drawing resolution; steps down for good on devices that cannot keep up */
export const quality = { dpr: 2 };

/** Something happened: everybody moves again. */
export function wake() {
  lastInput = performance.now();
  if (live.size) addTick(tick);
}

function tick(now: number, delta: number) {
  const y = window.scrollY;
  const dt = clamp(delta, 1, 50) / 1000;
  const v = clamp((y - lastY) / dt / Math.max(1, window.innerHeight), -6, 6); // screens per second
  lastY = y;
  const seen = [...live.values()].filter((l) => l.on);
  if (!seen.length) return removeTick(tick);

  slow = clamp(slow + (delta > 24 && delta < 110 ? 1 : -0.5), 0, 50);
  if (slow >= 50 && quality.dpr > 1) {
    quality.dpr = Math.max(1, quality.dpr - 0.5);
    slow = 0;
  }
  const idle = now - lastInput;
  // phones: after a while without a touch the draught dies down, the card comes to rest and the battery with it
  const air = touch ? clamp(1 - (idle - 9000) / 5000, 0, 1) : 1;
  if (!still) {
    const jolt = clamp((v - lastV) / dt, -60, 60) * 0.16;
    new Set(seen.map((l) => l.sim)).forEach((s) => s.run(dt, v * 0.62, jolt, now, air));
  }
  lastV = v;
  if (still || (air === 0 && seen.every((l) => l.sim.calm))) removeTick(tick);
  // left alone, 30 pictures a second are enough for such slow movement, however fast the screen is
  if (idle > 7000 && now - drawn < 28) return;
  drawn = now;
  seen.forEach((l) => l.draw());
}

function onPointer(e: PointerEvent) {
  if (e.pointerType !== "mouse") return;
  mine.aim = -(e.clientX / window.innerWidth - 0.5) * 0.5;
  wake();
}

let io: IntersectionObserver | null = null;

/** Draws `el` whenever its card moves and `el` is near the screen. Returns a function that ends it. */
export function join(el: Element, sim: Sim, draw: () => void) {
  if (!live.size) {
    lastY = window.scrollY;
    still = reduced();
    touch = matchMedia("(hover: none)").matches;
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("touchstart", wake, { passive: true });
  }
  live.set(el, { on: true, sim, draw });
  io ??= new IntersectionObserver(
    (es) => {
      let any = false;
      es.forEach((e) => {
        const l = live.get(e.target);
        if (l && l.on !== e.isIntersecting) l.on = e.isIntersecting;
        any ||= e.isIntersecting;
      });
      if (any) wake();
    },
    { rootMargin: "20%" }
  );
  io.observe(el);
  wake();
  return () => {
    live.delete(el);
    io?.unobserve(el);
    if (!live.size) {
      removeTick(tick);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("touchstart", wake);
    }
  };
}

/** Repaints one element now (used when nothing moves but the design changed). */
export const redraw = (el: Element | null) => void (el && live.get(el)?.draw());
