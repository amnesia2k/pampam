import type { ViewTransitionInstance } from "react";

/**
 * "Out of the button" page transitions.
 *
 * Opening a detail page (/show, /recap, /press): the new page grows out of
 * the exact button that was pressed, from its shape to full screen, while the
 * home page sinks back and dims behind it.
 * Closing (Back button, a link home, or the browser back button): the exact
 * reverse — the page shrinks back into the button it came from and the home
 * page rises up again.
 *
 * React's <ViewTransition> hands us each page's snapshot (onEnter/onExit);
 * we animate it with the Web Animations API. Browsers without View
 * Transitions, and visitors with reduced motion, just navigate normally.
 */

type Box = { top: number; left: number; width: number; height: number; radius: number };

// React's runtime instance exposes the pseudo-elements; its types only show `name`.
type Pseudo = {
  animate(keyframes: Keyframe[], options: KeyframeAnimationOptions): Animation;
  getComputedStyle(): CSSStyleDeclaration;
};
type Instance = ViewTransitionInstance & { group: Pseudo; old: Pseudo; new: Pseudo };

type Click = { from: string; to: string; box: Box; index: number; at: number };

const OPEN = { duration: 820, easing: "cubic-bezier(.76,0,.24,1)" };
const CLOSE = { duration: 700, easing: "cubic-bezier(.65,0,.35,1)" };
const SINK = "scale(.92)";
const DIM = "brightness(.4) saturate(.6)";

let lastClick: Click | null = null;
// Which home-page button opened each detail page (its index among same-href links).
const openers = new Map<string, Click>();
// Hand-off from the detail page's callback to the home page's callback.
let homeOrigin: Box | null = null;
// The detail page the visitor opened from home, and where home was scrolled to.
let arrival: { path: string; scrollY: number } | null = null;
// Set when heading back to home, so home reopens where the visitor left it.
let returning = false;

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function boxOf(element: Element): Box {
  const rect = element.getBoundingClientRect();
  const radius = parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0;
  return { top: rect.top, left: rect.left, width: rect.width, height: rect.height, radius };
}

function centre(): Box {
  const size = 64;
  return {
    top: window.innerHeight / 2 - size / 2,
    left: window.innerWidth / 2 - size / 2,
    width: size,
    height: size,
    radius: size / 2,
  };
}

function viewport(): Box {
  return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight, radius: 0 };
}

function onScreen(box: Box) {
  return (
    box.width > 0 &&
    box.top + box.height > 0 &&
    box.left + box.width > 0 &&
    box.top < window.innerHeight &&
    box.left < window.innerWidth
  );
}

/** Where the snapshot's group sits on screen (its UA-set size + transform). */
function groupBounds(instance: Instance) {
  const style = instance.group.getComputedStyle();
  const matrix = new DOMMatrixReadOnly(style.transform === "none" ? undefined : style.transform);
  return {
    x: matrix.e,
    y: matrix.f,
    width: parseFloat(style.width) || window.innerWidth,
    height: parseFloat(style.height) || window.innerHeight,
  };
}

/** A clip-path that shows only `box` (screen coordinates) of the snapshot. */
function clipTo(instance: Instance, box: Box) {
  const g = groupBounds(instance);
  const top = box.top - g.y;
  const left = box.left - g.x;
  const right = g.x + g.width - (box.left + box.width);
  const bottom = g.y + g.height - (box.top + box.height);
  return `inset(${top}px ${right}px ${bottom}px ${left}px round ${box.radius}px)`;
}

function originIn(instance: Instance, box: Box) {
  const g = groupBounds(instance);
  return `${box.left + box.width / 2 - g.x}px ${box.top + box.height / 2 - g.y}px`;
}

function recentClick(to?: string) {
  if (!lastClick || performance.now() - lastClick.at > 2000) return null;
  if (to && lastClick.to !== to) return null;
  return lastClick;
}

/* ---------------------------------------------------------------- clicks */

function pathOf(href: string) {
  const url = new URL(href, window.location.href);
  return url.origin === window.location.origin ? url.pathname : null;
}

function recordClick(event: MouseEvent) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const target = (event.target as Element | null)?.closest<HTMLElement>("a[href], [data-morph-to]");
  if (!target) return;

  const from = window.location.pathname;
  const href = target.getAttribute("href");
  const to = href ? pathOf(href) : target.dataset.morphTo ?? null;
  // Same-page anchors (#shows) and external links don't change the page.
  if (!to || to === from || (target as HTMLAnchorElement).target === "_blank") return;

  const sameHref = href ? Array.from(document.querySelectorAll(`a[href="${CSS.escape(href)}"]`)) : [];
  const click: Click = {
    from,
    to,
    box: boxOf(target),
    index: Math.max(sameHref.indexOf(target), 0),
    at: performance.now(),
  };
  lastClick = click;
  if (from === "/") {
    openers.set(to, click);
    arrival = { path: to, scrollY: window.scrollY };
  } else if (to !== "/") {
    arrival = null; // detail -> detail: "back" is no longer the home page
  }
}

