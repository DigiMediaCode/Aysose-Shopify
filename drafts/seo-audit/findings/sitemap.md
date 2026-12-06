# Sitemap audit, https://aysose.com (6 Dec 2026)
Score: 38/100. Method: sitemap_discovery.py --expand (4 child requests) plus 4 manual fetches (4 s pause, no 429); compared with raw/crawl-summary.json (91 pages).

## What is in the sitemap today
- /sitemap.xml (index, valid, listed in robots.txt) lists 4 children: sitemap_agentic_discovery.xml (1 URL, /agents.md), sitemap_pages_1.xml?from=115927842900&to=116945584212 (154 URLs), sitemap_collections_1.xml?from=307428261972&to=307428261972 (HTTP 404), sitemap_blogs_1.xml (1 URL, /blogs/news).
- No products sitemap is listed at all. /sitemap_products_1.xml returns 400.
- Totals reported by the script: 156 URLs, 0 duplicates, 0 invalid locs. Redirects/status of listed URLs not checked individually (crawler already had 200 on pages it visited).
- Pages file (154): 125 PC pages (1 checker, 69 GPU, 50 CPU, 5 guides = 125), 28 council pages, /pages/contact.

## Expected vs actual
| Type | Expected | In sitemap |
|---|---|---|
| Active products | 9 | 0 (no products child) |
| Public collections (catios, cat-trees) | 2 | 0 (child 404; its id range points only to the old hidden "frontpage" collection id 307428261972) |
| Council pages | 52 | 28 |
| State guides | 5 | 0 |
| PC pages | 125 (not 130) | 125 |
| Policies | n/a | 0 (Shopify never lists /policies/ in sitemaps; normal) |
| Homepage | 1 | not listed as a separate URL (Shopify normally omits it; sitemap has no home entry) |

## Findings
1. HIGH. Index is stale and disagrees with the live site. Its ?from=&to= id ranges were frozen on about 5 Dec: pages range ends at id 116945584212 (the 28th council page), collections range is the single old id, products absent. Result: all 9 products, both collections, 24 council pages and 5 state guides are not discoverable via sitemap. Crawler confirms these are real, linked, 200 pages (cat-curfew-victoria has 58 inlinks).
2. HIGH. Broken child: sitemap_collections_1.xml returns 404. Googlebot/Search Console will report "Couldn't fetch" or empty for it.
3. MED. Sitemap is 82% PC pages (125 of 154 page URLs). While the cat content is missing, Google sees a sitemap about GPUs. Matches the on/off indexing history.
4. MED. Of the 154 page URLs, only 29 were crawled; 125 PC pages are "uncrawled" because the crawl cap was 100, not because they are unlinked. Orphans cannot be confirmed (orphans_verified false).
5. LOW. Lastmod valid W3C, 154/154 present, newest 2026-12-05T20:30:19+11:00. 18% of the pages file shares one timestamp 2026-12-05T20:28:44+11:00 (a bulk edit; it is the PC pages, probably from the seo.hidden/metafield work). Lastmod otherwise reflects real edits; not misleading. Oldest 14 Nov (contact).
6. LOW. /agents.md (with changefreq) and /blogs/news (empty blog) are in the sitemap. Neither is a page worth indexing. Shopify-generated; owner cannot remove agents.md. Empty blog: could be hidden only by deleting the blog.
7. OK. /pages/cat-curfew-checker is correctly absent from the sitemap and carries <meta name="robots" content="noindex,nofollow">. The "frontpage" collection is not listed as a URL (only its stale id remains in the index range). priority is not used; changefreq appears only on agents.md (ignored by Google).
8. INFO. Crawled pages linked but not in sitemap: 30 /pages/ URLs (24 newer councils, 5 state guides, the noindex checker) plus all 9 products and both collections (with /collections/all/products/... and /collections/<c>/products/<p> duplicate URLs; canonical expected to point to /products/<p>, not re-verified here).

## Owner actions (Shopify generates the sitemap; it cannot be edited)
1. Wait for Shopify to regenerate (it normally refreshes within hours; it had not after ~1 day). Re-fetch /sitemap.xml: it should then list sitemap_products_1.xml, a valid collections child, and a pages range ending beyond 116969472084.
2. If still stale after 24-48 h: in Search Console > Sitemaps, remove sitemap.xml and resubmit https://aysose.com/sitemap.xml (resubmitting alone did not fix it on 5-6 Dec per project log). Also submit the child URLs directly once they exist.
3. Nudge regeneration by making a trivial real edit to one product, one collection and one page in Shopify admin (save). Then re-check. If it does not move, contact Shopify Support with the index URL and the 404 child.
4. In Search Console, request indexing of the 5 state guides and the two collections by URL Inspection (max a few per day) as a stop-gap.
5. Consider removing the 125 PC pages from the sitemap only by setting them hidden from search (metafield seo.hidden); this is a strategy call, not a sitemap fix.

## Not checked
Per-URL status of all 156 listed URLs (rate limit rule); duplicate canonical behavior for /collections/.../products/ URLs; Search Console submitted/indexed counts.
