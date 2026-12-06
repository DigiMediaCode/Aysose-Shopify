# E-commerce SEO findings (aysose.com store)
Source: On-page analysis (static). Fetched 6 Dec 2026: 4 product pages, 2 collections, 1 council page (Knox), plus the shared crawl corpus. No marketplace data, competitors not fetched.

Score: **66/100** (schema 70, images 55, content 75, merchant readiness 55).

## What works
- Product schema present on all 4 products with name, brand, sku, gtin, image, description, price, AUD, availability
- Unique titles and meta descriptions with dimensions; descriptive H1s; correct canonicals to /products/<handle>
- Delivery, dispatch, returns and ACL remedy are on every product page and match policies
- In-page specs (size, build, assembly, weight on 266cm 156 kg) and a council-checker link on product pages
- Honest: no fake reviews or ratings, no fake compare-at prices, GST stated
- Collections have unique titles/metas and intro text; product images carry width/height and lazy loading

## Findings
| # | Sev | Finding | Surface |
|---|---|---|---|
| 1 | High | Product JSON-LD lacks shippingDetails and hasMerchantReturnPolicy | product pages (4 fetched; same template for all 9) |
| 2 | High | GTIN values are present in markup but provenance is unconfirmed | Shopify admin variant barcode field, all 9 products |
| 3 | Medium | Image alt text: duplicates and empties; supplier SKU used as alt | 4 product pages, 2 collections |
| 4 | Medium | Images are supplier photos; originality and Merchant Center image rules not verified | all products |
| 5 | Medium | No Product reviews, ratings or social proof (correct, but trust signals thin) | product template, site |
| 6 | Low | Delivery and returns are clear and consistent (strength with one risk) | tree product pages |
| 7 | Medium | Duplicate product URLs via collection paths; low inlinks to canonical URLs | collection and product templates |
| 8 | Medium | Council pages link only to collections, not to relevant products | 52 council pages, 5 state guides |
| 9 | Medium | Collection pages are light on buying content and have no structured data | both collection pages |
| 10 | Low | Product pages have no BreadcrumbList; no og:image on any product | product + collection templates |
| 11 | Low | Product titles and meta: good length, informative; title tag differs from H1 | 4 products |
| 12 | Low | Description depth and specs are solid; some supplier-derived facts need verification | 198cm enclosure, 180cm tree |
| 13 | High | Google Shopping free listings: not yet connectable; Google & YouTube channel not installed | Shopify admin + Merchant Center |

## Detail

**1. Product JSON-LD lacks shippingDetails and hasMerchantReturnPolicy** (High, effort M)
- Evidence: On all 4 fetched product pages the Product/Offer JSON-LD has only price, priceCurrency, availability, url. No shippingDetails, no hasMerchantReturnPolicy, no priceValidUntil, no itemCondition. The page text states free delivery to 6 states, $149 WA/NT, no change-of-mind returns on enclosures. Search engines and Merchant Center cannot read these from markup.
- Fix: Set shipping and return policy in Merchant Center (account level) when the Google & YouTube channel is connected; optionally add shippingDetails/hasMerchantReturnPolicy JSON-LD to cat-product.liquid mirroring the policy settings. Dropped-in values must match the live policies (state-based $0 / $149; enclosures no change-of-mind, ACL remedy).
- Verify: View source of each product: Offer should contain shippingDetails and hasMerchantReturnPolicy; Rich Results Test shows Merchant listings valid.

**2. GTIN values are present in markup but provenance is unconfirmed** (High, effort S)
- Evidence: JSON-LD gtin on all 4 products: 9361329002153 (walk-in), 9361329002207 (198cm), 8424345744061 (180cm tree), 8424345744092 (floor-to-ceiling). The brief said no GTIN was known; the Dropshipzone app populated the barcode field. 936... is an Australian GS1 prefix and 842... a Spanish one, but whether they are the genuine manufacturer barcodes was not verified (not measured).
- Fix: Owner to confirm each GTIN against the supplier data sheet or carton. If a GTIN is wrong or invented by the supplier, remove it: a wrong GTIN causes Merchant Center disapproval; a missing one is allowed with identifier_exists=no only if the product truly has none. Do not make GTINs up.
- Verify: Compare barcode field with supplier data (TO CONFIRM).

