/** What the visitor said about being measured. It is asked again after a year. */
export type Decision = "accepted" | "rejected";

const KEY = "consent";
const YEAR = 365 * 24 * 60 * 60 * 1000;

export function parseDecision(raw: string | null, now: number): Decision | null {
  try {
    const { value, at } = JSON.parse(raw ?? "");
    const known = value === "accepted" || value === "rejected";
    return known && now - at < YEAR ? value : null;
  } catch {
    return null;
  }
}

let remembered: Decision | null = null; // For when storage is blocked.
let reopened = false;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

export function readDecision(): Decision | null {
  try {
    return parseDecision(localStorage.getItem(KEY), Date.now()) ?? remembered;
  } catch {
    return remembered;
  }
}

export const readPrompt = () => reopened || readDecision() === null;

export function watchConsent(listener: () => void) {
  listeners.add(listener);
  // An answer given in another tab counts in this one too.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function decide(value: Decision) {
  remembered = value;
  reopened = false;
  try {
    localStorage.setItem(KEY, JSON.stringify({ value, at: Date.now() }));
  } catch {
    // The choice then lasts for this visit only.
  }
  notify();
}

export function reopenPrompt() {
  reopened = true;
  notify();
}
