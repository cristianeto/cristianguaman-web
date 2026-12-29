import { gray } from "./gray";

type Point = [x: number, y: number];

function box(
  g: CanvasRenderingContext2D,
  [x, y, width, height]: [number, number, number, number],
  shade: number,
  fill = false,
) {
  g.strokeStyle = g.fillStyle = gray(shade);
  g.lineWidth = 8;
  g.beginPath();
  g.roundRect(x, y, width, height, 14);
  if (fill) g.fill();
  else g.stroke();
}

function line(g: CanvasRenderingContext2D, ...points: Point[]) {
  g.beginPath();
  for (const [x, y] of points) g.lineTo(x, y);
  g.stroke();
}

function dot(g: CanvasRenderingContext2D, [x, y]: Point, radius: number, shade = 230) {
  g.fillStyle = gray(shade);
  g.beginPath();
  g.arc(x, y, radius, 0, Math.PI * 2);
  g.fill();
}

/** A chat bubble with two sparks. */
function ai(g: CanvasRenderingContext2D) {
  g.strokeStyle = gray(190);
  g.lineWidth = 14;
  g.lineJoin = "round";
  g.beginPath();
  g.roundRect(45, 90, 310, 240, 45);
  g.stroke();
  line(g, [175, 330], [90, 405], [108, 330]);
  const spark = (x: number, y: number, r: number, shade: number) => {
    g.fillStyle = gray(shade);
    g.beginPath();
    g.moveTo(x, y - r);
    g.quadraticCurveTo(x, y, x + r, y);
    g.quadraticCurveTo(x, y, x, y + r);
    g.quadraticCurveTo(x, y, x - r, y);
    g.quadraticCurveTo(x, y, x, y - r);
    g.fill();
  };
  spark(182, 218, 92, 255);
  spark(285, 148, 40, 220);
}

function browser(g: CanvasRenderingContext2D) {
  box(g, [30, 90, 340, 290], 190);
  g.fillRect(34, 138, 332, 5);
  for (const x of [60, 84, 108]) dot(g, [x, 115], 8);
  box(g, [60, 170, 170, 26], 255, true);
  box(g, [60, 212, 120, 14], 110, true);
  box(g, [60, 250, 80, 30], 200, true);
  box(g, [252, 170, 90, 110], 150, true);
  for (const x of [60, 160, 260]) box(g, [x, 304, 80, 52], 120, true);
}

/** A dashboard: side menu, cards and a bar chart. */
function app(g: CanvasRenderingContext2D) {
  box(g, [30, 90, 340, 290], 190);
  box(g, [46, 108, 70, 254], 80, true);
  for (const x of [138, 220, 302]) box(g, [x, 110, 50, 56], 140, true);
  [90, 140, 70, 170, 120, 200].forEach((height, i) => {
    box(g, [140 + i * 36, 360 - height, 24, height], 255, true);
  });
}

function nodes(g: CanvasRenderingContext2D) {
  const centre: Point = [200, 230];
  const around: Point[] = [
    [70, 110],
    [330, 120],
    [60, 330],
    [330, 350],
    [205, 60],
    [190, 420],
  ];
  g.strokeStyle = gray(110);
  g.lineWidth = 6;
  for (const point of around) line(g, centre, point);
  dot(g, centre, 64);
  for (const point of around) dot(g, point, 30);
}

/** A speed gauge at full score. */
function speed(g: CanvasRenderingContext2D) {
  const arc = (to: number, shade: number) => {
    g.strokeStyle = gray(shade);
    g.lineWidth = 30;
    g.beginPath();
    g.arc(200, 290, 155, Math.PI, Math.PI * to);
    g.stroke();
  };
  arc(2, 100);
  arc(1.82, 255);
  g.lineWidth = 14;
  line(g, [200, 290], [290, 195]);
  dot(g, [200, 290], 24);
  g.font = "700 62px monospace";
  g.textAlign = "center";
  g.fillStyle = gray(220);
  g.fillText("100", 200, 380);
}

function layers(g: CanvasRenderingContext2D) {
  for (const [y, shade] of [
    [325, 110],
    [240, 170],
    [155, 250],
  ]) {
    g.fillStyle = gray(shade);
    g.beginPath();
    g.moveTo(200, y - 70);
    g.lineTo(365, y);
    g.lineTo(200, y + 70);
    g.lineTo(35, y);
    g.closePath();
    g.fill();
    g.globalCompositeOperation = "destination-out";
    g.lineWidth = 14;
    g.stroke();
    g.globalCompositeOperation = "source-over";
  }
}

function steps(g: CanvasRenderingContext2D) {
  [320, 250, 180, 110].forEach((y, i) => {
    box(g, [40 + i * 85, y, 70, 400 - y], 150 + i * 35, true);
  });
}

export const SERVICE_SHAPES = { ai, browser, app, nodes, speed, layers, steps };
