import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { readStoredString, writeStored } from '../lib/storage';

export type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'kpk-theme';

const getInitialMode = (): ThemeMode => {
  if (typeof window === 'undefined') return 'light';
  const stored = readStoredString(STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { ready: Promise<void> };
};

/**
 * Theme mode persisted to localStorage and mirrored to <html data-theme>.
 * Uses the View Transitions API (where supported) for a circular reveal
 * that grows from the toggle button.
 */
export const useThemeMode = () => {
  const [mode, setMode] = useState<ThemeMode>(getInitialMode);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    writeStored(STORAGE_KEY, mode);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', mode === 'dark' ? '#12110f' : '#f3eee6');
  }, [mode]);

  const toggle = useCallback((origin?: { x: number; y: number }) => {
    const next: ThemeMode = mode === 'dark' ? 'light' : 'dark';
    const doc = document as ViewTransitionDocument;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (!doc.startViewTransition || reduceMotion) {
      setMode(next);
      return;
    }

    const x = origin?.x ?? window.innerWidth / 2;
    const y = origin?.y ?? 0;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = doc.startViewTransition(() => {
      flushSync(() => setMode(next));
      document.documentElement.dataset.theme = next;
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    });
  }, [mode]);

  return { mode, toggle };
};
