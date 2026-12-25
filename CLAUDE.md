# AYSOSE — Project Handover (CLAUDE.md)

Paste this file into the new project's repo as `CLAUDE.md` (or into the project instructions) before the first session.
It is the source of truth for what AYSOSE is, how to work, and what has been learned the hard way on a previous
Shopify build. Update it as decisions are made.

---

## 0. Owner's standing instructions (apply to every task)

1. **Quality over speed.** Work like the best person in that field (brand designer, conversion copywriter, Shopify
   engineer, performance marketer). Research and a brief first, then concepts, critique, then ship.
2. **Be direct.** Recommend one option and say why. If an idea is weak, say so and offer a better one.
3. **Never waste money.** Everything that spends (ads, apps, samples) is built paused and approved by the owner first.
   Every ad test has a written stop-loss before it starts.
4. **Stay white-hat.** No fake reviews, fake scarcity, fake "was" prices, fake countdowns, unwinnable prizes,
   bought followers, spam DMs or misleading delivery promises. Australian Consumer Law (ACL) applies.
5. **Owner works from his phone, solo, with little time and a tight budget.** Keep instructions short, give exact
   steps for anything only he can do, and never ask him to paste tokens or secrets.
6. **Keep projects separate.** This project has nothing to do with any other store the owner runs. Don't reuse
   their products, branding, accounts or IDs.

---

## 1. What AYSOSE is

- **Brand:** AYSOSE (styled **AYSØSE** on the current site). Modern activewear / gym wear for men and women.
- **Domain:** aysose.com (DNS on Cloudflare).
- **Model:** pure dropshipping. No stock held.
- **Platform:** moving to a **new Shopify store**, connected to Claude (Shopify connector + a GitHub repo for the theme).
- **Market:** confirm with the owner in session 1 (Australia first? global?). This decides suppliers, shipping
  promises, currency and ad targeting.

### Current state (checked 15 Nov 2026)
- aysose.com is **still live on WordPress + WooCommerce** (PHP, Cloudflare in front), title
  "AYSØSE – Modern Activewear for Men & Women".
- Cloudflare showed **~32.8k** for the domain. **Do not treat this as shoppers yet.** Cloudflare's dashboard number is
  usually *requests*, and an old WordPress site attracts heavy bot traffic (crawlers, `wp-login.php` / `xmlrpc.php`
  attacks, spam bots). First job: find out what it really is (section 4, step 1).

---

## 2. Honest niche check (read before building)

Gym wear dropshipping is one of the most crowded niches online. Gymshark, Alphalete, Lululemon, Kmart/Cotton On Body
and thousands of AliExpress clone stores compete for the same ads. What usually kills these stores:
- **Slow, untracked shipping** (2–4 weeks from China) → chargebacks, angry reviews, ad accounts flagged.
- **Sizing and fabric** that don't match the photos → returns cost more than the margin.
- **Same supplier photos as 500 other stores** → no reason to buy from you, ads get expensive.

**To have a real chance, AYSOSE needs at least two of these:**
1. **Local or fast stock:** suppliers with Australian or US warehouses (e.g. CJ Dropshipping AU/US warehouse,
   Syncee, Spocket local suppliers) so delivery is under ~10 business days and tracked.
2. **Own branding on the product:** print-on-demand activewear (Printify / Printful leggings, sports bras, tees,
   shorts with the AYSOSE mark and original designs). Higher cost, but it's a *brand*, not a clone.
3. **A sharp niche inside the niche** instead of "gym wear for everyone", e.g. modest activewear, tall/plus sizes,
   Muslim-friendly gym wear, matching sets for couples or lifting clubs, run clubs. Pick one where the owner can
   make content.
4. **Content the owner can produce weekly** (Reels/TikToks of real people wearing it, sizing videos, fabric tests).

Session 1 should end with a written decision on: niche angle, market, supplier type, and price band.

---

## 3. Business rules

- **Every claim must match how the store runs:** delivery times, shipping cost, returns, origin
  ("Designed in Australia" is fine; "Made in Australia" only if it truly is), fabric content, sizing.
- **Delivery promise = supplier processing time + shipping time, the slow end.** Never promise faster.
- **Returns:** apparel needs a clear size-exchange policy. Change-of-mind rules are the owner's choice, but faulty /
  not-as-described items always get a remedy under ACL. Never write copy that says otherwise.
- **Reviews:** only real ones. No imported AliExpress reviews, no sample reviews shown to customers.
- **Discounts:** a "was" price must be a real former price. Sale end dates must be real.
- **Images:** supplier photos only if licensed for resale; replace hero images with original photos/video as soon as
  samples arrive. Never AI-generate a product photo that changes the product (fabric, cut, print).
- **Order one sample of every hero product before running ads.** Check fit, fabric, stitching, delivery time.

---

## 4. Plan (phases)

### Phase 0 — Audit what exists (before anything is built)
1. **Traffic truth:** owner checks Cloudflare → Analytics → *Web Analytics* (real browsers) vs *Traffic* (all
   requests), plus Security → Events for bots. Also Google Search Console / Bing for aysose.com (clicks, queries,
   indexed pages). Only real human visitors from search or links matter.
2. **Inventory the old site:** list every URL (sitemap, `site:aysose.com`), which pages get real visits, any
   backlinks, the email/customer list (export it from WooCommerce, with consent status).
3. **Decide:** if real search traffic exists, preserve those URLs with 301 redirects in Shopify (Online Store →
   Navigation → URL redirects). If it's bots, start clean and just redirect the main paths.

### Phase 1 — Store foundation
- New Shopify store, plan, currency, markets, taxes (GST if AU), legal pages (refund, shipping, privacy, terms),
  contact details (owner to supply a business email, not a personal one).
