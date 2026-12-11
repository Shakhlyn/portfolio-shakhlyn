/**
 * localStorage key for the theme preference.
 *
 * The pre-paint inline script in src/app/layout.tsx interpolates this
 * constant into its source at build time, so the script and `useTheme` read
 * the same key by construction.
 */
export const THEME_STORAGE_KEY = 'portfolio-theme';

export const DARK_CLASS = 'dark';

export const PREFERS_DARK_QUERY = '(prefers-color-scheme: dark)';