**3. Image alt text: duplicates and empties; supplier SKU used as alt** (Medium, effort M)
- Evidence: Walk-in page: 24 imgs, 9 with alt="" (thumbnail strip duplicates of gallery images), 6 main images all share the identical alt equal to the H1, 2 imgs with alt="V1060-DCT2441" (SKU, Dropshipzone tracking images). Tree pages: 36 imgs, 14 empty, 2 with SKU alt. Collection pages: 4 empty alt of 12-17 imgs. Alt is never descriptive of what each photo shows.
- Fix: Write distinct alt per image (e.g. 'Walk-in cat enclosure, side door and two sleeping houses'). Give thumbnails alt or aria-hidden. Replace SKU alts with empty alt plus aria-hidden or remove tracking images. Alt edit is in Shopify media; thumbnail alt in cat-product.liquid.
- Verify: Count imgs with empty alt in rendered gallery, expect 0 non-decorative.

**4. Images are supplier photos; originality and Merchant Center image rules not verified** (Medium, effort M)
- Evidence: Image files are supplier filenames (V1060-DCT2441-00.webp, V178-36385-202602251115-00.jpg), served at 1920 px width with width/height attrs and lazy loading. Whether images have promotional overlays, watermarks or white/plain background was not inspected (not measured). Same supplier photos are likely used by other resellers.
- Fix: Visually check every hero image for text/watermark overlays (Google rejects those). Add 1-2 original photos or a real-size context shot once a sample is held; keep 'order a sample' rule.
- Verify: Manual image review; Merchant Center image diagnostics after connection.

**5. No Product reviews, ratings or social proof (correct, but trust signals thin)** (Medium, effort M)
- Evidence: No Review/aggregateRating markup on any product, which is correct (none exist; do not fabricate). Visible trust: ABN 88 998 902 729 and Campbelltown NSW in footer, support@aysose.com, 7 payment logos, ACL remedy line, policy links. Not found: warranty terms, supplier brand page, phone number, about page, assembly/manual download, real photos in use.
- Fix: Add a short warranty/ACL line only if true; add an About/Who we are page; collect real reviews post-purchase (Shopify review app or Merchant Center product ratings later). Never import supplier reviews.
- Verify: Check product page for About link and warranty text.

**6. Delivery and returns are clear and consistent (strength with one risk)** (Low, effort S)
- Evidence: Each product shows: free to NSW/VIC/ACT/QLD/SA/TAS, $149 WA/NT, dispatch 1-2 business days, up to 7 business days after, no change-of-mind on enclosures (walk-in and 198cm), ACL remedy, links to policies. Walk-in page notes ~156 kg packed. Trees pages do not state a change-of-mind position at all (only ACL line). Flat free rate applies to remote postcodes (known loss risk).
- Fix: State the change-of-mind position on tree pages explicitly to match the returns policy; Merchant Center needs an exact return policy. Keep copy in step with policy.
- Verify: Compare product text with /policies/refund-policy.

**7. Duplicate product URLs via collection paths; low inlinks to canonical URLs** (Medium, effort S)
- Evidence: Crawl shows each product reachable at /products/<h>, /collections/all/products/<h> and /collections/<c>/products/<h> (9 duplicate titles/descriptions/H1 pairs in crawl-summary). Canonicals are correct and point to /products/<h>. Canonical /products/ URLs of the enclosures and floor-to-ceiling tree show inlinks 1 in the crawl (links go through collection paths); Shopify-standard, fine for ranking, but Google Merchant uses the canonical.
- Fix: Keep canonical. Optionally make theme product links use product.url without collection context (|within: removed) so internal links point at the canonical URL.
- Verify: Crawl: canonical-URL inlinks should be 5+ for each product.

