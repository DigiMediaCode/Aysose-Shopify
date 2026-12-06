# Content quality and on-page audit, aysose.com (6 Dec 2026)
Scores: Content Quality 66/100, On-Page SEO 64/100. Evidence: crawl-summary.json (91 pages), 6 live pages fetched (knox, campbelltown-nsw, victoria, western-australia, one enclosure product, /collections/catios) plus cached homepage.

## Deterministic checks
- content_quality.py (Knox, Campbelltown NSW): filler 0, AI-pattern 0, density 0.97, repetition 14-15, overall 95. Advisory only. It scores the whole text including the shared council list, so it overstates uniqueness.
- metadata_template.py (58 council+state pages): templated_ratio 0.0, no shared CTA, site_risk low. It does not catch the shared "Hours, start date, what is allowed and the council's own source, checked 5 December 2026." tail (see below), which is a fixed phrase on 52 pages.

## E-E-A-T (internal model, not Google's)
- Experience 8/20: no first-hand content (no photos or tests of the products, no author). Council pages are summaries of other sites, which is honest but not experience.
- Expertise 13/25: accurate-looking statute citations (Vic Domestic Animals Act s25, WA Cat Act s79, NSW Companion Animals Act) with "Official source" links. No named author or reviewer.
- Authoritativeness 8/25: no external recognition, no citations from others (young domain).
- Trust 24/30: strong. Every page shows "Source ... Checked 5 December 2026", "not legal advice" disclaimer, footer has ABN 88 998 902 729, Campbelltown NSW, support@aysose.com, five policies, GST-inclusive prices, clear delivery/returns on product page.
- Gaps: no About page ("who runs this" is only a footer line; /pages/contact is 273 words), no named person, no "how we check" method page, no dateModified/datePublished in markup (0 matches on Knox), no author.

## Council pages (52) templating
Measured on live Knox/Campbelltown NSW/WA: ~810 words of main text each, but only ~108 words (Knox) and ~53 words (Campbelltown NSW) sit in the council-specific "Is there a cat curfew?" block. The rest is shared: 52-row council list (about 350-400 words, identical on every page), a five-item "how owners keep to a curfew" list (identical), a state-law paragraph (identical across all pages of one state, e.g. 37 Victorian pages), and fixed disclaimers. Diff of Knox vs Campbelltown NSW: 287 of 862 words differ; most of that is the state paragraph and rule block. Estimated unique share per council page: about 7-15% of words (approximation from 3 pages; other pages not text-diffed). Titles and descriptions follow one pattern, with the rule type and name varying.
Risk: moderate-high for a programmatic set on a 3-week-old domain, especially the 4-13 pages per state with "no curfew" or minimal data. Mitigating: the facts are real, sourced, dated, and differ per page (hours, start date, enforcement, fine, quote). 11+15 pages have quote_checked false (per CLAUDE.md), so they show no quote and read thinner.
Specific page-level issues:
- Victoria guide (1,925 words) is substantive. NSW (824) and WA (906 incl. chrome) guides cover 2 councils each, so they are mostly boilerplate: thin as a hub.
- Wyndham line in the Victoria guide is garbled ("24-hour ... the earlier 10pm to 6am curfew is still the part being enforced ... 10pm to 6am curfew existed before"). Fix the wording.
- Titles say "hours, rules and fines" but Knox shows "Fine: Not stated on the council page we read". Promise exceeds content on some pages.
- No-curfew pages (Blue Mountains, Campbelltown NSW) have the description tail "Hours, start date, what is allowed...", which the page does not contain.
- Counts consistent: 37+2+4+6+2+1 = 52 matches the homepage "52 councils". No contradictions found on these pages (fact_contradictions: none found in sampled pages; prices $799/$1,299 and delivery terms match across product, collection and policy copy sampled).

## Metadata (crawl, 91 pages)
- Descriptions over 160 chars: 59 of 91 (55 council/state pages; up to 313 on South Australia, 290 Hepburn). Likely truncated in results.
- Titles over 60 chars: 30 URLs (12 council pages, 7 product titles, 3 collections, duplicates). Mostly 61-69 chars.
- Missing descriptions: /collections/all, /pages/cat-curfew-checker, /pages/contact and 5 policy pages.
- Duplicate titles/descriptions: every product appears at 2 URLs (/products/x and /collections/<c>/products/x), same title/H1; canonical status per URL showed canonical equals own URL in the crawl summary for all council pages, product canonicals not separately verified here.
- Homepage: 2 H1 (known), 4 of 12 images lack alt, title 60, description 175.
- Collection /collections/catios: 252 words, thin. /collections/cat-trees 355. Product pages 496-679 words, adequate (spec-based, supplier-derived; no first-hand detail).
- Missing: og:image (0 on Knox), BreadcrumbList. No H1 problems on council pages (1 each).

## Readability
Short sentences, plain English, scannable fact rows, one H1 on council pages. Good. The 52-row list in every page adds scroll length on mobile.

## AI citation readiness: 62/100
Strengths: direct answer first ("Is there a cat curfew? Yes, at all times"), dated sources, statute citations, FAQPage on homepage. Weak: no author/entity page, no dateModified, no stable "how we verify" page, thin NSW/WA hubs.

## Legacy PC section
Not sampled live. Per brief, 130 PC pages share the domain with an unrelated topic; this dilutes topical focus. Crawl shows only the cat site; PC pages are in the sitemap (uncrawled). Not measured.

## Candidate fixes
fixes/04-titles-and-descriptions.csv (63 rows): shortened titles and descriptions drawn only from page facts. 3 rows marked TO CONFIRM. Review before use; some shortened overnight descriptions drop the hours.
