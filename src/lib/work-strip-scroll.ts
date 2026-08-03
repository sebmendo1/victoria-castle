const DRAG_THRESHOLD_PX = 6;
const TRACKPAD_BOOST = 1.15;
const MOUSE_WHEEL_BOOST = 1.85;
const SHIFT_WHEEL_BOOST = 1.5;

function getMaxScroll(strip: HTMLElement) {
  return Math.max(0, strip.scrollWidth - strip.clientWidth);
}

function canScrollBy(strip: HTMLElement, delta: number) {
  const maxScroll = getMaxScroll(strip);
  if (maxScroll <= 0) return false;

  const epsilon = 2;
  const canScrollLeft = strip.scrollLeft > epsilon;
  const canScrollRight = strip.scrollLeft < maxScroll - epsilon;

  if (delta > 0) return canScrollRight;
  if (delta < 0) return canScrollLeft;
  return false;
}

function scrollStripBy(strip: HTMLElement, delta: number, boost: number) {
  if (!canScrollBy(strip, delta)) return false;
  strip.scrollLeft += delta * boost;
  return true;
}

/**
 * Wheel behavior for the work strip:
 * - Trackpad horizontal swipe scrolls the strip.
 * - Vertical wheel scrolls the strip horizontally when it can absorb the gesture.
 * - At horizontal edges, vertical wheel chains to the page.
 * - Shift + wheel always maps vertically to horizontal (mouse fallback).
 */
export function bindWorkStripWheel(strip: HTMLElement) {
  const onWheel = (event: WheelEvent) => {
    if (getMaxScroll(strip) <= 0) return;

    const { deltaX, deltaY, shiftKey } = event;
    const absX = Math.abs(deltaX);
    const absY = Math.abs(deltaY);

    // Trackpad horizontal swipe.
    if (absX > absY && absX > 0) {
      if (!scrollStripBy(strip, deltaX, TRACKPAD_BOOST)) return;
      event.preventDefault();
      return;
    }

    // Shift + wheel, or plain vertical wheel over the strip.
    if (absY > 0) {
      const delta = shiftKey ? deltaY : absY >= absX ? deltaY : 0;
      if (delta === 0) return;

      const boost = shiftKey ? SHIFT_WHEEL_BOOST : MOUSE_WHEEL_BOOST;
      if (!scrollStripBy(strip, delta, boost)) return;
      event.preventDefault();
    }
  };

  strip.addEventListener("wheel", onWheel, { passive: false });
  return () => strip.removeEventListener("wheel", onWheel);
}

/**
 * Click-drag scrolling for mouse and touch pointers. Ignores small movement so
 * card clicks still register.
 */
export function bindWorkStripDrag(strip: HTMLElement) {
  let isPointerDown = false;
  let didDrag = false;
  let activePointerId: number | null = null;
  let startX = 0;
  let startScrollLeft = 0;

  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0 || getMaxScroll(strip) <= 0) return;

    isPointerDown = true;
    didDrag = false;
    activePointerId = event.pointerId;
    startX = event.clientX;
    startScrollLeft = strip.scrollLeft;
  };

  const onPointerMove = (event: PointerEvent) => {
    if (!isPointerDown || event.pointerId !== activePointerId) return;

    const deltaX = event.clientX - startX;
    if (!didDrag && Math.abs(deltaX) < DRAG_THRESHOLD_PX) return;

    if (!didDrag) {
      didDrag = true;
      strip.classList.add("is-dragging");
      strip.setPointerCapture(event.pointerId);
    }

    event.preventDefault();
    strip.scrollLeft = startScrollLeft - deltaX;
  };

  const endDrag = (event: PointerEvent) => {
    if (event.pointerId !== activePointerId) return;

    isPointerDown = false;
    activePointerId = null;
    strip.classList.remove("is-dragging");

    if (strip.hasPointerCapture(event.pointerId)) {
      strip.releasePointerCapture(event.pointerId);
    }
  };

  const onClickCapture = (event: MouseEvent) => {
    if (!didDrag) return;
    event.preventDefault();
    event.stopPropagation();
    didDrag = false;
  };

  strip.addEventListener("pointerdown", onPointerDown);
  strip.addEventListener("pointermove", onPointerMove);
  strip.addEventListener("pointerup", endDrag);
  strip.addEventListener("pointercancel", endDrag);
  strip.addEventListener("click", onClickCapture, true);

  return () => {
    strip.removeEventListener("pointerdown", onPointerDown);
    strip.removeEventListener("pointermove", onPointerMove);
    strip.removeEventListener("pointerup", endDrag);
    strip.removeEventListener("pointercancel", endDrag);
    strip.removeEventListener("click", onClickCapture, true);
  };
}

/** Arrow keys nudge the strip when focused. */
export function bindWorkStripKeyboard(strip: HTMLElement) {
  const onKeyDown = (event: KeyboardEvent) => {
    if (getMaxScroll(strip) <= 0) return;

    let delta = 0;
    if (event.key === "ArrowRight") delta = 120;
    if (event.key === "ArrowLeft") delta = -120;
    if (delta === 0) return;

    if (!scrollStripBy(strip, delta, 1)) return;
    event.preventDefault();
  };

  strip.addEventListener("keydown", onKeyDown);
  return () => strip.removeEventListener("keydown", onKeyDown);
}
