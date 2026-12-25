const motion = matchMedia("(prefers-reduced-motion: no-preference)");
const sectionNav = document.querySelector<HTMLElement>("[data-section-nav]");
const header = document.querySelector<HTMLElement>(".site-header");
const stops = Array.from(
  sectionNav?.querySelectorAll<HTMLAnchorElement>("a") ?? [],
).flatMap((link) => {
  const section = document.getElementById(link.hash.slice(1));
  return section ? [{ link, section }] : [];
});
const viewport = document.documentElement;
const edgeTolerance = 3;

function headerHeight() {
  return header?.getBoundingClientRect().height ?? 0;
}

function getPositions(position = window.scrollY) {
  const bottom = viewport.scrollHeight - viewport.clientHeight;
  return stops.map(({ section }) => {
    const naturalTop =
      section === header
        ? 0
        : Math.max(
            0,
            Math.round(
              section.getBoundingClientRect().top + position - headerHeight(),
            ),
          );
    return { top: Math.min(bottom, naturalTop), naturalTop };
  });
}

// Let tall sections scroll naturally until their final screenful, then advance one stop.
function getStep(
  direction: number,
  distance: number,
  position = window.scrollY,
) {
  const positions = getPositions();
  const index = positions.findLastIndex(
    ({ top }) => top <= position + edgeTolerance,
  );
  const current = positions[index];
  if (!current) return;

  if (direction < 0) {
    const offset = position - current.top;
    if (offset > edgeTolerance)
      return distance >= offset ? current.top : undefined;
    return positions.findLast(({ top }) => top < current.top - edgeTolerance)
      ?.top;
  }

  const next = positions.find(({ top }) => top > current.top + edgeTolerance);
  if (!next) return;

  const readingEnd = Math.min(
    next.top,
    Math.max(
      current.top,
      next.naturalTop - viewport.clientHeight + headerHeight(),
    ),
  );
  if (position >= readingEnd - edgeTolerance) return next.top;
  if (position + distance > readingEnd) return readingEnd;
}

function moveTo(top: number) {
  window.scrollTo({ top, behavior: motion.matches ? "smooth" : "instant" });
}

let active = stops.findIndex(({ link }) => link.hasAttribute("aria-current"));
let frame = 0;

function updateCurrentStop() {
  frame = 0;
  const position = window.scrollY;
  const bottom = viewport.scrollHeight - viewport.clientHeight;
  const readingLine =
    headerHeight() + Math.min(42, viewport.clientHeight * 0.06);
  let current = stops.findLastIndex(
    ({ section }) => section.getBoundingClientRect().top <= readingLine,
  );

  if (position >= bottom - edgeTolerance) current = stops.length - 1;
  if (current === active) return;

  stops[active]?.link.removeAttribute("aria-current");
  stops[current]?.link.setAttribute("aria-current", "location");
  active = current;
}

function scheduleCurrentStop() {
  if (!frame) frame = requestAnimationFrame(updateCurrentStop);
}

// When the scroll comes to rest between section stops, ease into the nearest frame:
// tall sections stay readable, short sections always settle aligned.
let lastDir = 0;
let lastY = window.scrollY;
let settleTimer: ReturnType<typeof setTimeout> | undefined;

function settleScroll() {
  const positions = getPositions();
  const position = window.scrollY;
  const index = positions.findLastIndex(
    ({ top }) => top <= position + edgeTolerance,
  );
  const current = positions[index];
  const next = positions[index + 1];
  if (!current || !next) return;

  const readingEnd = Math.min(
    next.top,
    Math.max(
      current.top,
      next.naturalTop - viewport.clientHeight + headerHeight(),
    ),
  );
  if (position <= readingEnd + edgeTolerance) return;

  moveTo(lastDir < 0 ? readingEnd : next.top);
}

function onScroll() {
  scheduleCurrentStop();
  const y = window.scrollY;
  if (y !== lastY) lastDir = y > lastY ? 1 : -1;
  lastY = y;
  clearTimeout(settleTimer);
  settleTimer = setTimeout(settleScroll, 140);
}

updateCurrentStop();
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", scheduleCurrentStop);
window.addEventListener("pageshow", scheduleCurrentStop);

sectionNav?.addEventListener("click", (event) => {
  if (
    event.defaultPrevented ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return;
  const link =
    event.target instanceof Element
      ? event.target.closest<HTMLAnchorElement>("a")
      : null;
  const index = stops.findIndex((stop) => stop.link === link);
  if (index < 0) return;

  event.preventDefault();
  const top = getPositions()[index]?.top;
  if (top === undefined) return;
  history.pushState(null, "", link!.hash);
  moveTo(top);
});

let lastWheelTime = -Infinity;
let lastWheelDirection = 0;
let gestureHandled = false;
let nativeScrollUntil = 0;

function isNavigationControl(target: EventTarget | null) {
  return (
    target instanceof Element && target.closest(".mobile-menu[open]") !== null
  );
}

window.addEventListener(
  "wheel",
  (event) => {
    if (
      event.defaultPrevented ||
      !event.cancelable ||
      event.ctrlKey ||
      event.shiftKey ||
      Math.abs(event.deltaY) <= Math.abs(event.deltaX) ||
      isNavigationControl(event.target)
    )
      return;

    // Trackpads stream many small pixel deltas with momentum; let those scroll natively.
    // Mouse wheels emit discrete notches (deltaMode 1, or ~100px jumps) and keep the snap.
    if (event.deltaMode === 0 && Math.abs(event.deltaY) < 60) {
      nativeScrollUntil = event.timeStamp + 250;
      return;
    }
    if (event.timeStamp < nativeScrollUntil) return;

    const direction = Math.sign(event.deltaY);
    const gap = event.timeStamp - lastWheelTime;
    // Mouse-wheel notches are separate actions; trackpad momentum belongs to one gesture.
    const gestureGap =
      event.deltaMode === 0 && Math.abs(event.deltaY) < 70 ? 170 : 75;
    if (gap > gestureGap || direction !== lastWheelDirection)
      gestureHandled = false;
    lastWheelTime = event.timeStamp;
    lastWheelDirection = direction;

    if (gestureHandled) {
      event.preventDefault();
      return;
    }

    const unit =
      event.deltaMode === 1
        ? 16
        : event.deltaMode === 2
          ? viewport.clientHeight
          : 1;
    const next = getStep(direction, Math.abs(event.deltaY) * unit);
    if (next === undefined) return;

    event.preventDefault();
    gestureHandled = true;
    moveTo(next);
  },
  { passive: false },
);

window.addEventListener("keydown", (event) => {
  if (
    event.defaultPrevented ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    (event.key !== "PageDown" && event.key !== "PageUp") ||
    (event.target instanceof Element &&
      event.target.closest(
        "input, textarea, select, [contenteditable], summary",
      ))
  )
    return;

  const next = getStep(
    event.key === "PageDown" ? 1 : -1,
    viewport.clientHeight,
  );
  if (next === undefined) return;

  event.preventDefault();
  if (!event.repeat) moveTo(next);
});
