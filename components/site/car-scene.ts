import { clamp } from "./ticker";

/* A drive at night, seen over a tag on the mirror. The camera focuses on the tag, so everything outside is out of focus:
   lights become soft discs, exactly what a lens would do. Two pictures: `back` behind the tag and `mirror` in front of its cord. */

type Light = { kind: 0 | 1 | 2 | 3; x: number; y: number; z: number; c: number; r: number; pair?: number };

const TONES = ["#ffb35c", "#fff3df", "#ff3226", "#8a5cff", "#3f8cff", "#ff6fb0", "#ffd79a"];
const FAR = 130;

let discs: HTMLCanvasElement[] | null = null;
/** out-of-focus light: an even disc, a slightly brighter rim, a soft edge */
function disc(i: number) {
  discs ??= TONES.map((t) => {
    const c = document.createElement("canvas");
    c.width = c.height = 96;
    const x = c.getContext("2d")!;
    const g = x.createRadialGradient(48, 48, 0, 48, 48, 46);
    g.addColorStop(0, `${t}a8`);
    g.addColorStop(0.6, `${t}b4`);
    g.addColorStop(0.82, `${t}dc`);
    g.addColorStop(0.9, `${t}a0`);
    g.addColorStop(1, `${t}00`);
    x.fillStyle = g;
    x.fillRect(0, 0, 96, 96);
    return c;
  });
  return discs[i];
}

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

function light(kind: Light["kind"], z: number): Light {
  if (kind === 0) return { kind, x: Math.random() < 0.5 ? -5.2 : 5.2, y: 4.1, z, c: 0, r: 1 };
  if (kind === 1) return { kind, x: rnd(-4, -2.4), y: -0.55, z, c: 1, r: 0.86, pair: 1.35 };
  if (kind === 2) return { kind, x: rnd(-0.6, 3.4), y: -0.5, z, c: 2, r: 0.62, pair: 1.3 };
  // shop signs and windows: mostly warm, some in colour
  const c = Math.random() < 0.55 ? (Math.random() < 0.5 ? 6 : 0) : 3 + Math.floor(Math.random() * 3);
  return { kind, x: rnd(6.5, 24) * (Math.random() < 0.5 ? -1 : 1), y: rnd(-0.2, 8.5) * Math.random() ** 0.5, z, c, r: rnd(0.45, 1.05) };
}

export class CarScene {
  /** -1 full left .. 1 full right */
  steer = 0;
  aim: number | null = null;
  private lights: Light[] = [];
  private road = 0;
  private t = Math.random() * 40;

  constructor() {
    for (let i = 0; i < 20; i++) this.lights.push(light(0, 8 + (i * FAR) / 20));
    for (let i = 0; i < 9; i++) this.lights.push(light(1, rnd(12, FAR)));
    for (let i = 0; i < 6; i++) this.lights.push(light(2, rnd(16, 88)));
    for (let i = 0; i < 74; i++) this.lights.push(light(3, 12 + (FAR - 12) * Math.random() ** 0.7));
  }

  /** `dt` in seconds. Returns the sideways push the bend gives to whatever hangs in the car. */
  step(dt: number) {
    this.t += dt;
    const own = Math.sin(this.t * 0.55) * 0.55 + Math.sin(this.t * 0.23 + 2) * 0.35;
    const goal = this.aim ?? own;
    this.steer += (goal - this.steer) * (1 - Math.exp(-dt * 3.2));
    const v = 17;
    this.road = (this.road + v * dt) % 9;
    for (const l of this.lights) {
      l.z -= dt * (l.kind === 1 ? v * 1.9 : l.kind === 2 ? v * 0.12 * Math.sin(this.t * 0.6 + l.x * 3) : v);
      if (l.kind === 2) l.z = clamp(l.z, 14, 90);
      else if (l.z < 2.2) Object.assign(l, light(l.kind, l.kind === 0 ? l.z + FAR : FAR - rnd(0, 16)));
    }
    return this.steer * 2.3;
  }