function onPopState() {
  if (window.location.pathname === "/") returning = true;
}

let listening = false;
export function listenForClicks() {
  if (listening) return;
  listening = true;
  // Capture phase: runs before next/link starts the navigation.
  document.addEventListener("click", recordClick, true);
  window.addEventListener("popstate", onPopState);
}

/** True when the page before this one (in history) is the home page. */
export function cameFromHome(path: string) {
  return arrival?.path === path;
}

/** The Back button is about to return home. */
export function markReturning() {
  returning = true;
}

/**
 * Called as the home page mounts (inside the view transition's update, before
 * the new snapshot), so home is already at the visitor's old spot when the
 * detail page shrinks back into its button.
 */
export function restoreHomeScroll() {
  if (!returning) return;
  returning = false;
  if (arrival) window.scrollTo({ top: arrival.scrollY, behavior: "instant" });
}

/* ------------------------------------------------------------ animations */

/** Detail page appears: grow out of the button that opened it. */
export function openSheet(instance: Instance, path: string) {
  if (reducedMotion()) return;
  const click = recentClick(path) ?? openers.get(path);
  const from = click?.box ?? centre();
  homeOrigin = from;

  const grow = instance.group.animate(
    [{ clipPath: clipTo(instance, from) }, { clipPath: clipTo(instance, viewport()) }],
    { ...OPEN, fill: "both" },
  );
  const settle = instance.new.animate(
    [
      { transform: "scale(1.06)", transformOrigin: originIn(instance, from), filter: "brightness(1.4)" },
      { transform: "none", transformOrigin: originIn(instance, from), filter: "none" },
    ],
    { ...OPEN, fill: "both" },
  );
  return () => {
    grow.cancel();
    settle.cancel();
  };
}

/** Detail page leaves: shrink back into the button it came from. */
export function closeSheet(instance: Instance, path: string) {
  if (reducedMotion()) return;
  const destination = recentClick()?.to ?? window.location.pathname;

  // Going to another detail page: just sink behind the new one.
  if (destination !== "/") {
    return sink(instance, "old", recentClick()?.box ?? centre());
  }

  const target = homeButtonFor(path) ?? recentClick()?.box ?? centre();
  homeOrigin = target;

  const shrink = instance.group.animate(
    [
      { clipPath: clipTo(instance, viewport()), opacity: 1 },
      { clipPath: clipTo(instance, target), opacity: 1, offset: 0.85 },
      { clipPath: clipTo(instance, target), opacity: 0 },
    ],
    { ...CLOSE, fill: "both" },
  );
  const press = instance.old.animate(
    [
      { transform: "none", transformOrigin: originIn(instance, target) },
      { transform: "scale(1.06)", transformOrigin: originIn(instance, target) },
    ],
    { ...CLOSE, fill: "both" },
  );
  return () => {
    shrink.cancel();
    press.cancel();
  };
}

/** The home-page button that opened `path`, if it is on screen now. */
function homeButtonFor(path: string) {
  const opener = openers.get(path);
  const links = Array.from(document.querySelectorAll(`a[href="${CSS.escape(path)}"]`));
  const candidates = opener && links[opener.index] ? [links[opener.index], ...links] : links;
  for (const link of candidates) {
    const box = boxOf(link);
    if (onScreen(box)) return box;
  }
  return null;
}

function sink(instance: Instance, which: "old" | "new", origin: Box) {
  const frames: Keyframe[] = [
    { transform: "none", filter: "none", transformOrigin: originIn(instance, origin) },
    { transform: SINK, filter: DIM, transformOrigin: originIn(instance, origin) },
  ];
  const animation = instance[which].animate(which === "old" ? frames : frames.reverse(), {
    ...(which === "old" ? OPEN : CLOSE),
    fill: "both",
  });
  return () => animation.cancel();
}

/**
 * Home page sinks (a detail page is opening) or rises (one is closing).
 * Runs a microtask later so the detail page has chosen the button first.
 */
export function moveHome(instance: Instance, which: "old" | "new") {
  if (reducedMotion()) return;
  let cancel: (() => void) | undefined;
  let cancelled = false;
  queueMicrotask(() => {
    if (cancelled) return;
    cancel = sink(instance, which, homeOrigin ?? centre());
    homeOrigin = null;
  });
  return () => {
    cancelled = true;
    cancel?.();
  };
}
