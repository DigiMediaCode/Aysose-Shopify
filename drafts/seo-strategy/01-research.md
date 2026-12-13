# 1. What works in search right now (read 13 Dec 2026)

Sources are primary (Google, Bing, OpenAI, Perplexity, Anthropic documentation) unless marked. Dates are the
date on the page, or "n.d." where the page has none.

## The finding that matters most for aysose.com

Google's **November 2026 core update finished on 24 Nov 2026 at 14:03 UTC**. The site's first traffic collapse
began at about 15:00 UTC the same day. This is a timing match, not proof, but it is a better explanation than
the Amazon buttons: a core update re-scored a three-week-old site made of 125 near-identical template pages.
Google says recovery from a core update "can take several months" and that smaller core updates run all the
time. A **December 2026 core update is pre-announced** and a **spam update ran 8-9 Dec 2026**.
(status.search.google.com, 24 Nov and 9 Dec 2026; developers.google.com/search/docs/appearance/core-updates)

What this means: speed comes from being *worth* showing, on a site Google is still deciding about. Anything
that looks like scale without substance sets us back again.

## Google's rules we must stay inside

(developers.google.com/search/docs/essentials/spam-policies, n.d.)

- **Scaled content abuse:** many pages "generated for the primary purpose of manipulating search rankings and
  not helping users", however they are made. Our council pages are safe only while each carries facts a
  visitor cannot get elsewhere in one place (hours, start date, source link, date checked).
- **Doorway abuse:** pages "created to rank for specific, similar search queries". This is why we do NOT build
  a "catio Melbourne / catio Perth / catio Sydney" page per city: same product, same text, different city name.
- **Link spam**, in Google's own list: buying links, goods in exchange for links, excessive link exchanges,
  **"automated programs or services to create links"**, guest posts or press releases with keyword anchors,
  "low-quality directory or bookmark site links", widget links, sitewide footer links, "forum comments with
  optimized links". Since 15 May 2026 the spam policies also cover attempts to manipulate AI answers.
- Rater guidelines (10 Dec 2026): trust is the top factor; it must be clear who is responsible for the site
  (a business counts, no named person needed); pages that need updating must be kept current; "pages with
  fake dates" rate Low. Council rules sit in the "Government, Civics & Society" your-money-or-your-life group
  (our reading). Real "checked on" dates and visible sources are the right design.

## AI answers (Google AI Overviews / AI Mode, ChatGPT, Perplexity, Copilot)

- Google: AI features are "rooted in our core Search ranking and quality systems". A page must be indexed and
  allowed to show a snippet. No special markup, no "writing for AI", no chunking; **llms.txt is not used**
  ("will neither harm nor help"). (developers.google.com/search/docs/fundamentals/ai-optimization-guide,
  15 May 2026; llms.txt note 15 Jun 2026)
- ChatGPT search includes a site only if `OAI-SearchBot` may crawl it; Perplexity uses `PerplexityBot`; Claude
  uses `Claude-SearchBot`. Shopify's default robots.txt does not block them (to re-confirm on our file).
- Bing: Copilot citations are reported in Bing Webmaster Tools ("AI Performance"). Bing asks for depth, clear
  headings and tables, cited evidence, fresh content and IndexNow. It also says near-duplicate pages get
  grouped and only one is used. (blogs.bing.com/webmaster, 10 Feb 2026 and 19 Dec 2025)
- Studies (vendor data, correlation only): brand mentions around the web correlate with AI Overview visibility
  far more than backlinks do (Ahrefs, 75,000 brands, May 2025: 0.664 against 0.218). Adding structured data
  did not raise AI citations in a controlled test (Ahrefs, 1,885 pages, 11 May 2026).
- **FAQ rich results were retired by Google on 7 May 2026.** Our FAQ markup earns nothing in Google now. It is
  harmless, so it stays, but it is not a lever.

## What legitimately speeds things up

- Search Console: sitemap with last-modified dates, plus "Request indexing" on a handful of key pages (the
  daily limit is undisclosed; it is not a bulk tool).
- **Bing Webmaster Tools + IndexNow.** Shopify sends IndexNow pings itself (Bing, 19 May 2025; which page
  types are covered is not stated). Bing feeds Copilot and ChatGPT's search, so being indexed there matters.
- **Google Merchant Center free listings** for the products: shows on Search, the Shopping tab, Images and
  Gemini. Needs delivery settings, a returns policy and a GTIN or MPN per product.
- Google Business Profile is for businesses that meet customers in person. Aysose does not qualify. Do not
  create one with a home or virtual address.
- Mentions from sites Google already trusts on this topic (councils, RSPCA campaigns, local news). See part 4.

## Not verified

Whether the December core update has started; what the 2026 spam updates targeted; whether Shopify's IndexNow
covers `/pages/`; the real cause of our two drops (timing evidence only).
