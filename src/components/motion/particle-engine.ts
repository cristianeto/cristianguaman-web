import { portraitPoints } from "./portrait-points";
import type { Point } from "./sample-points";
import { watchHold } from "./watch-hold";

const GLYPHS = ["0", "1", "{", "}", "<", ">", "/", ";", "=", "(", ")"];
const AWAY = -9999;
const PORTRAIT = "/hero/portrait.webp";
/** The units the figure is laid out in: the shape of the photo. */
const FIGURE = { width: 418, height: 480 };
/** The photo is read at more than one pixel per unit, for a finer face. */
const DETAIL = 1.25;

type Particle = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  pull: number;
};

/** Animates the portrait. Returns the teardown. */
export function startParticles(canvas: HTMLCanvasElement, still: boolean) {
  const context = canvas.getContext("2d");
  if (!context) return () => {};

  const count = window.innerWidth < 600 ? 5500 : 13000;
  // A copy of the photo to read its pixels from. Empty until it has loaded.
  const reading = document.createElement("canvas");
  reading.width = Math.round(FIGURE.width * DETAIL);
  reading.height = Math.round(FIGURE.height * DETAIL);
  const board = reading.getContext("2d", { willReadFrequently: true })!;
  const photo = new Image();
  let targets: Point[] = [];
  let sampledDark: boolean | undefined;
  const particles: Particle[] = Array.from({ length: count }, () => ({
    x: (Math.random() - 0.5) * 1400,
    y: (Math.random() - 0.5) * 1400,
    z: (Math.random() - 0.5) * 900,
    vx: 0,
    vy: 0,
    vz: 0,
    pull: 0.012 + Math.random() * 0.025,
  }));

  let width = 0;
  let height = 0;
  let scale = 1;
  /** Where the middle of the figure is: it stands on the lower edge of the canvas. */
  let middleY = 0;
  let pointerX = AWAY;
  let pointerY = AWAY;
  let turnX = 0;
  let turnY = 0;
  let frame = 0;
  let visible = true;
  const colors = { main: "", bright: "", lens: "", card: "" };

  const readColors = () => {
    const style = getComputedStyle(canvas);
    colors.main = style.getPropertyValue("--brand");
    colors.bright = style.getPropertyValue("--foreground");
    colors.lens = style.getPropertyValue("--primary");
    colors.card = style.getPropertyValue("--card");
  };

  /** The points depend on the theme: what is drawn on black is left blank on white. */
  const sample = () => {
    const dark = document.documentElement.classList.contains("dark");
    if (!photo.complete || !photo.naturalWidth || dark === sampledDark) return;
    sampledDark = dark;
    const { data } = board.getImageData(0, 0, reading.width, reading.height);
    targets = portraitPoints(data, reading.width, reading.height, count, dark).map(([x, y, z]) => [
      x / DETAIL,
      y / DETAIL,
      z,
    ]);
  };

  const lensRadius = () => Math.min(width, height) * 0.2;

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio, 2);
    ({ width, height } = canvas.getBoundingClientRect());
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    scale = Math.min(width / FIGURE.width, (height * 0.94) / FIGURE.height);
    middleY = height - (FIGURE.height / 2) * scale;
  };

  /** Inside the lens the particles give way to the picture they are drawn from. */
  const drawLens = (radius: number) => {
    context.save();
    context.beginPath();
    context.arc(pointerX, pointerY, radius, 0, Math.PI * 2);
    context.clip();
    context.fillStyle = colors.card;
    context.fillRect(0, 0, width, height);
    // A soft light behind the figure, so that a dark suit stands out on a dark card.
    const glow = context.createRadialGradient(pointerX, pointerY, 0, pointerX, pointerY, radius);
    glow.addColorStop(0, colors.lens);
    glow.addColorStop(1, "transparent");
    context.globalAlpha = 0.22;
    context.fillStyle = glow;
    context.fillRect(0, 0, width, height);
    context.globalAlpha = 1;
    context.translate(width / 2, middleY);
    context.scale(scale, scale);
    context.imageSmoothingQuality = "high";
    // The photo itself, not the small copy, so that it stays sharp.
    context.drawImage(photo, -FIGURE.width / 2, -FIGURE.height / 2, FIGURE.width, FIGURE.height);
    context.restore();
    context.strokeStyle = colors.lens;
    context.lineWidth = 2;
    context.beginPath();
    context.arc(pointerX, pointerY, radius, 0, Math.PI * 2);
    context.stroke();
  };

  const draw = (time: number) => {
    context.clearRect(0, 0, width, height);
    const centerX = width / 2;
    const centerY = middleY;
    const inside = pointerX > 0 && pointerX < width && pointerY > 0 && pointerY < height;

    if (!still) {
      const goalY = inside ? ((pointerX - centerX) / width) * 0.7 : Math.sin(time / 2400) * 0.18;
      const goalX = inside ? ((pointerY - centerY) / height) * 0.35 : 0;
      turnY += (goalY - turnY) * 0.05;
      turnX += (goalX - turnX) * 0.05;
    }
    const sinY = Math.sin(turnY);
    const cosY = Math.cos(turnY);
    const sinX = Math.sin(turnX);
    const cosX = Math.cos(turnX);
    const scanLine = still ? Number.NaN : ((time / 9) % 760) - 380;
    context.font = "600 11px monospace";

    particles.forEach((p, i) => {
      if (!targets[i]) return;
      const [targetX, targetY, targetZ] = targets[i];
      if (still) {
        p.x = targetX;
        p.y = targetY;
        p.z = targetZ;
      } else {
        p.vx = (p.vx + (targetX - p.x) * p.pull) * 0.84;
        p.vy = (p.vy + (targetY - p.y) * p.pull) * 0.84;
        p.vz = (p.vz + (targetZ - p.z) * p.pull) * 0.84;
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;
      }
      const x = p.x * cosY + p.z * sinY;
      const depth = p.z * cosY - p.x * sinY;
      const y = p.y * cosX - depth * sinX;
      const z = depth * cosX + p.y * sinX;
      const perspective = 600 / (600 - z);
      const screenX = centerX + x * perspective * scale;
      const screenY = centerY + y * perspective * scale;

      const lit = Math.abs(p.y - scanLine) < 9;
      context.globalAlpha = lit ? 1 : Math.max(0.3, Math.min(1, 0.72 + z / 130));
      context.fillStyle = lit ? colors.bright : colors.main;
      if (i % 41 === 0) {
        context.fillText(GLYPHS[(i + Math.floor(time / 400)) % GLYPHS.length], screenX, screenY);
      } else {
        const size = (lit ? 2.2 : 1.35) * perspective * Math.max(0.8, scale);
        context.fillRect(screenX, screenY, size, size);
      }
    });

    context.globalAlpha = 1;
    if (inside) drawLens(lensRadius());
  };

  const loop = (time: number) => {
    draw(time);
    frame = requestAnimationFrame(loop);
  };

  /** Animates only while there is something to see. */
  const update = () => {
    cancelAnimationFrame(frame);
    const running = !still && visible && !document.hidden;
    canvas.dataset.state = still ? "still" : running ? "running" : "paused";
    if (running) frame = requestAnimationFrame(loop);
    else if (still) draw(0);
  };

  const place = (clientX: number, clientY: number) => {
    const rect = canvas.getBoundingClientRect();
    pointerX = clientX - rect.left;
    pointerY = clientY - rect.top;
    if (still) draw(0);
  };
  const hide = () => {
    pointerX = pointerY = AWAY;
    if (still) draw(0);
  };
  // Fingers go through the touch handlers below: they also have to scroll the page.
  const movePointer = (event: PointerEvent) => {
    if (event.pointerType !== "touch") place(event.clientX, event.clientY);
  };
  const leavePointer = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    if (event.type === "pointerup" && event.pointerType === "mouse") return;
    hide();
  };
  const scatter = (force: number) => {
    for (const p of particles) {
      p.vx += (Math.random() - 0.5) * force - p.y * 0.03;
      p.vy += (Math.random() - 0.5) * force + p.x * 0.03;
      p.vz += (Math.random() - 0.5) * force * 1.6;
    }
  };
  const burst = (event: PointerEvent) => {
    movePointer(event);
    const target = event.target as Element;
    if (!still && !target.closest("a, button, input, label")) scatter(34);
  };
  const stopHold = watchHold(canvas, {
    // Above the finger, so the fingertip does not cover what the lens shows.
    move: (x, y) => place(x, y - lensRadius() - 16),
    end: hide,
  });

  const sizeObserver = new ResizeObserver(() => {
    resize();
    if (still) draw(0);
  });
  const viewObserver = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    update();
  });
  // next-themes switches the theme by changing the class of <html>.
  const themeObserver = new MutationObserver(() => {
    readColors();
    sample();
    if (still) draw(0);
  });

  readColors();
  resize();
  photo.onload = () => {
    board.imageSmoothingQuality = "high";
    board.drawImage(photo, 0, 0, reading.width, reading.height);
    sample();
    if (still) draw(0);
  };
  photo.src = PORTRAIT;
  sizeObserver.observe(canvas);
  viewObserver.observe(canvas);
  themeObserver.observe(document.documentElement, { attributeFilter: ["class"] });
  document.addEventListener("visibilitychange", update);
  window.addEventListener("pointermove", movePointer);
  window.addEventListener("pointerdown", burst);
  window.addEventListener("pointerup", leavePointer);
  window.addEventListener("pointercancel", leavePointer);
  update();

  return () => {
    photo.onload = null;
    cancelAnimationFrame(frame);
    stopHold();
    sizeObserver.disconnect();
    viewObserver.disconnect();
    themeObserver.disconnect();
    document.removeEventListener("visibilitychange", update);
    window.removeEventListener("pointermove", movePointer);
    window.removeEventListener("pointerdown", burst);
    window.removeEventListener("pointerup", leavePointer);
    window.removeEventListener("pointercancel", leavePointer);
  };
}
