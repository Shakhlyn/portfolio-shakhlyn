'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ComponentProps, MouseEvent, ReactElement } from 'react';

import { navigateToHash } from '@/lib/hashNavigation';

type AppLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & {
  /** A site-root path, optionally with a hash: `/resume`, `/#contact`. */
  href: string;
};

/** A plain left click, not one asking for a new tab or window. */
const isPlainClick = (event: MouseEvent<HTMLAnchorElement>): boolean =>
  event.button === 0 &&
  !event.metaKey &&
  !event.ctrlKey &&
  !event.shiftKey &&
  !event.altKey;

/**
 * Every internal link on the site. A `next/link`, except when it points at a
 * `#section` on the page already showing — then the click goes through
 * `navigateToHash`, so the scroll, the focus move, and the scroll spy all hear
 * it (see `src/lib/hashNavigation.ts` for why a plain Link cannot).
 *
 * Off the target page it is an ordinary route change, and `useHashScroll`
 * resolves the hash once the new page has mounted. One component for both
 * cases, so a link never has to know which page it is rendered on.
 */
export const AppLink = ({ href, onClick, ...props }: AppLinkProps): ReactElement => {
  const pathname = usePathname();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    onClick?.(event);
    if (event.defaultPrevented || !isPlainClick(event)) return;

    const target = new URL(href, window.location.href);
    if (!target.hash || target.pathname !== pathname) return;

    // Next skips its own navigation for a default-prevented click.
    event.preventDefault();
    navigateToHash(target.hash);
  };

  return <Link href={href} onClick={handleClick} {...props} />;
};
