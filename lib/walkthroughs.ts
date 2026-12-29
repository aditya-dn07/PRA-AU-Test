const newZealandWalkthroughs = new Map([
  ["yVPBMRAT1pq", "12 Rotherham Street, Riccarton, Christchurch, New Zealand"],
  ["anh1aChEsKx", "490 Cashel Street, Unit 1, Linwood, Christchurch, New Zealand"],
]);

export function getNewZealandWalkthroughLabel(href?: string) {
  if (!href) return undefined;
  try {
    const url = new URL(href);
    return url.hostname === "my.matterport.com"
      ? newZealandWalkthroughs.get(url.searchParams.get("m") ?? "")
      : undefined;
  } catch {
    return undefined;
  }
}
