'use client';

import { useHashLinkClicks } from '@/hooks/useHashLinkClicks';
import { useHashScroll } from '@/hooks/useHashScroll';
import { useRouteFocus } from '@/hooks/useRouteFocus';

/**
 * Route-change focus, `#section` resolution, and same-page `#link` clicks,
 * mounted once in the shell.
 *
 * A component of its own so the shell around it can stay a server component:
 * both hooks need the browser, and nothing else in `RootLayout` does.
 */
export const RouteEffects = (): null => {
  useRouteFocus();
  useHashScroll();
  useHashLinkClicks();

  return null;
};
