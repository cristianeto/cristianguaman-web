/** How long a finger rests on the element before the gesture takes over from scrolling. */
const HOLD_MS = 250;
const SLOP = 10;
/** Touches on these keep their normal behaviour: activating, or selecting text. */
const IGNORED = "a, button, input, label, h1, h2, li, p";

type HoldHandlers = {
  /** Whether there is something to reveal right now. */
  enabled: () => boolean;
  /** Viewport coordinates of the finger, once it is holding. */
  move: (x: number, y: number) => void;
  end: () => void;
};

/** Stops a long press from selecting text or showing the iOS callout. */
function lockSelection(locked: boolean) {
  const { style } = document.documentElement;
  for (const property of ["user-select", "-webkit-user-select", "-webkit-touch-callout"]) {
    if (locked) style.setProperty(property, "none");
    else style.removeProperty(property);
  }
}

/**
 * Press and hold over `element`, then drag. A swipe still scrolls the page. It listens on
 * the window because other content lies on top of the element. Returns the teardown.
 */
export function watchHold(element: HTMLElement, { enabled, move, end }: HoldHandlers) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let touching = false;
  let holding = false;
  let startX = 0;
  let startY = 0;

  const release = () => {
    clearTimeout(timer);
    if (touching) lockSelection(false);
    touching = false;
    if (!holding) return;
    holding = false;
    element.dataset.lens = "off";
    end();
  };

  const start = (event: TouchEvent) => {
    release();
    if (!enabled() || event.touches.length !== 1 || (event.target as Element).closest(IGNORED))
      return;

    const { clientX: x, clientY: y } = event.touches[0];
    const rect = element.getBoundingClientRect();
    if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) return;

    touching = true;
    startX = x;
    startY = y;
    lockSelection(true);
    timer = setTimeout(() => {
      holding = true;
      element.dataset.lens = "on";
      move(x, y);
    }, HOLD_MS);
  };

  const drag = (event: TouchEvent) => {
    const { clientX: x, clientY: y } = event.touches[0];
    if (holding) {
      event.preventDefault();
      move(x, y);
    } else if (Math.hypot(x - startX, y - startY) > SLOP) {
      release(); // It is a swipe: let the page scroll.
    }
  };

  const blockMenu = (event: Event) => {
    if (touching) event.preventDefault();
  };

  window.addEventListener("touchstart", start, { passive: true });
  window.addEventListener("touchmove", drag, { passive: false });
  window.addEventListener("touchend", release);
  window.addEventListener("touchcancel", release);
  window.addEventListener("contextmenu", blockMenu);

  return () => {
    release();
    window.removeEventListener("touchstart", start);
    window.removeEventListener("touchmove", drag);
    window.removeEventListener("touchend", release);
    window.removeEventListener("touchcancel", release);
    window.removeEventListener("contextmenu", blockMenu);
  };
}
