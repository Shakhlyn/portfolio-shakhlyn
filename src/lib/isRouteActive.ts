/**
 * Whether a nav route counts as current: its own path, or anything under it.
 * Blog stays lit on a post (`/writing/<slug>`), not only on the index; a bare
 * prefix test would also light `/writing-tips`, hence the slash.
 */
export const isRouteActive = (pathname: string, path: string): boolean =>
  pathname === path || pathname.startsWith(`${path}/`);
