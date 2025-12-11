# Scrape and Seed SEO Pages

This script allows you to scrape content from your old website and seed it into Sanity CMS while preserving existing SEO settings.

## Overview

The script `scrape-and-seed-seo-page.ts` will:
1. ✅ Scrape content from the old website URL
2. ✅ Fetch existing page from Sanity (if it exists)
3. ✅ **Preserve all existing SEO settings** (metaTitle, metaDescription, canonicalUrl, etc.)
4. ✅ Update only the content sections (banner, bold vision, living in CC, why buy, FAQ, contact, properties)
5. ✅ Create a new page if it doesn't exist

## Usage

### Basic Usage

```bash
pnpm scrape:and-seed <url> <slug>
```

### Example

```bash
pnpm scrape:and-seed "http://103.96.117.130/~pradevelopments/townhouses-in-christchurch/" "townhouses-in-christchurch"
```

Or using tsx directly:

```bash
tsx scripts/scrape-and-seed-seo-page.ts "http://103.96.117.130/~pradevelopments/townhouses-in-christchurch/" "townhouses-in-christchurch"
```

## What Gets Scraped

The script extracts the following sections from the old website:

1. **Banner Section**
   - Title (e.g., "A New Standard of Living")
   - Heading (e.g., "Townhouses for Sale in Christchurch")

2. **Bold Vision Section**
   - Heading
   - Main description text

3. **Living in Christchurch Section**
   - Small heading
   - Main heading
   - Body text
   - Image (default path, can be updated manually)

4. **Why Buy Section**
   - Heading
   - Cards with titles and descriptions

5. **FAQ Section**
   - Custom FAQ questions and answers (if found)
   - Or uses predefined FAQ if no custom FAQs found

6. **Contact Us Section**
   - Heading
   - Email address
   - Phone number

7. **Properties Section**
   - Small heading
   - Main heading

## What Gets Preserved

✅ **All SEO Settings are preserved:**
- Meta Title
- Meta Description
- Canonical URL
- Open Graph settings
- Twitter Card settings
- Robots settings
- Structured Data
- Keywords

Only the **content sections** are updated with scraped data.

## Environment Variables Required

Make sure you have these in your `.env` file:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=your_dataset
SANITY_API_TOKEN=your_api_token
```

## Troubleshooting

### Script can't find content

The scraper uses various selectors to find content. If content is not being extracted:

1. Check the HTML structure of the old website
2. You may need to adjust the selectors in `scripts/scrape-and-seed-seo-page.ts`
3. You can manually update the content in Sanity Studio after running the script

### SEO settings are missing

If the page doesn't exist yet, the script will create minimal SEO settings. You can then:
1. Go to Sanity Studio
2. Navigate to "SEO and Other Pages"
3. Find your page and update the SEO settings manually

## Alternative: Scrape Only (No Seeding)

If you just want to see what content would be scraped without seeding:

```bash
pnpm scrape:old-website <url> <slug>
```

This will save the scraped data to `data/scraped-<slug>.json` for review.

