# Schema audit - aysose.com (6 Dec 2026) - score 62/100
Fetched live: home, /pages/cat-curfew-knox, /pages/cat-curfew-victoria, /collections/catios, walk-in enclosure, floor-to-ceiling tree (6 requests, no 429).

## Detected
| Page | JSON-LD |
|---|---|
| / | Organization (http context), FAQPage (5 Q&A) |
| knox, victoria, catios | Organization only |
| both products | Organization + Product/Offer |
No Microdata/RDFa. All blocks parse.

## Product/Offer (walk-in $1,299; tree $113)
Present: name, sku, gtin, brand, image (1), price, priceCurrency AUD, availability, url.
Missing: shippingDetails, hasMerchantReturnPolicy, priceValidUntil, itemCondition, extra images.
Walk-in page text states delivery (free NSW/VIC/ACT/QLD/SA/TAS, $149 WA/NT, dispatch 1-2 bus. days, up to 7 days transit) and no change-of-mind returns, so fix 02 encodes them. The tree page has no delivery/returns text: TO CONFIRM.

## Findings
- **[Medium] Organization JSON-LD uses http://schema.org and is minimal** - Every page outputs Organization with @context http://schema.org, only name, logo, url. url is the current page on /pages/ pages (e.g. https://aysose.com/pages/cat-curfew-knox) instead of the site root. No email, address, ABN, sameAs; no WebSite node anywhere. Fix: Replace with fixes/01-organization-website.jsonld (https, root url, contact, address). Remove or override the theme's Organization block so there is one.
- **[High] Product has no shippingDetails or hasMerchantReturnPolicy** - Both product pages (walk-in 266cm, floor-to-ceiling tree) have Product+Offer with price, priceCurrency AUD, availability, sku, gtin, brand, one image, but no shippingDetails, hasMerchantReturnPolicy, priceValidUntil, itemCondition. Google merchant listings warns on missing shipping and return info. Fix: Use fixes/02-product-walk-in-enclosure.jsonld for the walk-in enclosure. Tree, other indoor items and the 198cm enclosure: shipping/returns text is not on the tree page, so TO CONFIRM before adding.
- **[Low] Offer availability uses http://schema.org and @id values are relative** - availability is http://schema.org/InStock; @id values like /products/...#product are relative; @context http://schema.org/. Fix: Emit https://schema.org values and absolute @id. Low priority; Google accepts both.
- **[Low] Product image: single image only** - JSON-LD image is one string (1920px). Gallery has more images. Fix: Add several images (different angles) once file URLs are confirmed; only the first is verified here.
- **[Medium] No BreadcrumbList or ItemList** - Collection /collections/catios, /pages/cat-curfew-knox and /pages/cat-curfew-victoria carry only Organization. Product page shows a visible 'Home / Cat trees...' breadcrumb but no BreadcrumbList JSON-LD. Fix: Add fixes/03-06. Breadcrumb names must match visible breadcrumbs; TO CONFIRM that council pages show 'Home > state guide > council' visibly (page links to state guide per notes, not verified here). Product breadcrumb: add via theme once the path is decided.
- **[Info] FAQPage on homepage (5 Q&A) is valid but has no Google benefit** - Homepage FAQPage JSON-LD parses, 5 Question/Answer pairs, text matches visible FAQ. Google retired FAQ rich results for all sites on 7 May 2026, so no SERP feature. Fix: Keep or remove at no risk; no action needed. Do not add FAQPage elsewhere for SERP gain. Any AI/GEO benefit is unconfirmed.
- **[Low] Collection and council/state pages have no page-level schema** - /collections/catios, council and state guide pages have no CollectionPage/WebPage/Article/dateModified markup. Council pages show a 'date checked' to users. Fix: Optional: WebPage with dateModified once the checked date is machine-readable (TO CONFIRM). Not required for rich results.

## TO CONFIRM (omitted from fixes)
- Transit time minimum (only 'up to 7 business days' stated)
- Return policy for indoor items (cat trees, 198cm enclosure) and the climbing net shipping
- priceValidUntil and itemCondition (not shown on page; condition presumably New)
- Additional image URLs
- Social profile URLs (sameAs)
- Phone number (US number in contact policy noted earlier is wrong; omitted)
- Visible breadcrumb trail on council pages

## Fix files (fixes/)
01 Organization+WebSite, 02 walk-in Product, 03 catios breadcrumb, 04 catios ItemList, 05 Knox breadcrumb, 06 Victoria breadcrumb.
Note: 01 and 02 must replace the theme's existing blocks, not sit beside them (duplicates). Theme edits need owner approval; nothing was changed.
