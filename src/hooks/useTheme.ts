import { useCallback, useEffect, useSyncExternalStore } from 'react';

import { DARK_CLASS, PREFERS_DARK_QUERY, THEME_STORAGE_KEY } from '@/constants/theme';
import type { Theme } from '@/types/theme.types';

interface UseThemeResult {
  theme: Theme;
  toggleTheme: () => void;
}

/**
 * The `dark` class on <html> is the single source of truth. The pre-paint
 * script in the root layout sets it before React exists; this hook reads it
 * rather than re-resolving from localStorage, so the two cannot disagree.
 */
const readAppliedTheme = (): Theme =>
  document.documentElement.classList.contains(DARK_CLASS) ? 'dark' : 'light';

/** Re-renders whenever the class on <html> changes, whoever changed it. */
const subscribe = (onChange: () => void): (() => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });

  return () => {
    observer.disconnect();
  };
};

/**
 * The prerendered HTML cannot know the visitor's theme. Only the toggle's icon
 * reads this, and it corrects during hydration; the page colours come from the
 * class the pre-paint script already set, so nothing flashes.
 */
const getServerSnapshot = (): Theme => 'light';

const applyTheme = (theme: Theme): void => {
  document.documentElement.classList.toggle(DARK_CLASS, theme === 'dark');
};

const hasStoredPreference = (): boolean => {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) !== null;
  } catch {
    // localStorage throws in Safari private mode and some embedded webviews.
    return false;
  }
};

export const useTheme = (): UseThemeResult => {
  const theme = useSyncExternalStore(subscribe, readAppliedTheme, getServerSnapshot);

  useEffect(() => {
    const query = window.matchMedia(PREFERS_DARK_QUERY);

    const handleChange = (event: MediaQueryListEvent): void => {
      /*
       * Follow the OS only while the visitor has never made an explicit choice.
       * Following it afterwards would override the user, which is worse than
       * not following it at all.
       */
      if (hasStoredPreference()) return;

      applyTheme(event.matches ? 'dark' : 'light');
    };

    query.addEventListener('change', handleChange);

    return () => {
      query.removeEventListener('change', handleChange);
    };
  }, []);

  /*
   * Only an explicit toggle is persisted. Persisting on mount, as this hook
   * used to, stored a preference on every first visit, which switched off the
   * OS-following above for everyone before they had chosen anything.
   */
  const toggleTheme = useCallback((): void => {
    const next: Theme = readAppliedTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Persistence is best-effort; the session still works without it.
    }
  }, []);

  return { theme, toggleTheme };
};
