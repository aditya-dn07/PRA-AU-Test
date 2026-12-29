# PRA Australia local QA report

## Current developer follow-up

Local release verification used a production build on loopback. The [development preview](http://localhost:3000/) runs separately for review. Before editing, the branch was `feature/pra-au-nz-layout-alignment` at `8063411` with a clean working tree.

At 390 and 1440 px the local and Vercel test builds already shared the updated Australian header, footer and homepage structure. The AU live and NZ reference reads confirmed the shared design direction and the Australian destinations and copy. The initial comparison found 14 further category pages outside the shared listing template, historical New Zealand URLs in the sitemap and placeholder article contact details.

The Vercel test hostname received a Sanity CORS refusal for direct browser queries. The published AU hostname and localhost are permitted. Accessibility, Legal, Privacy Policy, Resources, Work With Us, How We Build and Sell Your Land now load that existing data on the server. The two interactive pages retain their client-side forms and controls.

| Result | Count |
| --- | ---: |
| Tracker rows reviewed | 92 |
| Implemented and verified locally | 82 |
| Already satisfied | 4 |
| Partially implemented | 0 |
| Client input required | 2 |
| Production verification required | 4 |

### Verification

- **Production build and TypeScript.** Next.js production build passed and generated 40 static pages. A separate no-emit TypeScript check passed. The repository has no package-level automated test command.
- **Lint.** The pre-implementation baseline and final repository scan both report 176 errors and 3,439 warnings. The 176 error rules and messages match by file, accounting for the two moved client components. Zero newly introduced lint errors.
- **Responsive layout.** Chrome completed 192 layout checks across 24 routes at 320, 360, 375, 390, 768, 1024, 1280, 1440 px. Horizontal overflow or failed layout checks numbered 0. Desktop keyboard dropdowns passed. The drawer expanded via keyboard and returned focus after Escape at 320, 390, 768 and 1024 px.
- **SEO and routes.** All 69 public AU sitemap URLs returned HTTP 200 locally. The local sitemap has 66 entries. The three omitted NZ paths remain reachable by direct URL. The crawl found 0 non-AU canonicals and 0 pages with a missing or duplicate H1. All 166 internal link and fragment checks passed (0 failures). The Vercel test response already sends `X-Robots-Tag: noindex, nofollow`. A local HTTP request using the staging Host header verified the same protection from the updated middleware. A request using the production AU Host header did not include a staging header.
- **Property and UI interactions.** Checked the unchanged $909,000, 4.9% and 6.5% figures, the four room sections and first property listing section. The four room images loaded in 16 image checks across four widths. Verified the selected-unit Acton booking payload, Price on Enquiry, collapsed and expanded description and unavailable brochure display. Verified Knutsford Register Interest, the buying-guide and sales-process anchors, legacy property query filters and the separate Australian sold grid. Perman's gallery displayed five images and passed button, arrow-key and Escape checks, including return focus.
- **Content and resources.** Verified all five building phases, the configured Perth map URL, 29 sequential FAQ entries without exact duplicate questions and a single Privacy Policy Contact Us heading. The six ordered Resources cards rendered with their existing destinations. Signed-out Chrome received HTTP 200 and the expected address in the page title from both Matterport links. All 3 media publisher links returned HTTP 200 and all 3 corresponding card images loaded.
- **Forms.** Chrome intercepted 20 requests for success, errors, retry and duplicate-submit scenarios, including Acton booking, enquiries, both newsletter forms and the Investors enquiry. Standalone tests of the real handler with isolated providers passed nine valid scenarios and rejected six invalid payloads. Internal notifications route to Paiman. The user's production delivery checks are still due on rows 41, 54, 56 and 97.
- **Browser console.** The final crawl recorded zero uncaught page errors. 9 of 9 targeted fresh-browser retests also passed without hydration errors.

### Additional findings outside the 92 tracker rows

All 14 routes below resolve using the shared listing-first template, retain their existing content and metadata, and have an enquiry option. Results reflect current published inventory.

| Additional route | Confirmed criteria | Local listing result |
| --- | --- | --- |
| `/perth-1-bedroom-properties` | Perth, one bedroom | Empty state and enquiry CTA |
| `/perth-5-bedroom-properties` | Perth, five bedrooms | 203 Acton Avenue |
| `/perth-apartment-developers` | Perth, apartment | Empty state and enquiry CTA |
| `/perth-apartments` | Perth, apartment | Empty state and enquiry CTA |
| `/perth-townhouses` | Perth, townhouse | 203 Acton Avenue, 147–149 Knutsford Avenue |
| `/belmont-1-bedroom-properties` | Belmont, one bedroom | Empty state and enquiry CTA |
| `/belmont-2-bedroom-properties` | Belmont, two bedrooms | Empty state and enquiry CTA |
| `/belmont-3-bedroom-properties` | Belmont, three bedrooms | Empty state and enquiry CTA |
| `/belmont-4-bedroom-properties` | Belmont, four bedrooms | Empty state and enquiry CTA |
| `/belmont-5-bedroom-properties` | Belmont, five bedrooms | Empty state and enquiry CTA |
| `/belmont-homes` | Belmont, active listings | Empty state and enquiry CTA |
| `/belmont-homes-developers` | Belmont, active listings | Empty state and enquiry CTA |
| `/belmont-investment-properties` | Belmont, confirmed investment eligibility | Empty state and enquiry CTA |
| `/belmont-turnkey-homes-developers` | Belmont, confirmed turnkey classification | Empty state and enquiry CTA |

The existing live AU sitemap contains the following three New Zealand routes. The local sitemap and AU property inventory now omit those records.

- `/properties/3-holmes-hanover-lane-halswell`
- `/properties/5-holmes-hanover-lane-halswell`
- `/properties/7-holmes-hanover-lane-halswell`

All three detail pages still return HTTP 200 and retain their current `index, follow` metadata. A later release can use `noindex, follow` if PRA keeps the pages accessible as historical references. If PRA retires a detail URL, verify the corresponding NZ property URL and approve a one-to-one mapping before adding a permanent redirect.

Replaced the displayed phone and dial link with Paiman's approved Australian number in the author contact on these three blog routes. Published Sanity records remain intact.

- `/blogs/the-evolving-landscape-of-perth-homes`
- `/blogs/from-blueprint-to-reality`
- `/blogs/advantages-of-buying-your-next-property-with-pra-developments`

### Remaining dependencies

- Rows 84 and 85 share the optional future release approval for the AU Off the Plan page and its footer link. The normal footer currently omits it.
- Rows 41, 54, 56 and 97 await authorised post-launch delivery verification. No emails or real enquiries were sent.
- Missing genuine Acton PDFs, additional approved project media and automated newsletter list enrollment are future enhancements. Existing asset-dependent controls continue to reflect the approved data. The retained Perth market figures are unchanged. No new content claims or legal wording were added.

### Changed source files

- `app/accessibility/page.tsx`
- `app/api/send-email/route.ts`
- `app/blogs/[id]/page.tsx`
- `app/how-we-build/page.tsx`
- `app/layout.tsx`
- `app/legal/page.tsx`
- `app/privacy-policy/page.tsx`
- `app/resources/page.tsx`
- `app/robots.ts`
- `app/sell-your-land/page.tsx`
- `app/sitemap.ts`
- `app/work-with-us/page.tsx`
- `components/Navbar.tsx`
- `components/NewsLetter.tsx`
- `components/Sidebar.tsx`
- `components/contact-us/ContactForm.tsx`
- `components/faqs/FAQAccordion.tsx`
- `components/homepage/GetInTouch.tsx`
- `components/investors/InvestmentOpportunitiesSection.tsx`
- `components/properties/Section1.tsx`
- `components/workwithus/BecomeContractor.tsx`
- `lib/link-url.ts`
- `lib/property-filters.ts`
- `lib/seo-defaults.ts`
- `lib/use-dialog.ts`
- `middleware.ts`
- `app/how-we-build/HowWeBuildPageClient.tsx`
- `app/sell-your-land/SellYourLandPageClient.tsx`
- `lib/forms/phone.ts`

No Git push, Vercel deployment, environment setting change, CMS publication, or production write took place.

## Earlier implementation QA

The Australian review site from the earlier implementation pass was compared with the public NZ reference on desktop and mobile. The final production-mode check ran on a separate loopback port from the same local workspace. Public NZ, public AU and Sanity source checks were read-only.

## Final closeout

- The updated tracker records 84 implemented locally, four already satisfied, zero technical blockers and four deferred live tests. The saved workbook retained all 92 requirements and 184 original links.
- The final production build and TypeScript checks passed. Chrome rechecked Acton Avenue, Meet the Team and Sell Your Land at 390, 768 and 1440 px. The Acton download action stayed hidden for all three units without PDFs. Isolated CMS metadata checks covered valid units, project fallback, newly mapped assets and invalid file types.
- Both newsletter forms passed simulated success and failure in Chrome. The existing backend handled all nine simulated form scenarios with internal notifications addressed to Paiman and rejected five invalid payloads. The newsletter form asks for update requests and its confirmation acknowledges receipt.
- Acton PDFs and automatic mailing-list enrollment are future enhancements. The requester will verify real delivery for rows 41, 54, 56 and 97 after go-live. Browser checks intercepted requests and the server checks used isolated providers.

## Previous verification pass

- The tracker contains 81 implemented locally, four already satisfied, three technically blocked and four deferred live tests across all 92 records. Excel reopened the updated workbook and recalculated the status summary. All 184 original tracker hyperlinks and the original requirement cells were preserved.
- The published Acton project and Unit 1, Unit 2 and Unit 3 have no PDF mapping. The public listing displays a brochure control, but the published record provides no file to download. The existing code can use a genuine unit PDF or the project PDF. The local controls reflect the available assets. [Published Acton listing](https://pradevelopments.com.au/properties/203-acton-avenue)
- The two supplied Matterport IDs are labelled with their Christchurch addresses and New Zealand. Both public link destinations returned HTTP 200. Interactive third-party playback was outside the local check.
- The Legal and Privacy pages use the unchanged approved policy text and preserve both published Australian phone and email links. Paiman is the fallback contact when one is needed and the only internal form notification recipient.
- All nine form scenarios passed using isolated storage and mail providers, including promotion of Paiman over any legacy routing settings. The available Resend/Sanity flow records a newsletter signup request and acknowledges receipt. No existing list enrollment integration or audience mapping was found. The requester will run live delivery checks after go-live.
- The final local production build generated 40 static pages and passed TypeScript. Chrome verified 14 pages at 390, 768 and 1440 px with no horizontal overflow. All 43 local URL checks returned HTTP 200, including all distinct Australian tracker destinations and the tested filter and anchor routes. The latest repository-wide lint comparison still matched the 176 baseline errors by file, location, rule and message. Scoped lint passed for the final code changes.

## Build and lint

| Check | Result |
| --- | --- |
| `npm run build` | Passed. Next.js generated 40 static pages and the local production-mode server passed the route checks. |
| TypeScript | `node node_modules/typescript/bin/tsc --noEmit --incremental false` passed. The final build passed its own type check. |
| Scoped ESLint for `app components lib sanity scripts` | Zero errors, 123 existing warnings. |
| Repository-wide ESLint | 176 errors, 3,439 warnings on the original commit, at the start of the follow-up and after the final code changes. |
| Git whitespace | Passed with the Windows CRLF line ending recognised. |
| Automated tests | The repository has no `npm test` script. Browser checks, route assertions and isolated form-provider tests ran separately. |

The original lint run used a clean archive of commit `cf92f03de3a574304bf9d3db53267f0a63359815`, the complete tracked source and repository lint configuration, and the same installed ESLint and dependencies as the working tree. The clean archive linted 490 files. The two working-tree runs each linted 500. The multiset of error diagnostics matched by relative path, line, column, rule and message. **Zero errors were added or removed.** There are 174 archived script errors in `public/wth` and two in `sanity-migrate.js`.

## Earlier public-source and CMS follow-up

At this stage the tracker had 75 implemented locally, four already satisfied and 13 pending. The public-source checks closed rows 36 and 40 with measured amenity distances, and row 75 with the category template’s enquiry state. The final decision accepted retaining the original row 20 figures.

| Straight-line distances | 203 Acton Avenue | 147–149 Knutsford Avenue |
| --- | ---: | ---: |
| Belmont Forum Shopping Centre | 0.9 km | 0.8 km |
| Belmont Oasis Leisure Centre | 0.8 km | 0.5 km |
| Belmont Forum bus stops, Wright Street | 0.8 km | 0.7 km |

Distances are rounded to the nearest 0.1 km. They use the Acton G-NAF address point and the midpoint of the 147 and 149 Knutsford G-NAF address points. Belmont Forum uses the principal address point for 227 Belmont Avenue, Belmont Oasis uses the published council facility coordinate, and the Wright Street entry uses active stops 11304 and 11670, which round to the same distances. The local pages label the measurements as approximate straight-line distances. The fallback keeps separately verified CMS amenities authoritative when present. [National address data](https://www.arcgis.com/sharing/rest/content/items/41473f0c760842a38cb3bcf6a3f91935/info/metadata/metadata.xml?format=default&output=html) · [Belmont Forum operator](https://www.belmontforum.com.au/contact-us) · [Council facility coordinate](https://www.victoriapark.wa.gov.au/council-meetings/ordinary-council-meeting/ordinary-council-meeting-20-may-2025/1095/documents/11.5.1_city_of_belmont_and_town_of_victoria_park_s_lema.pdf#page=174) · [WA bus stop data](https://catalogue.data.wa.gov.au/dataset/public-transport-authority-stops-bus-stops)

Chrome verified both amenity blocks at 390 and 1440 px, including the attribution, measurements and absence of unfinished categories. The published CMS returned zero current listings with turnkey eligibility enabled. The local Perth turnkey page offers an enquiry that reaches its existing form. [Acton amenities](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-verified-amenities-203-acton-avenue.png>) · [Knutsford amenities](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-verified-amenities-147-149-knutsford-ave.png>)

The published CMS contained no Acton brochure PDF or further project-specific gallery images, and both public Matterport model links returned an access challenge.

### Original Perth market figures and source research

The local section displays the Australian website’s original values and labels. These are $909,000 Average Property Price, 4.9% Annual Value Growth and 6.5% Current Mortgage Rates. These match the CMS values. The CMS source field is empty and the requester approved retention of the figures as displayed. [Published PRA figures](https://pradevelopments.com.au/)

Chrome verified the original values and labels on the homepage at 390 and 1440 px and on the Investment Property Developers and Turnkey Home Developers pages at 1440 px. TypeScript and ESLint for the updated component passed. [Local desktop](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-row20-original-content-1440.png>) · [Local mobile](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-row20-original-content-390.png>)

The separately researched public benchmarks below use their own definitions and reporting periods and are recorded here for reference.

| Measure | Public benchmark | Reporting period | Primary source |
| --- | ---: | --- | --- |
| Perth median dwelling value | AUD $907,532 | 30 November 2026 | [Cotality Home Value Index, December 2026, page 1](https://discover.cotality.com/hubfs/Article-Reports/COTALITY%20HVI%20DEC%202026%20FINAL.pdf#page=1) |
| Annual change in Perth dwelling values | −2.6% | 12 months to 30 November 2026 | [Cotality Home Value Index, December 2026, page 1](https://discover.cotality.com/hubfs/Article-Reports/COTALITY%20HVI%20DEC%202026%20FINAL.pdf#page=1) |
| Australian average for new owner-occupier housing loans | 6.46% p.a. | October 2026 | [RBA lenders’ rates, Table F6, Owner-occupier, New loans](https://www.rba.gov.au/statistics/interest-rates/) |

## Full tracker review before the public-source follow-up

- Reconciled both requirement columns in all 92 Excel rows against the implementation table. The totals are 72 implemented locally, four already satisfied and 16 waiting for client input or verification. [Implementation report](<D:/Aditya Digital Neighbour/pra-development-australia/PRA-AU-IMPLEMENTATION-REPORT.md>) · [Client approval checklist](<D:/Aditya Digital Neighbour/pra-development-australia/PRA-AU-CLIENT-DEPENDENCIES.md>)
- The [current localhost review site](http://localhost:3000/) returned HTTP 200 for all 78 route and article checks. The 74 baseline entries matched their recorded titles after whitespace normalisation, canonical URLs, robots meta tags and JSON-LD counts.
- Rechecked 21 Australian and NZ pairs at 390 and 1440 px. There was no horizontal overflow on the Australian pages. Two responses during the concurrent development-mode pass returned HTTP 500, for desktop Portfolio and mobile Meet the Team. Each returned HTTP 200 on two serial Chrome retests and in the independent local route check. The final set of all 84 paired views was reachable. [Home desktop](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-final-review-au-home-1440.png>) · [Home mobile](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-final-review-au-home-390.png>)
- Exercised the homepage video controls, menu, FAQ, property gallery, unit details, booking modal, legacy property filters and moved content links. Seven browser form entry points passed simulated error and confirmation flows. The same newsletter component was tested from both Team and Sell Your Land. Form posts were intercepted, and actual delivery remains a client staging check.
- Repeated TypeScript and the exact full-repository ESLint comparison with the original commit. The same 176 errors and 3,439 warnings remained. No new lint errors were introduced.

## Desktop and mobile comparison

Chrome compared 21 matched AU and NZ pages at **390 and 1440 px** after the final changes. All **84 renders returned HTTP 200**. None of the 42 Australian renders had horizontal overflow. Checked the header and menu, cards, hero crops, section order, footer, policy pages, form fields and control heights. The earlier Australian-only pass successfully rendered 16 pages at widths from 320 to 1920 px and rechecked the Work With Us overflow fix at 320 px.

| Page | AU mobile | AU desktop | NZ mobile | NZ desktop |
| --- | --- | --- | --- | --- |
| Home | [390 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-au-home-390.png>) | [1440 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-au-home-1440.png>) | [390 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-nz-home-390.png>) | [1440 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-nz-home-1440.png>) |
| Properties | [390 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-au-properties-390.png>) | [1440 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-au-properties-1440.png>) | [390 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-nz-properties-390.png>) | [1440 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-nz-properties-1440.png>) |
| Property detail | [390 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-au-detail-390.png>) | [1440 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-au-detail-1440.png>) | [390 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-nz-detail-390.png>) | [1440 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-nz-detail-1440.png>) |
| Sell Your Land | [390 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-au-land-390.png>) | [1440 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-au-land-1440.png>) | [390 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-nz-land-390.png>) | [1440 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-nz-land-1440.png>) |
| Work With Us | [390 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-au-contractor-390.png>) | [1440 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-au-contractor-1440.png>) | [390 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-nz-contractor-390.png>) | [1440 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-nz-contractor-1440.png>) |
| Contact | [390 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-au-contact-390.png>) | [1440 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-au-contact-1440.png>) | [390 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-nz-contact-390.png>) | [1440 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-nz-contact-1440.png>) |
| FAQs | [390 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-au-faq-390.png>) | [1440 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-au-faq-1440.png>) | [390 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-nz-faq-390.png>) | [1440 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-nz-faq-1440.png>) |
| Investment category | [390 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-au-investment-390.png>) | [1440 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-au-investment-1440.png>) | [390 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-nz-investment-390.png>) | [1440 px](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-recheck-reference-nz-investment-1440.png>) |

- The AU Home and Properties pages use the reference’s headline, breadcrumb and listing patterns with Perth imagery. The Australian contact banner shows Elizabeth Quay. The Properties intro uses the second existing Perman exterior where its configured image is absent.
- The Contact, Land and Contractor forms retain their Australian fields. The primary buttons measure at least 48 px in the AU comparison. The mobile contractor prompts wrap in visible labels. Long fields, the contact strip and the mobile controls stay within the page width.
- Acton keeps its project image and corrected Rivervale description. Three old construction images matched the archived Halswell property and were excluded from the local Acton display. The Knutsford card and gallery use a photo-unavailable state for the generic kitchen banner. Its SEO imagery was preserved in the metadata.
- Live Perth and Christchurch deposit articles both returned 200. Checked title, featured image, body and links against the locally rendered Perth article. [AU article](https://pradevelopments.com.au/blogs/how-much-deposit-do-you-need-to-buy-a-new-build-in-perth) · [NZ article](https://pradevelopments.co.nz/blogs/how-much-deposit-do-you-need-to-buy-a-new-build-in-christchurch)

### Homepage header follow-up

The local homepage layout moved the desktop links to the left and the menu icon to the right, as shown in the review screenshots. The follow-up restored the original Australian placement of the logo, bordered navigation row, menu icon and centred desktop links. The white Call Us button dials +61 452 212 121.

Chrome rechecked the homepage at 320, 390, 1024, 1440 and 1920 px. Keyboard navigation and the mobile menu passed, and the Properties page retained its Australian call link. [Desktop follow-up](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-au-home-header-1920.png>) · [Mobile follow-up](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-au-home-header-390.png>)

### Footer follow-up

The live Australian and NZ screenshots show a wider Address block and three vertical rules between the desktop link groups. The local footer restores that layout. Chrome verified the desktop and stacked mobile arrangements, horizontal fit at five widths, and the Australian contact and link destinations. [Desktop follow-up](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-au-footer-layout-1536.png>) · [Mobile follow-up](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-au-footer-layout-390.png>)

### Shared component follow-up

Compared seven pages across local AU, public AU and public NZ at 390 and 1440 px. The public AU and NZ Contact, Contractor and Land form panels agreed on padding, corner treatment and submit typography. The local styling had introduced borders and reduced button text. The follow-up restored the public styles. Property cards again use the bottom-left status badge, centred title and bordered specifications, and the FAQ uses its original row spacing and plus icon.

Verified the revised components on seven local routes at 320, 390 and 1440 px. All 21 checks passed, including card destinations, form control sizes, keyboard FAQ interaction and horizontal fit. The contractor prompts retain visible labels so they can wrap on phones. [Property cards](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-components-after-local-home-390.png>) · [Contact form](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-components-after-local-contact-390.png>) · [FAQ](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-components-after-local-faq-390.png>)

### Homepage hero follow-up

The single desktop H1 displays “The PRA” above “Standard”, and the Explore Now button has a white outline. Chrome verified the layout at 320, 390, 1024, 1440 and 1920 px. Verified that the video control activates the original embed and that Explore Now still opens the original properties section. The screenshots show the existing Perth still image with reduced motion enabled. [Desktop hero](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-home-point6-1440.png>) · [Mobile hero](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-home-point6-390.png>)

The follow-up confirmed all 78 local route and article responses returned HTTP 200. The 74 baseline routes matched the recorded titles after whitespace normalisation, canonicals, robots meta tags and JSON-LD counts. The tracker still reconciles to 72 implemented, four already satisfied and 16 client decisions or verifications. TypeScript and scoped ESLint passed, and the repository-wide lint remained at 176 errors and 3,439 warnings.

The height follow-up verified seven desktop and mobile viewport sizes. The hero fills the first viewport and can grow to fit its content. The 16:9 frame covers the hero without stretching, and the playback control sits clear of the sticky contact actions. The `homeHeroSection` video field is empty in the current render. The existing fallback is YouTube ID `avOLvTqsERY`, which the AU repository’s initial commit `5d44d54` already used in the Explore Now preview. The follow-up uses the same embed as the hero background. [Desktop full-height hero](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-home-video-height-1440.png>) · [Mobile full-height hero](<C:/Users/Aditya/.codex/visualizations/2026/12/28/01a2bc54-198c-7780-8e02-c01d5257e95b/pra-home-video-height-390.png>)

### Market figures layout follow-up

Restored the full-height layout from the Australian reference, with the large three-line heading and the figures at lower right on desktop. Chrome verified seven viewport sizes from 320 to 1920 px, including the stacked figures on phones, the original Perth image and the listing cards directly below.

## Functional results

| Check | Result |
| --- | --- |
| Navigation and contact | Desktop submenu supported Tab and Escape. Mobile menu opened, exposed Contact Us and restored focus on Escape. Local Call Us links use the published general enquiries number. The Perth map and AU contacts were present. |
| Listings | Home and Properties showed Acton and Knutsford. Properties and Portfolio both showed 5 Perman Place as sold. The historical Halswell detail URLs resolved. No zero prices were rendered on the three named AU detail pages. |
| Filters and category pages | All 17 tracked routes passed. Knutsford appears on the two- and three-bedroom pages. Acton and Knutsford appear on the townhouse developer route. Acton appears in both investment categories. Turnkey offers an enquiry state pending confirmed listings. `filter=townhouses`, `status=coming-soon` and `suburb=Belmont` still resolve and filter correctly. The Belmont suburb filter returns an empty state with the current inventory. |
| Property unit and brochure | Acton’s selected unit changed floor area from 283.1 m² to 274 m². Price on Enquiry remained visible. Chrome opened a synthetic Unit 2 PDF from the Unit 2 brochure form, then showed Thank You. Existing live records supply no approved Acton PDF. |
| Gallery and description | Perman’s five-photo gallery worked with Arrow Right and Escape, returned focus to its trigger, and provided touch-sized controls. Acton’s Read More control expanded and collapsed the copy. |
| Video and construction | Chrome played the real video component with a local silent fixture. Poster, play, native controls and cross-origin captions worked. The local property detail renders photos and description before any video and construction, then features. Approved AU footage is currently absent. |
| FAQ and Matterport | Enter and Space opened and closed FAQ answers and updated the expanded state. Both Matterport links use accurate shared-example labels. The model owner still needs to identify each property. |
| Off the Plan | The local review server returned 404 with the flag off. With the flag on, Chrome followed the footer link at 390 px, loaded the enquiry page and verified noindex and sitemap exclusion. The final production-mode server returned 404 even with the flag enabled, and the default footer and sitemap excluded the preview. |

## Forms

Browser checks intercepted valid submissions, error responses and confirmation navigation. A separate test exercised the **real server route** through local email and storage adapters for nine valid cases.

| Scenario | Verification |
| --- | --- |
| Contact page and general contact | Validation, AU routing, error feedback and success confirmation. |
| Property enquiry and Register Interest | Correct property and intent, Australian recipient override precedence and fallback. Knutsford’s primary action points to Register Interest. |
| Sell Your Land and contractor application | Required inputs and contractor dropdown, internal notification and customer confirmation. |
| Newsletter | Email validation, the existing notification and confirmation. PRA’s intended mailing list and actual signup are open in the dependency report. |
| Unit booking and brochure | Correct unit form metadata and AU routing. Browser verified the matching PDF and Thank You with local test fixtures. |

Invalid bodies, missing fields and malformed email were rejected. Simulated provider rejection returned an error. A failed customer confirmation after accepted internal delivery followed the expected route behaviour. These tests used local providers. [Client dependencies](<D:/Aditya Digital Neighbour/pra-development-australia/PRA-AU-CLIENT-DEPENDENCIES.md>)

After Paiman was selected, all nine form scenarios were rerun through the route with local test providers. Each internal notification was addressed only to paiman@pradevelopments.com.au, and each customer confirmation still used the submitter’s address. Chrome verified Paiman’s phone and email links in the local Legal and Privacy contact sections. Receipt in the live inbox and newsletter membership require authorised staging checks.

The latest check reran all nine local form scenarios and verified that newsletter emails confirm receipt of a signup request. The list integration awaits PRA’s newsletter details. Chrome verified that the grouped building FAQ retains both original answers and that all 30 questions still match the structured data at 390 and 1440 px. The requested wording review is limited to the existing Australian text. Chrome also rechecked Paiman’s Legal and Privacy links. Staging requires an isolated environment and a permitted customer test address.

## SEO and local review

All 74 baseline URLs and four additional linked AU articles passed on the final local production-mode server. All 69 public AU sitemap entries returned 200 in a separate read-only crawl. See the [SEO verification](<D:/Aditya Digital Neighbour/pra-development-australia/PRA-AU-SEO-VERIFICATION.md>).

Start the regular development view from the repository root with the existing Sanity read configuration.

```powershell
npm run dev -- --hostname 127.0.0.1 --port 3010
```

The default review leaves Off the Plan disabled. Set `PRA_AU_OFF_PLAN_LOCAL=1` in the development process and open `/off-the-plan` to see the preview.

