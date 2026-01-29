# SEO and Other Pages (for-sale pages) vs Developer Pages

## Where to edit the Perth 1 Bedroom Properties page

The page **http://localhost:3000/perth-1-bedroom-properties** is a **for-sale** page. Its content is edited in Sanity here:

1. Open **Sanity Studio** (e.g. http://localhost:3333 or your studio URL).
2. In the **left sidebar**, under **Content**, click **"SEO and Other Pages"** (do **not** use "Developer Pages" — that list is for developer pages like Perth Townhouse Developers).
3. In the **SEO and Other Pages** list you should see **"1 Bedroom Properties for Sale in Perth"** with subtitle `/perth-1-bedroom-properties`. Click it to edit.

If you **don’t see** that document in "SEO and Other Pages", create it by running the seed script from the project root:

```bash
pnpm seed:perth-1-bedroom-properties
```

Then refresh Sanity Studio; the document will appear in **SEO and Other Pages** and you can edit banner, Why Townhouses, Types of Townhouses, Why Buy Ready-Made, etc.

---

## Where to find them in Sanity

- **For-sale pages** (e.g. 1 Bedroom Properties, townhouses for sale) → **Content** → **SEO and Other Pages**
  - These use **Page Structure: For Sale**.
  - All sales content lives in the **same document** (e.g. Perth 1 Bedroom Properties). Sections you’ll see: Banner, Quick Answer (optional), **Why Townhouses Growing in Popularity**, **Types of Townhouses Section** (with Left Column Image), **Why Buy Ready-Made Section**, **Townhouses For You** (curated property cards linking to property pages), Bold Vision, Properties, Contact, etc.

- **Developer pages** (e.g. Perth Townhouse Developers) → **Content** → **Developer Pages**
  - These use **Page Structure: Developer**.
  - Sections are different: Banner, Quick Answer, Why Townhouses, **Building Features**, **Current Townhouse Developments**, etc. No “Types of Townhouses” or “Why Townhouses Growing in Popularity” here.

So **Types of Townhouses**, **Why Townhouses Popularity**, and **Why Buy Ready-Made** are only on **for-sale** SEO pages; developer pages use **Building Features** and **Current Townhouse Developments** instead.

## Editing the Types of Townhouses section and its image

1. In Sanity: **Content** → **SEO and Other Pages**.
2. Open the page (e.g. **Perth 1 Bedroom Properties** / `perth-1-bedroom-properties`).
3. Scroll to **Types of Townhouses Section (Sales pages only)**.
4. There you can edit:
   - **Left Column Image** – upload or replace the image (this is the image from `public` when seeded via `imagePath`).
   - Small Heading, Main Heading, Intro, the three H3 items (title + description), and CTA.

Seeding from JSON uploads images from `public` using paths in the JSON (e.g. `typesOfTownhousesSection.imagePath`, `whyBuyReadyMadeSection.features[].imagePath`). After that, images live in Sanity and you can change them in the studio.

**Why Buy Ready-Made Section:** In the same document, scroll to **Why Buy Ready-Made Section (Sales pages only)**. Edit the label, main heading (“Why Buy a Ready-Made Townhouse?”), and the four benefit cards (image, title, description). Same layout as Building Features on developer pages.

**Townhouses For You:** Scroll to **Townhouses For You Section (Sales pages only)**. Add property references (e.g. 5 Perman Place – For Sale, 203 Acton Avenue – Coming Soon, 147–149 Knutsford Ave – Coming Soon). Each card links to that property’s page (`/properties/[slug]`). Use **Properties** in Sanity to create or pick properties; set status to “For Sale” or “Coming Soon” on each property.

## Seeding for-sale pages (e.g. Perth 1 Bedroom)

```bash
pnpm seed:perth-1-bedroom-properties
```

Uses **data/perth-1-bedroom-properties.json**. Images are read from **public/** using paths in the JSON (e.g. `bannerSection.backgroundImagePath`, `typesOfTownhousesSection.imagePath`).
