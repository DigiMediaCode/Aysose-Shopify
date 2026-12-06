# Technical SEO findings: aysose.com (6 Dec 2026)
Score: 68/100. Basics are sound (HTTPS, redirects, canonicals, no stray noindex). Main problems are discovery: the PC section is cut off from internal links, the sitemap index is stale, and two unrelated topics share one young domain.
Evidence: raw/ corpus plus 9 live requests (headers, 3 sitemap files, 4 pages), spaced 4s apart, no 429.

## Pass / fail
- Crawlability: PASS on robots.txt (Shopify default, Allow /, Sitemap declared, no /pages/ block). FAIL on sitemap (see H2).
- Indexability: PASS with notes. Canonicals correct. Noindex only on the intended page.
- Security: PASS (HSTS, nosniff, X-Frame-Options DENY, CSP frame-ancestors none). Minor gaps listed.
- URL structure: PASS. http and www both 301 to https://aysose.com/ (single hop).
- Mobile: PASS on basics (viewport tag present, width=device-width). Touch targets and CWV not measured.
- JS rendering: PASS. Main content is server-rendered Liquid.
- Structured data: PARTIAL. FAQPage + Organization on home, Product on products, Organization only on council and state pages.

## Findings
### High
1. PC/GTA section has no crawlable internal link. Crawl reached 91 pages, 0 under /pages/can-*-gta-6 (58 cat-curfew, 21 collections, 4 products, 5 policies). The homepage HTML has 0 links to can-my-pc or can-the-, and /pages/cat-curfew-victoria also has 0. Cause: sections/cat-footer.liquid renders only two menus (menu_1 = main-menu, menu_2 = popular-councils); the "PC checker for GTA 6" link sits in the footer menu, which the new footer does not output. Only the PC hub links to its parts (119 part links on /pages/can-my-pc-run-gta-6). The crawler's summary also says 127 sitemap URLs uncrawled and orphans "unverified".
   Fix options: add the link back (if keeping the section) or decide to retire it (see H3).
2. Sitemap index is stale. /sitemap.xml (live) lists: agentic file, pages_1 (id range up to 116945584212), collections_1 (one collection id range), blogs. No products sitemap at all. The pages file has 154 URLs: 125 PC pages, 28 council pages, contact. Missing: 24 council pages, 5 state guides, both product collections, all 9 products. sitemap-discovery.json marks it valid, but content is wrong. Shopify says it updates in real time; re-check after 24h and file a Shopify support ticket if still stale.
3. Topic risk, two unrelated topics on one young domain (judgement, not measured). The domain is about 3 weeks on Shopify. Google switched the PC pages on and off twice in November (CLAUDE.md log). 125 near-template PC pages are 73% of sitemap URLs against 28 cat pages. Cat pages need trust (YMYL-adjacent legal facts, product sales) and the PC set is the pattern most exposed to a scaled-content or helpful-content demotion. Site-wide classifiers can drag the cat pages down too. Recommendation: do not delete yet if it still earns traffic. Move it to a separate domain or subdomain with 301s (best), or at minimum keep it out of the cat pages' nav and sitemap emphasis and noindex the thinnest part pages. Decide with Search Console data for /pages/can-* (not available to me).

### Medium
4. Product URL variants: /collections/<x>/products/<y> and /collections/all/products/<y> returned 200 with the same body. Checked canonical on /collections/catios/products/walk-in-cat-enclosure-wooden-catio-266cm: points to https://aysose.com/products/walk-in-cat-enclosure-wooden-catio-266cm (correct). Crawl: 10/10 variant URLs carry canonical to /products/<y>. Flagged by crawler as duplicate titles/descriptions (9 pairs) but this is harmless. Better: change theme product links to use product.url without the collection context (Horizon: `within: collection` removal) so internal links stop splitting 85 inlinks across variants. Low urgency.
5. /pages/cat-curfew-checker duplicates the homepage. It has noindex,nofollow (live meta robots) and is linked from the main nav (85 inlinks). Intended, but nofollow on a hub linked sitewide is harmless; consider pointing the nav "Cat curfew checker" link to / and unpublishing the page.
6. Missing meta descriptions (8 of 91): /collections/all, /pages/contact, 5 /policies/*, checker. /collections/all (Products) is a thin duplicate; add description or noindex.
7. Image alt: 560 images without alt across 91 crawled pages (about 4-6 per page, repeated shared images in header/footer/hero). Fix in shared sections.
8. Two h1 on home (known); the other 9 crawled pages checked have 1.

### Low
9. HSTS max-age=7889238 (91 days), no includeSubDomains or preload. Shopify-controlled; not fixable. No Referrer-Policy or Permissions-Policy seen on /pages/cat-curfew-victoria. CSP is minimal. Informational.
10. /customer_authentication/redirect 302 appears as the top-linked URL (86 inlinks) with no description; robots.txt does not block it. Harmless but wasteful crawl.
11. Thin pages: /collections/catios 252 words, /pages/contact 273, contact policy 161.

## What works
- http://aysose.com/ -> 301 https://aysose.com/; https://www.aysose.com/ -> 301 https://aysose.com/ (curl, 6 Dec).
- robots.txt has no noindex-like blocks for /pages/, /products/, /collections/. 0 broken internal links, 0 redirect chains in crawl.
- Home, PC hub, Victoria guide, product: HTTP 200, self-canonical, no robots meta, no X-Robots-Tag.
- Victoria state guide is now indexable (no robots meta). It links 58 cat-curfew pages.
- Main content SSR: homepage raw HTML has 1093 words, 65 council links, FAQ schema.
- Product pages have Product/Offer schema and og:image (4).

## Not measured
TLS version and certificate (the sandbox proxy re-signs; cert seen was the gateway's), real CWV or Lighthouse, touch-target sizes, rendered-DOM differences, Search Console indexing status, hreflang (single-market), IndexNow (not submitted per rules). Live robots.txt copy taken from the shared corpus, not re-fetched.
