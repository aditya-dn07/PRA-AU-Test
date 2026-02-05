# Blog Page – Section Order

**Important:** The blog page renders sections in a fixed order. Content from the "Content" list appears exactly as ordered in Sanity.

## Page Order (top to bottom)

| # | Section        | Sanity Field           | Notes                                      |
|---|----------------|------------------------|--------------------------------------------|
| 1 | Hero           | `title`, `mainImage`   | Title + hero image                         |
| 2 | Intro          | `excerpt`              | Shown right after hero                     |
| 3 | **Content**    | `content`              | **All blocks in list order** — drag to reorder |
| 4 | Key Benefits   | `keyBenefitsSection`   | Optional                                   |
| 5 | Key Features   | `keyFeaturesSection`   | Optional                                   |
| 6 | Limitations    | `limitationsSection`   | Optional                                   |
| 7 | Tips           | `tipsSection`          | Optional                                   |
| 8 | Conclusion     | `conclusionSection`    | Optional — always last before Author       |
| 9 | Author         | `authorBusinessBlock`  | Optional                                   |
|10 | Related Links  | `relatedBlogLinks`     | Optional                                   |

## Content blocks

- **Content** blocks (Heading, Paragraph, Image) appear in the **exact order** they are listed in Sanity.
- Drag blocks to reorder. New blocks appear where you add them.
- No splitting or reordering is done in code.

## For developers

- `app/blogs/[id]/page.tsx` — renders `bodyContent` (all content blocks) in a single section.
- Do not split content into `firstSection` / `rest` — that caused ordering bugs.
