# PRA Website – Inconsistency Audit

**Date:** Feb 5, 2025  
**Status:** Full consistency pass completed.

---

## ✅ Fixes Applied (Complete)

1. **Brown headings → black** (WhyTownhousesSection, OffPlanConfidenceSection, BuildingFeatures, TypesOfTownhousesSection)
2. **Reduced excessive padding** (MARKET SNAPSHOT, BuildingFeatures, TypesOfTownhousesSection, blog post sections)
3. **About page heading** – `#333333` → `text-black`
4. **OffPlanConfidenceSection** – label `zinc-700` → `zinc-900`, line `zinc-300` → `#B4C3C7`
5. **FeaturedProperties** – yellow heading → black
6. **CTA buttons** – `yellow-400` → `#ffcb05` (ContactForm, NewsLetter, BecomeContractor, sell-your-land, GetInTouch, Hero, Navbar, MediaPageClient, BackToTopButton, thank-you, resources)
7. **BuildingFeatures** – small label `text-[11px]` → `text-[10px]` with `tracking-[0.3em]`
8. **gray → zinc** – Body text, labels, hover states standardized to `zinc-*` across 30+ components
9. **Accent lines** – `yellow-400` → `#ffcb05` (BoldVision, QuickAnswerSection, Benifits*, WhyBuy, LivingInCC)
10. **Footer/legal hovers** – `hover:text-yellow-400` → `hover:text-[#ffcb05]` (FooterContent, accessibility, legal, privacy-policy)
11. **sell-your-land icons** – `bg-yellow-400` → `bg-[#ffcb05]`
12. **GetInTouch label** – Responsive sizes simplified to `text-[12px]`
13. **Hover states** – `hover:bg-gray-50` → `hover:bg-zinc-50`, `hover:bg-amber-500` → `hover:bg-[#e6b800]`

---

## ⚠️ Intentionally Unchanged

- **Breadcrumb separators** (`text-gray-300`) – Kept for subtle divider on dark/light backgrounds
- **White text hovers** (`hover:text-gray-300`) – Hero, Navbar close buttons; gray-300 lightens white appropriately
- **Form inputs** – `bg-gray-100`, `placeholder:text-gray-400`, `border-gray-300` in Section1, BecomeContractor, NewsLetter – Standard form styling
- **Error pages** – `text-yellow-400` for 404/500 – High visibility for error states

---

### Reference: Small label sizes

| Component              | Size        | Tracking   |
|------------------------|-------------|------------|
| WhyTownhousesSection   | `text-[10px]` | `0.3em`  |
| TypesOfTownhousesSection | `text-[10px]` | `0.3em` |
| OffPlanConfidenceSection | `text-[10px]` | `0.3em` |
| BuildingFeatures       | `text-[10px]` | `0.3em`  |
| BoldVision / QuickAnswer | `text-sm` | `0.2em` |
| WhatWeDo               | `text-[12px]` | `0.2em` |
| Properties             | `text-[12px]` | `0.2em` |
| AboutUs                | `text-[12px]` | `0.2em` |
| Welcome                | `text-[12px]` | `0.2em` |
| WhyChooseUs            | `text-[12px]` | `0.2em` |
| FeaturedProperties     | `text-[12px]` | `0.2em` |
| GetInTouch             | `text-[10px] sm:text-[11px] md:text-[12px]` | `0.2em` |

**Recommendation:** Use `text-[10px]` + `tracking-[0.3em]` for footer/SEO-style labels, `text-[12px]` + `tracking-[0.2em]` for homepage section labels.

---

### 3. **CTA button styles**

- **Primary CTA:** Mix of `bg-[#ffcb05]` and `bg-yellow-400`
- **Hover:** Mix of `hover:bg-[#e6b800]`, `hover:bg-yellow-500`, `hover:bg-amber-500`
- **Shape:** Mostly `rounded-full`, some `rounded-lg`

**Recommendation:** Use `bg-[#ffcb05]` and `hover:bg-[#e6b800]` for primary CTAs.

---

### 4. **Accent line / underline**

- **#B4C3C7:** WhyTownhousesSection, TypesOfTownhousesSection, BuildingFeatures, OffPlanConfidenceSection (after fix)
- **yellow-400:** BoldVision, QuickAnswerSection, BenifitsProperties, BenifitsTownhouses, etc.
- **#ffcb05:** AboutPageClient, Welcome, WhatWeDo, etc.

**Recommendation:** Use `#ffcb05` for brand accent lines on light backgrounds; `#B4C3C7` for subtle dividers; `yellow-400` acceptable on dark backgrounds.

---

### 5. **Section padding**

- **py-16 md:py-24:** StandardInclusions, WhoInvestmentForSection, InvestorsTestimonialsSection, RiskManagementSection, DevelopmentApproachSection, AboutPageClient (Sales Process)
- **py-12 md:py-16:** WhyTownhousesSection, TypesOfTownhousesSection (after fix)
- **py-16:** BoldVision, QuickAnswerSection, LivingInCC, BenifitsProperties, TownhousesForYou

**Recommendation:** Use `py-12 md:py-16` for standard sections; `py-16 md:py-24` for hero/feature sections.

---

### 6. **Heading font weight**

- **font-medium:** WhyTownhousesSection, TypesOfTownhousesSection
- **font-normal:** BuildingFeatures, OffPlanConfidenceSection
- **font-bold:** Most others

**Recommendation:** Use `font-bold` or `urw-bold` for main headings.

---

## Files to Update (Future)

- `components/homepage/*.tsx` – gray → zinc, label sizes
- `components/footer-pages/Benifits*.tsx` – accent lines
- `components/contact-us/ContactForm.tsx` – CTA to #ffcb05
- `components/NewsLetter.tsx` – CTA to #ffcb05
- `app/sell-your-land/page.tsx` – CTA to #ffcb05
- `components/workwithus/BecomeContractor.tsx` – CTA to #ffcb05
