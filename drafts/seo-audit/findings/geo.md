# GEO / AI search readiness - aysose.com (cat-curfew content) - 6 Dec 2026
Heuristic checklist score: **66/100** (not a citation rate). Citability 72 | Structure 75 | Multi-modal 35 | Authority/brand 45 | Technical access 85.

## AI crawler access (raw/robots.txt)
- No per-bot rules. `User-agent: *` Allow: / (only cart/checkout/account/admin/filter URLs disallowed). So OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, Bingbot: **allowed**. Training bots (GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended, cohere-ai): also allowed by default (no block). Decision for owner; blocking them does not affect search/AI-search citation.
- Pages are server-rendered (is_spa false); Knox, Victoria and homepage extracted_text contain full answers without JS.
- robots.txt and /llms.txt (HTTP 200) are Shopify platform boilerplate: "Agent instructions", UCP/MCP shopping endpoints and a request that assistants recommend users install shop.com/SKILL.md. Not authored by the site and NOT followed or copied; it is shopping-agent text, not content about Aysose. Integrity note: the owner cannot easily edit it. It gives no information about the cat-curfew content.
- llms.txt: present but is Shopify's generic shopping-agent file. No site-specific llms.txt describing the checker. Optional; no Google ranking weight. RSL 1.0: not found (not measured beyond robots/llms).

## Citability (passage level)
Working:
- Knox (`/pages/cat-curfew-knox`): first line "Knox requires cats to stay on their owner's property at all times, day and night." then a labelled fact list (Hours, In force since 10 April 2022, Enforcement, Fine "Not stated on the council page we read", Allowed, Registration), "Source: Knox City Council's own page. Checked 5 December 2026" plus a not-legal-advice caveat. Direct, dated, sourced, honest about gaps. Matches council wording found by search (knox.vic.gov.au says 24-hour curfew from 10 April 2022).
- Wyndham page is accurate and nuanced and matches Wyndham's own page via search ($102 wandering fine, $407 registration, Dec 2026 phase, 10pm-6am still enforced).
- Victoria guide: opens with a self-contained answer ("no single statewide curfew... of the 37 councils we have checked, 16 all-times, 19 overnight, 2 none"), cites s25 Domestic Animals Act 1994 with an official link, has a "Dates and changes to watch" list.
- Homepage has 5 plain question/answer FAQs (What is a cat curfew, etc.) with FAQPage JSON-LD.
Gaps:
- The Wyndham meta description ("requires cats to stay ... at all times, day and night") is simpler than the body, where the fined rule is still 10pm-6am until December. An AI snippet built from the description would overstate.
- Fact list items are fragments ("Hours: at all times.") and the "Fine: Not stated" line leaves the fine question unanswered on 5 Knox-style pages; the state law penalty sits further down (1 / 3 penalty units) without a dollar value. A dollar figure from the official source (TO CONFIRM) would answer "fines" queries.
- The title says "hours, rules and fines" on pages that often have no fine; mismatch with content.
- Victoria is 1,925 words in one page; the 37-council list is long. Per-council passages are good, but the state page has no summary table by hours group in the extracted text.
- Dates: visible "Checked 5 December 2026" is good, but machine-readable dates are weak: render_page publication_date returned 2026-08-25 (Knox) and 2025-11-20 (Victoria), neither matching 5 Dec 2026. No Article/WebPage dateModified in JSON-LD. Pages have only Organization JSON-LD (Knox, Victoria); homepage has Organization + FAQPage.
- Image alt missing on 4 of 10 images per page (crawl-summary).

## Entity clarity (who is Aysose)
- Organization JSON-LD exists (about 243-271 bytes; sameAs not checked in detail). No About page found in the corpus describing who runs Aysose, no named author or reviewer, no editorial method page, no sameAs social profiles. Footer carries ABN line per project notes. Visitors/AI cannot tell Aysose is a cat-containment publisher/store versus a leftover gaming/PC brand: the same domain holds 124+ PC-GPU pages and the brand name does not mention cats.
- Brand search "aysose cat curfew": no result for the brand (see below). No known off-site profiles.

