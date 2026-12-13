# 4. Off-page: what to do, and the software to build for it

## The rule the software must be built around

Google's spam policy names **"automated programs or services to create links"** as link spam, along with
low-quality directory and bookmark links, forum comments with optimised links, and keyword-anchored guest
posts and press releases. Aysose has already been switched off by Google twice. A tool that posts links by
itself is the one thing most likely to end the site.

So the software automates everything **except the sending and posting**:

| The software does | A person does (one tap) |
|---|---|
| Finds prospects, journalists, mentions, rule changes | Approves each email before it goes |
| Drafts the email or post with the right council facts | Posts in communities from a real account |
| Tracks replies, links earned, follow-ups due | Decides which opportunities to take |
| Checks our own pages for stale facts | Signs off fact changes |

That is still 90% of the work automated. The last tap is what keeps it legitimate, and it is also what gets
replies: charities and journalists ignore mail-merge.

## What actually earns links in this niche (research, 13 Dec 2026)

Who links to cat-containment sites in Australia: charity campaigns (RSPCA NSW "Keeping Cats Safe at Home",
RSPCA Victoria "Rethink Roaming", Zoos Victoria "Safe Cat, Safe Wildlife"), charity factsheets (Cat Protection
Society of NSW), council PDFs, volunteer groups (CLAWS in WA), and review platforms. No blog or news links to
the sellers were found. Councils link to charities and government, almost never to shops.

**Our edge: no national council-by-council list exists.** RSPCA Victoria's "local laws" page tells owners to
look up their own council and links to no lookup tool. National surveys exist (Threatened Species Recovery
Hub 2021; WA Feral Cat Working Group 2025) but only as totals. Wording we can defend: "the only national
council-by-council cat curfew checker we could find". Not "the first dataset".

## Module 1: Rule-change monitor (build this first)

The asset is fresh, correct council data. Everything else depends on it.

- Input: the `source_url` of every council in `tools/councils.json` (83 today).
- Daily: fetch each page, strip navigation, hash the main text, diff against the last copy.
- On a change: show the before/after text and the fields it may affect (hours, start date, fine).
- Also watch: council "news" pages and meeting agendas for the words cat curfew / containment / local law /
  Domestic Animal Management Plan, for councils we list and ones we do not.
- Output: a task "re-check Wyndham: enforcement paragraph changed". A person confirms, the data file is
  updated, the page's "checked" date changes. **Never change a "checked" date without a real check.**
- Polite crawling: one request per site per day, honour robots.txt, identify the bot honestly.

Why first: every change is also a news hook (Module 3) and a reason for Google to re-crawl.

## Module 2: Prospect finder and CRM

- Seed list (verified pages): rethinkroaming.com.au/local-laws; safecat.org.au; rspcansw.org.au/keeping-cats-safe
  (lists 30 partner councils); catprotection.org.au Good Neighbour factsheet; CLAWS working group (WA) links
  page; invasives.org.au pet cats page; biodiversitycouncil.org.au; WA Feral Cat Working Group;
  walkervillevet.com.au cat curfew article.
- Discovery queries, run weekly per state and per council: `"cat curfew" resources`, `"cat containment"
  "useful links"`, `"keeping cats safe at home" council`, `"responsible cat ownership" filetype:pdf`,
  `intitle:"cat" "local law" council`.
- For each prospect store: page URL, what it links to now, the gap we fill, the public contact route
  (form or address printed on the page only; never scraped personal emails), status, last contact, outcome.
- Score by fit, not by "domain authority": does the page already link out to owner resources? Is it about a
  council we cover? Is it maintained?
- Draft pitch from a template with the specific page and council named. One follow-up after 10 days, then stop.
- Hard limits in code: 10 new emails a day, no second follow-up, unsubscribe honoured for ever, sender is the
  real business address with the ABN in the footer (Spam Act 2003).

## Module 3: Newsroom (digital PR)