  back(x: CanvasRenderingContext2D, w: number, h: number) {
    const hy = h * 0.5;
    const cx = w * (0.5 - this.steer * 0.2);
    const f = w * 0.92;
    const sky = x.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#080530");
    sky.addColorStop(0.3, "#150b52");
    sky.addColorStop(0.47, "#46236f");
    sky.addColorStop(0.53, "#3a1c4e");
    sky.addColorStop(0.62, "#1a1026");
    sky.addColorStop(1, "#070510");
    x.globalCompositeOperation = "source-over";
    x.globalAlpha = 1;
    x.fillStyle = sky;
    x.fillRect(0, 0, w, h);
    x.save();
    x.translate(w / 2, h / 2);
    x.rotate(this.steer * -0.03);
    x.translate(-w / 2, -h / 2);
    const glow = x.createRadialGradient(cx, hy, 0, cx, hy, w * 0.62);
    glow.addColorStop(0, "rgba(255,160,90,.6)");
    glow.addColorStop(0.3, "rgba(215,90,120,.26)");
    glow.addColorStop(1, "rgba(60,9,255,0)");
    x.fillStyle = glow;
    x.fillRect(-w * 0.1, 0, w * 1.2, h);

    // broken centre line and edge lines, soft and stretched
    x.lineCap = "round";
    for (const [lx, dash] of [[-1.7, true], [1.9, true], [5.4, false], [-5.4, false]] as const)
      for (let z = 3 - (dash ? this.road : 0); z < 60; z += dash ? 9 : 4) {
        const a = Math.max(2.4, z);
        const b = Math.max(2.4, z + (dash ? 4 : 4));
        if (b <= 2.5) continue;
        const pa = [cx + (lx / a) * f + this.steer * a * 0.9, hy + (1.25 / a) * f];
        const pb = [cx + (lx / b) * f + this.steer * b * 0.9, hy + (1.25 / b) * f];
        x.strokeStyle = `rgba(255,232,214,${(dash ? 0.2 : 0.07) * clamp(1.2 - z / 60, 0, 1)})`;
        x.lineWidth = (dash ? 0.2 : 0.12) * (f / a);
        x.beginPath();
        x.moveTo(pa[0], pa[1]);
        x.lineTo(pb[0], pb[1]);
        x.stroke();
      }

    x.globalCompositeOperation = "lighter";
    for (const l of this.lights) {
      const k = f / l.z;
      const near = clamp((l.z - 2.2) / 5, 0, 1);
      const far = clamp((FAR - l.z) / 28, 0, 1);
      // the lens: nearly the same blur for everything far away
      const r = w * 0.036 * l.r * (0.5 + 9 / (l.z + 9));
      const bend = this.steer * l.z * 0.9;
      const px = cx + l.x * k + bend;
      const py = hy - l.y * k;
      if (px < -r * 2 || px > w + r * 2 || py < -r * 2) continue;
      x.globalAlpha = near * far * (l.kind === 3 ? 0.5 : 0.95);
      const d = disc(l.c);
      x.drawImage(d, px - r, py - r, r * 2, r * 2);
      if (l.pair) x.drawImage(d, px + l.pair * k - r, py - r, r * 2, r * 2);
      // wet road: each low light leaves a faint streak below
      if (l.y < 1) {
        x.globalAlpha *= 0.2;
        x.drawImage(d, px - r * 0.8, py + r * 1.6, r * 1.6, r * 5);
      }
    }
    x.restore();
    x.globalAlpha = 1;
    x.globalCompositeOperation = "source-over";

    // tinted strip at the top of the windscreen
    const band = x.createLinearGradient(0, 0, 0, h * 0.24);
    band.addColorStop(0, "rgba(6,3,26,.92)");
    band.addColorStop(1, "rgba(6,3,26,0)");
    x.fillStyle = band;
    x.fillRect(0, 0, w, h * 0.24);

    x.imageSmoothingQuality = "high";
    x.drawImage(this.near(w, h), 0, 0, w, h);
  }