- Theme: **Horizon** (Shopify's free official theme), connected to GitHub with two branches:
  `dev` → unpublished theme (all work), `main` → live theme (merge only when the owner says "merge it to main").
- Domain: move aysose.com to Shopify only when the store is ready. Keep Cloudflare DNS (set records per
  Shopify's instructions, proxy **off** for the Shopify records) and add redirects from old WooCommerce URLs.

### Phase 2 — Brand and products
- Brand brief → logo/wordmark and brand graphics built in **Canva** (editable masters for the owner), colour
  palette, type, photo style. Clean athletic look; one signature visual idea, not a template.
- Supplier selection (section 2), 10–20 launch products max, real size charts per product, fabric %, care.
- Product pages: honest delivery estimate, size guide, fit notes, fabric, returns summary, real photos.

### Phase 3 — Launch and marketing
- Meta pixel + Conversions API, Google & YouTube channel, Merchant Center feed (brand = AYSOSE on every product,
  correct Google category, gender/age group/size system for apparel).
- Email capture with a real, winnable offer; welcome flow.
- Content plan the owner can actually film. Ads only after samples check out: small test budget, written
  stop-loss, every ad built paused for approval.

---

## 5. Repo and workflow rules (lessons from a previous Shopify build)

1. **Mobile-first.** Check every section at ~380px wide. Most customers and the owner are on phones.
2. **Never edit the live theme directly.** Work on `dev`; merge to `main` only on the owner's word.
3. Don't modify `layout/theme.liquid`, checkout or payment files without asking.
4. Keep JSON templates and `config/settings_data.json` valid. Validate settings against `settings_schema.json`
   (select options, range min/max) before pushing.
5. **Run Shopify Theme Check before every commit** and fix errors. App blocks (`shopify://apps/...`) showing as
   `JSONMissingBlock` are expected false positives.
6. **After every push, confirm the files actually synced to Shopify.** The GitHub sync can stall, and Shopify
   silently rejects invalid files (a template that references a rejected section is rejected too). Known traps:
   `url` setting defaults may only be `/collections` or `/collections/all`; never put `}` inside `{{ }}` in Liquid.
7. Prefer theme settings and blocks the owner can edit in the theme editor over hard-coded text.
8. Small commits, plain-English messages, explain changes simply.
9. **Store data is not theme code:** menus, collections, discounts, markets and shipping rates live in Shopify Admin
   (edit them through the Admin API, not files).
10. **Shipping rates that customers see come from Settings → Markets** (the market's shipping), not necessarily the
    delivery profiles. After any shipping change, test real carts.
11. **Markets must include every stock location** (e.g. the dropship app's location), or products show "Sold out".
12. **Dropship apps re-publishing a product can create a new product ID**, dropping it from manual collections and
    resetting photos/vendor. Re-check collections, vendor, category and feed fields after any re-sync.
13. **Publish every product to every sales channel** (Online Store, Facebook & Instagram, Google & YouTube) and
    check it, or ads and Shopping can't see it.
14. Keep a running log of decisions, IDs (ad account, pixel, catalog, theme IDs) and gotchas in this file.

---

## 6. Session 1 checklist (ask the owner, then decide)

- [ ] Market(s) and currency
- [ ] Niche angle inside gym wear (section 2)
- [ ] Supplier type: local-warehouse dropship, print-on-demand, or a mix
- [ ] Price band and target margin per order (after product, shipping, payment fees, ad cost)
- [ ] What the 32.8k Cloudflare number really is (Phase 0)
- [ ] Old site: keep URLs or start clean; export WooCommerce customers with consent
- [ ] Business contact email and address to show on the store
- [ ] Budget for samples and the first ad test, with a stop-loss

---

## 7. Running log

### 15 Nov 2026 — Phase 0 audit of the old site (public data only)
- **Old site size:** 17 products, 15 product categories, 19 tags, 20 pages, 1 blog post. Small enough to redirect
  every URL by hand.
- **Old URL patterns:** products at `/product/<slug>/`, categories at `/collections/<slug>`, policies at
  `/privacy-policy/`, `/refund_returns/`, `/shipping-policy/`, `/terms-of-service/`, `/contact-information/`.
  Shopify uses `/products/<slug>` and `/collections/<slug>`, so collections can keep the same handles and
  products need one 301 each.
- **Prices:** AUD, every product 40–57% "off" a compare-at price (e.g. $104.99 → $44.99). These "was" prices
  must not be carried over unless the product really sold at that price (section 3).
- **Reviews:** 0 on every product. Nothing to migrate.
- **Product photos:** AliExpress-style supplier images. Not to be reused without a licence (section 3).
- **Claims on the old site that conflict or need a decision:** "Free shipping on all orders" vs "Free shipping
  over $50"; "30-day returns, no questions asked"; "$10 credit on first order"; Afterpay; "Open daily 9–6".
- **Placeholder text live on the old site:** the Community menu still has Lorem Ipsum.
- **Business details shown:** trading as AYSØSE, ABN 88 998 902 729, Campbelltown NSW.
- **shop.aysose.com:** an older Shopify store sits on this subdomain and returns HTTP 402 (store frozen /
  unpaid). The old site's footer still links to its policy pages, so those links are broken. Product SKUs on
  WooCommerce are Shopify product IDs, so the catalogue was originally copied from that store.
- **Still unknown (owner only):** real human traffic (Cloudflare Web Analytics, Search Console), WooCommerce
  orders and customer list.

### 15 Nov 2026 — New Shopify store connected
- **Store:** "My Store 4" (needs renaming to AYSOSE), `9jfwxy-kf.myshopify.com`, created 14 Nov 2026.
- **Plan:** Trial. Must be upgraded to a paid plan before it can sell.
- **Settings found:** currency AUD, timezone Sydney, contact email staff@aysose.com, one market (Australia),
  one location ("Shop location", id 82412208212).
- **Theme:** Horizon is the live theme (id 147591233620). Not yet connected to GitHub.
- **Content:** 0 products, 1 default collection, 1 page (Contact), default menus, default privacy policy that
  still says "My Store 4". No refund, shipping or terms policy yet. No apps besides the Claude connector.
- **Old store on shop.aysose.com** is a separate, frozen store. Not used for this project.

### 15 Nov 2026 — Session 1 decisions (owner)
- **Market:** Australia only at launch. Currency AUD.
- **Niche:** modest activewear. Supplier availability to be verified before the catalogue is locked.
- **Budget:** $700–$1,500 for samples plus the first ad tests. Nothing spent without owner approval; each ad
  test gets a written stop-loss.
- **Theme repo:** unmodified Horizon 4.5.0 (from github.com/Shopify/horizon, 10 Nov 2026 release) added to this
  repo. Branches `dev` (work) and `main` (live) created from it.

### 15 Nov 2026 — Store connections confirmed
- Store renamed to **Aysose**. Still on the Trial plan.
- GitHub themes connected and synced: `Aysose-Shopify/dev` (id 147642581076, unpublished) and
  `Aysose-Shopify/main` (id 147642613844, unpublished). The original Horizon (id 147591233620) is still the
  live theme; `main` has not been published yet.

### 15 Nov 2026 — Supplier research for modest activewear (web research, nothing ordered)
**Competitor prices (read from their public catalogues on 15 Nov 2026)**
- Modelle (Australian store, AUD): tops $30–50, pants $60, jackets $70–120, lounge sets $110–120.
- Lyra Modest (AU storefront, AUD): active tops $80–190, active hijab $32.
- Dignitii (prices in USD): sports hijab $31–36, sports dress $70, performance top / jacket $86.
- Haya Active (UK, GBP): tops £45–50, joggers £37, sports hijab £27.
- Also in the space: Puma, Adidas and Gymshark modest ranges; Metamorfic (South Australian founder).

**Supplier routes found**
- *Australian-warehouse dropship (CJ and similar):* no listing of modest cuts (long-line tops, loose pants,
  sports hijabs) with Australian stock was found. CJ's catalogue needs a login, so this is unconfirmed, but
  third-party reviews call CJ's Australian fashion range narrow. China-shipped CJ orders are quoted at 7–17 days.
- *Print-on-demand (Printful / Printify):* no sports hijab or long tunic in the range. Printful quotes 2–7
  business days to make plus shipping, 8–14 days average to Australia. Base costs not confirmed.
- *Small wholesale packs from Turkey:* e.g. turanline.com lists a two-piece set (long zip-neck tunic + pants)
  at US$24 per piece, sold in packs of 6 (1 M, 2 L, 2 XL, 1 XXL), US$500 minimum order. Shipping to Australia,
  fabric content and photo rights not stated. Hicabistan (Istanbul) claims a 10-piece minimum with private label.
- *Small private-label runs:* an Alibaba listing shows a modest long-sleeve set at US$17.99 for 50–499 units
  with logo; Sialkot (Pakistan) factories advertise 10–20 pieces per design. No quotes obtained.

**Conclusion:** pure dropshipping of modest activewear with tracked delivery under ~10 business days was not
found. The realistic options are (a) dropship from overseas with an honest 2–3 week delivery promise, or
(b) hold a very small stock of 2–3 hero pieces in Sydney and ship in 1–2 days. Recommendation given to the
owner: (b), bought only after samples pass. Awaiting the owner's decision, since it changes the "no stock" model.

**Draft price band (not final):** tops $49–69, pants $55–69, sets $99–119, sports hijab $22–29 (AUD).

### 15 Nov 2026 — Owner dropped activewear; new niche research
**Owner's brief:** forget activewear. Find a niche with less competition, that solves a problem, and works as
pure dropshipping. Sections 1–2 above describe the old activewear plan and are superseded once a niche is chosen.

**Supply finding:** Dropshipzone (dropshipzone.com.au) is the main Australian-warehouse dropship supplier: free
to join, needs an ABN, most items dispatched in 1–2 business days, has a Shopify app. Its public search shows
which items are locally stocked versus "IMPORT" (shipped from overseas). Wholesale prices are only visible after
login, so margins are not confirmed yet. Search counts below are from a sample of 80 results per keyword.

| Niche | Locally stocked share of sample | Notes |
|---|---|---|
| Cat containment (catios, enclosures, cat runs) | cat enclosure 62%, catio 13 of 15 | Demand pushed by council cat-containment rules |
| Senior / injured dog mobility (ramps, stairs, strollers, playpens) | ramps 85%, car ramps 97%, stairs 70%, strollers 62% | Same products listed on Woolworths, Kmart, Bunnings marketplaces |
| Ageing-in-place aids (shower chairs, bed rails, lift recliners) | 72–90% | Many are medical devices under TGA rules. Avoid. |
| Backyard chickens / small animals (coops, hutches) | coops 60%, hutches 95% | Established specialists already exist |
| Mould and damp for renters (dehumidifiers) | 35% | Electrical compliance risk, big-box competition |
| Braces, posture, hearing, knee supports | 0% | Import only. Not viable for fast delivery. |

**Competition notes**
- Cat containment specialists: Somerzby (catios about $300–410) and Catnets (portable enclosures about $440–800).
  Budget wooden catios on Amazon from about $200. Reported rules: ACT requires cats born after 1 July 2022 to be
  contained; several Victorian councils (e.g. Knox) have 24-hour containment; a WA bill letting councils make cat
  laws was awaiting final approval in October 2026. Council rules to be checked against official pages before
  any of this is used in store copy.
- Senior dog mobility: no specialist store found, but the identical i.Pet / PaWz products are sold through
  major retailer marketplaces, so price comparison is easy for shoppers.

**Recommendation given to the owner:** cat containment, with senior dog mobility as the second choice.
Awaiting the owner's decision and a check of Dropshipzone wholesale prices.

### 15 Nov 2026 — Trend-led niche decision (owner removed the earlier conditions)
**Owner's brief:** drop the "low competition / problem-solving / pure dropship" conditions; read current market
trends and pick the store most likely to produce real sales.

**Trend data found**
- Australia Post 2026 report: online spend $82.6b in 2025, up 14%. Fastest categories: books/stationery +24.1%,
  hobbies and recreational goods +17.1% (+22% in the latest quarter). Fastest-growing shoppers are the oldest groups.
- GLP-1 medicines (Ozempic, Wegovy, Mounjaro): about 500,000 Australians using them, a 10-fold rise from 2020 to
  2025 (UNSW-led report, not yet peer reviewed). About 7.8 million adults eligible. Nearly half pay privately,
  $200–700 a month. PBAC recommended PBS listing for Wegovy in January 2026; price negotiations under way.
- TikTok Shop is not live in Australia (reports point to early 2027), so US "viral product" lists don't transfer.
- Book nook kits: Amazon US unit sales fell about 24% month on month in July 2026; top 10 listings hold ~59%.

**Recommendation given to the owner:** a specialist store for people who use weekly injection pens, led by one
hero product (a travel cooling case for pens), then storage, tracking and strength-at-home products.
- Competition found in Australia: one cooling pouch at Chemist Warehouse (Glucology); 4AllFamily ships from the US.
  No Australian specialist store found.
- Supply: small accessories are not stocked locally on Dropshipzone (cooler cases 5% local, portion plates and
  bands 0%). Strength gear is (dumbbells 90%, walking pads 87%). So the hero product needs a small stock held
  in Sydney, bought only after samples pass. Supplier prices not yet quoted.
- **Legal limit (must be respected in all copy and ads):** the TGA prohibits advertising prescription medicines
  including GLP-1s to the public, with large penalties. The store must not promote the medicines, name them in
  the brand, or make weight-loss or treatment claims. Whether "fits X pen" compatibility wording is acceptable
  is unverified and must be checked against TGA guidance before launch. Cooling-time claims must come from the
  owner's own tests.

### 15 Nov 2026 — Three checks on the injection-pen companion store
**1. Regulator wording rules — NOT cleared.** tga.gov.au could not be opened from this environment, so the
primary guidance was not read; findings are from search summaries. Advertising is anything that on its face
promotes the use or supply of a therapeutic good, directly or indirectly. No guidance was found on accessories
that mention a medicine. Second open question: competitors describe their cooling wallets as "TGA approved"
(Fridge-to-Go) and "FDA Listed" (Glucology), which suggests a medication cooling case may itself be a medical
device needing an ARTG entry if imported under our own brand. Unverified. Needs a direct answer from the TGA.
What competitors do in practice: IBD Medical says "insulin pens or GLP-1 injections" with no brand names and
no weight-loss wording; Diabetes HQ lists Ozempic among medicines a cooler suits. Practice, not legal clearance.

**2. Supplier prices — listings only, no quotes.** Alibaba EVA pen cooler cases US$0.85–1.23 each at 500 units;
some listings from 1–100 units; versions with ice packs not priced. Australian retail: cooling wallets mostly
$30–60 (median about $50).

**3. Demand — confirmed in kind, not in volume.** Google Australia suggests "mounjaro travel case australia",
"mounjaro travel case chemist warehouse", "ozempic travel case australia", "wegovy travel case australia",
"mounjaro fridge storage case". No monthly volumes (needs Google Keyword Planner in the owner's Ads account).

**Correction to the earlier entry:** the Australian market is not empty. Sellers found: IBD Medical / Glucology
(Australian-owned since 2016, stocked by Chemist Warehouse, 21 of 23 cooling products already mention GLP-1
pens), FRIO Australia, Fridge-to-Go, Diabetes HQ, Diabetes WA shop. All are positioned as diabetes brands.

**Revised recommendation:** do not import an own-brand case. If this niche goes ahead, resell existing
Australian products (their importer carries the device compliance) and compete on audience and content. No
money to be spent until the TGA answers. Cat containment margin test continues in parallel as the fallback.

### 15 Nov 2026 — Owner rejected medical / regulated niches; "out of the box" idea
**Owner's brief:** nothing with medical or legal headaches; something easy to sell; think out of the box.
Injection-pen store dropped. No TGA enquiry needed.

**Checked and dropped:** personalised AI-assisted songs as gifts (fits the owner's music skills) — already sold
in Australia from about $15–49 with "ready in 10 minutes" delivery, and AI-music ownership terms are unsettled.

**Idea put to the owner — "road-tested by a driver":** a store of everyday car and commute gear that the owner
actually uses in his rideshare car about 60 hours a week. The car is the showroom (100+ passengers a week see
the products in use), the test bench (real wear, real heat) and the content (build-in-public videos of a driver
building a store to quit driving). Products are picked from Dropshipzone's weekly "Winners" list (top sellers
on Australian marketplaces matched to its catalogue) so nothing is chosen on theory.
- Dropshipzone local stock, sample of 80 per keyword: car organisers 87%, boot organisers 85%, car fridges 90%,
  floor mats 57%, cleaning kits 27%. Import-only (slower delivery): phone holders, seat gap fillers, travel mugs,
  steering wheel covers, car vacuums.
- Rule for this range: no mains-powered electrical items (Australian electrical compliance), no safety claims.
- To verify before any in-car QR sign: Uber's rules on promoting a business to riders.
- Margins unknown until the Dropshipzone account is approved.

### 15 Nov 2026 — Uber rules check for the in-car QR sign
- **Read:** Uber Community Guidelines, Australia and New Zealand, last modified 4 Oct 2026.
- **No rule found** on promoting your own business, selling products or QR signs inside the car.
- **Grey area:** under "Other unacceptable activities" the guidelines say unauthorised or third-party items
  "such as lights, placards, signs" may confuse riders. Only excerpts were read; it appears to be about
  Uber-branded / identification items, but a sign in the car could be read as covered.
- **Clear rules that shape the design:** never solicit or accept payment outside the Uber platform; contact
  ends when the trip ends; do not make riders uncomfortable; breaking any guideline, or low ratings, can cost
  account access.
- **Not read:** the driver services agreement (only in the Driver app). NSW Point to Point fact sheets could not
  be opened; search results show only exterior rules (retroreflective sign required, nothing resembling a taxi).
- **Decision rule:** no sign goes in the car until Uber Support confirms in writing. The store does not depend
  on the sign; videos are the main channel.

### 15 Nov 2026 — RESET by the owner: no longer limited to an online store
**Owner's brief:** reset everything above. Act as a top digital entrepreneur. The business can be a website,
store, platform or app, as long as it is digital, easy to market, in demand and takes little time to run.
All niche ideas above (activewear, cat containment, injection-pen store, driver-tested car gear) are parked.
The Shopify store "Aysose" and the Horizon theme branches are left untouched and unused for now.

**Trend data found**
- BrightLocal (US, Feb 2026, 1,002 adults): share of consumers using AI for local business recommendations
  rose from 6% in 2025 to 45% in 2026; ChatGPT used by 31%. No Australian survey exists; Roy Morgan reports 58%
  of Australians 14+ used AI tools in a four-week period.
- AI-visibility tracking tools: Otterly from US$29/month, Peec about US$95, BrightLocal US$39 per location.
  Australian agencies sell audits at $1,000/month (3-month minimum) and $2,497 one-off; several give free audits.
- Dossis Digital (June 2026, 84 trade queries): ChatGPT named the same businesses only 8% of the time across
  three identical runs; Claude 89%. Any tracker must run each question several times and report frequency.
- Solo-founder products reported as earning in 2026 include AI search visibility tools and form back-ends.

**Recommendation given to the owner:** an "AI recommendation checker" for local businesses — a free instant
check of whether ChatGPT, Gemini and Claude name a business for "best X in suburb", a low monthly plan for
re-checks and competitor comparison, and a done-for-you fix sold through DigiMedia Code. Weekly public
"who AI recommends in [suburb]" pages are the marketing. Proposed validation before building: 20 manual
checks for businesses the owner already knows, then ask for the monthly fee; build only if at least 3 pay.

### 15 Nov 2026 — Owner asked about hippie/boho accessory stores and adult dropshipping
- **Hippie / boho accessories:** no official count; estimate a few hundred Australian online stores. Owner judged
  it not a good idea.
- **Adult products store (requirements researched, not decided):** no special licence found for selling adult
  toys online, but state-level rules were not verified. Shopify allows the storefront; Shopify Payments is
  widely reported as unavailable for sex toys, so a separate payment provider is likely needed (not confirmed
  against the current Australian terms). Meta bars ads for products focused on sexual pleasure; Google strongly
  restricts sex-toy ads and Shopping listings. Age-restricted material codes (from 9 March 2026) target
  pornography; whether a toy retailer's product images are caught was not confirmed. Child-like sex dolls are a
  serious Commonwealth offence to import or possess. Suppliers: Calvista (Victoria) is a large adult wholesaler,
  dropship terms unconfirmed; Dropshipzone has an Adult Products category with thin local stock in a sample.

### 15 Nov 2026 — RESET again: backup income via an AI middleman platform
**Owner's brief:** adult store was never wanted. He already runs a print-on-demand store (separate project,
waiting on sales) and needs a backup that earns. Wants a platform where people transact and he takes a service
fee as the middleman, AI-related. Money is urgent.

**Recommendation given to the owner:** an AI catering-quote middleman for South-West Sydney. A customer types
the event (headcount, budget, cuisine, date); AI builds an instant quote from local food shops' menus; the shop
fulfils; the platform keeps a commission (target about 12%). Supply side starts with the food shops the owner
already works with. Start manually (a simple page plus messaging) before building a platform.
- Competition found: EatFirst / Order-In (corporate catering, CBD focus, 800–1,100 caterers, "small commission",
  rate not published); Oneflare and Airtasker (quote requests; Oneflare lists 33 caterers in Campbelltown). No
  local instant-quote catering platform found for Campbelltown / Macarthur.
- Reference order size: a Oneflare job post showed a Campbelltown Christmas dinner at $40 a head for 20 people.
- Honest limits told to the owner: marketplaces are slow to start; each order needs coordination; food safety
  and delivery stay with the shop and must be written into the terms.
- Validation proposed: get 3 shops to agree to a commission and send package menus, then land 3 paid orders
  in December before writing any platform code.

### 15 Nov 2026 — FULL RESET: digital marketplace, owner profile reduced to "web programmer"
**Owner's brief:** forget every earlier idea and everything about his other work and clients. No food ideas.
Only two facts to use: he is a web programmer and wants a digital marketplace business. It must be digital,
easy to market, in demand and take little time to run.

**Research**
- Vibe-coding tools: Lovable about 8 million users and 100,000+ new projects a day, about 4 in 5 users
  non-technical; Bolt 5–7 million users; Replit 35–50 million. Figures are from secondary reports and conflict.
  One report cites Barclays data showing traffic falling (Lovable -40%, Bolt -27%); unverified.
- Help for stuck builders today: agencies ($1,500 audits, $6,000–50,000 rescues), hourly experts
  ($60–200+ an hour on MentorCruise), Lovable's own partner directory, VibeCodeFixers (free directory, about 300
  developers, only 30–40 projects matched as of a 2025 report, payment arranged privately), vibecodejobs.io
  (job board, $1 to post). No marketplace found with fixed-price small jobs, checkout and held payment.
- Rejected: marketplace for AI agent skills / workflow templates — over a million free listings, sellers mostly
  earn $0–50 a month, 10% commissions on $10–25 items.

**Recommendation given to the owner:** a fixed-price "finish my AI-built app" marketplace. Non-technical
builders pick a priced job (deploy, bug fix, security check, payments setup), pay up front, a vetted developer
does it, the platform keeps about 20%. AI reads the app and error, picks the right package and writes the
developer brief. Owner does the first jobs himself, then adds developers.
- Validation proposed: one page with six priced packages; 5 paid jobs within 3 weeks before building the platform.

### 15 Nov 2026 — Owner rejected the app-rescue marketplace; asked what to build around GTA 6
- **Google Trends:** automated access was rate-limited after one query. "Trending now" is news and sport; the
  useful view is Explore → Related queries → Rising with buying-word seeds. Owner is browsing it himself.
- **GTA 6 facts found:** launches 19 Nov 2026 on PS5 and Xbox Series X|S only, US$79.99, single-player only.
  No online multiplayer at launch (expected 2027, unconfirmed by Rockstar). No PC version announced. Analyst
  first-year forecasts 30–60 million copies, about US$3 billion.
- **Rules:** Rockstar's mod guidelines make modding non-commercial unless sold through its own approved
  storefront, and ban loot boxes, NFTs and custom currencies. Take-Two has a history of shutting down fan projects.
- **Already built by others:** interactive maps (State of Leonida with about 1,600 markers, GTA BOOM, gtadb),
  long-running fan sites, and Discord / Reddit groups for finding crews (HeistTeams about 102,000 members).
- **Assessment given to the owner:** big audience, but a poor fit for a fee-taking marketplace right now: no
  online play, no PC mods, and paid mods routed through Rockstar's store. Options offered: a small fan tool for
  launch-week traffic (ads), a server / crew listing site timed for the 2027 online launch, or services for
  GTA content creators.

### 15 Nov 2026 — Digital product ideas around GTA 6 (marketplace requirement dropped)
- **Search signals (Google Australia suggestions):** "gta 6 pc release date", "gta 6 pc requirements",
  "gta 6 pc specs", "gta 6 how to play on pc", "can i run gta 6 on my pc / laptop / rtx 3050",
  "gta 6 companion app", "gta 6 map poster", "gta 6 cheats ps5".
- **PC version:** not announced. Estimates range from Q1 2027 (GamesBeat report, unconfirmed) to Q1 2028
  (GameSpot's guess). Past Rockstar PC ports arrived 7–19 months after console.
- **Recommendation given to the owner:** a "can my PC run it" checker plus release alert list for PC players
  waiting for GTA 6, earning from hardware affiliate links now and game-sale affiliate links at PC launch.
  Requirements are unknown, so any figures must be labelled as estimates. Avoid "GTA" in the domain and any
  Rockstar logos or game images.
- Other ideas listed: completion tracker with share cards, cheat-code quick reference, AI "ask anything" helper.

### 15 Nov 2026 — PC checker built in the Aysose theme (owner said go)
**Decision:** build the "can my PC run it" checker inside the Aysose Shopify store, collect emails there, and
later sell original print-on-demand designs to that list. No merchandise may use the game's name, logo,
characters, map or artwork (trademark / copyright of Take-Two); designs must be original PC-gamer humour.

**Files added on `dev` (not on `main`):**
- `sections/pc-checker.liquid` — the page section. All text, the email signup and five optional upgrade links
  are editable in the theme editor. A link only shows when its box is filled.
- `assets/pc-checker.js` — parts lists (about 75 graphics cards, 50 processors) with approximate scores, and
  the four estimated requirement levels (`TIERS`). Update `TIERS` when official requirements are published.
- `templates/page.pc-checker.json` — page template "pc-checker" that shows the section.

**Estimates used (ours, not official):** 1080p low = GTX 1660 Super class, 6 GB video memory, Core i5-10400
class, 16 GB RAM; 1080p high = RTX 3060 Ti class, 8 GB; 1440p high = RTX 4070 Super class, 12 GB; 4K high =
RTX 4080 class, 16 GB, 32 GB RAM. A hard drive is always marked borderline. Laptop cards are scored 20% lower.

**Checks run:** Shopify Theme Check — 7 warnings, all in stock Horizon files, none in the new files. Verdict
logic tested on five sample PCs. Rendered at 380px and 1200px with no sideways scroll and no script errors.

**Email signup** uses Shopify's customer form and tags subscribers `newsletter` and `pc-version-alert`.

**Domain names found available on 15 Nov (not bought):** willmyrigrun.com, rigchecksix.com, pcreadycheck.com,
US$17 first year each. Preferred: willmyrigrun.com.

**Gotcha:** the Shopify connector had switched back to another store (SeenSheen). Nothing was changed there.
It was disconnected again on the owner's instruction; always confirm the connected store before store changes.

### 15 Nov 2026 — PC checker page live on the `dev` theme only
- Connector confirmed on the Aysose store (`9jfwxy-kf.myshopify.com`, Trial plan).
- The three new files synced to theme `Aysose-Shopify/dev` (id 147642581076). They are not on `main` or on the
  live Horizon theme.
- Page created: "Can my PC run Grand Theft Auto VI?", handle `can-my-pc-run-it`, id 116122124372, template
  `pc-checker`, published. On the live theme the page falls back to the default page layout and shows only its
  title, because the template exists only on `dev`.
- In-store check: the section renders, both part lists fill, the example verdict and estimates table appear.
- **Gotcha:** the connector's theme screenshot tool does not load Horizon's compiled section styles; stock
  pages (e.g. Contact on the untouched `main` theme) also come out unstyled. Styling inside Shopify therefore
  has to be checked by the owner in the theme preview.
- Preview address: `/pages/can-my-pc-run-it?preview_theme_id=147642581076`.

### 15 Nov 2026 — Checker turned into the homepage landing page (on `dev` only)
**Owner's instruction:** do not merge yet; make it a landing page until the email list has grown.
- `templates/index.json` on `dev` now shows only the PC checker section (the stock hero and product list are gone).
- New section setting **Landing page mode** (on by default): hides the store menu, cart and footer on the page
  showing the section, and shows a slim brand line plus a copyright / privacy-policy line instead. Untick it in
  the theme editor when the store opens.
- Email signup moved up, directly under the result.
- The separate page `can-my-pc-run-it` (id 116122124372) was unpublished to avoid two copies of the same page.
- Theme Check: still 7 warnings, all in stock Horizon files.
- Sync confirmed by reading `templates/index.json` back from the `dev` theme. The connector's screenshot tool
  kept showing the old homepage on two tries (looks cached), so the homepage has not been seen rendered.
- **Not yet true:** the store is on the Trial plan and password-protected, so the public sees the password
  page, not this landing page. No emails can be collected until that is resolved.
- The store has only the default privacy policy (still says "My Store 4"); it must be corrected before
  collecting emails.

### 15 Nov 2026 — Premium redesign and email-before-result (on `dev` only)
**Owner's instruction:** make the checker look more premium and show the result only after email signup.
- **Design:** the section now has its own fixed dark look (graphite surfaces, amber-to-coral accent, soft glow
  and faint grid behind the heading), independent of the theme's colours. Heading is split into a plain part
  and a highlighted part (two settings). A facts row shows the real counts from the parts lists
  (70 graphics cards, 50 processors, 4 quality levels — the earlier "about 75" was wrong).
- **Email before result:** new setting "Ask for an email before showing the result" (on by default). The result
  panel shows a blurred placeholder and an email form. After a successful signup Shopify reloads the page; the
  script restores the chosen parts and shows the result. The device stays unlocked afterwards (browser storage).
  When the setting is on, the separate signup box is not shown. The requirements table stays visible to
  everyone, so the gate is soft, and search engines can still read the page.
- The gate text states that subscribing also means PC-release emails, with an unsubscribe note and a privacy
  policy link, so consent is clear.
- **Checks:** Theme Check still 7 warnings, all in stock Horizon files. Tested outside Shopify at 380px and
  1280px: no sideways scroll, no script errors; locked state, signup-then-unlock (parts kept) and return visit
  (stays unlocked) all behaved. The real Shopify signup round trip has not been tested in the store.

### 16 Nov 2026 — Privacy policy checked (owner asked to fix it)
- Read the live policy: it now says "Aysose" throughout, dated 15 November 2026, contact staff@aysose.com.
  It is Shopify's automatic privacy policy, which picked up the store rename by itself. Nothing was changed.
- Left as the automatic version on purpose: overwriting it through the API would turn it into a fixed
  hand-written policy that no longer updates itself.
- It covers marketing emails and unsubscribing in general terms. It does not specifically describe the PC
  release alert list or the parts saved in the visitor's browser.
- **Still broken:** the policy points to a "contact information policy" that does not exist. That needs the
  business name and address from the owner (Settings → Policies → Contact information).
- No terms of service, refund or shipping policy exist yet (not needed until something is sold).

### 16 Nov 2026 — Owner will pay for Shopify; checker stays as the homepage; SEO pass (on `dev` only)
**Owner's decision:** he will subscribe to a Shopify plan, so the checker stays as the main landing page
(homepage), not the password page.

**SEO work done in the theme**
- Homepage heading now reads "Can my PC run GTA 6?" (the term people search), with "Grand Theft Auto VI"
  in the introduction.
- New editable **Common questions** part of the section (blocks of type "Question"; add, edit or reorder them
  in the theme editor). Eight questions written around real search phrases: PC release, PC system
  requirements, RTX 3050 / 3060, laptops, 8 GB RAM, SSD, accuracy, when requirements will be announced.
  Answers are plain text visible to everyone and to search engines, and are also output as FAQ structured data.
- Answers that quote our estimates must be kept in step with `TIERS` in `assets/pc-checker.js`.
- Release-gap facts used: GTA IV about 7 months to PC, Red Dead Redemption 2 about a year, GTA V about 19 months.
- Theme Check: still 7 warnings, all in stock Horizon files.

**SEO items only the owner can do (Shopify admin, no API for them)**
- Online Store → Preferences → homepage title and meta description (text supplied in chat).
- Choose a plan and remove the storefront password; until then search engines cannot index the site.
- Connect a domain, then add the site to Google Search Console and submit `/sitemap.xml`.
- Social sharing image in Preferences (original artwork only, no game images or logos).

**Idea noted, not built:** one page per graphics card ("Can an RTX 3050 run GTA 6?") to catch long-tail
searches. It conflicts with hiding the result behind the email form, so it needs an owner decision.

### 16 Nov 2026 — LIVE: merged to `main`, per-card pages, domain aysose.com
**Owner's instructions:** build the per-card pages; merge to `main`; he has subscribed (plan shows Advanced),
removed the password, set the homepage title and description, and connected **aysose.com** as the primary domain.
- `dev` merged into `main` (fast-forward). The owner published theme `Aysose-Shopify/main` (id 147642613844);
  it is now the live theme. The original Horizon (id 147591233620) is unpublished.
- **Per-card pages:** 69 pages, one per graphics card in the checker, titled "Can the <card> run GTA 6?",
  address `/pages/can-the-<card>-run-gta-6`, page template `gpu-check`. Each shows a free written estimate for
  that card (levels, video memory, next card up and down, laptop note), then the checker with that card
  already selected. The full-PC result is still behind the email form.
- **How they are built:** a page only needs the right title and the `gpu-check` template. The text is written
  by `sections/pc-checker.liquid` from `snippets/pc-card-data.liquid`; the links between cards come from
  `snippets/pc-card-links.liquid`. Both snippets are generated by `node tools/generate-card-pages.mjs`.
  **When estimates or the card list change: run that script, commit, push.** New cards also need a new page.
- Homepage now also lists links to all 69 card pages (setting "Show links to the graphics card pages").
- The first test page (RTX 5090, id 116144734292) carries an unused `custom.card` metafield; harmless.
- **Verified on the live site (aysose.com) in a real browser at 380px:** homepage and a card page load the
  checker, store header and footer hidden, 69 card links, 8 questions on the homepage, card page text correct,
  that card pre-selected, result locked, no sideways scroll, no errors from our code.
- **Not tested:** a real email signup through Shopify's form on the live site.
- Known small issue: the homepage has two top-level headings, because the hidden store header also outputs
  the shop name as one. Left alone (it is in `sections/header.liquid`, stock theme code).
- Old WordPress addresses on aysose.com (`/product/...`, `/collections/women`, old policy pages) now return
  "not found". `shop.aysose.com` still points at the old frozen store (HTTP 402).

**Google clean-up advice given to the owner (Search Console):** temporary removals by prefix for the old
WordPress paths, delete the old sitemap entry, submit `https://aysose.com/sitemap.xml`, request indexing of the
homepage. Do not redirect old product pages to the homepage. Remove the `shop` DNS record in Cloudflare.

**Logo:** a gaming-themed AYSOSE logo was started in Canva (see chat for the design link).

### 16 Nov 2026 — First real signup: overlay bug fixed, logo in the header (live)
- **Owner's test:** signup with his own email worked (the customer appeared in Shopify and the page unlocked
  with his parts kept), but the email form stayed on top of the result.
- **Cause and fix:** the form overlay's `display: flex` rule beat its `hidden` attribute. Added a rule so
  `hidden` always wins inside the checker. The earlier local test missed it because the test page had its own
  rule doing that. Pushed to `dev` and `main` because the bug was on the live site.
- **Verified on aysose.com:** locked state shows the form; with the device unlocked the form is gone and the
  result shows with the chosen card kept.
- **No email after signup is expected:** Shopify does not send anything to a new subscriber unless a welcome
  automation is set up (Marketing → Automations). Not set up yet; owner's choice.
- **Logo:** the owner uploaded the logo in theme settings (logo and inverse logo). In landing page mode the
  section now shows the inverse logo, centred at the top, linking to the homepage, at the theme's "Logo
  height" settings (currently 36px desktop, 28px mobile). Falls back to the shop name as text if no logo is set.
- **Gotcha:** Shopify commits theme-editor changes to the `main` branch ("Update from Shopify for theme ...").
  Always `git fetch origin main` and merge it before pushing, or the push is rejected or settings are lost.

### 16 Nov 2026 — Subscriber emails
- Recommended turning **Marketing double opt-in** on (Settings → Notifications → Customer notifications →
  Customer marketing confirmation), because the result is locked behind the email box and that invites junk
  addresses. Shopify Messaging is already installed in the store.
- Wrote two emails for the owner to paste in (text is in the chat): the confirmation email (same Notifications
  screen, change wording only, keep the code in curly brackets) and a welcome email (Marketing → Automations →
  "Welcome new subscribers").
- **Consent scope:** the signup text only promises PC release and requirements news. Before sending
  merchandise or other promotions to this list, the signup text must say so. Owner to decide on the wording.

### 16 Nov 2026 — Signup wording widened (live)
- On the owner's word, the text beside the email box now also says subscribers get "occasional updates from
  Aysose" (both the locked-result text and the separate signup box). This applies to people who sign up from
  now on. Anyone who subscribed before this change only agreed to PC release and requirements news.
- The welcome email should carry the same line.

### 21 Nov 2026 — Signups arriving but stuck as "pending"
- **Owner's report:** many emails are coming in, but they show as pending subscribers. Cause: double opt-in is
  on, so a signup only counts once the person taps the link in the confirmation email, and most do not.
- **Decision recommended to the owner:** turn double opt-in off (Settings → Notifications → Customer
  notifications → Customer marketing confirmation). New signups are then subscribed straight away. This reverses
  the earlier advice; the real numbers showed the confirmation step loses most of the list.
- **Wording changed (live):** the text beside the email box now says "By entering your email you agree to
  receive emails from Aysose: news about the PC version and its official requirements, and occasional updates.
  Unsubscribe any time." This is the consent that single opt-in relies on.
- **Existing pending signups:** advised NOT to convert them to subscribed by hand. The confirmation email they
  received says "If this wasn't you, ignore this email and you won't hear from us", and some of those addresses
  will be junk or belong to someone else. Owner's call.
- **Gotcha repeated:** the Shopify connector was pointing at SeenSheen again on 21 Nov. Nothing was read beyond
  the store name and nothing was changed. This task needed no store access. Check the store before any store call.

### 21 Nov 2026 — Connector back on Aysose; subscriber count
- Connector switched and confirmed on the Aysose store (aysose.com, Advanced plan).
- **Subscribers (read 21 Nov, consent state only, no names or emails):** 48 customers, all marked Subscribed,
  none Pending. 45 are single opt-in and 3 confirmed through the email link.
- **Signups by day (UTC):** 16 Nov 1 (the owner's test), 18 Nov 9, 19 Nov 13, 20 Nov 10, 21 Nov 15 so far.
- Not known: whether the earlier pending signups were switched by the owner by hand or changed when double
  opt-in was turned off.

### 22 Nov 2026 — Traffic so far (Shopify analytics, 15–22 Nov)
- **683 sessions** in total. By day: 15 Nov 13, 16 Nov 73, 17 Nov 44, 18 Nov 15, 19 Nov 169, 20 Nov 160,
  21 Nov 187, 22 Nov 22 (part day). The jump on 19 Nov is when the card pages started getting search visits.
- **Sources:** Google search 426 (62%), direct 235 (34%), Brave 11, Facebook 8, others 3. Some of the direct
  sessions are the owner's visits and the automated checks run from this project, so real direct is lower.
- **Landing pages:** homepage 90 sessions (13%); nearly all the rest land on the single-card pages. Top ones:
  RTX 2080 Ti 23, RX 6900 XT 19, RTX 3060 Ti 18, RTX 5070 18, RTX 3080 Ti 17, RX 5700 XT 17, RTX 4080 Super 15.
- **Countries:** United States 196 (29%), South Korea 27, India 24, United Kingdom 23, Germany 23, Pakistan 22,
  Netherlands 21, Egypt 18, Australia 16, Turkey 16, Canada 15. The audience is global, not Australian.
- **Devices:** desktop 348, mobile 334.
- **Signups:** 47 real signups against roughly 650 visitors, about 7%.
- **Implications:** the card pages are the traffic engine, so more pages of the same kind (processors, laptop
  cards) are the obvious next step; upgrade links should point at retailers that serve the United States first.

### 22 Nov 2026 — Monetisation direction and affiliate programs
- **Owner asked:** convert to a gaming store with GTA 6 merchandise, or put Google ads on the site?
  **Advice given:** neither yet. Unlicensed game merchandise risks the whole store; ads pay very little at
  about 680 sessions a week. Start with affiliate links to PC parts (the upgrade link boxes are already built),
  keep the checker as the homepage, and add any shop beside it later under its own addresses.
- **Owner has joined Amazon Associates** (which country's program is not yet confirmed).
- **Programs compared (rates from web research; only Amazon's is from its own published table, the rest are
  third-party reports that disagree):**
  - Amazon.com: PC and PC components 2.5%; physical games and consoles 1%; 24-hour cookie. OneLink can send
    visitors from Canada, UK, Germany, France, Italy and Spain to their local Amazon from a US account.
  - Newegg (Rakuten Advertising): reported 0.5–2.5%, 7-day cookie.
  - Best Buy (Impact): reported 0–1%, computers possibly 0%, 1-day cookie. Not worth it.
  - eBay Partner Network: computers reported 1.5%, 24-hour window.
  - B&H (Impact): reported 2–8%, base about 2%.
  - Prebuilt PC makers: NZXT reported 3–5%, Skytech 6%, Corsair 3–8%; iBuyPower and CyberPowerPC not found.
- **Recommendation:** Amazon as the main program; one prebuilt-PC maker for the "replace the whole machine" link.
- **Amazon rules to respect:** show an "As an Amazon Associate I earn from qualifying purchases" notice; do not
  show Amazon prices typed by hand; keep affiliate links out of emails until the owner has checked his own
  agreement (sources conflict on whether email is now allowed).
- **Proposed build, not started:** a theme setting for the Amazon tracking ID so each recommended part links
  to an Amazon search for that exact part, on the result and in the free text of every card page.

### 22 Nov 2026 — Amazon links built (live, switched off until the IDs are entered)
- **Owner joined both Amazon.com (United States) and Amazon.com.au (Australia) Associates.**
- **Three new settings on the PC checker section:** "Amazon.com tracking ID (United States)", "Amazon.com.au
  tracking ID (Australia)" and the Amazon notice text. Nothing shows until the United States ID is filled in.
- **What appears once filled in:** on the result, each suggested part (graphics card, processor, memory, SSD,
  whole PC) gets a "See <part> on Amazon" link to an Amazon search for that part; on every card page the
  suggested upgrade cards are links, plus a "See <card> cards on Amazon" link. The notice "As an Amazon
  Associate I earn from qualifying purchases." shows wherever links show and in the page footer line.
- **Which Amazon:** visitors whose device is on an Australian time zone go to Amazon.com.au with the Australian
  ID (if set); everyone else goes to Amazon.com with the United States ID. Links are marked sponsored / nofollow.
- The five manual link boxes still work and win over the Amazon link for that part.
- **Section settings are saved per template:** the IDs must be entered twice, on the homepage and on the
  graphics card page template (`gpu-check`).
- No prices are shown (Amazon rule). Keep the links out of emails until the owner has checked his agreement.
- **Tested outside Shopify at 380px** with test IDs: United States, United Kingdom and Sydney time zones gave
  the right store and ID; no links and no notice with the boxes empty; no sideways scroll; no script errors.
- Not done: other countries' Amazon stores (Amazon OneLink, set up inside the owner's Amazon account, can
  redirect UK / Canada / Germany visitors; it needs sign-ups to those programs).

### 22 Nov 2026 — Amazon IDs live; 50 processor pages (live)
- **Amazon IDs:** `aysoseus-20` (Amazon.com) and `aysose-22` (Amazon.com.au). The owner entered them on the
  homepage; the card pages showed no links because section settings are saved per template. The same IDs are
  now written into `templates/page.gpu-check.json`. If an ID ever changes, change it in both templates.
- **Processor pages:** 50 pages, one per processor in the checker, titled "Can the <processor> run GTA 6?",
  address `/pages/can-the-<processor>-run-gta-6`, same page template `gpu-check` as the graphics card pages.
  The section looks the name up in `snippets/pc-card-data.liquid` (graphics cards) and then
  `snippets/pc-cpu-data.liquid` (processors). Each page has a free written estimate for that processor, links
  to the next processor up and down, Amazon links, and the checker with that processor already selected.
- `tools/generate-card-pages.mjs` now also writes `pc-cpu-data.liquid` and `pc-cpu-links.liquid`. The example
  processors per level are repeated in the section (`level_cpus`); keep them in step with `TIERS`.
- Homepage and every part page now list links to all 69 graphics card pages and all 50 processor pages.
- **Verified on aysose.com at 380px:** a processor page from a United States time zone links to Amazon.com
  with `aysoseus-20`; from Sydney to Amazon.com.au with `aysose-22`; the RTX 3050 card page now shows its three
  Amazon links; the Amazon notice shows; no sideways scroll; no script errors.
- **Gotcha:** in Liquid, do not test a variable that was assigned `blank` with `!= blank`; assign `''` instead.
- Not tested: whether Amazon credits a real purchase (only the owner's Associates reports can show that).

### 22 Nov 2026 — Upgrade guide pages (live); budget pages rejected
- **Owner asked for "best card under $200 / $300 / $500" pages. Not built that way.** United States shop
  prices for graphics cards in November 2026 are far above launch prices (reports: RTX 5070 Ti lowest price
  about $1,340 against a $749 launch price; RTX 5060 Ti 16GB up to about $769 against $429). A page promising
  a card "under $300" would be wrong on the day, and Amazon's rules bar prices typed by hand. Honest budget
  pages need live prices from Amazon's product API, which only opens after the account's first sales.
- **Built instead: five upgrade guides by quality level**, same page template (`gpu-check`):
  `/pages/best-graphics-card-for-gta-6-on-pc`, `...-at-1080p`, `...-at-1440p`, `...-at-4k`, and
  `/pages/best-processor-for-gta-6-on-pc`. The section recognises them by the page title ("Best graphics card
  for GTA 6 ..." / "Best processor for GTA 6 ...", with "at 1080p", "at 1440p" or "at 4K" choosing the levels).
- **Picks:** for each level, the three least powerful parts still sold new that clear it in our estimate
  (current ranges only: RTX 50, RX 9000, Arc B; Ryzen 5000 / 7000 / 9000, Core 13th–14th gen, Core Ultra).
  Chosen by `tools/generate-card-pages.mjs` into `snippets/pc-best-data.liquid`; the list of current ranges
  is at the top of that part of the script. Each pick links to our own page for that part and to Amazon
  ("see today's price on Amazon"). No prices anywhere. The page tells visitors that waiting for the official
  requirements is the safest time to buy.
- Homepage and all part pages now show an "Upgrade guides" list above the card and processor lists.
- **Verified on aysose.com at 380px:** all five pages load with the right picks and Amazon links carrying the
  right ID for United States and Sydney visitors; no sideways scroll; no script errors.
- Store now has 69 card pages, 50 processor pages and 5 guides on the `gpu-check` template.

### 22 Nov 2026 — Visual product cards for recommended parts (live)
- **Owner's report:** sitemap resubmitted, more signups, no affiliate clicks yet; asked for visuals of the
  products. Note: the links had been live for about a day, so "no clicks" is not yet a verdict.
- **Not possible:** real product photos. Amazon product images are only allowed through its product API
  (opens after the first sales), and manufacturer photos are not ours to use.
- **Built:** each recommended part is now a card with our own drawing of the part (graphics card or processor
  chip, tinted by brand family), the name, one line about it, a large "Check price on Amazon" button and a
  link to our page for that part. Snippets: `snippets/pc-part-card.liquid` (one card) and
  `snippets/pc-part-picks.liquid` (the three picks for a level, from `pc-best-data.liquid`).
- **Where:** graphics card pages and processor pages ("What would it take to go higher?") and all five upgrade
  guides. The card and processor pages now recommend parts still sold new (the picks) instead of linking the
  older example parts in the sentence, which are mostly only sold used.
- On phones each card is a compact row with a full-width button; on wider screens three cards sit side by side.
- When real photos become available (product API), they replace the drawing inside `pc-part-card.liquid`.

### 24 Nov 2026 — Visual part cards in the checker's result (live)
- **Owner said go.** The "To reach <level>" box in the result (shown after the email step) now uses the same
  visual cards as the part pages: for a weak graphics card or processor, the three smallest parts still sold
  new that clear the next level, each with a "Check price on Amazon" button and a link to our page for it;
  for memory and the drive, one card each (with a line telling the visitor what to check on their
  motherboard). "Replacing the whole machine?" stays a text link.
- **One source for the picks:** `bestPicks()` in `assets/pc-checker.js` now chooses the parts for both the
  result and the generated pages (`tools/generate-card-pages.mjs` imports it). The list of ranges still sold
  new lives at the top of that function's section in `pc-checker.js`. The drawings used by the script
  (`PART_ART`) repeat the two in `snippets/pc-part-card.liquid`; change both together.
- The five manual link boxes in the theme editor still win: a filled box shows the owner's link, not cards.
- **Tested outside Shopify** with four sample PCs at 380px and 1280px (weak everything, weak card only, top
  PC, mid PC): right parts, right Amazon store and ID for United States and Sydney, no sideways scroll, no
  script errors. A PC that clears every level shows no cards.

### 26 Nov 2026 — Search Console numbers; live check; search descriptions (live)
- **Search Console, 17–23 Nov:** 699 clicks, about 100,000 impressions, click rate 0.7%, average position
  about 7.4. Roughly 100 Google visits a day. The site is shown far more often than it is clicked.
- **Owner feared the changes were not live because the Shopify connector is on his other store.** Checked:
  the connector was on SeenSheen again (nothing read beyond the store name, nothing changed), but the theme
  reaches the store through GitHub, not the connector. The live site has the part cards and Amazon buttons
  with the right IDs on card pages, guides and the result.
- **Why few affiliate clicks (assessment):** visitors are checking a part they already own for a game that is
  not out on PC, so few are shopping today; most are outside the United States; on a phone the first Amazon
  button sits about a screen and a half down.
- **Built:** the 124 part and guide pages had no description for search results. `snippets/meta-tags.liquid`
  now writes one from the estimate data (e.g. "Our estimate: yes, the RTX 2080 Ti should handle GTA 6 on PC at
  1080p, high settings. ..."). Aim: raise the 0.7% click rate. Only applies to pages on the `gpu-check`
  template that have no description of their own.
- **Cash-flow advice given:** apply for Google AdSense now (small money today, ready for the spike when the
  PC version is announced); keep growing the email list, which is the real asset for launch day.

### 26 Nov 2026 — AdSense applied for; email sanity check (live)
- **AdSense:** the owner applied on 26 Nov 2026 (review requested 13:50; Google says a few days, up to four
  weeks). Publisher ID `ca-pub-1108697349086812`, read from the owner's screenshot. It is a new theme setting,
  **Theme settings → Advertising → Google AdSense publisher ID**; when filled in, `snippets/meta-tags.liquid`
  adds the AdSense script and account tag to the head of every page. `layout/theme.liquid` was not touched.
  No ad spots are placed yet; that waits for approval. `/ads.txt` does not exist yet (Shopify needs a
  redirect or file for it; do it when AdSense asks).
- **Fake emails (owner's report):** with single opt-in nothing checks an address. Added `emailProblem()` in
  `assets/pc-checker.js`, run on both email forms before they are sent: rejects malformed addresses, about 50
  throwaway / placeholder domains (mailinator, example.com, test.com ...), made-up names (test, asdf, 123,
  one repeated letter) and common typos of gmail / hotmail / yahoo / outlook / icloud, with a short message.
  It cannot catch an invented but well-formed address; those bounce when the first email is sent and Shopify
  stops sending to them. Do not block real providers (a rule that rejected qq.com was removed in testing).
- Recommended to the owner: turn on the welcome email automation so bad addresses bounce out early, and
  judge the list by "Subscribed and not bounced", not by the customer count.

### 26 Nov 2026 — Connector back on Aysose; signup quality; TRAFFIC COLLAPSE found
- Connector switched by the owner and confirmed on Aysose before any read.
- **Signups (read 26 Nov):** 79 customers, all Subscribed. About 11 are clearly made up or throwaway
  (about 14%), 3 more are doubtful; roughly 65 look like real personal addresses. No addresses are recorded
  here. The email check was extended with the throwaway domains seen and a rule that Gmail names are at
  least six characters.
- **Signups by day (UTC):** 18 Nov 9, 19 Nov 13, 20 Nov 9, 21 Nov 27, 22 Nov 11, 23 Nov 5, 24 Nov 4, then
  **none since 24 Nov 13:33 UTC**.
- **Traffic collapse (Shopify analytics, store time):** sessions 22 Nov 171, 23 Nov 163, 24 Nov 183,
  **25 Nov 49, 26 Nov 9 (part day)**. Google search sessions: 116, 123, 106, then **9 and 1**. By hour the
  drop starts at 24 Nov 15:00 UTC (about 9 an hour before, 0–3 after).
- **Checked on 26 Nov, all normal:** homepage and part pages return 200 to a normal browser and to a
  Googlebot user agent; no noindex tag or header; canonical correct; robots.txt is Shopify's default;
  sitemap lists the pages; the checker loads with no script errors.
- **Cause not found.** A theme change went live at 24 Nov 14:52 UTC (result cards), minutes before the drop,
  but nothing in it touches indexing and the pages load correctly, so it is an unexplained coincidence, not
  a known cause. Other candidates only the owner can see: a Search Console removal request that covers the
  live pages, a manual action or security issue, or a ranking drop. During testing Shopify's bot check
  ("Verifying your connection") appeared twice for a few minutes for the automated browser only.
- **Needed from the owner:** Search Console → Removals, Security & Manual Actions, Pages (indexing), and
  Performance set to "24 hours" / last 7 days by day.

### 26 Nov 2026 — Search Console screens on the traffic collapse
- **Removals:** six temporary removals from 16 Nov, all old WordPress paths (`/product-tag/`, `/product/`,
  `/product-category/`, `/collections/`, `shop.aysose.com`). None covers the live `/pages/` addresses. Ruled out.
- **Manual actions:** none. **Security issues:** none. Both ruled out.
- **Performance, last 24 hours:** 14 impressions, 0 clicks, average position 4.7 (was about 15,000
  impressions a day). Google has almost stopped showing the pages; the few times it does, they still rank well.
  That pattern fits pages dropping out of the index, not a ranking slide.
- **Page indexing report:** last updated 16 Nov (14 indexed, 14.4k not indexed, mostly old WordPress
  addresses). Too old to show what happened on 24 Nov.
- **Cause still not confirmed.** Two candidates: (1) Google's automatic quality systems treating 124
  near-identical template pages with affiliate buttons on a two-week-old site as mass-produced content (no
  notice is shown for this); (2) Shopify's bot check answering Google's crawler with a "verifying" page around
  24 Nov. Asked the owner for URL Inspection of one part page and Settings → Crawl stats to tell them apart.
- **Advice given:** do not convert the site to something else yet; the demand was proven (about 100,000
  impressions in a week). Find the cause first, then rebuild the pages with more depth per page.

### 26 Nov 2026 — URL inspection and crawl stats; switch built on `dev`, NOT live
- **URL inspection** of the RTX 2080 Ti page: "URL is on Google", page is indexed. So the pages were not
  removed from the index; Google has them and has stopped showing them.
- **Crawl stats (report runs to 24 Nov):** 89% OK, 9% "Other client error (4XX)" (not "not found"), under 1%
  each for not found / robots.txt not available / redirects. `www.aysose.com` shows "Problems in the past".
  Which addresses returned the 4XX errors is not known yet (asked the owner to open that row).
- **Reading:** indexed + no manual action + almost no impressions fits an automatic, site-wide demotion by
  Google's quality / spam systems, most likely for mass-produced template pages with affiliate buttons. On
  21–22 Nov the site grew from 70 to 125 pages overnight and every page gained sponsored Amazon buttons; the
  drop came on 24 Nov. This is the most likely cause, not a proven one; Google sends no notice for it.
- **Built on `dev` and the working branch only (not on `main`, not live):** a section setting "Show Amazon
  buttons in the page text" (off by default). Off = the written part of the card, processor and guide pages
  keeps the part cards and the links to our own pages but has no Amazon buttons or sponsored links; Amazon
  buttons remain in the result after the email step. Waiting for the owner's word to make it live.
- **Told the owner honestly:** recovery from an automatic demotion can take weeks and is not guaranteed.

### 26 Nov 2026 — 4XX errors explained; Amazon buttons removed from the page text (live)
- **Crawl stats, "Other client error (4XX)" examples:** old WordPress filter addresses from 25 Oct – 3 Nov
  (`/collections/<name>/?_category=...&_tag=...`) and one `/search/suggest` request. None is a live page, so
  Shopify's bot check was not blocking Google. That candidate cause is ruled out; the automatic quality
  demotion remains the most likely explanation.
- **Owner said "go, make it live".** The switch "Show Amazon buttons in the page text" is merged to `main`
  and is off: the written part of the card, processor and guide pages has no Amazon buttons or sponsored
  links. Amazon buttons remain in the result after the email step. To undo: tick the setting in the theme
  editor on the homepage and on the `gpu-check` page template.
- **Next step proposed:** give each part page more depth so the pages stop reading as one template.

### 26 Nov 2026 — In-depth pages for the 20 most-visited graphics cards (on `dev`, NOT live)
- **Owner said go on the 20 most-visited cards.** From Shopify sessions since 16 Nov: RX 5700 XT, RTX 3050,
  RTX 3080 Ti, RTX 2080 Ti, RTX 5070, RTX 3060 Ti, RTX 4080 Super, RTX 3070, RX 6650 XT, RTX 2070, RX 6900 XT,
  RX 9060 XT 16GB, RTX 2070 Super, GTX 1660 Super, RTX 3070 Ti, RX 6700 XT, RTX 5070 Ti, RX 9070 XT, Arc B580,
  RTX 4070 Super.
- **What each of those pages gains (about 180 words before, about 600–690 after):** the card at a glance
  (release, launch price, memory, power draw, recommended power supply, ray tracing), measured frames a
  second in Cyberpunk 2077 and, where available, Red Dead Redemption 2 at 1080p and 1440p with the source
  linked, a short written take, what upscaling the card supports, how it compares with the cards Rockstar
  recommends for GTA V Enhanced and Red Dead Redemption 2, and whether a laptop version exists.
- **Sources:** specifications from Nvidia's compare page, AMD and Intel product pages (RX 5700 XT from
  Wikipedia, its AMD page is gone); release dates and launch prices from Wikipedia; benchmarks from seven
  TechPowerUp reviews (2021–2025), one review per card, never mixed; game requirements from Steam. 13 cards
  have both games; 7 newer cards have Cyberpunk 2077 only (TechPowerUp stopped testing Red Dead Redemption 2).
  Three charts were re-read by hand against the published numbers and matched.
- **Limits to remember:** the benchmark numbers come from different test systems and years, so they must not
  be compared between cards from different reviews; the test settings are only confirmed for two of the
  seven reviews, so no settings are claimed for the others; "no laptop version" means the name was not found
  in the makers' and Wikipedia's lists.
- **How it is built:** `tools/card-notes.json` holds the facts and text per card; `tools/build-card-notes.py`
  is the script that produced it from the research file (kept for reference; the research file itself is not
  in the repo); `tools/generate-card-pages.mjs` turns it into `snippets/pc-card-notes.liquid`; the section
  shows it under the quality levels. To add a card: add it to `card-notes.json`, run the generator, commit.
- **State:** pushed to `dev` and the working branch. Waiting for the owner's word before `main`.

### 27 Nov 2026 — Google traffic is back
- **Owner's Search Console screen (last 24 hours):** 129 clicks, about 11,100 impressions, click rate 1.2%,
  average position 7.3. The day before it was 14 impressions and 0 clicks.
- **Shopify analytics agree:** sessions by hour were 0–3 from 24 Nov 15:00 UTC, started rising at 26 Nov
  10:00 UTC and have run at about 5–18 an hour since. Customers went from 79 to 105 (26 new signups).
- **What changed before the recovery (all on 26 Nov UTC):** search descriptions added (02:56), AdSense code
  added (03:00), Amazon buttons removed from the public page text (about 04:00). Recovery began about six
  hours after the Amazon buttons came off. That fits the "affiliate buttons on template pages" explanation,
  but three changes went live the same morning and Google may also have reversed on its own, so it is the
  likely cause, not a proven one.
- **Rule from now on:** keep "Show Amazon buttons in the page text" OFF. Do not add affiliate or sponsored
  links to the public text of the part pages again. Make one change to the live pages at a time and watch
  Search Console for two or three days after each.
- **The 20 in-depth card pages are still on `dev` only.** Advice given: hold them a few days so the recovery
  can be confirmed stable first, then release.

### 30 Nov 2026 — Google traffic dropped again with no change on the site
- **Owner's Search Console screens:** 28 Nov 296 clicks and about 18,600 impressions; 29 Nov almost none;
  last 24 hours 2 clicks and 75 impressions at average position 5.5.
- **Nothing changed on the live site between the recovery and this drop.** The last commit on `main` is
  26 Nov 04:03 UTC. Checked 30 Nov: homepage, a card page and robots.txt return 200 to a normal browser and
  to Google's desktop and phone crawler user agents; no noindex; `www` redirects to the bare domain.
- **What this does to the earlier explanation:** the site has now gone on (19–24 Nov), off (24–26 Nov), on
  (26–28 Nov) and off (from about 29 Nov). The second drop had no trigger on our side, so "the Amazon buttons
  caused it and removing them fixed it" is no longer a safe reading; the 26 Nov recovery may have been
  coincidence. What remains likely is that Google has not settled on how to treat a two-week-old site made
  mostly of similar template pages, and is switching it in and out. Not proven.
- **Advice given:** release the 20 in-depth card pages now (traffic is near zero, so there is nothing to
  protect by waiting, and thin, similar pages are the most plausible reason Google is undecided). Waiting for
  the owner's word. Asked the owner for Search Console → Performance → Pages tab comparing 28 and 29 Nov, and
  a fresh URL Inspection of one card page.
- **Connector mistake (mine):** on 30 Nov the connector was on SeenSheen again and a sessions query was sent
  in the same step as the store check, so it returned SeenSheen's hourly session counts. Nothing was changed
  there and the figures are not used or recorded. **Rule: run the store check on its own and read the answer
  before any other store call.**

### 30 Nov 2026 — The 20 in-depth card pages are live
- **Owner said "go, release the 20 pages".** `dev` merged to `main`. The 20 most-visited graphics card pages
  now carry the in-depth notes (specifications, measured results with sources, written take, upscaling,
  Rockstar comparison, laptop note). The other 49 card pages, the 50 processor pages and the guides are
  unchanged.
- Next check: Search Console → Performance in two to three days. If Google responds, do the remaining cards
  the same way.

### 4 Dec 2026 — Traffic still down after the 20 pages; owner weighing dropshipping
- **Owner's Search Console screen (last 24 hours, 3–4 Dec):** 2 clicks, 125 impressions, average position 5.6.
  Four days after the 20 in-depth card pages went live there is no recovery.
- **Connector:** the owner said he had reconnected, but the store check (run on its own, first) returned
  SeenSheen again. Nothing else was read or changed. Aysose store data is not reachable until it is switched.
- **Owner asked which dropshipping apps can be reached through Shopify, and said he will now decide what to
  do with AYSOSE.** Answer given: no dropshipping app can be operated from here and apps cannot be installed
  from here; the one supply source the Shopify connector can search directly is Shopify Collective (its
  eligibility for an Australian store on this plan is unverified). Anything a dropship app the owner installs
  puts into the store (products, prices, collections, descriptions) can then be worked on through the connector.
  Dropshipzone (Australian warehouses, account already created on 15 Nov) remains the supplier found earlier.

### 4 Dec 2026 — Connector on Aysose; Shopify Collective checked
- Connector switched by the owner; store check run first and alone: Aysose (aysose.com, Advanced plan).
- **Shopify Collective works for this store's market:** a search for PC gaming gear returned products priced
  in AUD from three suppliers: Simply Wholesale (brand-name gear: Logitech, Asus ROG, Corsair, Deepcool,
  Brateck), Primebay and Salelink (unbranded headsets, keyboards, mouse pads). Retail prices seen: mouse pads
  about $19–110, keyboards about $70–440, headsets about $106–360.
- **Not known yet:** the margin on any product (the search returned no margin figure), each supplier's
  shipping time and cost, and their return terms. These show only after the Collective app is installed.
- **Importing needs the Shopify Collective app installed** (the result said "install required"). Installing
  and importing are the owner's taps; products cannot be imported from here.
- **Caution given:** the brand-name items are the same ones big Australian retailers sell, so price comparison
  is easy for shoppers; check the margin on a few items before building anything around them.

### 4 Dec 2026 — Owner's decision: AYSOSE goes back to an activewear store
- **Owner:** he has installed Shopify Collective, wants AYSOSE converted back to the activewear store it was,
  and will show exactly which products he had. Sections 1–3 of this file (activewear brand, business rules)
  apply again. Nothing has been changed in the store or theme yet.
- **Collective activewear supply is thin (one search, store confirmed as Aysose first):** women's gym
  leggings returned nothing; sports bras and men's training shorts returned 7 items in total, 5 of them
  unbranded pieces from one supplier (Primebay) at $91–107 retail, far above what the old AYSOSE site charged
  (about $45 after its "sale"). Margins, shipping and return terms still not visible. The search result still
  reported "install required" for importing, so the Collective install may not be finished.
- **Not decided yet:** what happens to the PC checker pages and the 105 subscribers who signed up for PC
  release news (they did not sign up for activewear emails); where the products actually come from.
- **Next:** owner sends the products he had (screenshots or links); then match each to a supplier with real
  delivery times before anything is built.

### 4 Dec 2026 — Old AYSOSE activewear site reviewed (copy at a Hostinger address)
- **Owner supplied** `darkgreen-rhinoceros-891161.hostingersite.com`, a working copy of the old WordPress /
  WooCommerce site, as the reference for design and products. Read through its public pages and public
  product feed only.
- **Catalogue: 17 products, all in AUD.** Women (11): FlowFlare bootcut leggings $45.99, Flexora leggings $45,
  Sculpting Cross Crop Tee $29.99, FlowLite Training Tee $29.99, PulseForm High-Rise Shorts $35, Flexora
  Sculpt Shorts $34.99, SculptFit Zip Jacket $64.99, and five sports bras $24.99–34.99 (MotionEase, SculptFit
  Open-Back, Halo Support, FrontZip High-Impact, CurveFlex Plus L–3XL). Men (5): DriveFit Training Tee $27.99,
  CoreMove Training Pants $44.99, CoreMove Performance Shorts $32, CoreMove AirLite Drawstring Shorts $34.99,
  AirFlex Quick-Dry Training Shorts $34.99. One more women's item sits only in Best Sellers / New Arrival / Sale.
  Every product shows a higher crossed-out price ($35.99–129.99).
- **Categories / menu:** Women (Leggings, Training Tee, Shorts, Sports Bra, Jumpers), Men (Shorts, Training
  Pants, Training Tee), New Arrivals, Sale, Community; plus Best Sellers, Performance, Lifestyle collections.
- **Variants:** colour and size on every product; sizing is inconsistent between products (S–L, AU 8–12/14,
  M–8XL, sizes given as body weight in kg), which points to several different overseas suppliers.
- **Design:** white background, royal blue (#0059CF) announcement bar and accents, blue stag logo, black
  heavy condensed headings (Anton), Inter for text, pill-shaped tabs, full-width photo banners ("Shop Men" /
  "Shop Women"), "Trending now" and "Best sellers" product rows, a trust strip (shipping, returns, payment
  security), newsletter, WhatsApp chat button, Afterpay banner.
- **Problems on the old site to fix, not copy:** "Free shipping on all orders" in the bar but "over $50" lower
  down; leftover template text in the menu ("Product analytics", "Customer stories", "Group analytics");
  30-day returns, $10 account credit and Afterpay claims that must match how the new store really runs.
- **Biggest open question — supply:** product SKUs are Shopify product IDs from the old frozen store, and the
  photos are overseas-supplier images, so the range came through a dropship app on that old store. Shopify
  Collective does not carry these items. The owner must say which app / supplier fulfilled them; without it
  the products cannot be sold, and the photos may only be used through that supplier.

### 4 Dec 2026 — Activewear store redesign, first build (on `dev`, NOT live)
- **Owner's answers:** the old products came through **DSers** (AliExpress suppliers); keep the PC checker
  pages; redesign the store "in a better way and best in SEO". Shipping claim, returns and Afterpay not yet
  confirmed, so none of them appear in the new design.
- **New homepage built from five new sections (all text and photos editable in the theme editor):**
  `ay-hero` (the page's one main heading; works with or without a photo), `ay-shop-tiles` (Women / Men picture
  tiles plus category links), `ay-product-row` (first products of a chosen collection; hidden on the live site
  while the collection is empty; a crossed-out price only shows when the product really has a higher
  compare-at price), `ay-trust` (three promises, none about shipping) and `ay-story` (brand text plus
  questions, also output as FAQ structured data).
- **Brand settings on `dev`:** heading font Anton (uppercase), Inter body at 16px, near-black text, royal blue
  (#0059CF) used inside the new sections, pill buttons, wider page. Announcement bar now reads "Activewear for
  training days and rest days".
- **PC checker moved off the homepage on `dev`:** `templates/page.pc-checker.json` now holds everything the
  old homepage had (settings, Amazon IDs, eight questions). The checker keeps its own dark look and its own
  fonts regardless of the store's brand settings. New setting "Address of the main checker page"
  (`/pages/can-my-pc-run-gta-6`) feeds the "Check a different PC" link on the part pages.
- **Tested outside Shopify only** (local render with sample products) at 380px and 1280px: one main heading,
  no sideways scroll, no script errors. Not yet seen inside Shopify; the owner previews the `dev` theme.
- **Theme Check:** the tool updated itself and now reports 50 findings in untouched stock Horizon files (was 7
  with the older version). The new files add none.
- **At go-live, in this order (store data, not theme files):** publish the checker page (id 116122124372)
  with title "Can my PC run GTA 6?", handle `can-my-pc-run-gta-6`, template `pc-checker`; then merge `dev` to
  `main`; then the owner changes the homepage title and description in Online Store → Preferences (they still
  describe the PC checker) and uploads the stag logo and favicon in theme settings. Add a footer link to the
  checker page so Google can still reach the 124 part pages.
- **Still to build:** collections (Women, Men, New Arrivals, Best Sellers and the eight categories) and the
  main menu; the 17 products once the owner imports them with DSers; rewritten product names and
  descriptions; size charts from the suppliers' measurements; shipping, returns and terms policies once the
  owner confirms them; 301 redirects from the old `/product/<slug>/` addresses.

### 5 Dec 2026 — DSers connector added but blocked by the DSers plan
- The owner installed DSers on the Aysose store and added the DSers connector (`https://ai.dsers.com/mcp`).
  Shopify connector checked first, on its own: Aysose.
- **Every DSers connector call is refused:** "MCP access requires an Advance or higher plan on DSers." Nothing
  in DSers could be read (stores, import list, plan), so nothing was pushed.
- **Advice given:** do not pay for the DSers upgrade just for this. Pushing 17 products is a one-off job the
  owner can do inside the DSers app on its free plan (Import List → Push to Shopify, as draft); everything
  after that (names, descriptions, prices, collections, menu, redirects) is done through the Shopify connector.

### 5 Dec 2026 — Owner opened the niche again; recommendation: cat containment with a council rules checker
- **Owner's brief:** the 17 activewear products were only what he had already tried; any niche or product is
  fine, the goal is a store that works.
- **Recommendation given:** drop AliExpress activewear (crowded, slow delivery, nothing of our own). Reuse the
  one thing this store has proven it can do, search pages that pull visitors, in a niche where the visitor
  must buy something: a "Does my council have a cat curfew?" checker with one page per council, leading to
  catios and cat enclosures shipped from Australian stock through Dropshipzone (found on 15 Nov: about 62% of
  cat enclosures locally stocked; competitors sell at about $300-800).
- **Checked on 5 Dec (web search, summaries only, official pages not yet read one by one):** no national
  lookup tool was found; results are individual council pages. Several Victorian councils start fining right
  now: Glen Eira from 20 Nov 2026, Mount Alexander from Nov 2026, Wyndham 24-hour rule with fines from
  Dec 2026; Boroondara approved a sunset-to-sunrise order in July 2026. Others with rules: Port Phillip,
  Surf Coast, Yarra Ranges, Wellington, Hepburn, Maribyrnong, Moorabool, Bayside, Melbourne. WA passed a law
  letting councils make cat local laws (Cockburn adopted one). NSW councils appear not to be allowed to
  impose curfews (no law found passed in 2026).
- **Risks told to the owner:** Google has already switched this young site on and off for similar template
  pages, so each council page needs real, sourced detail (hours, start date, fine, link to the council page);
  margins are unknown until Dropshipzone wholesale prices are seen; the name AYSOSE does not say "cats".
- **Rule for these pages:** every council fact comes from that council's own page, with the link and the date
  checked shown on the page. No "you will be fined" scare wording.
- **Waiting on the owner:** yes / no, and the Dropshipzone wholesale price of three catios.

### 5 Dec 2026 — Cat store: owner said go; Dropshipzone margins checked; mixed affiliate + selling
- **Owner said go on the cat-containment store** and sent Dropshipzone prices. He wants both affiliate links
  and his own sales.
- **Dropshipzone prices seen (owner's screenshots; GST treatment not confirmed):** i.Pet 181cm walk-in catio
  $337.95; YES4PETS window catio $258; YES4PETS XXL $489.99 and XXXL $735 (both "free AU shipping");
  Samland wheeled catio 83x83x171cm (V1060-DCT2502) $331.55 + shipping $31 Sydney / Melbourne metro, 35 in
  stock; Samland large walk-in 266x190x187cm (V1060-DCT2441) $901.55 + shipping $84 metro, 15 in stock.
  Supplier V1060: 97.7% fulfilment, 100% on-time dispatch.
- **No margin on YES4PETS:** Bunnings marketplace sells the XXXL at $735 and the window catio at $258, the
  same as the Dropshipzone price. Do not list these for sale.
- **Retail comparison (search summaries, 5 Dec):** similar wheeled wooden catios about $212-410 at Kmart; a
  Flyline 280x188cm walk-in at $999 at Harvey Norman. So the small Samland (landed about $363) only leaves
  about $55 at a $429 price; the large Samland (landed about $986) leaves about $190 at $1,199 and about
  $340 at its $1,352 RRP, before any ad cost. Only the large walk-in is worth selling ourselves.
- **Model agreed:** affiliate links for the cheap boxed catios, our own sales only for items the big
  retailers do not undercut (start with the large Samland walk-in). No paid ads on these margins; traffic
  comes from the council checker. AliExpress / DSers is not suitable for catios (bulky, slow, returns).
- **Built on the working branch only (not on `dev`, not live):** `sections/cat-checker.liquid` (main checker
  and council pages, chosen by the page handle `cat-curfew-<council>`), templates `page.cat-checker.json`
  and `page.council-cat.json`, and `tools/generate-council-pages.mjs`, which turns `tools/councils.json`
  into the snippets `cat-council-article`, `cat-council-meta`, `cat-council-links` and the page list
  `tools/council-pages.json`. Council data is still being verified from council websites.

### 5 Dec 2026 — Council cat-curfew checker on `dev` with 28 verified councils (NOT live)
- **Data:** `tools/councils.json`, 28 councils / jurisdictions, each read on the council's or government's own
  site on 5 Dec 2026. 13 at all times (Wyndham, Knox, Greater Bendigo, Manningham, Mornington Peninsula,
  Yarra Ranges, Surf Coast, Casey, Mount Alexander, Wellington, Indigo, Adelaide Hills, Brisbane), 9 overnight
  (Glen Eira, Monash, Whitehorse, Melbourne, Kingston, Frankston, Darebin, Banyule, Maribyrnong), 2 partial
  (ACT, Cockburn), 4 with nothing in force (Boroondara from 10 Apr 2027, Merri-bek from 1 Apr 2027,
  Campbelltown NSW, Blue Mountains).
- **Limits of the data:** 11 councils block direct download and were read through a page-reading tool, so
  their quotes are not shown on the page (`quote_checked: false`). Start dates and fines are left empty
  where the council page does not state them. Not verified and left out: Port Phillip, Bayside, Greater
  Geelong (sites blocked), Hepburn, Moorabool (not attempted). NT state note missing.
- **Corrections to earlier notes:** Boroondara has no curfew in force yet; Cockburn has no general curfew,
  only cat-prohibited reserves; Glen Eira's curfew started 20 Nov 2025 and is enforced from 20 Nov 2026.
- **Dates to re-check:** Wyndham (daytime fines "in December 2026"), Banyule (rule stated until 31 Jan
  2027), Frankston (24-hour curfew adopted, no start date), Manningham (pilot outcome), Merri-bek and
  Boroondara (April 2027 starts).
- **To add or change a council:** edit `tools/councils.json`, run `node tools/generate-council-pages.mjs`,
  commit, push; a new council also needs a page with handle `cat-curfew-<slug>` and template `council-cat`
  (the list is written to `tools/council-pages.json`).
- **Preview pages created in Shopify (published, but hidden from search engines and the sitemap with the
  `seo.hidden` metafield):** checker `cat-curfew-checker` (id 116943749204, template `cat-checker`) and
  `cat-curfew-wyndham` (id 116943781972, template `council-cat`). On the live theme they show only a title.
  At go-live: remove `seo.hidden` from both and create the other 27 council pages.
- **Verified inside Shopify on the `dev` theme at 380px:** both pages render, 28 councils listed, one main
  heading, no sideways scroll, no script errors, search description present on the council page.
  Files confirmed synced to theme 147642581076. Theme Check: still 50, all in stock files.
- **Not done yet:** the homepage on `dev` is still the activewear design; the header logo is still the
  PC-gaming one; no catio products, collection or guide page; `dev` announcement bar now reads "Cat curfew
  rules by council, checked against council websites".

### 5 Dec 2026 — Checker made the `dev` homepage; Dropshipzone search screenshots unreadable
- `templates/index.json` on `dev` now shows the cat-curfew checker (with its five questions) and a
  "Walk-in cat enclosures" product row that stays hidden until a collection with products is chosen. The
  activewear homepage is gone from `dev` (its sections `ay-hero`, `ay-shop-tiles`, `ay-trust`, `ay-story`
  remain in the theme, unused). Live site unchanged.
- The owner added the large Samland walk-in (`V1060-DCT2441`) to his Dropshipzone SKU list. It is not in
  Shopify yet (0 products in the store on 5 Dec).
- His full-page screenshots of the "cat enclosure walk in" and "cat run" searches arrived 206 pixels wide,
  too small to read any name or price. Asked for a filtered search (price from $500, in stock) instead.
- At go-live, set the checker section's "Address of the main checker page" to `/` on the `council-cat`
  template so council pages link back to the homepage.

### 5 Dec 2026 — First catio in Shopify; more Dropshipzone enclosures found
- **Dropshipzone is connected to Aysose.** The owner pushed two products; both arrived **Active** (live),
  priced at cost plus 10% with the supplier RRP as a crossed-out price:
  - Large Samland walk-in catio, product id 10505805332564, variant 48889990578260, SKU `V1060-DCT2441`,
    cost $901.55, arrived at $991.50 (below the delivered cost of about $986 metro), 15 in stock.
  - Its spare roof cover, product id 10505805267028, SKU `V1060-DCT2441COVER`, cost $46.55, arrived at
    $51.50 with "was" $69.83. Still Active and unchanged; waiting for the owner's yes to fix it.
- **Catio fixed and set to Draft:** price $1,299.00, crossed-out price removed (it never sold at the RRP),
  title "Walk-In Cat Enclosure 2.66 m x 1.9 m, Wooden Catio with Platforms and Ramps", handle
  `walk-in-cat-enclosure-wooden-catio-266cm`, vendor Samland, new description and search title /
  description. Dropshipzone's two hidden tracking images were kept at the end of the description. No
  delivery time or shipping price is stated on the listing yet.
- **Gotchas:** the Dropshipzone app publishes straight to Active with a 10% markup and the RRP as compare-at
  price; check every push. It may also overwrite prices on its next sync (owner to check the app's price
  sync setting). No Dropshipzone stock location was created; stock sits on "Shop location". Variants arrive
  with "charge tax" off.
- **Not known:** whether Dropshipzone adds GST on top of the listed price (the 10% markup is not evidence
  either way); the shipping rates customers will be charged (the catio costs $84 metro, up to $362 remote).
- **Other enclosures over $500 in stock (owner's Dropshipzone search, 5 Dec):** Samland walk-in cat cage
  `V1060-DCT2413` $521.60 (RRP $782.30); Samland large indoor / outdoor enclosure `V1060-DCT2513` $569.05
  (RRP $853.58); YES4PETS XXXXL enclosure `V278-CT547` $742 (YES4PETS sells direct on Bunnings, so check
  before listing). Comparable retail: Flyline 180x97x180cm walk-in $549 and 280x188cm $999 at Harvey Norman.
  Samland itself was not found at any retailer in a search.
- **Reading the owner's screenshots:** full-page captures arrive too small. PDFs work: extract the page
  images with `pdfimages` and crop them.

### 5 Dec 2026 — Two more Samland enclosures priced; Dropshipzone 10 Dec update; pricing rule
- **`V1060-DCT2413`** (walk-in cat cage, 181x97x181cm, sent in 2 packages, 45 in stock): $521.60 + shipping
  $46.50 Sydney / Melbourne metro ($48.50 ACT / regional NSW / VIC / Brisbane / Adelaide, $58.60 regional QLD,
  SA, Tasmania, Perth, $182 Darwin / regional WA, $212 remote). Delivered about $568 metro. Harvey Norman sells
  a Flyline 180x97x180cm walk-in at $549, almost the same size. **No margin. Do not list.**
- **`V1060-DCT2513`** (enclosure with sleeping house and asphalt roof, 198x93x172cm, 4 platforms, 30 in stock):
  $569.05 + shipping $50.55 metro ($52.55 ACT / regional NSW / VIC / Brisbane / Adelaide, $63.46 regional QLD,
  SA, Tasmania, Perth, $198.20 Darwin / regional WA, $228.20 remote). Delivered about $620 metro. At $799 that
  leaves about $160 after card fees; at $749 about $115. No like-for-like retailer listing found yet.
  **Recommended as the second product at $799**, as a draft, once the owner pushes it.
- **Dropshipzone price and shipping update effective 10 Dec 2026** (owner's zip, 15,511 lines): none of the
  Samland SKUs (`V1060-DCT2441`, its cover, `DCT2413`, `DCT2513`) nor YES4PETS `V278-CT547` are in it. Our
  costs do not change on 10 Dec. The files say nothing about GST.
- **Owner's pricing rule in the Dropshipzone app:** one rule, every price, markup 10%, ending in .50. The
  formula is markup on the product price only; shipping is not included, so 10% sells bulky items at or below
  delivered cost. Advice given: change the rule to 45% as a safety floor, set final prices by hand in Shopify,
  and keep Auto Price Sync from overwriting them.

### 5 Dec 2026 — Second enclosure listed as a draft; app re-priced everything; owner is GST-registered
- **Owner:** registered for GST; changed the Dropshipzone pricing rule to 45%; pushed `V1060-DCT2513`.
- **Gotcha confirmed:** changing the pricing rule made the app re-price existing products and put the RRP
  back as a crossed-out price (catio went from $1,299 to $1,307 with "was" $1,352.33; cover to $67 with
  "was" $69.83). Hand-set prices do not survive until the app's price sync is turned off.
- **Fixed in Shopify (all three are Draft, no crossed-out price, "charge tax" on):**
  catio `V1060-DCT2441` $1,299; roof cover `V1060-DCT2441COVER` $67; new product id 10505822502996,
  variant 48890060144724, `V1060-DCT2513` at $799, title "Cat Enclosure with Sleeping House 1.98 m x 0.93 m,
  Wooden Catio with Shingle Roof", handle `cat-enclosure-with-sleeping-house-wooden-catio-198cm`, vendor
  Samland, new description and search title / description, Dropshipzone tracking images kept.
- **GST:** store prices include tax (`taxesIncluded` true), so 1/11 of every sale is GST owed. Margin per
  order after GST and about 2% fees, metro delivery included: catio about $258 if Dropshipzone prices already
  include GST, about $169 if GST is added on top; second enclosure about $147 or about $91. The first
  Dropshipzone invoice will show which.

### 5 Dec 2026 — Collection, homepage row and policy drafts
- Owner: the Dropshipzone app has no switch to turn price sync off. Prices and removed "was" prices held on
  a re-check the same day. **Re-check prices and compare-at prices before go-live and after any rule change.**
- **Collection "Cat enclosures"**, handle `catios`, id 308841939028, published to Online Store, holds the two
  enclosures (both still Draft, so it shows empty to the public). Manual: a re-pushed product gets a new id
  and must be added again.
- `templates/index.json` on `dev`: the "Walk-in cat enclosures" row now points at `catios`. It appears once
  the products are Active.
- `drafts/policies.md`: shipping, returns, terms and contact drafts with the open questions marked. Nothing
  is in the store. Proposed and awaiting the owner: free delivery to NSW / VIC / ACT / QLD / SA / TAS, $149
  to WA / NT, no change-of-mind returns. Shopify's shipping zones go by state, not by metro / regional, so
  remote postcodes inside a free state are a known loss risk.

### 5 Dec 2026 — Shipping rates set; returns policy agreed
- **Owner agreed:** free delivery to NSW, VIC, ACT, QLD, SA, TAS; $149 to WA and NT; no change-of-mind
  returns on enclosures.
- **Shipping rates changed in the General profile (id 97804386388):** the default rates (Standard $11, free
  over a threshold, Express $15) are removed. Zone "NSW, VIC, ACT, QLD, SA, TAS": "Free delivery" $0. New zone
  "WA and NT": "Delivery to WA and NT" $149 per order. Read back and correct. **Not tested with a real cart**
  (all products are Draft); test at go-live, and check Settings -> Markets shows the same rates.
- The profile covers every product, so the roof cover would also ship free; its shipping cost is not known.
- **The connector cannot write policies** (`write_legal_policies` scope missing). The final returns policy
  text is in `drafts/policies.md` for the owner to paste into Settings -> Policies.

### 5 Dec 2026 — Returns policy in the store; all 28 council pages created (hidden)
- Owner pasted the returns policy into Settings -> Policies.
- The other 27 council pages now exist (ids 116944732244 to 116945584212), template `council-cat`, published
  but each hidden from search engines and the sitemap with `seo.hidden` = 1, like the two preview pages. On
  the live theme they show only a title until `dev` is merged. **At go-live remove `seo.hidden` from all 29
  pages** (28 councils + the checker page).
- **Go-live order proposed to the owner:** (1) council checker goes live first, without products, on his
  word; (2) products switch to Active once the delivery time, legal name / address and the GST answer are in.

### 5 Dec 2026 — LIVE: cat curfew checker is the aysose.com homepage
- **Owner said "go ahead, merge it to main".** `dev` merged into `main` (fast-forward, commit a387596).
- **Store data changed for go-live:** PC checker page (id 116122124372) republished as "Can my PC run GTA 6?"
  at `/pages/can-my-pc-run-gta-6`, template `pc-checker`, with its own search title and description;
  `seo.hidden` removed from the 28 council pages; main menu is now "Cat curfew checker" and "Contact" (the
  empty Catalog link is gone); footer menu is Search, Contact and "PC checker for GTA 6".
- `/pages/cat-curfew-checker` (id 116943749204) is the same content as the homepage, so it **stays hidden**
  from search engines on purpose. Council pages link back to `/`.
- **Verified on aysose.com at 380px in a real browser:** homepage shows the cat checker with 28 councils;
  a council page (Knox) has its search description and links back to `/`; the PC checker page and a part
  page (RTX 3050) still work; no noindex anywhere; no sideways scroll; no script errors. The product row is
  hidden because both enclosures are still Draft.
- **Still wrong on the live site, owner only:** the homepage title and description in Online Store ->
  Preferences still describe the PC checker; the header logo is still the PC-gaming "Will it run?" one.
- Homepage has two top-level headings (the stock header outputs the shop name as one). Known, left alone.

### 5 Dec 2026 — New logo made in Canva
- Owner updated the homepage title and description in Preferences.
- **Logo:** blue (#0059CF) line drawing of a cat inside a house outline, with "AYSOSE" in heavy condensed
  black capitals. Canva design id `DAHc2ZySa2A` (editable master; the logo is on page 2, page 1 is blank).
  Upload-ready files in `drafts/logo/`: `aysose-logo.png` (transparent), `aysose-logo-white.png` (for dark
  backgrounds; the PC checker pages use the inverse logo) and `aysose-favicon.png` (icon only, 512px).
  The owner uploads them in the theme editor -> Theme settings -> Logo and favicon (connector cannot).

### 5 Dec 2026 — New logo live
- The owner said he had uploaded the logo, but the live site still showed the gaming logo and no new files
  were in the store. Uploaded the three files to Shopify Files from here (staged upload, then `fileCreate`;
  this works without the owner) and pointed `config/settings_data.json` at them: `logo` = `aysose-logo.png`,
  `logo_inverse` = `aysose-logo-white.png`, `favicon` = `aysose-favicon.png`. Pushed to `dev` and `main`.

### 5 Dec 2026 — Owner's three admin changes did NOT reach Aysose
- Checked on the Aysose store after the owner reported them done: **no return and refund policy exists**
  (only the privacy policy), the **homepage title is still the PC checker one**, and no logo files had been
  uploaded. Most likely they were made in the admin of his other store, or not saved. The other store was
  not looked at. **After any "done" from the owner for an admin-only step, verify it on Aysose.**
- Still to do in the Aysose admin: returns policy (text in `drafts/policies.md`), homepage title and
  description (Online Store -> Preferences).

### 5 Dec 2026 — Owner's answers; policies now in the store (verified on Aysose)
- **Owner's answers:** legal name AYSOSE (registered business name under his ABN 88 998 902 729); public
  address Campbelltown, NSW; Dropshipzone dispatches in 1-2 days, delivery within a week (his statement, not
  checked against Dropshipzone); GST on Dropshipzone prices still unknown (the first order total will show it).
- **Verified on the Aysose store:** returns, shipping, terms and contact information policies all exist
  (updated 5 Dec 11:35-11:43 UTC). The live homepage title is now "Does My Council Have a Cat Curfew? Check by
  Council | Aysose". The store contact email is now **support@aysose.com** (was staff@aysose.com).
- **Still wrong, owner only:** (1) the shipping policy in the store still contains the internal notes
  "(Agreed, set in Shopify.)" and "5-7 days" without "business"; corrected text is in `drafts/policies.md`
  section 1. (2) The contact policy shows a United States phone number (+1 712 ...) on an Australian store.
  (3) The homepage has no meta description (Online Store -> Preferences).
- More councils: research running (see next entry when merged).

### 5 Dec 2026 — 24 more councils (52) and premium animated homepage, both on `dev`, NOT live
- **Owner's three fixes verified on Aysose:** shipping policy text corrected, contact policy updated.
  The homepage meta description was still empty when checked (Online Store -> Preferences).
- **Councils:** 24 added to `tools/councils.json` (52 in total), each read on the council's own site on
  5 Dec: Port Phillip, Hepburn, Moorabool, Nillumbik, Macedon Ranges, Whittlesea, Greater Dandenong,
  Maroondah, Yarra, Ballarat, Southern Grampians, Baw Baw, Swan Hill, Greater Shepparton, Latrobe,
  Mount Barker, Marion, Mitcham, Campbelltown (SA), Gawler, Fremantle, Sunshine Coast, Moreton Bay, Logan.
  15 were read through a page-reading tool, so no quote is shown for them.
- **Researched but left out (rule inferred or source weak):** Gold Coast, Darwin, Stirling, City of Sydney,
  Warrnambool, Kingborough. **Not verified:** Bayside, Greater Geelong (blocked), Bass Coast, Mitchell,
  Cardinia, Hume, Hobsons Bay, Brimbank, Melton, Moonee Valley, Golden Plains, Port Adelaide Enfield,
  Onkaparinga, Joondalup, Hobart, Parramatta, Stonnington. No NT state note.
- **24 Shopify pages created** (ids 116948697172 to 116949450836), template `council-cat`, published but
  hidden with `seo.hidden` = 1 because the live theme does not have their data yet.
  **At go-live: merge `dev` to `main`, then remove `seo.hidden` from these 24 pages.**
- **New homepage on `dev`** (order: hero, moving strip, checker, steps, feature panel, product row):
  - `sections/cat-hero.liquid`: main heading plus an animated drawing of a cat in an enclosure that cycles
    from day to night (sun sets, moon and stars, lit window, glowing eyes, tail, blink). Shows the real
    council count. Second button only appears when the chosen collection has products on sale.
  - `sections/cat-marquee.liquid` (moving strip), `sections/cat-steps.liquid` (three animated steps),
    `sections/cat-feature.liquid` (dark panel with a paw-print trail; button hidden while the collection
    is empty), `assets/cat-motion.js` (scroll-in effect and count-up).
  - `sections/cat-checker.liquid`: cream background, filter buttons (All / 24-hour / Overnight / Partly /
    No curfew), list shortened to 10 with a "Show all councils" button, new setting "Show the heading and
    introduction" (off on the homepage because the hero carries the main heading).
  - All animation stops for visitors whose device asks for reduced motion. All text is editable in the
    theme editor; claims used are limited to what is true today.
- **Checked on the `dev` preview in a real browser at 380px and 1280px:** no sideways scroll, no script
  errors, filters / search / show-all work, a council page (Port Phillip) renders. Theme Check: 50, all stock.
- A push of the council data to `main` was blocked by the permission system; nothing new is live.

### 5 Dec 2026 — LIVE: animated homepage and 52 councils; brand character "Dusk" built on `dev`
- **Owner said "go ahead, merge it to main".** `dev` merged to `main` (commit e9b465e): the animated
  homepage and all 52 councils are live. `seo.hidden` removed from the 24 new council pages.
- **Brand character (owner asked for one, used in the logo too):** "Dusk", a ginger cat with a pale crescent
  moon on the forehead and a blue collar with an amber tag. Drawn as vector in the theme
  (`snippets/cat-mascot.liquid`, poses `head`, `sit`, `peek`, `sleep`) so the same cat is used everywhere
  and can be animated. Name is a suggestion; the owner can rename it.
  Colours: ginger #e8964a, stripe #c9742c, cream #fde7cc, moon #fff1cf, collar #0059cf, tag #ffb238.
- **Files:** `drafts/logo/aysose-dusk-logo.png`, `-logo-white.png`, `-favicon.png`, `dusk-sit / peek / sleep /
  head.png`. All uploaded to Shopify Files and to the owner's Canva uploads (asset ids MAHc3C5P2_I sit,
  MAHc3NNMqIM peek, MAHc3IVBvcw asleep, MAHc3DSkAuY face, MAHc3EaZSEY logo).
- **On `dev` only, NOT live:**
  - New logo in theme settings (logo, inverse logo, favicon); logo height 46px desktop, 36px mobile.
  - `sections/cat-announcement.liquid` replaces the stock announcement bar: dark bar, Dusk's face, three
    lines that take turns (editable blocks).
  - `sections/cat-footer.liquid` replaces the stock footer and utilities: night-sky panel, Dusk asleep on
    the top edge, white logo, columns (main menu, new menu `popular-councils` id 238473085012 shown under
    the heading "Councils", store policies + support email), outlined wordmark, ABN line, payment icons.
  - The hero now uses Dusk (same drawing as the logo).
  - Header menu text is 1rem. The stock header file itself was not edited.
- **Checked on the `dev` preview at 380px and 1280px:** no sideways scroll, no script errors. Theme Check 50.
- The PC checker pages use the inverse logo, so they will show the white Dusk logo after the merge.

### 5 Dec 2026 — LIVE: Dusk logo, announcement bar and footer
- **Owner said "go ahead, merge it to main".** `dev` merged to `main` (commit 430b972).
- **Verified on aysose.com at 380px:** homepage, a council page (Knox) and the PC checker page load the new
  logo and favicon, the announcement bar and the new footer; no sideways scroll; no script errors.
- Next design jobs proposed: product and collection pages; a "Cat enclosures" menu link once the products
  are Active.

### 5 Dec 2026 — ON SALE: both cat enclosures are Active
- **Owner said "go ahead, make them active".** Checked first: prices $1,299 (`V1060-DCT2441`) and $799
  (`V1060-DCT2513`), no crossed-out prices, tax on, stock 15 and 30. Added a "Delivery and returns" part
  to both descriptions (free to six states, $149 WA / NT, 1-2 business days to dispatch, up to 7 business
  days after, no change-of-mind returns, ACL remedy, links to the policies). Both set to Active and
  published to Online Store and Shop. The spare roof cover stays Draft.
- Main menu now: Cat curfew checker, Cat enclosures (`/collections/catios`), Contact.
- **Seen on the live site at 380px:** product row on the homepage shows both with the right prices, the
  "Shop cat enclosures" and "See the enclosures" buttons appear, both product pages load with an add-to-cart
  button, no sideways scroll.
- **NOT tested: shipping rates in a real checkout.** The automated browser was rate-limited (HTTP 429) by
  Shopify after a few requests and the cart shipping-rate address returned no data. The delivery profile
  read back correctly ($0 for NSW/VIC/ACT/QLD/SA/TAS, $149 for WA/NT). Owner to run one checkout to the
  shipping step for a NSW and a WA address without paying.
- **Gotcha:** go easy on automated requests to the live store; a burst triggers 429 for a while.
- **My mistake, corrected:** on 5 Dec I twice reported the homepage meta description as empty. It was
  there; my check only matched a one-line meta tag and the theme prints it over several lines. It said
  "28 Australian councils"; owner asked to change it to 52.
- Not on sale yet in Facebook / Google channels (not installed). Product and collection pages are stock
  Horizon design.

### 5 Dec 2026 — Checkout shipping fixed; product, collection and contact pages redesigned (on `dev`, NOT live)
- **Owner's checkout screenshots showed the wrong rates:** "Standard FREE, 3 to 5 business days", "Express
  $15, 1 to 2 business days" and "Standard-Shipping $50.55 / $63.46" for both NSW and WA. Cause: checkout
  uses the **market's own shipping options** (Settings -> Markets -> Australia -> Shipping), not the delivery
  profile. The Australia market (id 39782416468) held three options: Standard ($11, free over $100), Express
  ($15) and a carrier-calculated one from Dropshipzone's carrier service "Standard-Shipping".
- **Market shipping options have no state condition,** so WA / NT needed its own market.
- **Fixed through the API (live):**
  - Australia market: "Standard" renamed "Free delivery", $0, shown as 3 to 9 days; "Express" and the
    Dropshipzone calculated option switched off (not deleted).
  - New market **"WA and NT"** (id 40246050900, regions Western Australia and Northern Territory) with one
    option "Delivery to WA and NT" $149 (option id 763355234388).
  - Turning market shipping off altogether leaves checkout with no rates at all; do not do that.
- **Tested with the Admin API's delivery-options query** (`draftOrderAvailableDeliveryOptions`, a reliable
  stand-in for checkout: it reproduced the owner's screenshots before the fix): Campbelltown NSW and
  Melbourne VIC -> only "Free delivery" $0; Perth WA and Darwin NT -> only "Delivery to WA and NT" $149.
  Owner to confirm once in the real checkout, and that products still show as available from a WA address.
- **New page designs, same look as the homepage (cream, night-sky banners, Dusk, Anton headings):**
  - `sections/cat-product.liquid` + `templates/product.json`: swipe gallery with thumbnails, buy card with
    Dusk peeking over it, price with "GST included", in-stock line, Add to cart, quick-pay button, four
    editable fact blocks (delivery, dispatch, measure first, consumer law), description in a card, council
    checker panel, "More cat enclosures" row, and a buy bar that follows the visitor on phones.
    Add to cart is a plain form: it goes to the cart page.
  - `sections/cat-collection.liquid` + `templates/collection.json`: banner with the collection name and
    text, three editable chips, large product cards, "Not sure it will fit?" help panel.
  - `sections/cat-contact.liquid` + `templates/page.contact.json`: banner with Dusk saying hello, message
    form (name, email, topic, order number, message) on Shopify's contact form, four editable cards.
  - Every promise on these pages is a setting or block; keep them in step with the policies.
- **Checked on the `dev` preview at 380px and 1280px:** all three load, one main heading each, no sideways
  scroll, no script errors. Theme Check 50, all stock. Contact form sending and add-to-cart not submitted.
- **Gotcha:** on desktop Horizon scrolls `.page-wrapper`, not the window; automated screenshots must scroll
  that element or everything below the first screen comes out blank.

### 5 Dec 2026 — LIVE: new product, collection and contact pages
- **Owner said "go ahead, merge it to main".** `dev` merged to `main` (commit 65681d5).
- **Verified on aysose.com at 380px:** product page, collection page and contact page load the new designs,
  one main heading each, no sideways scroll, no script errors. Contact form sending and add-to-cart were
  not submitted from here.

### 6 Dec 2026 — More products: shortlist from Dropshipzone's public catalogue (nothing added yet)
- **Owner asked for more products.** Products can only enter Shopify through his Dropshipzone app; from here
  the public catalogue can be read without login at
  `https://www.dropshipzone.com.au/api/front/end/products?limit=80&keywords=<words>` (fields: sku, title,
  stock_qty, is_direct_import, limited_au_free_shipping). **Wholesale prices are not in it.**
- **Direction recommended:** a second collection, "Indoor climbing and rest" for cats kept in at night,
  avoiding i.Pet and YES4PETS (sold by Bunnings / Kmart marketplaces at or near wholesale). Samland has no
  other cat products than the ones already checked.
- **Shortlist given to the owner to push (all Australian stock, free AU shipping unless noted):**
  CARLA HOME `V178-36385` (180cm tree, dual condos), `V178-36388` (floor-to-ceiling tree, grey),
  `V178-36382` (141cm tree with ladder), `V178-36377` (120cm tree), `V178-36585` (3-tier indoor cat cage),
  `V178-36529` (enclosed litter box with drawer); `V528-CAT-STAIRS-3-262026` (wall-mounted solid wood
  climbing rack), `V528-CAT-CLIMBING-NET-134697` (wooden climbing frame with net).
- **After he pushes:** set each to Draft at once (the app publishes Active with the RRP as a "was" price),
  check cost against retail, keep only the ones with margin, then rewrite titles / descriptions and build
  the collection.

### 6 Dec 2026 — Eight indoor products listed; SEO audit; target keywords
- **Owner pushed the 8 shortlisted products.** All arrived Active with supplier text, a "was" price, tax off
  and vendor "Aysose". Fixed on all 8: new titles, handles, descriptions (facts from the supplier text only,
  Dropshipzone tracking images kept), search titles / descriptions, vendor CARLA HOME on the six V178 items,
  "was" prices removed, tax on, template `indoor`. Prices left at the app's 45% rule.
  | SKU | Product id | Handle | Price | Cost |
  |---|---|---|---|---|
  | V178-36385 | 10507133190228 | `cat-tree-180cm-two-condos-beige` | $172 | $119 |
  | V178-36388 | 10507133124692 | `floor-to-ceiling-cat-tree-230-286cm-grey` | $113 | $78 |
  | V178-36382 | 10507133222996 | `cat-tree-141cm-ladder-hammock-condo-beige` | $172 | $119 |
  | V178-36377 | 10507133288532 | `cat-tree-120cm-condo-hammock` | $131 | $91 |
  | V178-36585 | 10507133059156 | `indoor-cat-cage-3-tier-playpen-black` | $123 | $85.46 |
  | V178-36529 | 10507133026388 | `enclosed-cat-litter-box-with-drawer-grey` | $85 | $58.95 |
  | V528-CAT-STAIRS-3-262026 | 10507133354068 | `wall-mounted-cat-climbing-shelf-solid-wood` | $68 | $47.48 |
  | V528-CAT-CLIMBING-NET-134697 | 10507133091924 | `wooden-cat-climbing-frame-with-net-and-hammock` | $65 | $45.24 (DRAFT) |
- Dropshipzone's public catalogue marks seven as free shipping; the climbing net is not ("limited free
  shipping"), so it is **Draft** until its shipping cost is known. Margin on the others after GST and fees is
  about $13 (wall shelf) to $35 (the two $172 trees), if Dropshipzone prices include GST.
- The wall shelf and climbing net are priced above the supplier's RRP ($67.90 and $63.34). The cage's size
  (111 x 111 x 75 cm for three tiers) is the supplier's figure and looks doubtful; the listing says so.
- **Collection "Cat trees and indoor furniture"**, handle `cat-trees`, id 308868939860, manual, all 8 products,
  on Online Store. Main menu: Cat curfew checker, Cat enclosures, Cat trees, Contact.
- `templates/product.indoor.json` on `dev` (NOT live): small line "For indoor cats", breadcrumb and "More"
  row use `cat-trees`, measuring note without the enclosure wording. Until it is merged the live site shows
  these products on the enclosure layout ("Outdoor cat enclosure", "More cat enclosures").
- **Open decisions:** WA / NT customers are charged $149 delivery on every order, including a $68 shelf;
  the returns policy only covers change of mind for enclosures.
- **No SEO skills are installed** (checked the skill list and the Shopify connector's skills). Audit done by
  hand on 11 live pages at 380px. Good: every page 200, one canonical each, descriptions on home / council /
  product / collection pages, Product and FAQ structured data, gallery images have alt text, pages load in
  about 1.5 s. Problems: (1) sitemap index is a stale copy (no products, only the "Home page" collection, 28
  of 52 council pages) although the product sub-file is current; re-check in a day, then resubmit;
  (2) no social sharing image on home, collection and council pages; (3) collections and council pages
  have no breadcrumb / list structured data; (4) contact and policy pages have no description; (5) two main
  headings on the homepage (known); (6) council pages mention enclosures but do not link to the collection;
  (7) the cat pages and 124 PC pages share one domain; (8) the "Home page" collection was public, now hidden
  from search with `seo.hidden`.
- **Gotcha:** `productUpdate` with `seo: {title}` alone wipes the search description. Always send both.
- **Target keywords (Google Australia suggestions; no volumes available):** "cat curfew" + state and council
  (homepage and council pages), "cat containment laws" + state, "outdoor cat enclosure" / "cat enclosures
  australia" (`catios`), "walk in cat enclosure" (the $1,299 enclosure), "floor to ceiling cat tree
  australia" (that product).
- **On-page done (live, store data):** `catios` renamed "Outdoor cat enclosures" with a new search title and
  text; search titles on `cat-trees`, the large walk-in enclosure and the floor-to-ceiling tree.
- **Proposed next, not built:** state pages ("Cat curfew in Victoria" etc.) from `tools/councils.json`; a link
  from each council page to the enclosures; breadcrumb structured data; a buying guide for enclosures.
- **Off-page plan given to the owner (white-hat, his actions):** Google Business Profile is not suitable (no
  shopfront); Bing Webmaster Tools; Pinterest and Facebook cat-owner groups with the checker; emailing council
  facts to local news / community pages when a curfew starts; asking councils and rescue groups to list the
  checker as a resource. No bought links.

### 6 Dec 2026 — SEO skills installed; indoor layout LIVE; state guides built on `dev` (NOT live)
- **Setup script:** the environment "Aysose Shopify" already has a setup script that installs two SEO skill
  packs (claude-seo v2.7.1 and geo-seo-claude at a pinned commit) and Chrome DevTools MCP. It had not run
  because this container was built before the script was added; it runs only when a container is built
  fresh. Both installers were run by hand in this session and the `seo-*` and `geo-*` skills loaded. A new
  session gets them automatically. The full skill audit (`seo-audit`) has not been run yet.
- **Owner said "go ahead, merge it to main":** `templates/product.indoor.json` is live (commit 1fc0a17).
- **State guides on `dev`:** five pages from the same council data, template `council-cat`:
  `cat-curfew-victoria` (id 116969341012, 37 councils), `cat-curfew-new-south-wales` (116969373780, 2),
  `cat-curfew-queensland` (116969406548, 4), `cat-curfew-south-australia` (116969439316, 6),
  `cat-curfew-western-australia` (116969472084, 2). Each has the state law note with its source, every checked
  council with rule / hours / start date linking to its page, dates to watch, and links to the two
  collections. ACT has no guide (its one page covers the territory). Pages are published but hidden with
  `seo.hidden` = 1 and show only a title on the live theme.
  **At go-live: merge `dev` to `main`, then remove `seo.hidden` from the five pages.**
- Also in this build: every council page links to the enclosures collection and to its state guide; the
  checker shows a "Cat curfew rules by state" row (section setting "Heading above the state guide links").
- State guides are written by `tools/generate-council-pages.mjs` (`STATE_HUBS` near the top); the snippet
  `cat-state-links` is generated too.
- **Checked on the `dev` preview at 380px:** Victoria, Western Australia, a council page (Knox) and the
  homepage load, one main heading, descriptions present, no sideways scroll, no script errors.
- NSW and WA guides are thin (2 councils each); more verified councils there would strengthen them.

### 6 Dec 2026 — State guides LIVE; full SEO audit (score 65 / 100)
- **Owner said "go ahead, merge it to main and run the full audit".** `dev` merged to `main` (commit d9eb60b):
  five state guides, council-page links to the enclosures and state guides, "by state" row on the checker.
  `seo.hidden` removed from the five state pages. Main theme sync confirmed (`snippets/cat-state-links.liquid`).
- **Audit:** 91 live pages crawled, nine specialist checks with the installed SEO skills. Report in
  `drafts/seo-audit/REPORT.md`, detail in `drafts/seo-audit/findings/`, ready-made markup and a title /
  description sheet in `drafts/seo-audit/fixes/` (review before use; some rows are marked TO CONFIRM).
  Scores: technical 68, content 66, on-page 64, structured data 62, speed 52 (lab), AI search 66, images 72.
  No Search Console, volume or backlink data was available; backlink and agent-readiness checks not run.
- **Main findings:** (1) sitemap index still stale: no products, no collections, 28 of 52 councils, no state
  guides; (2) council pages are about 7-15% unique text each (measured on 3), the rest is shared lists;
  (3) no About / method page; (4) the PC pages are 80% of the sitemap and, since the new footer of 5 Dec,
  **nothing links to them** (`cat-footer` prints only `main-menu` and `popular-councils`, not the `footer`
  menu); (5) titles say "fines" where the council states none, and all 52 descriptions share one closing
  sentence; (6) product markup has no delivery / returns details, no breadcrumb or list markup anywhere;
  (7) the AdSense code loads about 300 KB on every page with no ads placed; (8) product main image slow on
  phones (4.85 s in the lab; gallery images only 380px wide, five loaded at once); (9) on phones no product
  shows on the first screen of the collection page and the price / Add to cart sit below the first screen.
- **Bug found and fixed on `dev` (NOT live):** the first announcement-bar line linked to the hidden page
  `/pages/cat-curfew-checker`; the link is removed.
- **Keyword verdict:** keep "cat curfew" + state and "cat containment laws" + state (nobody else lists council
  rules across states). Drop "walk in cat enclosure" and "floor to ceiling cat tree australia" as main targets:
  search summaries show Bunnings / Harvey Norman far cheaper (walk-in $285.90 and $999 against our $1,299;
  what looks like the same floor-to-ceiling tree at $84.95 against our $113). Not yet read on the retailers'
  own pages. Next pages proposed: containment laws by state, fines, catio cost, WA refresh, curfew vs
  24-hour containment.
- **Facts to re-check on official pages:** WA Cat Amendment Bill reported passed 26 Nov 2026; Wyndham daytime
  fines (December 2026); Maribyrnong reported 7pm-7am from 1 July 2026.
- **Gotchas:** the SEO scripts refuse the session proxy unless `CLAUDE_SEO_TRUSTED_PROXIES=127.0.0.1:<port>`
  is set (port from `$HTTPS_PROXY`). Shopify's robots.txt and llms.txt contain text addressed to AI agents
  (install a skill); it is platform boilerplate and is ignored. Products carry barcodes from Dropshipzone;
  check them before any Merchant Center upload.

### 6 Dec 2026 — Audit fixes, first batch (link fix LIVE; council-page rewrite on `dev`, NOT live)
- **Owner said "go ahead, merge it to main and start the fixes".** The announcement-bar link fix is on `main`
  (commit 3f1adde).
- **On `dev` only:**
  - Council and state pages no longer repeat the full 52-council list (the finder only shows on the main
    checker). Knox went from about 810 words to about 430, so the council's own facts are a much larger share.
  - Each council page gains a breadcrumb (Cat curfew checker > State > Council), the same trail as
    BreadcrumbList structured data, and "Other <State> councils with the same rule" (up to six links).
    State guides gain the breadcrumb too.
  - Search descriptions are written per council from what its page really has (no shared closing sentence;
    "the fine" is only mentioned when the council states one). Most are under 160 characters.
  - `tools/councils.json` accepts optional `summary`, `hours_short` and `since_short` per council. Used for
    Wyndham so its answer says daytime fines start in December 2026 and the state guide line reads cleanly.
  - Product gallery: first photo loads with priority, the rest load lazily.
  - `tools/council-pages.json` now holds honest page titles ("... hours, rules and fines" only where a fine
    is stated). **The 45 changed titles are store data and have NOT been applied yet** (owner's yes needed).
- Checked on the `dev` preview at 380px: Knox, Victoria, ACT, homepage, the walk-in enclosure. One main
  heading each, valid breadcrumb data, no sideways scroll, no script errors. Theme Check 50.
- **AdSense code left in place on purpose:** the review requested on 26 Nov is still pending and needs the
  code on the site. Remove it only if the owner gives up on AdSense or once ads are placed deliberately.
- **Gotcha:** Theme Check flags a bare `/` link in generated snippets; use `{{ routes.root_url }}`.

### 6 Dec 2026 — LIVE: council-page rewrite and honest page titles
- **Owner said "sure go ahead".** `dev` merged to `main` (commit ee98b5f). 45 council page titles changed in
  the store: 40 to "... hours and rules", 3 to "Does <council> have a cat curfew? Council rules checked"
  (Blue Mountains, Campbelltown NSW, Gawler), 2 to "... start date and rules" (Boroondara, Merri-bek). The 7
  councils that state a fine keep "hours, rules and fines".
- **Verified on aysose.com at 380px:** Knox (new title, description, breadcrumb, six related councils, no
  full list), Victoria guide (37 councils, clean Wyndham line), homepage (finder with 52 councils), walk-in
  enclosure (first photo priority, rest lazy). No sideways scroll, no script errors.

### 6 Dec 2026 — Audit fixes, second batch (on `dev`, NOT live)
- **Collection page on phones:** smaller banner, the Dusk drawing hidden under 750px; the first product
  now starts at about 560px down the screen (was about 820). Product cards link straight to
  `/products/<handle>` instead of the `/collections/<x>/products/<handle>` variant.
- **Product page on phones:** photo area is 5:4 instead of square and thumbnails are smaller; the product
  name moved up from about 780px to about 600px. Price and Add to cart are still just below the first
  screen (the buy bar that follows the visitor covers this once they scroll).
- **About page:** new section `sections/cat-page.liquid` and template `page.cat-info` (plain text page in the
  store's look; the text is the page's own content, editable in Shopify admin). Page "About Aysose and how
  we check council cat rules", handle `about`, id 116970094676, published but hidden with `seo.hidden` = 1
  and not linked from any menu yet. No person is named on it. **At go-live: merge, remove `seo.hidden`,
  add "About" to the main menu.** The text promises that dated council facts are re-checked around their
  dates; keep doing that (see the list in Open items).
- Checked on the `dev` preview at 380px: no sideways scroll, no script errors. Theme Check 50.
- **Gotcha:** Theme Check warns (ValidScopedCSSClass) when a section uses CSS classes defined in another
  section's stylesheet; give each section its own styles.

### 6 Dec 2026 — LIVE: phone layout, About page
- **Owner said "go ahead, merge it, but do not add my name".** `dev` merged to `main` (commit c8fcd22).
  `seo.hidden` removed from the About page (id 116970094676); "About" added to the main menu (now: Cat curfew
  checker, Cat enclosures, Cat trees, About, Contact). **No person's name goes on the About page.**

### 6 Dec 2026 — Audit fixes, third batch (on `dev`, NOT live)
- **Product details for search engines:** `sections/cat-product.liquid` now writes its own Product data
  (was Shopify's automatic block) with delivery cost by state, dispatch and transit days, and, on the
  enclosure layout only, "change-of-mind returns not accepted". The values are section settings under
  "Search engine details"; **keep them in step with the shipping and returns policies**. The indoor layout
  says nothing about returns until the owner decides that policy. Checked on the preview: valid data on an
  enclosure and a cat tree.
- **New page "Cat containment laws in Australia, state by state"**, handle `cat-containment-laws-australia`,
  id 116970618964, template `council-cat`, published but hidden with `seo.hidden` = 1. Written by the
  generator from the `states` notes in `tools/councils.json` (seven states and territories; the Northern
  Territory is named as not yet covered because no territory-wide official source was found). Linked from
  the "rules by state" row as "All states: the law". **At go-live: merge, then remove `seo.hidden`.**
- **Facts re-checked on official pages (6 Dec):**
  - WA: the Cat Amendment (Local Laws) Act 2026 (No. 28 of 2026) got Royal Assent on 30 Nov 2026 and
    commenced 1 Dec 2026 (parliament.wa.gov.au progress page, legislation.wa.gov.au commencement table,
    WA Government statement of 26 Nov). Councils must still consult and make their own local law. The WA
    note in `councils.json` is updated. Fremantle's page had said it would wait for this Act: re-check it.
  - Maribyrnong: 7pm to 7am, start date 1 July 2026 (council news item of 29 May 2026). Added.
  - Wyndham: page unchanged, still "not enforcing the new curfew until December 2026", no exact date.
  - Tasmania: no statewide containment (already in the data). NT: only council by-laws found (Darwin
    by-laws 47, 48, 52; Alice Springs), no territory-wide source, so nothing is stated for the NT.
- **Gotcha: Shopify theme files are limited to 256 KB.** `snippets/cat-council-article.liquid` hit the limit,
  so state guides and the national page moved to `snippets/cat-guide-article.liquid`. The council file is
  now about 224 KB with 52 councils: **before adding many more councils, split it** (for example by state).
  Theme Check reports this as an error (MaxFileSize); Shopify would silently reject the file.

### 6 Dec 2026 — LIVE: product search details, national laws page, WA and Maribyrnong updates
- **Owner said "go ahead, merge it to main".** `dev` merged to `main` (commit bd22081). Sync to the live theme
  confirmed (`snippets/cat-guide-article.liquid` present) before `seo.hidden` was removed from the laws page
  (id 116970618964).
- **Verified on aysose.com at 380px:** laws page, WA guide (new Act), Maribyrnong (start date), Knox and
  the homepage load with no sideways scroll or script errors; the "rules by state" row shows "All states:
  the law"; product data on an enclosure and a cat tree is valid with delivery details.
- **Gotcha:** the GitHub sync took about a minute; a theme file read straight after the push showed the old
  files. Read the files back before changing store data that depends on them.

### 6 Dec 2026 — Audit fixes, fourth batch (on `dev`, NOT live)
- **Sharing image:** `assets/aysose-share.png` (1200 x 630, Dusk and "Does your council have a cat curfew?").
  `snippets/meta-tags.liquid` uses it when a page has no image of its own (homepage, council pages,
  collections, policies). Product pages keep their own photo; the PC pages are left out.
- **Descriptions:** policy pages and `/collections/all` now get a search description from
  `meta-tags.liquid`; the contact page (id 115927842900) has one set in the store.
- **Collection pages:** breadcrumb and product list structured data in `sections/cat-collection.liquid`.
- **Fines page:** "Cat curfew fines in Australia: what councils state", handle `cat-curfew-fines-australia`,
  id 116971602004, template `council-cat`, written by the generator (`finesArticle()`) from the seven
  councils whose own page states a fine. Linked from the national laws page. Hidden with `seo.hidden` = 1.
- **Catio cost guide:** "How much does a catio cost in Australia?", handle `catio-cost-australia`,
  id 116971634772, new template `page.cat-guide.json` (same section as About, eyebrow "Buying guide").
  The text is the page's own content (copy in `drafts/guides/catio-cost.html`). Hidden with `seo.hidden` = 1,
  not in any menu. **Only prices read on the seller's own page on 6 Dec are printed:** Catnets (netted
  enclosures $260-1,120, tunnel $189, netting), Rabs Direct (wooden 180cm $649), Oscillot (fence rollers),
  and our own two enclosures. Harvey Norman, Bunnings, Kmart, Amazon and Somerzby blocked reading, so their
  prices are left out and the page says so. **The prices will go stale: re-read the three sources monthly,
  and change the page if our own prices or delivery terms change.**
- Checked on the `dev` preview at 380px: homepage, fines page, laws page, collection, a council page, a
  policy page and the cost guide. One main heading each (two on the homepage, known), valid structured
  data, sharing image present, no sideways scroll. Theme Check 50.
- **At go-live: merge `dev` to `main`, confirm the sync, then remove `seo.hidden` from the fines page and
  the cost guide** and link the cost guide from the enclosures collection or the menu.

### 6 Dec 2026 — LIVE: fourth batch (sharing image, fines page, catio cost guide)
- **Owner said "go ahead, merge it to main".** `dev` merged to `main` (commit 3ee8230); sync to the live
  theme confirmed before `seo.hidden` was removed from the fines page (id 116971602004) and the cost guide
  (id 116971634772).
- The enclosures collection page's help panel has a third link, "How much does a catio cost?" (new section
  settings "Third link text / Third link / Show the third link only on this collection", set to `catios`).

### 6 Dec 2026 — 31 more councils (83) and council file split, on `dev`, NOT live
- **Owner said "go ahead, start on the councils".**
- **File split:** the generator now writes the council text in parts, `snippets/cat-council-article-<state>-<n>.liquid`
  (at most 12 councils each, largest about 54 KB); `cat-council-article.liquid` only picks the part. The
  256 KB limit is no longer a constraint. Checked: 8 council pages render the same on the preview as live.
- **31 councils added (83 in total), each read on the council's or government's own site on 6 Dec:**
  VIC Cardinia, Mitchell, Melton, Brimbank, Hobsons Bay, Stonnington, Golden Plains; QLD Gold Coast, Ipswich,
  Cairns, Toowoomba; NSW City of Sydney, Parramatta, Blacktown, Newcastle; SA Tea Tree Gully, Holdfast Bay,
  Salisbury, Onkaparinga; TAS Kingborough, Hobart; NT Darwin, Alice Springs; WA Stirling, Wanneroo, Canning,
  Melville, Rockingham, Mandurah, Bayswater, Kwinana. By rule: 7 at all times, 2 overnight, 12 area rules
  only (all 8 WA councils: cat prohibited areas, no curfew), 10 none.
- **Researched and left out (source too weak):** Bass Coast (page lists "keep your cat contained" without
  saying it is a rule), Warrnambool (rule only in an old plan PDF), Hume (draft plan only), Redland (no
  "at all times", no hours), Playford (by-law has no confinement clause but no page says "no curfew").
  **Sites refused to open:** Greater Geelong, Bayside, Townsville, Central Coast, Wollongong, Northern
  Beaches, Port Adelaide Enfield, Charles Sturt, City of Adelaide. **Nothing clear on the site:** Moonee
  Valley, Launceston, Joondalup, Swan.
- **Re-checks (6 Dec):** Manningham's 24-hour order is permanent (council newsletter, Dec 2025); Boroondara
  now states sunset to sunrise from 10 April 2027; Frankston's 24-hour order still needs a council
  resolution, no date; Wyndham, Fremantle, Banyule and Merri-bek unchanged.
- **New optional fields in `tools/councils.json`:** `upcoming_adopted: true` (only Boroondara and Merri-bek:
  a curfew adopted with a start date; without it a council with rule "none" reads "No curfew" even if it
  is considering one) and `answer` (replaces the big answer line; used for Gold Coast and Alice Springs,
  whose pages do not say "at all times").
- **Things to watch:** Holdfast Bay's Cats By-law expires 1 January 2027 (re-check in January); Onkaparinga
  is deciding on a Cats By-law; Canning surveyed residents on a curfew; Brimbank plans containment from
  1 January 2028; Tea Tree Gully's start date and fine were not confirmed on the council's own page.
- **31 Shopify pages created** (ids 116983955540 to 116984938580), template `council-cat`, published but
  hidden with `seo.hidden` = 1. Titles: "Does X have a cat curfew? Council rules checked" for councils with
  no curfew or area rules only. Tasmania and the NT have no state guide page (2 councils each).
- Announcement bar on `dev` says 83 councils. The national laws page now links Darwin and Alice Springs.
- Checked on the `dev` preview at 380px (11 pages + homepage): no sideways scroll, no script errors, valid
  structured data, 83 councils in the finder. Theme Check 50.
- **At go-live: merge `dev` to `main`, confirm the sync, remove `seo.hidden` from the 31 pages, and the owner
  changes "52" to "83" in the homepage description (Online Store -> Preferences).**

### 6 Dec 2026 — LIVE: 83 councils
- **Owner said "go ahead, merge it to main".** Store check first, alone: Aysose. `dev` merged to `main`
  (fast-forward, commit 15be6a3); sync to the live theme confirmed (`snippets/cat-council-article-wa-1.liquid`
  and `-nt-1` present) before `seo.hidden` was removed from the 31 new council pages (ids 116983955540 to
  116984938580).
- **Verified on aysose.com at 380px:** homepage (finder lists 83 councils), Stirling, Gold Coast, Darwin and
  Knox: right answer lines, descriptions present, no noindex, no sideways scroll, no script errors.
- **Owner only:** the homepage description still says "52 Australian councils" (Online Store -> Preferences).

### 13 Dec 2026 — Social profile kit, group posts, SEO programme (nothing new is live)
- **Social profiles:** the owner's six profiles (all still gym-wear content) could not be read from here.
  Made a profile picture, four cover images, bio text and per-platform steps in `drafts/social/`, and three
  Facebook group posts (Wyndham, Glen Eira, Mount Alexander) in `drafts/social/group-posts.md`.
- **Search Console "noindex" on `/pages/cat-curfew-checker` is intended** (same content as the homepage).
- **Owner's brief:** act as the store's SEO lead: research, keywords, content, off-page plan (he will build
  software to run off-page work).
- **Research (`drafts/seo-strategy/01-research.md`):** Google's November 2026 core update finished rolling
  out on 24 Nov at about 14:03 UTC; our first traffic collapse began about 15:00 UTC the same day. That is
  a better explanation of the on / off pattern than the Amazon buttons. A December core update is
  pre-announced, so more swings are likely. Google's spam policy names "automated programs or services to
  create links" as link spam. FAQ rich results were retired on 7 May 2026. llms.txt is not used by Google.
- **Keywords (`02-keywords.md`, `keywords-raw.csv`):** 3,851 phrases from Google Australia suggestions (no
  volumes; needs the owner's Keyword Planner). Own: "cat curfew" / "cat containment laws" + state, city and
  council. Guides: what a curfew is, keeping a cat on the property, catio approval, neighbour's cat, is
  containment cruel, transition plan. Product terms are support only (big retailers undercut us).
  Councils people search that we lack: Greater Geelong, Hume, Bayside, Moonee Valley (sites blocked).
- **Content written, not in the store:** six guides in `drafts/guides/` (list, handles, titles and
  descriptions in `drafts/guides/PAGES.md`), each sourced from RSPCA Australia, the Cat Protection Society,
  Victoria Legal Aid, the Acts and regulations, and council pages. Source links were read by research
  agents; open each once before publishing.
- **Melbourne city guide:** the generator now writes `cat-curfew-greater-melbourne` (28 of 31 councils).
  **On the working branch only, not on `dev`:** the "Melbourne" link in the state row would lead nowhere
  until the Shopify page exists. Theme Check 50. Other city guides not built (they would copy the state guides).
- **Off-page (`04-offpage-software-spec.md`, `05-outreach-templates.md`):** the software may find prospects,
  watch councils for rule changes, draft emails and posts, and track mentions and links; a person approves
  and sends. It must never auto-post links, comments or directory entries.
- **Product concern found while writing:** Victoria's guideline for a permanent enclosure is 2 square
  metres per cat and 2 m high; the $799 enclosure (1.98 x 0.93 x 1.72 m) is under both and the $1,299
  walk-in (1.87 m high) is under the height and over NSW's 1.8 m no-approval height. RSPCA Australia does
  not recommend enclosures that stand apart from the house. The guides say this plainly; the product pages
  do not yet.
- **Connector:** on 13 Dec the store check returned SeenSheen. Nothing else was read or changed. No pages
  were created on Aysose.
- **When the connector is back on Aysose:** create the Melbourne page and the six guides hidden, push the
  working branch to `dev`, preview at 380px, then release one or two at a time on the owner's word.
- To re-check: Wyndham (search summaries say the grace period ended 1 Dec 2026), Alpine Shire (reported
  24-hour curfew).

### 13 Dec 2026 — PC traffic back; owner asked about converting to a gaming store
- **Owner's Search Console screen (last 24 hours):** 273 clicks, about 15,000 impressions, click rate 1.8%,
  average position 6.1. Top queries are all "<graphics card> gta 6". No cat query in the top ten by clicks.
- **Advice given:** do not convert to a gaming store (visitors are worldwide, checking a part they already
  own; brand-name gaming gear is undercut by big retailers; this traffic has switched off twice). Treat the
  PC pages as an audience site earning from ads and the email list, keep the cat store beside it, and judge
  the cat pages on impressions by 10 January 2027. Proposed: put the PC checker link back in the footer.
  Waiting for the owner's word.

### 13 Dec 2026 — AdSense refused; footer link to the PC checker (on `dev`, NOT live)
- **AdSense:** refused for "Low-value content" (owner's screenshot). Site ownership is verified. Advice
  given: do not press "Request review" yet; re-apply after the guides are live and traffic has held for a
  few weeks. The AdSense code still loads on every page.
- **Footer:** `sections/cat-footer.liquid` has two new settings, "Extra link text" and "Extra link" (a small
  link in the bottom line, shown only when both are filled). Set to "Can my PC run GTA 6?" ->
  `/pages/can-my-pc-run-gta-6`. This reverses the 6 Dec decision to leave the PC pages unlinked.
  Checked on the `dev` preview at 380px: link present, no sideways scroll, no script errors. Theme Check 50.
- `dev` is at dff0cf3. The working branch also holds the Melbourne guide build, which is still not on `dev`.

### 13 Dec 2026 — LIVE: footer link to the PC checker
- **Owner said "go ahead, merge it to main".** `dev` merged to `main` (fast-forward, commit dff0cf3).
- **Verified on aysose.com at 380px:** the footer shows "Can my PC run GTA 6?" linking to
  `/pages/can-my-pc-run-gta-6`, which loads; no sideways scroll, no script errors.

### 13 Dec 2026 — Six guides and the Melbourne page created (hidden); Melbourne build on `dev`, NOT live
- **Owner said "connector is switched to Aysose, go ahead and create the guide pages".** Store check first,
  alone: Aysose.
- **Seven pages created, all published but hidden with `seo.hidden` = 1, none in a menu:**
  | Handle | Page id | Template |
  |---|---|---|
  | `cat-curfew-greater-melbourne` | 117295874132 | `council-cat` |
  | `what-is-a-cat-curfew` | 117296005204 | `cat-guide` |
  | `keep-cat-on-property-australia` | 117296037972 | `cat-guide` |
  | `catio-council-approval-australia` | 117296070740 | `cat-guide` |
  | `neighbours-cat-in-yard-australia` | 117296103508 | `cat-guide` |
  | `are-cat-enclosures-cruel` | 117296136276 | `cat-guide` |
  | `outdoor-cat-to-curfew-plan` | 117296169044 | `cat-guide` |
  The six guides have a search description. Their text is page content (copies in `drafts/guides/`).
- **Source links checked (35):** 27 open; 7 refuse automated requests (AVA policy, Ballina PDF, Baw Baw PDF,
  Coffs Harbour, Lismore, Moreton Bay, Uralla PDF), not confirmed in a normal browser; 1 was dead (an RSPCA
  NSW PDF) and was removed from the neighbour guide, with an unsourced line about handling a trapped cat.
- **`dev` (commit 615304c) now holds:** the Melbourne city guide build, a "Melbourne" link in the state row,
  styles for state lists and numbered steps in `sections/cat-page.liquid`, and the `cat-guide` label changed
  from "Buying guide" to "Guide". `main` is unchanged (dff0cf3).
- **On the live theme today:** the six guides already render (the `cat-guide` template is live) but without
  the list styles; the Melbourne page shows only a title. All seven are hidden from search either way.
- **Checked on the `dev` preview at 380px:** all seven return 200, one main heading, noindex present,
  descriptions present, no sideways scroll, no script errors. Theme Check 50.
- **Gotcha:** several large page-create calls sent at once crashed the session worker and none ran. Send one
  page per call, then read the page list back.
- **To release: merge `dev` to `main`, confirm the sync, then remove `seo.hidden` one or two pages at a time,
  a few days apart** (suggested order: what-is-a-cat-curfew + Melbourne, then keep-cat-on-property,
  catio approval, neighbour's cat, are-enclosures-cruel, outdoor-to-curfew plan). Add links to the guides
  from the homepage or footer when they are public; nothing links to them yet.

### 13 Dec 2026 — LIVE: Melbourne guide and "What is a cat curfew?"; five guides still hidden
- **Owner said "go ahead, merge it to main".** Store check first, alone: Aysose. `dev` merged to `main`
  (fast-forward, commit 615304c); sync to the live theme confirmed (the Melbourne page showed its full text)
  before `seo.hidden` was removed from `cat-curfew-greater-melbourne` (id 117295874132) and
  `what-is-a-cat-curfew` (id 117296005204).
- **Verified on aysose.com at 380px:** both pages return 200 with no noindex, one main heading, description
  present; the homepage state row links to Melbourne; a still-hidden guide keeps its noindex; no sideways
  scroll; no script errors.
- **Still hidden (release one every 3-4 days, on the owner's word):** `keep-cat-on-property-australia`,
  `catio-council-approval-australia`, `neighbours-cat-in-yard-australia`, `are-cat-enclosures-cruel`,
  `outdoor-cat-to-curfew-plan`.
- **Nothing links to "What is a cat curfew?" yet** (it is only in the sitemap). Proposed: a "Guides" row on
  the homepage. Not built.

### 13 Dec 2026 — Guides row on the homepage (on `dev`, NOT live)
- **Owner said "go ahead, build the Guides row".** New section `sections/cat-guides.liquid`, placed on the
  homepage after the three steps. Each guide is a block (page, small label, title, one line).
- **A guide only shows when its page is not hidden from search engines** (`seo.hidden`), so all eight guides
  are already set up in `templates/index.json` and each appears by itself when its page is made public.
  The whole row hides if none show. Today it shows three: what is a cat curfew, Melbourne, catio cost.
- Checked on the `dev` preview at 380px and 1280px: three cards, no sideways scroll, no script errors.
  Theme Check 50. `dev` is ahead of `main` by this one change.

### 13 Dec 2026 — LIVE: Guides row on the homepage
- **Owner said "go ahead, merge it to main".** `dev` merged to `main` (fast-forward, commit a21f4f2).
- **Verified on aysose.com at 380px and 1280px:** the row shows three cards (what is a cat curfew,
  Melbourne, catio cost) with the right links; no sideways scroll; no script errors.
- Owner requested indexing in Search Console for `what-is-a-cat-curfew` and `cat-curfew-greater-melbourne`
  (13 Dec, his report).
- Owner added aysose.com to Bing Webmaster Tools (14 Dec, his report; sitemap submission there not confirmed).
- Next: unhide `keep-cat-on-property-australia` around 16-17 Dec on the owner's word; its card then
  appears by itself.

### 14 Dec 2026 — Bing Webmaster Tools set up (owner's screenshots)
- Owner submitted the sitemap and three addresses in Bing. Homepage: "Indexed successfully" (crawled 14 Dec).
  `what-is-a-cat-curfew` and `cat-curfew-greater-melbourne`: "Discovered but not crawled" (found 14 Dec,
  indexing requested). That is the normal state for a page Bing learned about the same day.
- **Bing's three homepage findings, checked on the live page:**
  - Description too long: it is 179 characters (it already says 83 councils). A 150-character version was
    given to the owner for Online Store -> Preferences.
  - Two main headings: `sections/header.liquid` line 402 prints the shop name as a hidden `h1` (stock code).
  - Four images without alt text: the first photo of four cat-tree products (`V178-36377`, `-36382`,
    `-36385`, `-36585`) has empty alt text in the store. Product data, not theme code.
- Proposed, waiting for the owner's word: fix the hidden heading on `dev` and add alt text to the product
  photos that have none.

### 14 Dec 2026 — Bing findings fixed: description, product photo alt text (live); heading fix on `dev`, NOT live
- **Owner's description change verified on aysose.com:** 150 characters, says 83 councils.
- **Alt text (store data, live):** all 100 product photos on the 11 products had empty alt text (Dropshipzone
  sends none). Each now has one: first photo = the product described in plain words, the rest
  "<product>, photo N". Read back: none empty. The homepage on the preview shows 0 images without alt text.
  **Gotcha: a product pushed again from Dropshipzone gets new photos with empty alt text; add it again.**
- **Second main heading:** the hidden `h1` with the shop name removed from `sections/header.liquid` (stock
  file, the only edit to it). On the `dev` preview at 380px the homepage has one main heading, no sideways
  scroll, no script errors. Theme Check 50. `dev` is ahead of `main` by this change; waiting for the owner's word.

### 14 Dec 2026 — LIVE: one main heading on the homepage
- **Owner said "go ahead, merge it to main".** `dev` merged to `main` (fast-forward, commit 4af6a7c).
- **Verified on aysose.com at 380px:** the homepage has one main heading, no images without alt text, no
  sideways scroll, no script errors. All three of Bing's homepage findings are now fixed.

### 23 Dec 2026 — Owner's decision: Aysose becomes a gaming dropshipping store; product research
- **Owner:** dropshipping is working on another of his stores, so Aysose switches to a gaming dropship store
  with one hero product. Keep the PC checker and the part pages; build a new homepage for the product with
  the checker inside it. Cat content is to be **hidden, not deleted**, and only after he approves an exact
  list. Market: worldwide. Supplier: whichever fits the product. No sample; videos made with Higgsfield (AI),
  budget goes to ads. Told him: no AI "customer" testimonials (fake reviews), AI video must not change how
  the product looks, and one sample unit is still recommended. His call on the sample is not yet final.
- **Design skills installed** (Emil Kowalski, Impeccable without its hooks, Taste skill) and added to the
  "Aysose Shopify" environment setup script at pinned commits.
- **Research (three agents, 23 Dec; most figures are third-party estimates):**
  - Only product with current sales evidence: an XXL RGB desk mat with wireless phone charging and phone
    stand. Hubfluence (TikTok Shop US, 3 Nov - 2 Dec 2026): 8,777 units, about US$350K, US$41 a unit, 71% of
    sales from short videos. JB Hi-Fi reportedly lists a Havit version at A$49 (search summary).
  - Runners-up: "creamy" 75% keyboards (brand-compared, returns), clip-on back paddles for the PS5
    controller (July data only). Air dusters sell most but carry lithium batteries and one brand owns them.
  - Do not sell: game-branded items, consoles with preloaded games, cheating adapters, loose lithium items.
  - Australian house-brand gaming furniture (Artiss via Dropshipzone) is on Bunnings / Kmart / Myer / JB Hi-Fi
    at the same prices: no margin. Dropshipzone's catalogue was closed overnight, so no stock data was read.
  - Ad cost per purchase (third-party, unverified): Meta electronics about US$52, TikTok about US$31. One
    study of 2,443 Meta ads: AI-generated video reached the top tier 3% of the time, real footage 13-14%.
  - No proven one-product gaming dropship store was found (ad library and Reddit unreachable).
- **DSers connector now works** (it was blocked on 5 Dec). One 1688 listing for an RGB wireless-charging desk
  pad showed US$3.52-13.20; AliExpress searches for the same words returned nothing. Costs not yet confirmed.
- **Open before anything is built:** owner's yes on the product; a supplier listing with cost, shipping time
  and warehouse; radio / electrical compliance marks for the wireless charger (FCC in the US, RCM in
  Australia); the exact list of cat content to hide.

### 24 Dec 2026 — Desk mat approved by the owner; supplier costs show no margin on plain dropship
- **Owner said "go ahead with the desk mat".** Nothing built yet; costs checked first.
- **Supplier costs read through the DSers connector (supplier catalogue search only):**
  - 1688 listing "Rgb Luminous Wireless Charging Mouse Pad ... 15W": 80 x 30 cm with charging US$10.94 +
    shipping US$23.71 to the US = about US$34.65; 90 x 40 cm US$13.00 + US$18.73 = about US$31.73. Shipped
    from China as "special goods", 8-15 days, tracked. **No shipping quote to Australia at all.**
  - AliExpress 3-in-1 version (charges phone, watch and earbuds, 80 x 30 cm, 202 orders, rated 4.6):
    US$40.49 + US$1.99 = about US$42.48, 8-15 days to the US, 7-15 to Australia, tracked. A plain XXL
    wireless-charging RGB mat: US$46.66 + US$1.99.
  - No listing shipping from a US warehouse was found.
- **Reading:** the same product sells at about US$41 on TikTok Shop and reportedly A$49 at JB Hi-Fi, so a
  single unit dropshipped this way costs about as much as the market price. It only works with a US-warehouse
  source at about US$20 landed or less (CJ Dropshipping not readable from here), or as the 3-in-1 version
  priced about US$79+, which then has to beat US$41 alternatives. Told the owner; waiting on a CJ price.
- **Gotchas:** (1) the DSers connector is logged into the DSers account whose only connected store is the
  owner's other store (Selfora). Only supplier search was used; nothing store-scoped was read or changed.
  **Aysose must be added to DSers (or its own DSers account connected) before anything is imported.**
  (2) The Shopify connector was on Selfora on 24 Dec (store check run alone; nothing else read or changed).
- **Cat content to hide, from this log (not re-read from the store):** 11 products, 2 collections
  (`catios`, `cat-trees`), about 99 pages (83 councils, checker copy, 5 state guides, Melbourne, laws, fines,
  cost guide, 6 guides, About), main menu links, the `popular-councils` menu, the "WA and NT" market and its
  $149 rate. Exact list to be read from the store and approved by the owner before anything is hidden.

### 24 Dec 2026 — CJ supplier found for the desk mat; gaming homepage built on `dev` (NOT live)
- **Connectors:** Shopify connector back on Aysose (store check run alone first). DSers connector is locked
  ("used all 10 calls in your MCP trial"); advised not to pay. CJ Dropshipping connector works and is linked
  to the Aysose Shopify shop.
- **Product (CJ, China warehouse; no US-warehouse stock found):** pid `2510220239101639400`, SKU
  `CJYD2565977`, "Wireless Charging RGB Luminous Mouse Pad Oversized", one variant (black), vid
  `2510220239101639600`, **US$8.13**, 740 g packed. From the listing images: 800 x 300 x 3 mm, 15 W wireless
  charging (7.5 W iPhone, 10 W Samsung, 5 W earbuds), edge light with several modes and memory, touch key
  (long press = off), USB power, cloth top, natural rubber base. **No FCC / RCM / CE mark is shown.**
  Some listing photos show a game screenshot and Apple / Samsung products: do not use those.
- **Freight for one unit:** to the US US$15.94 (7-13 days) or US$16.56 (4-9 days); to Australia US$17.20
  (6-14 days). **Landed about US$24.70 (US), about US$25.30 (AU).** Market price about US$41 (TikTok Shop),
  A$49 reported at JB Hi-Fi. Thin for paid ads; Australia is undercut. Price not decided.
- Alternative: pid `1519984124411523072` (4 mm thick, US$11.08, verified stock), about US$30 landed to the US.
- **New homepage on `dev`** (three sections, all text editable in the theme editor):
  - `sections/gm-hero.liquid`: heading, the mat drawn to scale (our own drawing, `snippets/gm-mat.liquid`:
    moving light edge, phone on the charging pad, tap the round key to change the light) and a PC checker
    card (pick a graphics card, go to its page). Setting "Use this page's own top line" hides the store
    header and footer on that page, like the checker's landing page mode.
  - `sections/gm-story.liquid`: size to scale with keyboard / mouse / phone toggles, light modes, charging
    rates, a "will it fit your desk" slider tool, what you get, and the PC checker lists (69 cards, 50
    processors, 5 guides, so the homepage still links every part page).
  - `sections/gm-order.liquid`: real product photos (only when a product is chosen), price and Add to cart,
    terms, questions, footer line, buy bar on phones. **No product is chosen yet: it shows "Not on sale yet".**
  - `assets/gm.css`, `assets/gm.js`, font `assets/gm-bricolage.woff2` (Bricolage Grotesque, OFL licence file
    beside it). The cat homepage sections are still in the theme, unused on `dev`.
- **Claims on the page are the supplier's figures, not tested by us** (charging rates, light memory). The
  light colours in the demo are ours; the page says the real modes may differ.
- **Checked on the `dev` preview at 380px and 1280px:** one main heading, no sideways scroll, no script
  errors, light key / card picker / sliders work. Theme Check 50. The page title is still the cat one
  (Online Store -> Preferences, owner).
- **Not done:** product not in Shopify; price; worldwide market, shipping rates and currency (store is AUD
  with Australian markets only); policies still written for cat enclosures; header / footer / logo on the
  other pages are still the cat ones; cat content not hidden (waits for go-live and the owner's yes).

### 24 Dec 2026 — New logo and graphics for the gaming store (on `dev`, NOT live)
- **Owner asked for graphics and a new logo.** Logo: the desk mat seen from above (rounded outline in the
  amber-to-coral gradient with the charging-pad dot) beside "AYSOSE" in Bricolage Grotesque. Drawn as vector
  in `snippets/gm-logo.liquid` (used in the new homepage's top line). Files in `drafts/logo/`:
  `aysose-mat-logo.png`, `aysose-mat-logo-white.png`, `aysose-mat-favicon.png`. Uploaded to Shopify Files
  (with `aysose-mat-share.jpg`, a 1200 x 630 sharing image) and set as logo, inverse logo and favicon in
  `config/settings_data.json` on `dev`. The Dusk cat logo files are still in Files.
- **Graphics added to the homepage:** side-view drawing of a phone landing on the charging pad, and a
  three-part drawing of the mat (cloth top, light edge, rubber base) that opens as it scrolls into view
  (`snippets/gm-art.liquid`). `snippets/meta-tags.liquid` falls back to `assets/gm-share.png`.
- **Owner only:** the sharing image actually used is the one set in Online Store -> Preferences (still the
  cat one); pick `aysose-mat-share` there at go-live.
- **Checked on the `dev` preview at 380px:** new favicon and logo load on the homepage and the PC checker
  page; one main heading; no sideways scroll; no script errors. Theme Check 50.
- **Gotchas:** files can be put into Shopify Files without the long staged-upload step: commit them to
  `assets/` on `dev`, wait for the sync, then `fileCreate` with the theme asset address as the source.
  `config/settings_data.json` starts with a comment block, so a plain JSON parser rejects it.

### 24 Dec 2026 — Desk mat added to Shopify as a Draft product
- **Owner said "go ahead, add the desk mat as a Draft product".** Store check first, alone: Aysose.
- **CJ's publish step refused twice** ("the template lacks the Delivery Profile"), a setting inside the CJ
  app. Nothing was created by CJ. The product was created directly in Shopify instead:
  product id 10605204635732, variant 49446240190548, handle `desk-mat-wireless-charging-light-edge-80cm`,
  **Draft**, $69.00 AUD (US$44.99 at an assumed rate of about 0.65; adjust before go-live), no "was" price,
  tax on, stock not tracked, SKU `CJYD256597701AZ` (the CJ variant SKU), vendor Aysose, own description and
  search title / description.
- **Photos (2):** the supplier's desk photo and a crop of the touch-key photo. Left out: the photos with a
  game screenshot, Apple / Samsung product pictures, and the one offering "custom patterns".
- **Not connected to CJ yet:** orders will not reach CJ until the product is linked in CJ (My Products ->
  connect to the store product) and CJ's delivery setting for the store is filled in. Owner's taps, or the
  CJ connector's "product connection" step on his word.
- `templates/index.json` on `dev`: the order section points at this product. A Draft product does not show
  on the storefront preview, so the page still says "Not on sale yet"; the theme editor shows it.
- The product sits in the General delivery profile (free delivery in six states, $149 WA / NT): **wrong for
  this product; set shipping before it goes Active.**

### 24 Dec 2026 — Desk mat linked to CJ
- **Owner said "go ahead, link it to the CJ product".** Connection made through the CJ connector and read
  back: Shopify product 10605204635732 / variant 49446240190548 <-> CJ pid `2510220239101639400` / vid
  `2510220239101639600`, shipping method "CJPacket Sensitive" (China warehouse, default destination US).
- CJ shows the store price as US$44.89 for $69 AUD, so the assumed exchange rate was about right.
- **Still the owner's choices inside CJ:** orders are not paid automatically (auto-pay is off), so each order
  needs his payment in CJ before it ships. The shipping method is one default; orders to other countries may
  need another method. No order or payment has been made.

### 24 Dec 2026 — Scroll film for the desk mat homepage: stills made (Higgsfield), nothing built yet
- **Owner's reference:** a video of a scroll-driven "cinematic" site (loader, footage that plays as you scroll,
  giant wordmark). Agreed plan: loader, short scroll film of the mat, landing on price / Add to cart / PC
  checker; lighter clip on phones; "Skip to price" link. On `dev` only.
- **Higgsfield:** 1,802 credits (Ultra plan) on 24 Dec. Quotes: still 0.75, 8 s wide clip 56, 5 s tall clip 35.
  **Owner approved up to 350 credits (stop-loss), stills first.** Spent so far: 16 stills = 12 credits.
- **Mistake, corrected:** the first 8 stills showed a round charging spot at the top right. The real mat has a
  glossy charging panel across the LEFT end with a round touch key at its top (as in the supplier photo and in
  `snippets/gm-mat.liquid`). Those 8 are discarded; 8 new ones match. Reference media id in Higgsfield:
  `aeda1019-72a1-4fc0-b0f2-f8379f0ac8a9`.
- Picks in `drafts/film/`: `start-A` (job 31122636-f594-457f-ac7a-45da3edd47ab), `start-B` (2e170d73-...),
  `end-A` (1dfcfa05-0fa8-4f36-aaf8-b693281dd8e8), `end-B` (02734c0d-...). Waiting for the owner's pick.
- **Rule:** a take that changes the product (shape, panel position, light anywhere but the edge) is not used.

### 25 Dec 2026 — Scroll film built on the desk mat homepage (on `dev`, NOT live)
- **Footage:** Higgsfield's "Unlimited" allowance is not available through the connector (everything
  generated from here costs credits), so the owner made four 8-second Seedance takes in the Higgsfield app
  with Unlimited on, from stills Start A + End A. Credits spent from here stay at 12 of the approved 350.
  Used: wide take `...be4b948f...` (16:9) and tall take `...78d857ec...` (9:16). Not used: `...badbcb93...`
  (panel looks like a phone before the phone arrives) and `...361ee911...` (edge light drifts to pink, key
  looks like a raised button). All four keep the real layout (glossy panel at the left end, round key, light
  on the edge only). The phone floats down with no hand: acceptable for a film, not a product photo.
- **Still unverified against a real unit:** the amber light colour (supplier photo shows rainbow) and how
  glossy / raised the panel is. A sample would settle both.
- **New section `sections/gm-film.liquid`**, first on the homepage: the clip's time follows the scroll (three
  screens of scrolling, setting "Length of the film"), big AYSOSE word that fades as you start, three caption
  lines (blocks, with "shows from / hides at" in steps of 5%), "Skip to price" link from the first moment, a
  small loading counter drawn as the mat's edge. Phones get the tall clip (1 MB), wider screens the wide one
  (1.5 MB): `assets/gm-film-wide.mp4 / -tall.mp4` plus a still of each. With reduced motion, data saver or no
  scripts the section is one still picture with the first caption. Code is in `assets/gm.js` (`initFilm`).
- The clips were re-encoded with a key picture every 4 frames so scrubbing is smooth:
  `ffmpeg -i in.mp4 -an -vf scale=1280:720 -c:v libx264 -crf 27 -g 4 -bf 0 -movflags +faststart out.mp4`.
- **Checked on the `dev` preview at 380px and 1280px:** clip follows the scroll start to end, one main
  heading, no sideways scroll, no script errors. Theme Check 50. Not checked on a real iPhone (Safari seeks
  video more slowly than Chrome); owner to try it on his phone.
- **Gotchas:** (1) a `range` value in a JSON template that is not on the setting's step (62 with step 5)
  makes Shopify silently reject the whole template; the old one stays. (2) `.gm p` in `gm.css` sets colour,
  `max-width` and `text-wrap`, and beats a single-class rule; write `.gm .my-class` for paragraphs.

### 25 Dec 2026 — International market created as a DRAFT (not switched on)
- **Owner said "go ahead, set up the international market and flat delivery rate".** Store check first, alone:
  Aysose.
- **Market "International"**, id 40731279444, handle `international`, **status DRAFT**, countries United States,
  Canada, New Zealand, prices shown in the visitor's own currency, one delivery option "Tracked delivery"
  **$0** (option id 777516548180), shown as 7 to 18 days. Read back and correct.
- **Why free:** the mat sells for about US$41 elsewhere; ours is $69 AUD (about US$45). A delivery charge on
  top would price it out, so delivery is inside the price.
- **Why it is a draft:** a market applies to every product. Switched on today it would offer the cat
  enclosures (a $1,299 item) to the United States with free delivery. **Switch it to Active only at go-live,
  after the cat products are hidden.** Rates in a draft market could not be tested in a cart.
- **Freight for one mat (CJ, 25 Dec, US$):** UK 13.08-15.63 (4-9 days), Canada 14.94-15.35 (4-15 days),
  Germany 16.16-18.95 (4-20 days), New Zealand 13.16 (4-9 days); United States 15.94-16.56 and Australia 17.20
  from 24 Dec. CJ's processing time before dispatch is not known, so "7 to 18 days" is an estimate to confirm.
- **Left out on purpose:** United Kingdom (an overseas seller must register for UK VAT from the first sale of
  goods under 135 pounds) and the EU (VAT through IOSS, and an EU-based responsible person is required for
  products; the mat shows no CE mark). Not legal advice; revisit if sales justify it.
- **Not checked:** United States import duty on a parcel from China (the low-value exemption ended in 2025).
  CJ quoted no tax, which does not prove none is charged. Ask CJ whether the US line is delivered duty paid
  before the first US order.
- **Australia is still wrong for the mat:** the Australia market shows "Free delivery, 3 to 9 days" (the mat
  takes 6-14 days plus processing) and WA / NT buyers would be charged $149. Fix at go-live when the cat
  delivery rules are retired.
- A first attempt to create a "Desk mats" collection was refused by the API before it ran; nothing was created.

### 25 Dec 2026 — Owner moved the store to a US business (Delaware LLC); verified on Aysose
- **Owner:** the store now operates under his LLC registered in Delaware.
- **Verified (store check first, alone: Aysose):** country United States, address Claymont, Delaware 19703,
  store currency **USD** (was AUD), timezone still Sydney, prices still set as tax-included.
- **Side effect: every price is now in USD.** The desk mat (Draft) reads US$69 (it was meant to be about
  US$45). The cat products are still Active and now show USD on the live site (checked: 180 cm cat tree
  US$150); their numbers also differ from the AUD prices set on 5-6 Dec (walk-in enclosure 1,176, second
  enclosure 742), cause not known (currency change or the Dropshipzone app). Dropshipzone costs are in AUD.
  Market delivery rates set in AUD ($149 WA / NT) need re-reading.
- **Now out of step with a US business:** the ABN line in the footer and the policies (AYSOSE under the
  ABN, Campbelltown NSW, GST, Dropshipzone delivery terms); tax-included pricing (US shoppers expect tax
  added at checkout); the Australia market as the home market; the Draft "International" market (US should
  be the home market). Australian Consumer Law still applies to sales to Australians.
- **Not known, owner only:** whether Shopify Payments is set up for the LLC (EIN, US bank account); the
  LLC's exact legal name and public address for the policies. US sales tax: Delaware has none; other states
  only after passing their thresholds (general reading, not tax advice).
- Nothing in the store was changed in this check.

### 25 Dec 2026 — Cat products removed from sale; store set up for the US business
- **Owner:** "remove every cat product" and "change my store as per US business, update everything needed".
- **Products:** all 11 cat products set to **Archived** (not deleted, so they can be restored; delete on the
  owner's word). 0 Active products. The Dropshipzone app is still installed and may re-push them.
- **Main menu** is now Cat curfew checker, About, Contact (the two collection links are gone). The
  collections `catios` and `cat-trees` still exist, empty. Council pages and guides untouched.
- **Desk mat** (Draft): price US$44.99.
- **Markets:** "WA and NT" deleted. "International" renamed "United States, Canada and New Zealand", now
  **Active**, tax added at checkout, "Tracked delivery" $0, 7 to 18 days. Australia: option renamed "Tracked
  delivery", $0, 7 to 18 days (its currency setting stayed AUD; changing it was refused; $0 either way).
  Not tested in a cart (no Active product).
- **Theme on `dev` (NOT live):** footer line reads "Claymont, Delaware, USA" (was the ABN and Campbelltown);
  desk mat page says free tracked delivery, 7 to 18 days, sales tax added at checkout where it applies.
  A push of the footer line alone to `main` was blocked by the permission system, so **the live footer
  still shows the ABN** until the owner allows it or `dev` is merged.
- **Policy drafts for the US business:** `drafts/policies-us.md` (shipping, refund, terms lines, contact).
  The connector cannot write policies; the owner pastes them. Proposed in the draft and awaiting his yes:
  30-day change-of-mind returns (buyer pays postage), resend or refund if not arrived after 30 days.
  The store's policies are still the cat-enclosure ones.
- **Owner only:** LLC legal name; Settings -> Taxes and duties: untick "include sales tax in product price";
  Settings -> Payments under the LLC; Settings -> General timezone; remove or pause the Dropshipzone app.
- **Sync not confirmed:** eight minutes after the push the `dev` theme still held the old
  `sections/footer-group.json` and `templates/index.json` (both files are valid JSON). Re-check before relying
  on the preview; if still stale, the owner checks the theme's GitHub connection in Online Store -> Themes.
- The live homepage is still the cat checker and still has lines about enclosures "sent from an Australian
  warehouse" (product row and buttons hide themselves with no products).

### 25 Dec 2026 — LIVE: footer shows the US business; full US policies written
- **Owner said "push the footer fix to main".** One-line commit on `main` (283d2c9): the footer line reads
  "Claymont, Delaware, USA". Seen on aysose.com: the ABN is gone. `main` was then merged back into the
  working branch and `dev`, so `dev` can still be merged to `main` later.
- **`drafts/policies-us.md`** now holds the complete shipping, refund, terms and contact text for the US
  business, with `[LLC LEGAL NAME]` and `[STREET ADDRESS]` to fill in. Not in the store until the owner pastes it.

### 25 Dec 2026 — US policies pasted by the owner; checked on Aysose
- Store check first, alone: Aysose. Shipping, refund, terms and contact policies all hold the new US text
  (updated 25 Dec 02:47-02:51 UTC). No ABN, GST, Campbelltown or Dropshipzone wording left.
- **Legal entity (from the pasted policies): DigiMedia Code LLC**, 2803 Philadelphia Pike, Suite 1503,
  Claymont, Delaware 19703, trading as Aysose. The owner accepted the proposed terms by pasting them: 30-day
  change-of-mind returns (buyer pays postage), resend or refund after 30 days, replies within 2 business days.
- **Small faults, owner to fix in Settings -> Policies:** "Suit 1503" should read "Suite 1503" (contact and
  terms); in the contact policy "Trade name" and "Legal name" run together on one line.
- **Still not done:** "include sales tax in product price" is still on (`taxesIncluded` true).
- Footer line on `dev` now reads "DigiMedia Code LLC · Claymont, Delaware, USA"; `main` still shows
  "Claymont, Delaware, USA".

### 25 Dec 2026 — LIVE: LLC name in the footer; store audit for the US business
- **Owner said "push the footer line to main and do a store audit again".** `main` (57cbfd3): footer reads
  "DigiMedia Code LLC · Claymont, Delaware, USA"; seen on aysose.com. Merged back into the working branch / `dev`.
- **Owner's fixes verified:** store name now "AYSOSE"; "Suite 1503" and the contact layout corrected;
  "include sales tax in product price" is off (`taxesIncluded` false). Store address 2803 Philadelphia Pike,
  Claymont DE 19703; the Suite number is not in the store address field.
- **Fault found and fixed: no delivery option for the United States, Canada or New Zealand.** The market's
  rate had no stock location attached. Checkout rates need the product's stock location in the rate's
  "origin locations"; the mat's stock (6,594) sits on the app location `cjdropshipping`
  (id 83480346708), not "Shop location". Added both locations to the US / CA / NZ rate and `cjdropshipping`
  to the Australia rate. Tested with `draftOrderAvailableDeliveryOptions`: Austin, Toronto, Auckland and
  Perth each get "Tracked delivery" $0; London gets nothing (intended). **Gotcha: a new market rate, or a
  new dropship app location, needs this link or checkout shows no delivery.**
- The store uses market-driven shipping: the General delivery profile no longer affects checkout (API
  notice). A US / CA / NZ zone was added to it anyway and `cjdropshipping` assigned; harmless.
- **Desk mat (Draft):** weight set to 0.74 kg (was 0), country of origin China. Stock is tracked and synced
  by CJ. It is not published to any sales channel yet and has only 2 photos.
- **About page** (id 116970094676) rewritten where it was wrong: no ABN, no Campbelltown, no "we sell cat
  enclosures", no "Australian warehouses"; now names DigiMedia Code LLC, Delaware.
- **Gotcha repeated:** `templates/index.json` did not sync on the first push and went through when sent
  again with a trivial change. Always read the file's date back.
- **Still open after the audit:**
  - Live homepage is the cat checker and still says "Enclosures sent from an Australian warehouse" (three
    lines); homepage title, description and sharing image in Preferences are the cat ones. All go when
    `dev` is merged and the owner updates Preferences.
  - Collections `catios` and `cat-trees` are public and empty; the catio cost guide still quotes "our"
    enclosure prices. Part of the cat content to hide at go-live.
  - "Shop location" is still an address in Australia with no city (Settings -> Locations, owner).
  - Timezone is still Sydney (owner's choice). Store phone is a US number (+1 712 ...).
  - Only USD is enabled as a display currency, so Australian, Canadian and New Zealand visitors see USD.
  - No Facebook / Google sales channels. AdSense code still loads on every page. Dropshipzone and DSers
    apps still installed (their locations exist).
  - Not checkable from here: Shopify Payments set up under the LLC; US sales tax settings.
  - 582 customers (email signups) on 25 Dec, up from 105 on 27 Nov.
  - Mat before go-live: sample not ordered; FCC mark not shown by CJ; US import duty on the CJ line not
    confirmed; CJ processing time not confirmed.

### 25 Dec 2026 — Cat content list prepared; desk mat has no UPC
- **List of cat content to hide:** `drafts/cat-content-to-hide.md` (read from the store): 99 pages (83 councils,
  9 checker / state / law pages, 7 guides), 2 collections, the main-menu link and the `popular-councils`
  menu; About to be rewritten. Nothing hidden yet; waiting for the owner's yes.
- **Found while listing:** the cat footer (`cat-footer`) is still used on contact, policy and About pages
  on `dev`; a plain footer is needed before the gaming homepage goes live.
- **UPC:** CJ's barcode for the mat is `1600008543434`, a CJ internal number (its check digit does not
  validate), not a GS1 UPC. Shopify barcode field is empty. Amazon needs a GS1 UPC licensed to the brand
  owner or a GTIN exemption. Advice given: open the Amazon account if wanted, but do not buy a UPC or list
  the mat yet (no US stock, 7-18 day delivery, FCC paperwork for a wireless charger not available).

### 25 Dec 2026 — Plain store footer on `dev` (NOT live)
- **Owner said "go ahead, build the plain footer on the preview theme".** New section
  `sections/gm-footer.liquid` ("Store footer"): dark panel with an amber top line, white logo, one line of
  text, support email, main menu column (with the PC checker link added at its end), policies column,
  business line, a note that the PC checker is unofficial, payment icons. All editable in the theme editor.
  `sections/footer-group.json` on `dev` now uses it instead of `cat-footer` (the cat footer file stays).
- **Also removed on `dev`:** the cat announcement bar (`cat_bar` in `sections/header-group.json`: "83
  councils checked ..." with Dusk's face). Not asked for by name; same reason as the footer.
- **Checked on the `dev` preview at 380px and 1280px** (contact page, shipping policy): new footer shows, no
  cat footer or bar, one main heading, no sideways scroll, no script errors. Theme Check 50.
- The footer's first column still lists "Cat curfew checker" because it prints the main menu (store data);
  that changes at go-live with the menu.
- `main` is unchanged: the live site still has the cat footer and bar.

### 25 Dec 2026 — LIVE: gaming homepage, mat logo, plain footer; cat content hidden
- **Owner said "go ahead, go live with steps 1 to 4"** (the desk mat stays Draft). Store check first, alone: AYSOSE.
- **Theme:** `main` had a new Shopify commit (c9fce42: three eBay listing-template files added by an app,
  `assets/ebay-bootstrap.css`, `assets/ebay-styles.css`, `snippets/ebay-default.liquid`); merged, then the
  working branch pushed to `dev` and `main` (93567ef). Sync to the live theme confirmed before store changes.
  Theme Check now shows 1 error, in the app's `snippets/ebay-default.liquid` (not ours, left alone), and 50 warnings.
- **Store data:** 99 cat pages unpublished (not deleted; list in `drafts/cat-content-to-hide.md`). Main menu is
  Desk mat (homepage), PC checker, About, Contact. Menu `popular-councils` deleted. About page rewritten for
  the gaming store ("About Aysose", no person named); its button now reads "Back to the homepage".
- **Collections `catios` and `cat-trees`:** the connector refuses to unpublish collections, so both are
  hidden from search engines and the sitemap with `seo.hidden` = 1. Their addresses still open (empty).
  Owner can remove them from the Online Store channel in admin, or say the word to delete them.
- **Verified on aysose.com at 380px:** homepage is the desk mat page with "Not on sale yet"; About, Contact,
  the PC checker and a card page (RTX 3050) load with the new footer and logo; a council page returns 404;
  no sideways scroll; no script errors.
- **Owner only:** Online Store -> Preferences still has the cat homepage title, description and sharing image.
- Expect Search Console to report the 99 cat addresses as "not found"; that is intended.

### 25 Dec 2026 — Homepage title, description and sharing image updated by the owner (verified)
- First "done" had not reached the store (saved setting still the cat text). After a second save, read on
  aysose.com: title "AYSOSE | Desk Mat with Wireless Charging + GTA 6 PC Checker", description about the
  desk mat and the PC checker (130 characters), sharing image `aysose-mat-share`.
- **Amazon Seller US registration:** Amazon rejected the owner's IRS letter as older than 180 days. Advice
  given: ask the IRS for an EIN verification letter (147C), which carries the date it is issued.

### 25 Dec 2026 — ON SALE: the desk mat is Active
- **Owner said "go ahead, set the desk mat Active and publish it".** Store check first, alone: AYSOSE.
- **Found before activating:** the default product template (`templates/product.json`) is still the cat
  enclosure layout (six-state delivery, GST, Australian stock). New template `templates/product.mat.json`
  uses `sections/gm-order.liquid`, which now also works on a product page (uses the page's own product when
  none is chosen, product name as the main heading, a "Details" part with the description, Product data for
  search engines). Pushed to `dev` and `main` (c245aaa); sync to the live theme confirmed.
- **Product 10605204635732:** Active, template `mat`, published to Online Store and Shop, US$44.99.
- **Verified on aysose.com at 380px:** product page loads in the gaming look with price and Add to cart, no
  cat wording, one main heading, no sideways scroll, no script errors; Add to cart puts one mat in the cart
  (US$44.99); the homepage shows the price and Add to cart. Delivery options (Admin API): Austin and
  Campbelltown NSW get "Tracked delivery" $0; London gets none (intended).
- **Not done:** no real paid test order; a thin white strip shows between the product page and the footer.
- **Risks the owner accepted by going on sale:** no sample seen; no FCC mark shown by CJ; US import duty on
  the CJ line unconfirmed; CJ processing time unconfirmed (page says 7 to 18 days); only 2 photos; CJ
  auto-pay is off, so each order must be paid in CJ by the owner before it ships. No ads are running.
- **Any new product must not use the default product template** until it is replaced.

### 25 Dec 2026 — LIVE: collection and contact pages fixed for the US store
- **Owner's phone screenshots of `/collections/all`:** it still showed "Sent from Australian stock", "Free
  delivery to six states", "GST included", the six-state line under the mat, Dusk and "Check your council's
  cat rule". Missed in the go-live check (only the homepage, product, About and PC pages were looked at).
- **Also found:** the contact page still showed the ABN, Campbelltown and a council-rule card.
- **Fixed (a1b9ae1, on `dev` and `main`):** `templates/collection.json` now says free tracked delivery, 7 to
  18 days, sales tax added at checkout, with a link to the PC checker; `templates/page.contact.json` names
  DigiMedia Code LLC and has no council card. New setting "Show the cat drawing(s)" on both sections, off.
  The pages keep the cream layout (not the dark gaming look).
- **Verified on aysose.com at 380px:** collection, contact, cart and search pages: none of the old wording,
  no cat drawings, no sideways scroll, no script errors.
- **Rule: after a change of store direction, check every page type** (home, product, collection, cart,
  search, contact, policies, 404), not only the ones that were rebuilt.

### 25 Dec 2026 — Collection, contact and cart pages in the dark gaming look (on `dev`, NOT live)
- **Owner said "go ahead, restyle them in the dark gaming look, do the same theme to cart page".**
- New sections `gm-collection`, `gm-contact`, `gm-cart`, used by `templates/collection.json`,
  `page.contact.json` and `cart.json` (the stock Horizon cart section is no longer used). Styles are at the
  end of `assets/gm.css`; new snippet `gm-head` loads the stylesheet and heading font. All text is editable.
- **Cart:** quantity buttons and Remove are plain links that reload the page (no script). Summary shows
  "Delivery: Free" and "Tracked delivery, 7 to 18 days. Sales tax, where it applies, is added at checkout."
  (settings; keep in step with the shipping policy). No express-pay buttons on the cart page.
- Contact page says "We reply within 2 business days" (same promise as the policies).
- Footer: the white strip above it is gone (`margin-top` removed in `gm-footer`).
- **Checked on the `dev` preview at 380px and 1280px:** all three pages, empty cart, add / plus / remove
  work, one main heading each, no sideways scroll, no script errors. Theme Check 1 error (app file), 50 warnings.
  Contact form not submitted. The cat sections are still in the theme, unused.

### 25 Dec 2026 — LIVE: dark collection, contact and cart pages
- **Owner said "go ahead, merge it to main".** `dev` merged to `main` (fast-forward, commit dde0031).
- **Verified on aysose.com at 380px:** collection, contact and cart pages load in the dark look, one main
  heading each, no sideways scroll, no script errors; add to cart, plus and Remove work (cart left empty).
  Contact form not submitted; checkout not entered.

### 25 Dec 2026 — Header stays white; TikTok Shop setup started by the owner
- **Owner: keep the store header white.** Do not restyle it dark.
- Owner is connecting TikTok Shop to Shopify and is stuck at "Add warehouse". His screen shows "1 product
  synced ... 21 TikTok Shop product loaded": the TikTok Shop account already holds 21 products that are not
  from Aysose (possibly another of his stores). Not looked at from here.
- **Advice given (from memory of TikTok Shop US rules, not re-read on TikTok's pages):** TikTok Shop US expects
  stock in a US warehouse and dispatch within a few business days; the mat ships from China in 7 to 18 days
  and has no FCC paperwork, so listing it risks late-dispatch penalties. Do not enter the Claymont office
  address as the warehouse. Recommended pausing TikTok Shop until there is US stock.

### 25 Dec 2026 — CJ searched for a US-warehouse desk mat: none
- **Owner said "go ahead, search CJ for a US-warehouse version of the mat".** Four US-warehouse searches
  (194 different listings read from the top results): no desk mat with wireless charging is stocked in the
  United States. Our mat (pid `2510220239101639400`) has 6,594 units, all in the supplier's China factory
  stock, none in a CJ warehouse.
- Nearest US-stocked items are not substitutes: a 5Core RGB mouse pad, 30 x 25 cm, no charging (US$8.02,
  459 in US stock, shipped by the supplier from Ohio) and plain wireless charging pads.
- So TikTok Shop US stays paused. The only route is paying to place our own batch in CJ's US warehouse,
  after a sample passes; cost not quoted.

### 25 Dec 2026 — Marketplace Connect installed (Walmart, eBay); nothing listed from here
- Store check first, alone: AYSOSE. **Marketplace Connect** (Shopify's app) is installed; this explains the
  three eBay files on the theme. Installed apps now: Claude connector, Messaging, Flow, DSers, CJdropshipping,
  Marketplace Connect (Dropshipzone is gone). A TikTok sales channel exists and the mat is published to it.
- **The connector cannot see or create marketplace listings:** Marketplace Connect keeps its connected
  accounts and listings inside the app, not in the Admin API. Listing is the owner's taps in the app.
- **Advice given (marketplace rules from memory, not re-read on their pages):** eBay first (no UPC needed,
  item location must say China, handling and delivery times must match 7 to 18 days). Walmart not yet: it
  needs a real GS1 UPC (the mat has none) and its delivery standards do not fit a China-shipped item.
- The connector cannot unpublish from a channel; to keep TikTok paused the owner unticks the TikTok channel
  on the product (or leaves the TikTok Shop setup unfinished).

### Open items
- **Owner:** decide WA / NT delivery for small items and
  change-of-mind returns for indoor products; one real checkout test (NSW and WA); whether Dropshipzone adds
  GST on top of its prices; shipping cost of the climbing net (`V528-CAT-CLIMBING-NET-134697`).
- Re-read the cost guide's price sources monthly.
- Holdfast Bay's Cats By-law expires 1 January 2027: re-check that page in January.
- Re-check the sitemap index on 7 Dec, then the owner resubmits it in Search Console.
- Remote postcodes inside the free states are still a loss risk (flat free rate by state).
- Sales channels (Facebook & Instagram, Google & YouTube) are not installed. Roof cover is still Draft.
- Re-check the dated council facts (Wyndham, Banyule, Frankston, Manningham, Merri-bek, Boroondara).
- Watch Search Console -> Performance for the PC pages; AdSense review still pending.
- Parked: activewear, DSers, and all earlier niche ideas above.
