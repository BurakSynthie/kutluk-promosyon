// Geometry for the logo preview. Everything is drawn on a 1000 x 1250 canvas.

export const W = 1000;
export const H = 1250;

export type ShapeId = "rect" | "diamond" | "hexagon" | "circle" | "car" | "custom";

export type Box = { x: number; y: number; w: number; h: number };
export type Shape = { path: Path2D; hole: { x: number; y: number }; box: Box };

function roundedPoly(p: Path2D, pts: [number, number][], r: number) {
  const n = pts.length;
  const mid = (a: [number, number], b: [number, number]): [number, number] => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = mid(pts[n - 1], pts[0]);
  p.moveTo(start[0], start[1]);
  for (let i = 0; i < n; i++) {
    const cur = pts[i];
    const next = pts[(i + 1) % n];
    p.arcTo(cur[0], cur[1], next[0], next[1], r);
  }
  p.closePath();
}

export function shapeFor(id: Exclude<ShapeId, "custom">): Shape {
  const p = new Path2D();
  switch (id) {
    case "rect":
      p.roundRect(230, 190, 540, 800, 60);
      return { path: p, hole: { x: 500, y: 255 }, box: { x: 285, y: 330, w: 430, h: 560 } };
    case "diamond": {
      roundedPoly(p, [[500, 200], [910, 610], [500, 1020], [90, 610]], 46);
      return { path: p, hole: { x: 500, y: 290 }, box: { x: 300, y: 430, w: 400, h: 370 } };
    }
    case "hexagon": {
      const pts: [number, number][] = [];
      for (let i = 0; i < 6; i++) {
        const a = ((-90 + i * 60) * Math.PI) / 180;
        pts.push([500 + 410 * Math.cos(a), 620 + 410 * Math.sin(a)]);
      }
      roundedPoly(p, pts, 40);
      return { path: p, hole: { x: 500, y: 300 }, box: { x: 200, y: 430, w: 600, h: 380 } };
    }
    case "circle":
      p.arc(500, 620, 390, 0, Math.PI * 2);
      return { path: p, hole: { x: 500, y: 300 }, box: { x: 235, y: 390, w: 530, h: 460 } };
    case "car": {
      // side view of a car; the wheels are part of the cut so the card hangs as one piece
      p.moveTo(70, 760);
      p.lineTo(70, 655);
      p.quadraticCurveTo(70, 610, 115, 598);
      p.lineTo(255, 572);
      p.quadraticCurveTo(330, 455, 440, 432);
      p.lineTo(610, 430);
      p.quadraticCurveTo(700, 438, 780, 540);
      p.lineTo(885, 562);
      p.quadraticCurveTo(935, 575, 938, 625);
      p.lineTo(938, 735);
      p.quadraticCurveTo(938, 765, 905, 765);
      p.lineTo(95, 765);
      p.quadraticCurveTo(70, 765, 70, 760);
      p.closePath();
      p.moveTo(298, 770);
      p.arc(228, 770, 70, 0, Math.PI * 2);
      p.moveTo(842, 770);
      p.arc(772, 770, 70, 0, Math.PI * 2);
      return { path: p, hole: { x: 520, y: 478 }, box: { x: 150, y: 575, w: 720, h: 150 } };
    }
  }
}

/** Fits an image of size iw x ih into box, scaled by s (1 = fit), centred. */
export function fit(box: Box, iw: number, ih: number, s: number) {
  const k = Math.min(box.w / iw, box.h / ih) * s;
  const w = iw * k;
  const h = ih * k;
  return { x: box.x + (box.w - w) / 2, y: box.y + (box.h - h) / 2, w, h };
}
