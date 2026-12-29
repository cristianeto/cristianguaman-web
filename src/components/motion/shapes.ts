/** Size of the drawing board every shape is painted on. */
export const BOARD = { width: 400, height: 480 } as const;

export type ShapeName = "person";

const gray = (value: number) => `rgb(${value},${value},${value})`;

/** A silhouette that stands in for the photo until it arrives. */
function person(g: CanvasRenderingContext2D) {
  const head = g.createRadialGradient(178, 114, 9, 200, 140, 86);
  head.addColorStop(0, gray(255));
  head.addColorStop(1, gray(40));
  g.fillStyle = head;
  g.beginPath();
  g.arc(200, 140, 86, 0, Math.PI * 2);
  g.fill();

  g.fillStyle = gray(120);
  g.fillRect(172, 205, 56, 60);

  const body = g.createRadialGradient(200, 300, 20, 200, 400, 210);
  body.addColorStop(0, gray(220));
  body.addColorStop(1, gray(50));
  g.fillStyle = body;
  g.beginPath();
  g.moveTo(30, 478);
  g.bezierCurveTo(36, 310, 120, 252, 200, 252);
  g.bezierCurveTo(280, 252, 364, 310, 370, 478);
  g.fill();

  // Hair is brighter; eyes, nose and mouth are carved out so it reads as a face.
  g.save();
  g.beginPath();
  g.arc(200, 140, 88, 0, Math.PI * 2);
  g.clip();
  g.fillStyle = gray(190);
  g.beginPath();
  g.moveTo(100, 40);
  g.lineTo(300, 40);
  g.lineTo(300, 140);
  g.bezierCurveTo(270, 78, 190, 112, 150, 88);
  g.bezierCurveTo(130, 100, 115, 118, 100, 140);
  g.fill();
  g.restore();

  g.globalCompositeOperation = "destination-out";
  g.fillStyle = g.strokeStyle = "#000";
  g.lineCap = "round";
  g.lineWidth = 11;
  const curve = (x: number, y: number, cx: number, cy: number, ex: number, ey: number) => {
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(cx, cy, ex, ey);
    g.stroke();
  };
  curve(146, 128, 166, 116, 186, 126);
  curve(214, 126, 234, 116, 254, 128);
  for (const x of [166, 234]) {
    g.beginPath();
    g.ellipse(x, 146, 13, 8, 0, 0, Math.PI * 2);
    g.fill();
  }
  curve(202, 148, 196, 176, 190, 180);
  curve(172, 198, 200, 214, 228, 198);
  curve(156, 268, 200, 330, 244, 268);
  g.globalCompositeOperation = "source-over";
}

export const SHAPES: Record<ShapeName, (g: CanvasRenderingContext2D) => void> = { person };
