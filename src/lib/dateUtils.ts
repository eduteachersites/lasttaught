/**
 * Date utilities that always work in the user's local timezone.
 *
 * The core problem:
 *   new Date().toISOString()           → UTC — wrong for users west of UTC
 *   new Date("2024-01-15")             → parsed as UTC midnight → displayed as
 *                                         Jan 14 for UTC-1 through UTC-12 users
 *
 * These helpers fix both issues by working entirely in local time.
 */

/** Returns today's date as a "YYYY-MM-DD" string in the user's local timezone. */
export function localToday(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Parses a "YYYY-MM-DD" date string as LOCAL midnight (not UTC midnight).
 * Use this whenever you need a Date object from a stored date string.
 *
 * Without this, `new Date("2024-01-15")` = Jan 15 00:00 UTC
 * = Jan 14 in Halifax (UTC-4) → wrong day shown.
 */
export function parseLocalDate(dateStr: string): Date {
  if (!dateStr) return new Date();
  // Appending T00:00:00 (no Z) makes the browser parse it as local time
  return new Date(dateStr + "T00:00:00");
}

/**
 * Formats a "YYYY-MM-DD" string for display using the user's local timezone.
 * Accepts the same options as toLocaleDateString.
 */
export function formatLocalDate(
  dateStr: string,
  options: Intl.DateTimeFormatOptions = {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  },
  locale = "en-GB"
): string {
  if (!dateStr) return "";
  return parseLocalDate(dateStr).toLocaleDateString(locale, options);
}
