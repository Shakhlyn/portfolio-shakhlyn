import type { Metadata } from 'next';
import type { ReactElement, ReactNode } from 'react';

import { MotionProvider } from '@/components/layout/MotionProvider';
import { SiteShell } from '@/components/layout/SiteShell';
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '@/constants/site';
import { THEME_STORAGE_KEY } from '@/constants/theme';
import { SITE_DEFAULT_METADATA } from '@/lib/metadata';

import '@/styles/index.css';

/**
 * Site-wide defaults, prerendered into every page's <head>. Each route
 * overrides the title, description, canonical, and cards with its own
 * (`src/lib/metadata.ts`).
 *
 * `metadataBase` is what makes every relative URL below absolute. Without it
 * Next resolves `og:image` against a fallback host, and an unfurler fetching a
 * localhost URL renders no card at all.
 */
export const metadata: Metadata = {
  ...SITE_DEFAULT_METADATA,
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
};

/**
 * Applies the theme class before first paint. Inline and blocking by design:
 * deferred, it would run after paint, which is exactly the white flash it
 * exists to prevent. The storage key is interpolated from the same constant
 * `useTheme` reads, so the two cannot drift.
 */
const THEME_SCRIPT = `(function () {
  try {
    var stored = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (stored === null && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (error) {}
})();`;

/**
 * Motion prerenders every entrance and scroll reveal at its hidden state —
 * inline `opacity:0` plus an offset — and only JavaScript ever moves it to
 * visible. Without scripts that would be a page of invisible text, so a
 * no-script visitor (or a reader-mode extractor that runs none) gets the final
 * state instead. Matches only Motion's inline styles: nothing else in the app
 * sets `opacity` inline. `!important` is what lets a stylesheet beat an inline
 * style.
 */
const NO_SCRIPT_STYLE =
  '[style*="opacity:0"]{opacity:1!important;transform:none!important}';

interface RootLayoutProps {
  children: ReactNode;
}

const RootLayout = ({ children }: RootLayoutProps): ReactElement => (
  /*
   * suppressHydrationWarning: the theme script changes `class` before React
   * hydrates, so the attribute legitimately differs from the server render.
   *
   * data-scroll-behavior: index.css sets `scroll-behavior: smooth` for in-page
   * anchors. This tells Next to switch it off while it scrolls a route change
   * to the top, so changing page jumps instead of gliding through the old one.
   */
  <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
    <head>
      {/*
        Asks the Dark Reader extension to leave the site alone. The site ships
        its own dark theme, which Dark Reader's recolouring would fight — and
        it rewrites SVG attributes before React hydrates, which React reports
        as a hydration mismatch on every icon. A literal tag: the Metadata API
        drops an `other` entry with an empty value, and the tag needs none.
      */}
      <meta name="darkreader-lock" />
      <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      <noscript>
        <style>{NO_SCRIPT_STYLE}</style>
      </noscript>
    </head>
    {/*
      Extensions write attributes onto <body> before React hydrates
      (ColorZilla adds `cz-shortcut-listen`, Grammarly its own), which React
      reports as a mismatch. This ignores attribute differences on <body>
      itself only — a real mismatch anywhere inside is still reported.
    */}
    <body suppressHydrationWarning>
      <MotionProvider>
        <SiteShell>{children}</SiteShell>
      </MotionProvider>
    </body>
  </html>
);

export default RootLayout;
