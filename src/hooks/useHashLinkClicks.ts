import { useEffect } from 'react';

import { navigateToHash } from '@/lib/hashNavigation';

/**
 * Routes clicks on plain `<a href="#section">` links through `navigateToHash`,
 * the same path `AppLink` takes.
 *
 * Some same-page links are not React components: the headings inside a blog
 * post link to themselves from rendered HTML, a post may link to its own
 * sections, and the skip link is a bare anchor. Left native, each pushes a
 * history entry without Next's router state — navigate away, press Back onto
 * it, and the URL changes while the page does not (see hashNavigation.ts).
 *
 * One delegated listener on the document covers all of them. Clicks a
 * component already handled arrive `defaultPrevented`; `AppLink`'s own hrefs
 * start with `/`, so the two never both act on one click.
 */
export const useHashLinkClicks = (): void => {
  useEffect(() => {
    const handleClick = (event: MouseEvent): void => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;

      const anchor = event.target.closest('a');
      const href = anchor?.getAttribute('href');
      if (!anchor || !href || !href.startsWith('#') || href.length < 2) return;
      if (anchor.target || anchor.hasAttribute('download')) return;

      event.preventDefault();
      navigateToHash(href);
    };

    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, []);
};
