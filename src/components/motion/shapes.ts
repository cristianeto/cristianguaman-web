/** Size of the drawing board every shape is painted on. */
export const BOARD = { width: 400, height: 480 } as const;

export type ShapeName = "person" | "calendar" | "scissors" | "pin" | "brackets";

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

function disc(g: CanvasRenderingContext2D, x: number, y: number, radius: number) {
  g.beginPath();
  g.arc(x, y, radius, 0, Math.PI * 2);
  g.fill();
}

function polyline(g: CanvasRenderingContext2D, ...points: [number, number][]) {
  g.beginPath();
  for (const [x, y] of points) g.lineTo(x, y);
  g.stroke();
}

/** A calendar with a medical cross. */
function calendar(g: CanvasRenderingContext2D) {
  g.strokeStyle = g.fillStyle = gray(190);
  g.lineWidth = 8;
  g.beginPath();
  g.roundRect(45, 100, 310, 290, 14);
  g.stroke();
  g.fillRect(49, 165, 302, 10);
  g.fillStyle = gray(255);
  g.fillRect(120, 70, 20, 62);
  g.fillRect(260, 70, 20, 62);
  g.fillRect(178, 215, 44, 140);
  g.fillRect(130, 263, 140, 44);
}

function scissors(g: CanvasRenderingContext2D) {
  g.lineCap = "round";
  g.strokeStyle = gray(230);
  g.lineWidth = 22;
  polyline(g, [120, 70], [255, 318]);
  polyline(g, [280, 70], [145, 318]);
  g.lineWidth = 20;
  g.strokeStyle = gray(180);
  for (const x of [125, 275]) {
    g.beginPath();
    g.arc(x, 365, 48, 0, Math.PI * 2);
    g.stroke();
  }
  g.fillStyle = gray(255);
  disc(g, 200, 218, 16);
}

/** A map marker at the end of a route. */
function pin(g: CanvasRenderingContext2D) {
  g.fillStyle = gray(200);
  g.beginPath();
  g.moveTo(200, 330);
  g.bezierCurveTo(120, 230, 95, 190, 95, 150);
  g.arc(200, 150, 105, Math.PI, 0);
  g.bezierCurveTo(305, 190, 280, 230, 200, 330);
  g.fill();
  g.globalCompositeOperation = "destination-out";
  disc(g, 200, 148, 42);
  g.globalCompositeOperation = "source-over";
  g.strokeStyle = gray(255);
  g.lineWidth = 12;
  g.setLineDash([26, 20]);
  g.beginPath();
  g.moveTo(40, 440);
  g.bezierCurveTo(130, 360, 250, 470, 360, 390);
  g.stroke();
  g.setLineDash([]);
}

/** The </> of source code. */
function brackets(g: CanvasRenderingContext2D) {
  g.lineCap = g.lineJoin = "round";
  g.lineWidth = 30;
  g.strokeStyle = gray(230);
  polyline(g, [130, 140], [45, 240], [130, 340]);
  polyline(g, [270, 140], [355, 240], [270, 340]);
  g.strokeStyle = gray(160);
  polyline(g, [232, 110], [168, 370]);
}

export const SHAPES: Record<ShapeName, (g: CanvasRenderingContext2D) => void> = {
  person,
  calendar,
  scissors,
  pin,
  brackets,
};

/** Paints a shape on a board of its own. */
export function paintShape(name: ShapeName) {
  const board = document.createElement("canvas");
  board.width = BOARD.width;
  board.height = BOARD.height;
  const g = board.getContext("2d");
  if (g) SHAPES[name](g);
  return board;
}