**8. Council pages link only to collections, not to relevant products** (Medium, effort M)
- Evidence: Knox council page (/pages/cat-curfew-knox, 24h curfew council): the only commerce links are /collections/catios ('See walk-in cat enclosures', 'Cat enclosures') and /collections/cat-trees. No product link, no contextual copy tying curfew rule to a specific enclosure size. Crawl shows catios and cat-trees collections have 85 inlinks (site-wide nav/footer) so they are well linked.
- Fix: On 24-hour and overnight council pages add a contextual link/card to the best-fit enclosure (198cm at $799 and 266cm walk-in) with one sentence on what to measure; keep wording factual (no claim that it satisfies the council rule unless the council says so).
- Verify: Council page HTML contains /products/ links to the two enclosures.

**9. Collection pages are light on buying content and have no structured data** (Medium, effort M)
- Evidence: /collections/catios: 252 words, flagged thin (<300w) in crawl; 2 products. Has intro, 3 chips, help panel. No buying guide, size/spec comparison, FAQ, BreadcrumbList or ItemList schema (schema types: Organization only). /collections/cat-trees: 355 words, same schema gap. No og:image on either.
- Fix: Add a short buying guide to catios (how to measure, ground, what councils accept, 198 vs 266 comparison table, assembly/delivery), an FAQ block, breadcrumb and ItemList JSON-LD, and og:image. Cat-trees: size/footprint comparison table of the 7 items.
- Verify: Word count >500 on catios; Rich Results Test sees BreadcrumbList.

**10. Product pages have no BreadcrumbList; no og:image on any product** (Low, effort S)
- Evidence: Fetched pages have only Organization and Product ld+json; 'breadcrumb' term appears only as visible Home / Outdoor cat enclosures text. No og:* meta tags found by regex on product or collection pages (verify, regex looked for property="og:x" with double quotes).
- Fix: Add BreadcrumbList JSON-LD in cat-product.liquid and ensure og:image is output (Horizon normally does; confirm the theme override dropped it).
- Verify: grep og:image in rendered HTML.

**11. Product titles and meta: good length, informative; title tag differs from H1** (Low, effort S)
- Evidence: SEO titles 58-69 chars (the 198cm title is 68, the walk-in 66; Google may truncate past ~60). Metas 146-161 chars, unique per product, with dimensions. H1s are descriptive. 198cm page title 'Wooden Cat Enclosure with Sleeping House, 198 x 93 x 172 cm' vs H1 '1.98 m x 0.93 m' (units differ: cm in title, m in H1).
- Fix: Optional: trim the longest titles under ~62 chars; align units between title and H1 to match how Australians search ('walk in cat enclosure', 'catio').
- Verify: SERP preview in Search Console later.

**12. Description depth and specs are solid; some supplier-derived facts need verification** (Low, effort S)
- Evidence: Descriptions 500-680 words total page text with size, build, assembly, weight, delivery. Walk-in lists dimensions, platforms, ramps, 2 houses, doors, frame, 156 kg. 198cm page lacks a stated weight in the text? (weight term not found in text). 180cm tree: 13.6 kg, box 51x51x27 cm 'about 16 kg' (weights differ, inconsistent as written). Material/care not detailed on enclosures (timber species and finish not stated).
- Fix: Reconcile the 13.6 kg vs ~16 kg wording (net vs packed). Add weight, timber type, mesh gauge, finish to the 198cm page if supplier data states them, otherwise leave out (TO CONFIRM).
- Verify: Read 'What you get' blocks against supplier data.

**13. Google Shopping free listings: not yet connectable; Google & YouTube channel not installed** (High, effort M)
- Evidence: Products are not in Merchant Center. Prerequisites to check once installed: GTIN confirmed, brand set (Samland / CARLA HOME present), Google product category (JSON-LD category is the free text 'Cat enclosures' / 'Cat tree', Google category id TO CONFIRM), shipping by state with $149 WA/NT, return policy, image check, business address/ABN, domain claim. Products must be published to the Google channel (store rule 13).
- Fix: Install Google & YouTube channel, claim aysose.com, set shipping/returns in Merchant Center, assign categories, then review Diagnostics. Opt in to free listings only; no ad spend.
- Verify: Merchant Center: products Approved, free listings status eligible.

## Not checked
- Competitor pages and prices (none fetched), keyword volumes, Merchant Center status, real image content/watermarks, checkout shipping rates, CWV field data.
