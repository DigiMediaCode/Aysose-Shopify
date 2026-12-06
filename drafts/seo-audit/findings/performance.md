# Performance and images (lab data only), aysose.com, 6 Dec 2026

**LAB DATA from a datacentre, one load per page, not field data.** No PageSpeed API key is configured, and CrUX field data
is not expected for a 3-week-old site, so Core Web Vitals pass/fail on real users is NOT known. Not queried.
Setup: Playwright Chromium (Chrome from /opt/google/chrome), 380px viewport, DPR 2, mobile UA, CDP 4x CPU throttle,
network 1.6 Mbps down / 150 ms latency (slow-4G-like), via the session proxy. Load + 5 s settle, 4 s between pages.
Absolute numbers are pessimistic and noisy; use them for relative comparison. TBT = long tasks after FCP, an INP proxy only.

| Page | TTFB | FCP | LCP (element) | CLS | TBT | Requests | Transfer | Load |
|---|---|---|---|---|---|---|---|---|
| / | 0.39 s | 2.3 s | 3.7 s (hero lead paragraph, text) | 0.006 | 1,274 ms | 208 | 1.8 MB | 8.0 s |
| /pages/cat-curfew-knox | 0.24 s | 2.0 s | 2.1 s (text in a `dd`) | 0.043 | 1,073 ms | 207 | 1.8 MB | 8.2 s |
| /collections/catios | 0.13 s | 0.66 s | 0.66 s (intro paragraph) | 0.011 | 1,032 ms | 213 | 1.8 MB | 7.9 s |
| /products/walk-in-...-266cm | 0.12 s | 0.50 s | 4.85 s (IMG V1060-DCT2441-00.webp, 115 KB) | 0.008 | 1,264 ms | 236 | 2.3 MB | 10.4 s |

Lab status vs thresholds (LCP 2.5 s, CLS 0.1, INP 200 ms): CLS good on all four. LCP: homepage 3.7 s and product 4.85 s
fail in this throttled lab; Knox 2.1 s and collection 0.66 s pass. TBT 1.0-1.3 s is poor on all four (long tasks up to 650 ms).

## Where the weight comes from (identical on all four pages)
- 125-127 script requests, about 805-890 KB. Only about 53 are theme files (about 81-101 KB); the rest are Shopify platform
  scripts (shop-js 40 files, 86 KB; wpm pixel 120 KB; portable-wallets 85 KB on the product page) and Google ads.
- **AdSense / Funding Choices (new 26 Nov):** pagead2.googlesyndication.com 3-4 scripts, 257-308 KB (show_ads_impl alone 168-181 KB),
  plus about 17 fundingchoicesmessages.google.com requests (about 81 KB). No ad is placed yet (per project log), so this is cost with no ad shown.
- About 610 KB "Other": Shopify checkout-web bundles (`6ec9a0fa-legacy...js` 420 KB, `polyfills-legacy` 127 KB) fetched on every page,
  including homepage and council pages. Platform behaviour, not theme code; I could not confirm whether it competes with page resources.
- CSS: 4 files, about 70 KB (compiled styles 60 KB, base.css 6 KB), cached 1 year. Fonts: 5-6 files, 200-264 KB total
  (incl. one 64 KB `shoplift/GTStandard-MMedium.woff2` from cdn.shopify.com, which looks like a leftover app asset; TO CONFIRM source).
- JS bytes: about 0.8-0.9 MB transferred. CSS: about 70 KB.
- DOM: 1,195 elements (home), 902 (Knox), 725 (collection), 837 (product); under 1,500.

## Images
- Homepage: 14 `img`, all but the logo are lazy; no above-the-fold photo (hero is SVG/CSS), so the homepage LCP is text, held back by CPU/script work, not images.
- Collection: product cards 380x380 source shown at 340x255, `srcset` present, `loading=lazy`. 2 product images only (103 KB).
- Product page: gallery images are WebP, `width=960` URLs but the source files are only **380x380 px**, shown at 340 css px (DPR 2 phones will see
  them soft). 5 main gallery images are `loading=auto` (not lazy) and all sit at the same position (slider), so 5 x about 100-180 KB load eagerly
  (455 KB images). The LCP image (`-00.webp`) has no lazy attribute (good); I did not confirm `fetchpriority=high`/preload, so the 4.85 s LCP likely
  includes load delay behind the script queue.
- 5 thumbnails (64 px) use `alt=""` (empty) and are lazy; they are interactive gallery buttons so need a label, which I did not verify.
- 2 hidden 1x1 Dropshipzone tracking images (`logo.png?sku=...`) in the product description, third-party requests, harmless for size.
- Formats: product photos WebP via Shopify CDN (good). Logo is PNG (175x46, `height=92` URL, about 3 KB). No AVIF seen.
- **Alt coverage (crawl-summary.json, 91 pages): 1,444 images, 560 flagged missing alt = 38.8% missing, 61.2% covered.** Per page: home 4 of 12 missing,
  /pages/cat-curfew-knox 4 of 10, /collections/catios 4 of 12, product 9 of 24. The crawler counts both absent and empty `alt`; in my render
  none lacked the attribute, the flagged ones are `alt=""` (decorative Dusk drawings and gallery thumbnails). Decorative `alt=""` is correct for
  drawings; the thumbnails and any product images are the real gaps.

## Scores (judgement, lab-based)
- **Performance: 52/100.** CLS excellent, TTFB 0.12-0.39 s good, small own CSS; dragged down by TBT over 1 s and an LCP of 3.7-4.85 s on two pages, from third-party/platform JS.
- **Images: 72/100.** WebP, srcset, lazy loading and dimensions fine; low-resolution 380 px sources, eager 5-image gallery, about 39% of images with empty/missing alt (partly decorative).

## Top 3 fixes
1. **Defer or remove AdSense/Funding Choices until ads are actually placed** (about 340-390 KB, about 20 requests, main-thread time on every page, no ad shown yet). Expected: lower TBT and faster LCP everywhere. Add it back only with ad slots and approval.
2. **Product page LCP (4.85 s):** preload / `fetchpriority=high` the first gallery image, lazy-load gallery slides 2-5 (about 350 KB saved on first load), and upload source photos at 1000 px+ so they are crisp on DPR 2 (supplier originals may be small; TO CONFIRM).
3. **Cut main-thread work (TBT about 1.0-1.3 s):** audit installed apps and pixels (wpm 120 KB, shop-js, portable-wallets, Dropshipzone/other app scripts, the unknown `shoplift` font asset) and remove unused ones; on the homepage, check the animated hero/marquee/count-up JS for long tasks.

## Not measured
Field CWV/CrUX (none available), true INP, repeated runs (single load, noisy), Lighthouse score, other pages, the PC section pages, whether checkout-web prefetch blocks rendering, `fetchpriority`/preload on the LCP image, alt text quality.
Browser sandbox: I launched Chrome with the system default sandbox settings and a proxy; I did not verify sandbox status (no seo-script render used).