  private sheet: HTMLCanvasElement | null = null;
  /** pillars, wheel and dashboard: close to the lens, so soft as well. Drawn small and enlarged, which blurs them in every browser */
  private near(w: number, h: number) {
    const c = (this.sheet ??= document.createElement("canvas"));
    const k = 0.42;
    c.width = Math.ceil(w * k);
    c.height = Math.ceil(h * k);
    const x = c.getContext("2d")!;
    x.scale(c.width / w, c.height / h);
    x.fillStyle = "#040209";
    x.beginPath();
    x.moveTo(-20, -20);
    x.lineTo(w * 0.1, -20);
    x.quadraticCurveTo(w * 0.03, h * 0.34, -20, h * 0.66);
    x.moveTo(w + 20, -20);
    x.lineTo(w * 0.9, -20);
    x.quadraticCurveTo(w * 0.97, h * 0.34, w + 20, h * 0.66);
    x.fill();
    x.beginPath();
    x.moveTo(-20, h * 0.86);
    x.bezierCurveTo(w * 0.22, h * 0.8, w * 0.46, h * 0.845, w * 0.62, h * 0.85);
    x.bezierCurveTo(w * 0.8, h * 0.855, w * 0.92, h * 0.85, w + 20, h * 0.87);
    x.lineTo(w + 20, h + 20);
    x.lineTo(-20, h + 20);
    x.fill();
    // instruments glowing behind the wheel
    x.save();
    x.translate(w * 0.17, h * 0.925);
    x.scale(1, 0.34);
    const dash = x.createRadialGradient(0, 0, 0, 0, 0, w * 0.2);
    dash.addColorStop(0, "rgba(130,150,255,.42)");
    dash.addColorStop(1, "rgba(60,9,255,0)");
    x.fillStyle = dash;
    x.fillRect(-w * 0.2, -w * 0.2, w * 0.4, w * 0.4);
    x.restore();
    x.save();
    x.translate(w * 0.16, h * 1.1);
    x.rotate(this.steer * 0.7);
    x.strokeStyle = "#120e20";
    x.lineWidth = w * 0.056;
    x.beginPath();
    x.arc(0, 0, w * 0.34, 0, Math.PI * 2);
    x.stroke();
    x.strokeStyle = "rgba(190,170,255,.42)";
    x.lineWidth = w * 0.007;
    x.beginPath();
    x.arc(0, 0, w * 0.36, Math.PI * 1.12, Math.PI * 1.8);
    x.stroke();
    x.restore();
    x.strokeStyle = "rgba(140,120,255,.22)";
    x.lineWidth = w * 0.005;
    x.beginPath();
    x.moveTo(-20, h * 0.862);
    x.bezierCurveTo(w * 0.22, h * 0.802, w * 0.46, h * 0.847, w * 0.62, h * 0.852);
    x.bezierCurveTo(w * 0.8, h * 0.857, w * 0.92, h * 0.852, w + 20, h * 0.872);
    x.stroke();
    return c;
  }

  /** the view through the windscreen; drawn at half size and enlarged, it is out of focus anyway */
  soft(x: CanvasRenderingContext2D, w: number, h: number) {
    const c = document.createElement("canvas");
    c.width = Math.round(w / 2);
    c.height = Math.round(h / 2);
    this.back(c.getContext("2d")!, c.width, c.height);
    x.imageSmoothingQuality = "high";
    x.drawImage(c, 0, 0, w, h);
  }

  /** where the mirror sits on a stage of this size */
  static mirrorBox(w: number, h: number) {
    const mw = Math.min(w * 0.66, h * 0.62);
    return { x: (w - mw) / 2, y: h * 0.035, w: mw, h: mw * 0.29 };
  }

