# aysose.com SEO audit — 6 December 2026

**Overall: 65 / 100.** The basics are sound (fast server, clean redirects, correct canonicals, real sourced facts).
What holds the site back is discovery (stale sitemap), thin shared text on the council pages, no "who we are",
and the unrelated PC pages on the same domain.

How it was done: 91 live pages crawled, then nine specialist checks (technical, content, structured data,
sitemap, speed, AI search, store pages, keywords, mobile view). Details per check are in `findings/`.

| Area | Score | Weight |
|---|---|---|
| Technical | 68 | 22% |
| Content quality | 66 | 23% |
| On-page | 64 | 20% |
| Structured data | 62 | 10% |
| Speed (lab test) | 52 | 10% |
| AI search readiness | 66 | 10% |
| Images | 72 | 5% |

## Limits
- No Search Console, keyword-volume or backlink data was available. No search volumes are claimed anywhere.
- Speed numbers are one throttled lab load per page from a data centre, not real visitors.
- "Appears in AI answers" was tested with web searches as a stand-in, not with live assistants.
- Not run: backlink check, agent-readiness check, PDF report.

## Findings, most important first

1. **Sitemap is stale (high).** `/sitemap.xml` lists no products, neither collection, only 28 of 52 council pages
   and none of the state guides. 125 of its 154 pages are PC pages. Shopify builds this file; it usually catches
   up in 24-48 hours. Owner: re-check on 7-8 Dec, then remove and resubmit it in Search Console and use URL
   Inspection on the five state guides and two collections. If still stale, ask Shopify Support.
2. **Council pages are mostly shared text (high).** About 7-15% of each page is unique to that council (measured on
   3 pages); the rest is the 52-council list, the shared "how owners comply" list and the state paragraph. On a
   young domain that Google has already wobbled on, this is the main ranking risk. Fix: move the long shared
   council list off the council pages (link to the state guide instead), and add per-council detail.
3. **No "who is behind this" (high).** No About / method page, no named person. Brand search for the site finds
   nothing. Fix: an About + "how we check council rules" page (ABN, Campbelltown NSW, method, update policy).
4. **PC pages on the same domain (owner decision).** They are 80% of the sitemap, an unrelated topic, and since
   the new footer went live on 5 Dec nothing links to them (the footer menu holding the link is not printed).
   Options: (a) leave them unlinked and let them fade, (b) link them again, (c) move them to their own domain
   with redirects. Recommendation: decide from Search Console clicks on `/pages/can-*`; if near zero, (a).
5. **Titles promise "fines" where the page has none (medium).** e.g. Knox: "Fine: not stated". All 52
   descriptions end with the same sentence, including no-curfew pages. 59 of 91 descriptions are over 160
   characters. Fix in the generator: only mention fines / hours when the data has them; shorten.
6. **Product markup lacks delivery and returns (medium).** Price, stock, brand, SKU and barcode are present.
   Adding shipping and return details makes products eligible for richer Google listings. Also missing:
   breadcrumb and list markup on collections, council and state pages; Organization block is minimal.
7. **AdSense code loads on every page with no ads placed (medium, speed).** About 300 KB of script plus 17
   extra requests per page. Empty the publisher ID in theme settings until AdSense is approved and wanted.
8. **Product page is slow to show its main image on phones (medium).** 4.85 s in the lab. Five gallery images
   load at once, and the images are only 380px wide (soft on modern phones). Fix: load the first image with
   priority, the rest lazily, and request larger sizes.
9. **Phone layout (medium).** On the collection page no product is visible on the first screen (banner fills
   it). On the product page the price and Add to cart are below the first screen. On the homepage the council
   picker is a scroll away. On the Victoria guide the council list starts very far down.
10. **Announcement bar linked to the hidden checker copy (fixed on `dev`).** The first line linked to
    `/pages/cat-curfew-checker`, which is deliberately hidden from search (85 links pointed at it).
11. **Smaller items.** 8 pages without a description (contact, policies, all-products); gallery thumbnails
    without labels; no social sharing image on home / collections / council pages; small tap targets (20px)
    in the council lists; barcodes on products should be checked against Dropshipzone before any Google
    Merchant upload.

## Keywords: what the search results say
- **Keep:** "cat curfew" + state, "which councils have a cat curfew", "cat containment laws" + state. Nobody
  else lists council rules across states. This is the site's edge.
- **Council-name searches** ("knox cat curfew") are owned by the council's own page. Worth having, hard to win.
- **Drop as main targets:** "walk in cat enclosure" and "floor to ceiling cat tree australia". Search summaries
  show a Bunnings walk-in at $285.90, Harvey Norman's 280x188cm at $999 (ours $1,299), and what looks like the
  same floor-to-ceiling tree at Bunnings for $84.95 (ours $113). Not verified on the retailers' own pages yet.
- **Pages to build next:** (1) Cat containment laws in Australia, state by state; (2) cat curfew fines, only
  where councils state them; (3) how much does a catio cost; (4) refresh the WA guide (wa.gov.au is reported to
  say the Cat Amendment Bill passed on 26 Nov 2026); (5) curfew vs 24-hour containment explained.

## Facts to re-check on council sites (from search summaries, not yet verified)
- Wyndham: daytime fines from December 2026 — has enforcement started? Wording on the Victoria guide is clumsy.
- Maribyrnong: reported as 7pm-7am from 1 July 2026.
- WA: Cat Amendment Bill reported passed 26 Nov 2026.
