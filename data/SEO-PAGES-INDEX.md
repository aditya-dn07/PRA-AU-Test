# SEO Pages Index

Complete list of all development pages and sales pages created for the PRA Developments Australia website.

---

## Developer Pages (`pageVariant: "developer"`)

**In Sanity Studio:** `Sales Pages` → **Developer Pages**

| Slug | URL | Seed Script |
|------|-----|-------------|
| perth-townhouse-developers | `/perth-townhouse-developers` | `pnpm seed:perth-townhouse-developers` |
| perth-homes-developers | `/perth-homes-developers` | `pnpm seed:perth-homes-developers` |
| perth-turnkey-homes-developers | `/perth-turnkey-homes-developers` | `pnpm seed:perth-turnkey-homes-developers` |
| perth-apartment-developers | `/perth-apartment-developers` | `pnpm seed:perth-apartment-developers` |
| perth-investment-property-developers | `/perth-investment-property-developers` | `pnpm seed:perth-investment-property-developers` |
| belmont-property-developers | `/belmont-property-developers` | `pnpm seed:belmont-property-developers` |
| belmont-townhouse-developers | `/belmont-townhouse-developers` | `pnpm seed:belmont-townhouse-developers` |
| belmont-homes-developers | `/belmont-homes-developers` | `pnpm seed:belmont-homes-developers` |
| belmont-turnkey-homes-developers | `/belmont-turnkey-homes-developers` | `pnpm seed:belmont-turnkey-homes-developers` |
| belmont-investment-property-developers | `/belmont-investment-property-developers` | `pnpm seed:belmont-investment-property-developers` |
| belmont-apartment-developers | `/belmont-apartment-developers` | `pnpm seed:belmont-apartment-developers` |

**Data files:** `data/perth-*-developers.json`, `data/belmont-*-developers.json`

---

## Sales Pages (`pageVariant: "forSale"`)

**In Sanity Studio:** `Sales Pages` → **Sales Pages**

### Perth – Bedroom Properties
| Slug | URL | Seed Script |
|------|-----|-------------|
| perth-1-bedroom-properties | `/perth-1-bedroom-properties` | `pnpm seed:perth-1-bedroom-properties` |
| perth-2-bedroom-properties | `/perth-2-bedroom-properties` | `pnpm seed:perth-2-bedroom-properties` |
| perth-3-bedroom-properties | `/perth-3-bedroom-properties` | `pnpm seed:perth-3-bedroom-properties` |
| perth-4-bedroom-properties | `/perth-4-bedroom-properties` | `pnpm seed:perth-4-bedroom-properties` |

### Perth – General
| Slug | URL | Seed Script |
|------|-----|-------------|
| perth-homes | `/perth-homes` | `pnpm seed:perth-homes` |
| perth-apartments | `/perth-apartments` | `pnpm seed:perth-apartments` |
| perth-investment-properties | `/perth-investment-properties` | `pnpm seed:perth-investment-properties` |
| perth-developments | `/perth-developments` | `pnpm seed:perth-developments` |
| perth-townhouses | `/perth-townhouses` | `pnpm seed:perth-townhouses` |
| townhouses-in-perth | `/townhouses-in-perth` | `pnpm seed:townhouses-in-perth` |

### Belmont – Bedroom Properties
| Slug | URL | Seed Script |
|------|-----|-------------|
| belmont-1-bedroom-properties | `/belmont-1-bedroom-properties` | `pnpm seed:belmont-1-bedroom-properties` |
| belmont-2-bedroom-properties | `/belmont-2-bedroom-properties` | `pnpm seed:belmont-2-bedroom-properties` |
| belmont-3-bedroom-properties | `/belmont-3-bedroom-properties` | `pnpm seed:belmont-3-bedroom-properties` |
| belmont-4-bedroom-properties | `/belmont-4-bedroom-properties` | `pnpm seed:belmont-4-bedroom-properties` |

### Belmont – General
| Slug | URL | Seed Script |
|------|-----|-------------|
| belmont-homes | `/belmont-homes` | `pnpm seed:belmont-homes` |
| belmont-townhouses | `/belmont-townhouses` | `pnpm seed:belmont-townhouses` |
| belmont-apartments | `/belmont-apartments` | `pnpm seed:belmont-apartments` |
| belmont-investment-properties | `/belmont-investment-properties` | `pnpm seed:belmont-investment-properties` |
| belmont-developments | `/belmont-developments` | `pnpm seed:belmont-developments` |

**Data files:** `data/perth-*.json`, `data/belmont-*.json` (excluding `*-developers.json`)

---

## Summary Counts

| Category | Count |
|----------|-------|
| Developer Pages | 11 |
| Sales Pages | 20 |
| **Total SEO Pages** | **31** |

---

## Sanity Studio Structure

- **Developer Pages** – `pageVariant == "developer"` (e.g. Perth/Belmont developers)
- **Sales Pages** – `pageVariant == "forSale"` (e.g. bedroom properties, homes, apartments)
- **SEO and Other Pages** – Other `seoAndOtherPages` documents (not developer or forSale)

**Studio URL:** `http://localhost:3000/structure`

---

## Build Status

✅ **Build passes** – No TypeScript errors. Run `pnpm run build` to verify.

---

## To Seed All Pages

Run each seed script individually, or create a batch script:

```bash
# Developer pages
pnpm seed:perth-townhouse-developers
pnpm seed:perth-homes-developers
pnpm seed:perth-turnkey-homes-developers
pnpm seed:perth-apartment-developers
pnpm seed:perth-investment-property-developers
pnpm seed:belmont-property-developers
pnpm seed:belmont-townhouse-developers
pnpm seed:belmont-homes-developers
pnpm seed:belmont-turnkey-homes-developers
pnpm seed:belmont-investment-property-developers
pnpm seed:belmont-apartment-developers

# Sales pages
pnpm seed:townhouses-in-perth
pnpm seed:perth-1-bedroom-properties
pnpm seed:perth-2-bedroom-properties
pnpm seed:perth-3-bedroom-properties
pnpm seed:perth-4-bedroom-properties
pnpm seed:perth-homes
pnpm seed:perth-apartments
pnpm seed:perth-developments
pnpm seed:perth-townhouses
pnpm seed:perth-investment-properties
pnpm seed:belmont-1-bedroom-properties
pnpm seed:belmont-2-bedroom-properties
pnpm seed:belmont-3-bedroom-properties
pnpm seed:belmont-4-bedroom-properties
pnpm seed:belmont-homes
pnpm seed:belmont-townhouses
pnpm seed:belmont-apartments
pnpm seed:belmont-investment-properties
pnpm seed:belmont-developments
```
