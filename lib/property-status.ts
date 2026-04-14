/** Matches `property.propertyDetails.status` in Sanity. */
export type PropertyStatusValue = "for-sale" | "sold-out" | "coming-soon";

export function getPropertyStatusLabel(
  status: string | undefined
): string {
  switch (status) {
    case "for-sale":
      return "For Sale";
    case "coming-soon":
      return "Coming Soon";
    case "sold-out":
      return "Sold Out";
    default:
      return "For Sale";
  }
}

/** Tailwind classes for pill badges (solid background + white text). */
export function getPropertyStatusBadgeClasses(
  status: string | undefined
): string {
  switch (status) {
    case "for-sale":
      return "bg-green-600 text-white";
    case "coming-soon":
      return "bg-amber-500 text-white";
    case "sold-out":
      return "bg-zinc-600 text-white";
    default:
      return "bg-zinc-600 text-white";
  }
}
