// Geometry for the logo preview. Everything is drawn on a 1000 x 1250 canvas.

export const W = 1000;
export const H = 1250;

export type ShapeId = "square" | "rect" | "diamond" | "hexagon" | "circle" | "car" | "custom";

export type Box = { x: number; y: number; w: number; h: number };
/** `full`: the outline's own box. `box`: where a logo sits. `art`: room for the text of a ready-made design. `detail`: printed parts that belong to the shape. */
export type Shape = { path: Path2D; hole: { x: number; y: number }; full: Box; box: Box; art: Box; round?: boolean; detail?: (x: CanvasRenderingContext2D, ink: string) => void };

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
    // 7 x 7 cm
    case "square":
      p.roundRect(170, 230, 660, 660, 62);
      return { path: p, hole: { x: 500, y: 296 }, full: { x: 170, y: 230, w: 660, h: 660 }, box: { x: 235, y: 370, w: 530, h: 440 }, art: { x: 226, y: 340, w: 548, h: 506 } };
    // 6 x 8 cm
    case "rect":
      p.roundRect(212, 190, 576, 768, 60);
      return { path: p, hole: { x: 500, y: 254 }, full: { x: 212, y: 190, w: 576, h: 768 }, box: { x: 272, y: 330, w: 456, h: 540 }, art: { x: 262, y: 306, w: 476, h: 606 } };
    case "diamond":
      roundedPoly(p, [[500, 200], [910, 610], [500, 1020], [90, 610]], 46);
      return { path: p, hole: { x: 500, y: 290 }, full: { x: 90, y: 200, w: 820, h: 820 }, box: { x: 300, y: 430, w: 400, h: 370 }, art: { x: 282, y: 420, w: 436, h: 390 }, round: true };
    case "hexagon": {
      const pts: [number, number][] = [];
      for (let i = 0; i < 6; i++) {
        const a = ((-90 + i * 60) * Math.PI) / 180;
        pts.push([500 + 410 * Math.cos(a), 620 + 410 * Math.sin(a)]);
      }
      roundedPoly(p, pts, 40);
      return { path: p, hole: { x: 500, y: 300 }, full: { x: 145, y: 210, w: 710, h: 820 }, box: { x: 200, y: 430, w: 600, h: 380 }, art: { x: 220, y: 376, w: 560, h: 488 }, round: true };
    }
    case "circle":
      p.arc(500, 620, 390, 0, Math.PI * 2);
      return { path: p, hole: { x: 500, y: 296 }, full: { x: 110, y: 230, w: 780, h: 780 }, box: { x: 235, y: 390, w: 530, h: 460 }, art: { x: 220, y: 352, w: 560, h: 536 }, round: true };
    case "car": {
      // a saloon from the side; the wheels are part of the cut so the card hangs as one piece
      p.moveTo(68, 742);
      p.bezierCurveTo(58, 700, 60, 640, 94, 616);
      p.bezierCurveTo(134, 594, 206, 588, 262, 574);
      p.bezierCurveTo(318, 496, 384, 442, 474, 430);
      p.bezierCurveTo(566, 420, 654, 432, 712, 472);
      p.bezierCurveTo(752, 500, 788, 540, 822, 562);
      p.bezierCurveTo(884, 572, 930, 590, 944, 632);
      p.bezierCurveTo(954, 668, 952, 710, 942, 742);
      p.bezierCurveTo(936, 762, 920, 768, 900, 768);
      p.lineTo(100, 768);
      p.bezierCurveTo(82, 768, 72, 760, 68, 742);
      p.closePath();
      for (const wx of [236, 778]) {
        p.moveTo(wx + 74, 768);
        p.arc(wx, 768, 74, 0, Math.PI * 2);
      }
      const detail = (x: CanvasRenderingContext2D, ink: string) => {
        x.save();
        x.fillStyle = ink;
        x.globalAlpha = 0.88;
        // rear and front window
        x.beginPath();
        x.moveTo(318, 568);
        x.bezierCurveTo(356, 526, 398, 512, 448, 510);
        x.lineTo(500, 510);
        x.lineTo(500, 568);
        x.closePath();
        x.moveTo(526, 510);
        x.lineTo(610, 510);
        x.bezierCurveTo(668, 514, 706, 538, 740, 568);
        x.lineTo(526, 568);
        x.closePath();
        x.fill();
        x.strokeStyle = ink;
        for (const wx of [236, 778]) {
          x.lineWidth = 11;
          x.beginPath();
          x.arc(wx, 768, 47, 0, Math.PI * 2);
          x.stroke();
          x.beginPath();
          x.arc(wx, 768, 11, 0, Math.PI * 2);
          x.fill();
          x.lineWidth = 6;
          x.beginPath();
          for (let i = 0; i < 5; i++) {
            const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
            x.moveTo(wx + Math.cos(a) * 12, 768 + Math.sin(a) * 12);
            x.lineTo(wx + Math.cos(a) * 42, 768 + Math.sin(a) * 42);
          }
          x.stroke();
        }
        x.restore();
      };
      return { path: p, hole: { x: 512, y: 472 }, full: { x: 58, y: 424, w: 894, h: 418 }, box: { x: 150, y: 590, w: 700, h: 104 }, art: { x: 146, y: 586, w: 708, h: 112 }, detail };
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
