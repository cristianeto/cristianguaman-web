/** Who is reading. The server, and the page without JavaScript, show the client version. */
export type Audience = "client" | "recruiter";

const KEY = "audience";

export const readAudience = (): Audience =>
  document.documentElement.dataset.audience === "recruiter" ? "recruiter" : "client";

export function savedAudience(): Audience {
  try {
    return localStorage.getItem(KEY) === "recruiter" ? "recruiter" : "client";
  } catch {
    return "client"; // Storage can be blocked.
  }
}

/** Both versions are in the page; this attribute decides which one is shown. */
export function applyAudience(audience: Audience) {
  document.documentElement.dataset.audience = audience;
}

export function chooseAudience(audience: Audience) {
  applyAudience(audience);
  try {
    localStorage.setItem(KEY, audience);
  } catch {
    // The choice then lasts for this visit only.
  }
}

export function watchAudience(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-audience"] });
  return () => observer.disconnect();
}

/** Runs before the first paint, so a returning recruiter never sees the other version. */
export const audienceScript = `try{if(localStorage.getItem("${KEY}")==="recruiter")document.documentElement.dataset.audience="recruiter"}catch(e){}`;