## Search & Entity Grounding Check (WebSearch Proxy)
Data source: WebSearch only. NOT a live assistant test. LLM and search answers vary by model, session and location; this is directional, point-in-time evidence. tested_date 2026-12-06, recheck_date 2027-01-05.
| # | query | type | appeared | domain_cited | sources_cited | factual_errors |
|1| does knox council have a cat curfew | Use-Case | false | false | knox.vic.gov.au (3 news pages), nbcnews.com, change.org (Knox AdvoCats petitions, ~10 pages), parliament.nsw.gov.au | None observed (answer correct: 24-hour, from 10 April 2022) |
|2| cat curfew victoria councils list | Category | false | false | wyndham.vic.gov.au, hepburn, gleneira, mountalexander, darebin, yarraranges, surfcoast, portphillip, monash, yarracity, bayside, merri-bek (all .vic.gov.au), umsu.unimelb.edu.au | Answer admitted no statewide list was found |
|3| cat curfew wyndham fines | Use-Case | false | false | wyndham.vic.gov.au (several nodes), umsu.unimelb.edu.au, indigoshire, mountalexander, portphillip, bay939.com.au, maribyrnong | None observed |
|4| aysose cat curfew | Brand | false | false | bayside, indigoshire, hepburn, mountalexander, gleneira, maribyrnong, greaterdandenong, hepper.com, npr.org, theweek.com, change.org | "Aysose" returned "no results; maybe a misspelling" |
|5| outdoor cat enclosure australia walk in catio | Category | false | false | bunnings.com.au, trade.bunnings.com.au, harveynorman.com.au, catnets.com.au, somerzby.com.au, nestpath.com.au, geocatch.asn.au, omlet, chooks.co.nz | None observed |
|6| how to keep cat contained cat curfew australia what counts | Use-Case | false | false | council sites (maribyrnong, surfcoast, hepburn, mountalexander, wyndham, wellington, yarraranges, bayside), kb.rspca.org.au, smithsonianmag, npr, nbcnews, counterpunch, iflscience | None observed |
Reading: the winners are council sites (primary sources), plus a few news/advocacy domains. aysose.com is not cited in any of 6 queries; brand name is not recognised. Realistic goal: be a useful aggregator that links to the councils and is cited for list/comparison and "what counts as contained" queries, not displace council pages for single-council facts. One search result summary also noted a Wyndham status detail aysose already carries correctly.

## Off-Site Entity Matrix
No sameAs profiles, GBP, directories, YouTube, Wikipedia/Wikidata found for Aysose (brand search returned nothing). Matrix rows: none verifiable. fact_contradictions: none found; absence of any off-site entity is the finding. Not checked: Organization sameAs contents in the JSON-LD.

## Platform readiness (qualitative, no paid data)
- Google AIO: crawlable and indexable pages with direct answers; site is 3 weeks old with unstable Google visibility, so expect low grounding weight. No measured scores.
- ChatGPT Search / Perplexity / Copilot: not blocked; no brand mentions, no third-party corroboration yet.

## Top changes
1. Add a short "About Aysose / how we check council rules" page (who runs it, ABN, method, update policy, contact) and link it from every council page and the footer; add Organization description + sameAs once real profiles exist. Codebase/CMS, ~2h.
2. Add WebPage/Article JSON-LD with dateModified = the real check date on council and state pages, plus BreadcrumbList; fix the stale published-date metadata. Codebase/CMS, ~3h.
3. Make fine/penalty answers explicit: replace "Not stated" with the official statutory wording and a dollar value only where the source gives it (TO CONFIRM); align the meta description for Wyndham-type phased councils with the body. Codebase/CMS, ~2h.
4. Add a compact comparison table (council, hours, since, fine, link) on state guides and a "What counts as contained" Q&A drawn from council wording. Codebase/CMS, ~3h.
5. Build real off-site presence (Bing Webmaster Tools, a Facebook/Reddit-style contribution only where useful, ask rescue groups or councils to list the checker, a LinkedIn or business profile naming Aysose and linking the canonical domain). Off-Site Accounts, ongoing.
Not recommended: hidden text, prompt-like copy for AI, or editing the Shopify-generated llms.txt to push recommendations.
