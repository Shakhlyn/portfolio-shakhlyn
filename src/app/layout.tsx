import type { Metadata } from 'next';
import type { ReactElement, ReactNode } from 'react';

import { MotionProvider } from '@/components/layout/MotionProvider';
import { SiteShell } from '@/components/layout/SiteShell';
import {
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  SITE_DESCRIPTION,
  SITE_LOCALE,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  TWITTER_HANDLE,
} from '@/constants/site';
import { THEME_STORAGE_KEY } from '@/constants/theme';

import '@/styles/index.css';

/**
 * Site-wide defaults, prerendered into every page's <head>.
 *
 * `metadataBase` is what makes every relative URL below absolute. Without it
 * Next resolves `og:image` against a fallback host, and an unfurler fetching a
 * localhost URL renders no card at all.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  authors: [{ name: SITE_NAME }],
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: '/',
    locale: SITE_LOCALE,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        alt: OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    // `summary` crops the 1200x630 asset into a square thumbnail.
    card: 'summary_large_image',
    site: TWITTER_HANDLE,
    creator: TWITTER_HANDLE,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE_PATH],
  },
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

interface RootLayoutProps {
  children: ReactNode;
}

const RootLayout = ({ children }: RootLayoutProps): ReactElement => (
  // The theme script changes `class` before React hydrates, so the attribute
  // legitimately differs from the server render on <html> and nowhere else.
  <html lang="en" suppressHydrationWarning>
    <head>
      <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
    </head>
    <body>
      <MotionProvider>
        <SiteShell>{children}</SiteShell>
      </MotionProvider>
    </body>
  </html>
);

export default RootLayout;
