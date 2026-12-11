const POST_DATE_FORMAT = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  // The date is a calendar date with no time; formatting it in the reader's
  // zone would show the day before for anyone west of UTC.
  timeZone: 'UTC',
});

/** `2026-12-15` → `15 Dec 2026`. Pure; same output at build time and in any browser. */
export const formatPostDate = (isoDate: string): string =>
  POST_DATE_FORMAT.format(new Date(`${isoDate}T00:00:00Z`));
