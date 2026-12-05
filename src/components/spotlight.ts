import type { PointerEvent } from "react";

// Pointer handlers for the `spotlight` (cursor-following border glow) and `tilt` utilities.
// They only set CSS custom properties; the visuals live in src/styles.css.
const MAX_TILT_DEG = 3;

export function spotlightMove(event: PointerEvent<HTMLElement>, tilt = false) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  el.style.setProperty("--mx", `${x}px`);
  el.style.setProperty("--my", `${y}px`);
  if (tilt && event.pointerType === "mouse") {
    const rx = ((y / rect.height) - 0.5) * -2 * MAX_TILT_DEG;
    const ry = ((x / rect.width) - 0.5) * 2 * MAX_TILT_DEG;
    el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
  }
}

export function spotlightLeave(event: PointerEvent<HTMLElement>) {
  const el = event.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}

export const spotlight = { onPointerMove: (e: PointerEvent<HTMLElement>) => spotlightMove(e) };
export const spotlightTilt = {
  onPointerMove: (e: PointerEvent<HTMLElement>) => spotlightMove(e, true),
  onPointerLeave: spotlightLeave,
};
