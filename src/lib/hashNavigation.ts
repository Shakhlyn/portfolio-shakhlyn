/**
 * Same-page `#section` navigation, outside React Router and outside Next.
 *
 * Next's router exposes no hash, and a same-route `<Link href="/#contact">`
 * pushes history without a `hashchange`, so nothing in the app could hear it.
 * A native `<a href="#contact">` does fire `hashchange`, but the entry it
 * pushes carries no router state: navigate away, press Back, and Next ignores
 * the traversal while the URL says `/#contact` over the wrong page.
 *
 * So a same-page anchor goes through `navigateToHash`: `history.pushState`,
 * which Next patches to copy its own state onto the new entry (Back and
 * Forward stay Next's), then an event the scroll and spy hooks listen for.
 */

const HASH_NAVIGATE_EVENT = 'portfolio:hash-navigate';

/** `#contact` → `contact`; empty for no hash. */
const toSectionId = (hash: string): string => hash.replace(/^#/, '');

/**
 * Pushes `hash` and announces it. Re-announces an unchanged hash without a
 * second history entry, so clicking "Contact" twice scrolls back to it twice.
 */
export const navigateToHash = (hash: string): void => {
  if (window.location.hash !== hash) {
    window.history.pushState(null, '', hash);
  }

  window.dispatchEvent(
    new CustomEvent<string>(HASH_NAVIGATE_EVENT, { detail: toSectionId(hash) }),
  );
};

/**
 * Calls `listener` with the section id on every same-page hash navigation:
 * ours, and the browser's own — a hand-edited URL, or Back/Forward between two
 * hashes on one page, which fire `hashchange`.
 *
 * @returns unsubscribe; call it from effect cleanup.
 */
export const onHashNavigate = (listener: (sectionId: string) => void): (() => void) => {
  const handleNavigate = (event: Event): void => {
    if (event instanceof CustomEvent && typeof event.detail === 'string') {
      listener(event.detail);
    }
  };

  const handleHashChange = (): void => {
    const sectionId = toSectionId(window.location.hash);
    if (sectionId) listener(sectionId);
  };

  window.addEventListener(HASH_NAVIGATE_EVENT, handleNavigate);
  window.addEventListener('hashchange', handleHashChange);

  return () => {
    window.removeEventListener(HASH_NAVIGATE_EVENT, handleNavigate);
    window.removeEventListener('hashchange', handleHashChange);
  };
};
