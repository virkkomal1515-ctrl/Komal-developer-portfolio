import { useRef, useState } from 'react';

/** In-app navigation: scrolls the app's own main pane to a `[data-section]` and tracks the active item. */
export const useAppNav = <T extends string>(initial: T) => {
  const mainRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<T>(initial);

  const go = (id: T) => {
    setActive(id);
    mainRef.current?.querySelector<HTMLElement>(`[data-section="${id}"]`)?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  };

  return { mainRef, active, go };
};
