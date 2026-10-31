// The site's address and footer identify Perth, Western Australia.
export const SITE_TIMEZONE = "Australia/Perth";

export function getSubmittedDate(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: SITE_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}