- Trigger: a rule change from Module 1, or a date in the data (Wyndham daytime fines December 2026; Holdfast
  Bay by-law expiry 1 Jan 2027; Banyule 31 Jan 2027; Merri-bek 1 Apr 2027; Boroondara 10 Apr 2027; WA councils
  starting local laws under the 2026 Act).
- Output: a 150-word note for the local outlet covering that council, with the council's own source link and
  one line about the checker. Outlets that have covered curfews in 2025-26: ABC local newsrooms (Perth, South
  West WA, North Coast), Star Weekly mastheads, Bay 93.9 Geelong, The Conversation, university press.
- Also: a quarterly "State of cat curfews" count from the data (how many councils at all times / overnight /
  none, what changed). Numbers must be described as "of the N councils we have checked".
- Journalist-request monitoring: SourceBottle (Australian; site was down when checked), Qwoted (free: 2
  pitches a month), Featured (free tier), Source of Sources (free). Filter for pets, councils, wildlife,
  renting. Draft answers only where we hold the fact.
- Send from a person, to the newsroom's public tips address or form.

## Module 4: Mention and link tracker

- Weekly: search for "aysose" and "aysose.com" mentions; record new linking pages from Search Console's Links
  report and Bing Webmaster Tools' backlinks (both free).
- Unlinked mention found: draft a thank-you note asking for the link. This is the highest-yield email in SEO.
- Lost link found: flag it.
- Report per month: new referring sites, which module produced them, replies per 100 emails.

## Module 5: Community assistant (drafts only)

- Watches: Reddit (via its official API) and public forum searches for questions like "does X council have a
  cat curfew". Facebook groups cannot be read by software within Meta's terms; those stay manual.
- Output: a suggested answer with the council's facts and the council's own link first, our page second.
- A person posts it from a real account, after reading that community's rules. No multiple accounts, no
  automated posting, no link in a first post where a group forbids it.

## Module 6: Listings that are fine to hold

Do once, by hand, with identical name / address region / email everywhere (no Google Business Profile:
it is for businesses that meet customers in person): StartLocal (shows suburb and state only); Yellow Pages AU free listing and True Local (check
whether a street address is forced; if so skip); Trustpilot and ProductReview.com.au business profiles (for
real reviews after real orders, never seeded); ABN Lookup already shows the business name.
Skip every "500 directory submissions" service. Those are the "low-quality directory links" in Google's list.

## Module 7: Pinterest and YouTube (search engines in their own right)

- Pinterest: one board per state; one pin per council page using a generated card (council, rule, hours,
  "checked <date>"). Pinterest's API allows scheduled pin creation for your own account, so this one **can**
  be automated end to end. Keep to a few pins a day.
- YouTube Shorts: 20-second "Does <council> have a cat curfew?" clips from the same data. Upload through the
  API to your own channel is allowed. Start with the ten councils whose pages get the most visits.

## What must never be built

Auto-posting to forums, blogs or comment sections; article spinners; private blog networks; buying links or
"guest post packages"; sending products for links; fake reviews; multiple personas; scraping personal email
addresses; press releases stuffed with keyword links; anything that changes "checked" dates without a check.

## Suggested data model

`councils(id, name, state, source_url, last_hash, last_checked, last_changed)`  
`changes(id, council_id, seen_at, before, after, status)`  
`prospects(id, url, org, type, fit_score, contact_route, status, notes)`  
`touches(id, prospect_id, kind, drafted_at, approved_by, sent_at, reply_at, outcome)`  
`mentions(id, url, first_seen, linked, action)`  
`hooks(id, council_id, date, kind, drafted, used)`

## Targets (so the software has a scoreboard)

First 60 days: 5 links or listings from charity / council / community-group pages; 3 local news mentions;
Search Console and Bing both showing all council pages indexed. A handful of links like those is worth more
than a thousand automated ones, and none of them can get the site penalised.
