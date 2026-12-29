const newZealandWalkthroughs = new Map([
  ["yVPBMRAT1pq", {
    unitLabel: "2 Bed Unit",
    propertyLabel: "12 Rotherham Street, Riccarton, Christchurch, New Zealand",
  }],
  ["anh1aChEsKx", {
    unitLabel: "3 Bed Unit",
    propertyLabel: "490 Cashel Street, Unit 1, Linwood, Christchurch, New Zealand",
  }],
]);

function getNewZealandWalkthrough(href?: string) {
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

export function getNewZealandWalkthroughLabel(href?: string) {
  return getNewZealandWalkthrough(href)?.propertyLabel;
}

export function getWalkthroughUnitLabel(href?: string) {
  return getNewZealandWalkthrough(href)?.unitLabel;
}
