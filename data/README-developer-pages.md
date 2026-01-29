# Developer Pages (perth-townhouse-developers, etc.)

## Create the Perth Townhouse Developers page in Sanity

From the project root, run:

```bash
pnpm seed:perth-townhouse-developers
```

Ensure `.env` has:

- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `SANITY_API_TOKEN`

The seed reads **data/perth-townhouse-developers.json** and creates/updates the document in Sanity. It uses images from **public/** (e.g. `public/homepage/contactus/1.webp`, `public/footer/banner-bg.webp`).

After seeding, open **http://localhost:3000/perth-townhouse-developers** to see the page. Hero (H1, subheading, trust signals, breadcrumb) and all sections come from Sanity.

## Create more developer pages in Sanity Studio

1. Go to **Structure** → **Developer Pages**.
2. Click **Create new** → **Developer page**. (Page Structure is set to Developer.)
3. Set **Slug** (e.g. `perth-homes-developers`, `belmont-property-developers`).
4. Fill **Banner** (heading, subheading, trust signals, breadcrumb), **Bold Vision**, **Properties**, **Contact**, **Living in Perth**, etc.
5. Publish. The page is live at `/{slug}`.
