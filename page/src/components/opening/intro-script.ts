// Runs in <head> before first paint. Marks the page for the opening sequence
// (html[data-intro="play"]) once per browser session, never for visitors who
// prefer reduced motion. Kept in a plain module (not "use client") so the
// server layout receives the actual string.
export const INTRO_SEEN_KEY = "pampam:intro-seen";

export const INTRO_SCRIPT = `try{if(!sessionStorage.getItem(${JSON.stringify(
  INTRO_SEEN_KEY,
)})&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.intro="play"}}catch(e){}`;
