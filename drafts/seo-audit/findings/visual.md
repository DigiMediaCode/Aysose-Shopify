# Visual, mobile and search-experience check (6 Dec 2026)
Method: Playwright Chromium, 5 live pages one at a time 4 s apart, all HTTP 200, no 429. Mobile 380x800 DPR1 (touch), homepage also 1280x800.
Screenshots: screenshots/{home,knox,victoria,catios,product}_mobile_atf.png, home_desktop_atf.png. Raw measures: raw/visual-measure.json.

## What I saw above the fold (380x800)
- Home: dark announcement bar, logo header, then an animated Dusk-in-enclosure picture (about 255px tall), "Free council checker" pill, H1 "Does your council have a cat curfew?", intro text and a "Check my council" button at the very bottom edge (y~770). The council picker is NOT visible; one tap/scroll is needed. Desktop 1280: heading, two buttons and three stats fit; picker not visible either.
- Knox: "Victoria - Knox City Council", H1, blue answer card "Yes, at all times" + one-line rule, then Hours "at all times", In force since "10 April 2022", Enforcement, Fine "Not stated on the council page we read". Rule, hours and start date visible at once. The source link ("Knox City Council's own page", y=1260) and the checked date are NOT visible; "Official source" link at y=2337.
- Victoria: H1, dark answer card "It depends on your council" with the 16/19/2 split, then "What Victoria law says". The list of councils starts at y~4880; no link to a council is in the first screen.
- Catios: dark banner with H1, intro, three reassurance chips, Dusk. Only "2 products" label appears at the fold; no product, price or image visible. Products first link appears at y~819.
- Product: breadcrumb, large photo gallery, thumbnails, H1 at the fold edge (y~780). Price, stock, Add to cart are below the fold (not visible in screenshot).

## Measured
- Sideways scroll: none on any page (scrollWidth 380; desktop 1280). Body text 16px.
- Overlays: no cookie banner or popup. Menu drawer and backdrop are fixed but off-screen/closed. Announcement bar cycles lines (non-blocking).
- Text under 12px: one text node at 11px (single letter "z", inside a hidden/utility element; negligible). Marquee/chips are 13-14px.
- Tap targets under 24px: home 0 (mobile), 1 desktop (the "52 councils checked" 17px-high text, likely not interactive); Knox 3 inline links 19-20px high (council page link, "See walk-in cat enclosures", "Official source"); Victoria 31 inline council links 20px high (e.g. Ballarat 62x20, Knox 42x20) stacked in a list; product 6 (breadcrumb 22px, "Shipping policy" 19px, "Returns policy" 19px/20px, "More payment options" 22px). All fail the 24px height of WCAG 2.5.8 unless spacing exception applies (they sit in lines of 20px height with little gap; not verified). Catios: 0.
- Contrast: automated check flagged only "52 councils checked against council websites" (13px, ratio 1.0, white text on a gradient/image background the script could not resolve; likely false positive, verify visually) and the arrow glyph. Dark-banner text and blue/black on cream look fine in screenshots. Not otherwise measured: grey intro text on cream (visually adequate).
- First path to a product: header menu "Cat enclosures"/"Cat trees" on every page (link y 210/270 in the drawer; visible in the header at 1280). Home mobile: product cards at y~648 in the DOM and "Shop cat enclosures" lower down. Knox: enclosure link at y=1696 (about two screens down). Victoria: first collection link at y~8876 (near bottom, after the 37-council list). Product-row links on mobile are not in the first screen on any page.
- Two H1 in the DOM on the homepage and others (header prints shop name); only one is visible.

## SXO (does the page match the likely query intent)
- Home vs "cat curfew australia / does my council have a cat curfew": intent is a lookup. Page promises it but the picker is a scroll away on mobile. Good match, small friction.
- Knox vs "knox cat curfew": strong. Answer, hours, start date in the first screen. Weakness: source and "date checked" are not visible without scrolling (trust signal), fine is "not stated".
- Victoria vs "cat curfew victoria": informational hub; first screen gives the distribution but not the list. Match is good for explaining, weaker for "which council" which requires a long scroll (list at y~4900).
- Catios vs "outdoor cat enclosure australia": commercial intent. First screen is copy and chips; no product, price or image above the fold on mobile. Weak match until scroll. Good trust chips (Australian stock, free delivery, GST included).
- Product vs "walk-in cat enclosure": photo fine, but price/CTA below fold on mobile (H1 at 780px). A sticky buy bar exists per the project notes; not seen at load (appears after scroll, not tested).
