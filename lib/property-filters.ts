import type { HomeProperty } from "./properties";

// Published PRA project descriptions and announcements. Explicit CMS values take precedence.
const establishedProperties = new Map<string, {
  suburb: string;
  propertyType?: "townhouse";
  bedroomOptions?: number[];
  marketedToInvestors?: boolean;
}>([
  ["203-acton-avenue", { suburb: "Rivervale", propertyType: "townhouse", marketedToInvestors: true }],
  ["147-149-knutsford-ave", { suburb: "Rivervale", propertyType: "townhouse", bedroomOptions: [2, 3] }],
  ["5-perman-place", { suburb: "Kewdale" }],
]);

const normalize = (value?: string | null) =>
  value?.trim().toLowerCase().replace(/[‐‑–—]/g, "-").replace(/\s+/g, "-") ?? "";

export function isAustralianProperty(property: HomeProperty) {
  const market = normalize(property.market);
  return market ? ["au", "australia"].includes(market) : establishedProperties.has(property.slug);
}

export function getPropertySuburb(property: HomeProperty) {
  return property.suburb?.trim() || establishedProperties.get(property.slug)?.suburb;
}

export function getPropertyCity(property: HomeProperty) {
  return property.city?.trim() || (establishedProperties.has(property.slug) ? "Perth" : undefined);
}

export function confirmedSpec(value?: string | null, allowZero = false) {
  const cleaned = value?.trim();
  if (!cleaned || !/^\d+(?:\.\d+)?(?:\s*[-–]\s*\d+(?:\.\d+)?)?$/.test(cleaned)) return undefined;
  return cleaned.split(/[-–]/).some((part) => Number(part) > 0) || allowZero ? cleaned : undefined;
}

export const formatPropertyPrice = (price: number) =>
  new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD", maximumFractionDigits: 0 }).format(price);

export interface PropertyCriteria {
  status?: string;
  suburb?: string;
  city?: string;
  propertyType?: string;
  bedrooms?: string;
  buyerType?: string;
  turnkey?: boolean;
  offPlan?: boolean;
}

const statusAliases: Record<string, string> = { available: "for-sale", sold: "sold-out" };
const typeAliases: Record<string, string> = { townhouses: "townhouse", apartments: "apartment", houses: "house" };
const canonicalType = (value?: string) => typeAliases[normalize(value)] ?? normalize(value);

export function filterAustralianProperties(properties: HomeProperty[], criteria: PropertyCriteria = {}) {
  const status = statusAliases[normalize(criteria.status)] ?? normalize(criteria.status);
  const buyerType = normalize(criteria.buyerType);
  return properties.filter((property) => {
    if (!isAustralianProperty(property) || !property.slug || !property.title) return false;
    if (status === "under-construction" ? !property.underConstruction : status && property.status !== status) return false;
    if (criteria.suburb && normalize(getPropertySuburb(property)) !== normalize(criteria.suburb)) return false;
    if (criteria.city && normalize(getPropertyCity(property)) !== normalize(criteria.city)) return false;
    const published = establishedProperties.get(property.slug);
    const propertyType = property.propertyType || published?.propertyType;
    if (criteria.propertyType && canonicalType(propertyType) !== canonicalType(criteria.propertyType)) return false;
    if (buyerType === "investor" || buyerType === "investment") {
      if ((property.investmentEligible ?? published?.marketedToInvestors) !== true) return false;
    } else if (buyerType && !property.buyerTypes?.some((type) => normalize(type) === buyerType)) {
      return false;
    }
    if (criteria.turnkey && property.turnkey !== true) return false;
    if (criteria.offPlan && property.offPlan !== true) return false;
    if (!criteria.bedrooms) return true;

    const options = property.bedroomOptions?.filter((count) => Number.isInteger(count) && count > 0) ?? [];
    const requested = Number(criteria.bedrooms);
    if (options.length) return options.includes(requested);
    const beds = confirmedSpec(property.specs?.beds);
    if (beds !== undefined && /^\d+$/.test(beds)) return Number(beds) === requested;
    const publishedOptions = published?.bedroomOptions;
    return Boolean(publishedOptions && (!beds || normalize(beds) === publishedOptions.join("-"))
      && publishedOptions.includes(requested));
  });
}

export function propertyCriteriaFromQuery(query: Record<string, string | string[] | undefined>): PropertyCriteria {
  const first = (key: string) => [query[key]].flat()[0]?.trim() || undefined;
  const legacy = normalize(first("filter"));
  return {
    status: first("status"),
    suburb: first("suburb") ?? (legacy === "belmont" ? "Belmont" : undefined),
    city: first("city"),
    propertyType: first("propertyType") ?? first("property-type") ?? first("type") ?? typeAliases[legacy],
    bedrooms: first("bedrooms") ?? first("beds"),
    buyerType: first("buyerType") ?? first("buyer-type"),
  };
}

const perth = { city: "Perth" };
const belmont = { suburb: "Belmont" };

export const categoryPropertyCriteria: Readonly<Record<string, PropertyCriteria>> = {
  "perth-townhouse-developers": { ...perth, propertyType: "townhouse" },
  "perth-homes": perth,
  "perth-2-bedroom-properties": { ...perth, bedrooms: "2" },
  "perth-3-bedroom-properties": { ...perth, bedrooms: "3" },
  "perth-4-bedroom-properties": { ...perth, bedrooms: "4" },
  "perth-investment-properties": { ...perth, buyerType: "investor" },
  "perth-developments": perth,
  "perth-homes-developers": perth,
  "perth-turnkey-homes-developers": { ...perth, turnkey: true },
  "perth-investment-property-developers": { ...perth, buyerType: "investor" },
  "belmont-property-developers": belmont,
  "belmont-townhouse-developers": { ...belmont, propertyType: "townhouse" },
  "belmont-apartment-developers": { ...belmont, propertyType: "apartment" },
  "belmont-investment-property-developers": { ...belmont, buyerType: "investor" },
  "belmont-townhouses": { ...belmont, propertyType: "townhouse" },
  "belmont-apartments": { ...belmont, propertyType: "apartment" },
  "belmont-developments": belmont,
};
