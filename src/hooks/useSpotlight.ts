import type { PointerEvent } from 'react';

/** Writes the pointer position into CSS vars so `.spotlight` cards can glow under the cursor. */
export const handleSpotlight = (event: PointerEvent<HTMLElement>) => {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
};