  mirror(x: CanvasRenderingContext2D, w: number, h: number) {
    const b = CarScene.mirrorBox(w, h);
    const shape = (i: number) => {
      const p = new Path2D();
      const [l, t, r, bt] = [b.x + i, b.y + i, b.x + b.w - i, b.y + b.h - i];
      const s = b.h * 0.34 - i * 0.6;
      p.moveTo(l + s * 1.05, t + b.h * 0.03);
      p.bezierCurveTo(l + b.w * 0.3, t - b.h * 0.015, r - b.w * 0.3, t - b.h * 0.015, r - s * 1.05, t + b.h * 0.03);
      p.quadraticCurveTo(r + s * 0.02, t + b.h * 0.06, r, t + s * 1.2);
      p.quadraticCurveTo(r - b.w * 0.012, bt - s * 0.5, r - s * 1.25, bt - b.h * 0.02);
      p.bezierCurveTo(r - b.w * 0.3, bt + b.h * 0.02, l + b.w * 0.3, bt + b.h * 0.02, l + s * 1.25, bt - b.h * 0.02);
      p.quadraticCurveTo(l + b.w * 0.012, bt - s * 0.5, l, t + s * 1.2);
      p.quadraticCurveTo(l - s * 0.02, t + b.h * 0.06, l + s * 1.05, t + b.h * 0.03);
      p.closePath();
      return p;
    };
    // arm to the roof
    const arm = x.createLinearGradient(w / 2 - b.w * 0.06, 0, w / 2 + b.w * 0.06, 0);
    arm.addColorStop(0, "#0b0911");
    arm.addColorStop(0.4, "#3a3648");
    arm.addColorStop(1, "#08060d");
    x.fillStyle = arm;
    x.fillRect(w / 2 - b.w * 0.045, -4, b.w * 0.09, b.y + 10);
    // shadow and housing
    x.save();
    x.shadowColor = "rgba(0,0,0,.6)";
    x.shadowBlur = b.h * 0.3;
    x.shadowOffsetY = b.h * 0.12;
    const body = x.createLinearGradient(0, b.y, 0, b.y + b.h);
    body.addColorStop(0, "#4b475a");
    body.addColorStop(0.12, "#1d1a28");
    body.addColorStop(0.85, "#0d0b14");
    body.addColorStop(1, "#2a2736");
    x.fillStyle = body;
    x.fill(shape(0));
    x.restore();
    // glass: the road behind, with following headlights
    const glass = shape(b.h * 0.085);
    x.save();
    x.clip(glass);
    const g = x.createLinearGradient(0, b.y, 0, b.y + b.h);
    g.addColorStop(0, "#241a63");
    g.addColorStop(0.5, "#5a3378");
    g.addColorStop(0.54, "#1c1330");
    g.addColorStop(1, "#0a0716");
    x.fillStyle = g;
    x.fillRect(b.x, b.y, b.w, b.h);
    x.globalCompositeOperation = "lighter";
    const cx = b.x + b.w * (0.5 + this.steer * 0.12);
    for (let i = 0; i < 9; i++) {
      const p = (this.t * 0.11 + i / 9) % 1; // lamps running away into the distance
      const s = i % 2 ? 1 : -1;
      const k = (1 - p) ** 2;
      const r = b.h * (0.05 + k * 0.1);
      x.globalAlpha = 0.8 * Math.min(1, p * 5, (1 - p) * 4);
      x.drawImage(disc(0), cx + s * b.w * (0.05 + k * 0.6) - r, b.y + b.h * (0.46 - k * 0.42) - r, r * 2, r * 2);
    }
    for (const [ox, d, r] of [[-0.12, 0.62, 0.11], [0.02, 0.62, 0.11], [0.2, 0.57, 0.07], [0.27, 0.57, 0.07]] as const) {
      x.globalAlpha = 0.85;
      const q = b.h * r * (1 + 0.06 * Math.sin(this.t * 1.4 + ox * 9));
      x.drawImage(disc(1), cx + ox * b.w - q, b.y + b.h * d - q, q * 2, q * 2);
    }
    x.globalAlpha = 1;
    x.globalCompositeOperation = "source-over";
    // rear window frame and head rests in the reflection
    x.fillStyle = "rgba(4,2,10,.85)";
    x.beginPath();
    x.moveTo(b.x, b.y + b.h);
    x.lineTo(b.x, b.y + b.h * 0.8);
    x.quadraticCurveTo(b.x + b.w * 0.5, b.y + b.h * 0.72, b.x + b.w, b.y + b.h * 0.8);
    x.lineTo(b.x + b.w, b.y + b.h);
    x.fill();
    for (const s of [0.27, 0.73]) {
      x.beginPath();
      x.roundRect(b.x + b.w * (s - 0.075), b.y + b.h * 0.56, b.w * 0.15, b.h * 0.5, b.h * 0.12);
      x.fill();
    }
    const shine = x.createLinearGradient(b.x, b.y, b.x + b.w * 0.55, b.y + b.h);
    shine.addColorStop(0, "rgba(255,255,255,.2)");
    shine.addColorStop(0.42, "rgba(255,255,255,.05)");
    shine.addColorStop(0.43, "rgba(255,255,255,0)");
    x.fillStyle = shine;
    x.fillRect(b.x, b.y, b.w, b.h);
    x.restore();
    x.strokeStyle = "rgba(255,255,255,.16)";
    x.lineWidth = Math.max(1, b.h * 0.012);
    x.stroke(glass);
  }
}
