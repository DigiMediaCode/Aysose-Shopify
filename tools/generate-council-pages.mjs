// Builds the council cat-curfew snippets from tools/councils.json.
// Run: node tools/generate-council-pages.mjs
// Every fact in councils.json must come from the council's own page (source_url) and carry the date checked.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(root, 'tools/councils.json'), 'utf8'));

const STATE_NAMES = {
  VIC: 'Victoria',
  NSW: 'New South Wales',
  QLD: 'Queensland',
  WA: 'Western Australia',
  SA: 'South Australia',
  TAS: 'Tasmania',
  ACT: 'Australian Capital Territory',
  NT: 'Northern Territory',
};

// Escape for HTML and keep Liquid from reading braces in the data.
const esc = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/\{/g, '&#123;')
    .replace(/\}/g, '&#125;')
    .replace(/%/g, '&#37;');

// Plain text for a meta description (escaped later by the theme); only keeps Liquid out.
const plain = (value) => String(value ?? '').replace(/[{}%]/g, '');

const sentence = (value) => {
  const text = String(value ?? '').trim();
  return text && !/[.!?]$/.test(text) ? `${text}.` : text;
};

const RULES = {
  '24-hour': { badge: '24-hour', answer: 'Yes, at all times' },
  night: { badge: 'Overnight', answer: 'Yes, overnight' },
  partial: { badge: 'Partly', answer: 'In some cases' },
  none: { badge: 'No curfew', answer: 'No curfew' },
};

const handleFor = (council) => `cat-curfew-${council.slug}`;

// States that get a guide page. ACT is left out: its one page already covers the whole territory.
const STATE_HUBS = {
  VIC: { slug: 'victoria', answer: 'It depends on your council', lead: 'Victoria has no single statewide curfew. Each council decides whether to make one and what hours it covers.' },
  NSW: { slug: 'new-south-wales', answer: 'No general curfew', lead: 'NSW law does not require owners to keep cats indoors.' },
  QLD: { slug: 'queensland', answer: 'It depends on your council', lead: 'In Queensland cat rules are set council by council through local laws.' },
  SA: { slug: 'south-australia', answer: 'It depends on your council', lead: 'South Australian councils can make their own cat by-laws, so the rule changes from one council to the next.' },
  WA: { slug: 'western-australia', answer: 'It depends on your council', lead: 'In Western Australia cat rules come from each local government\'s cat local law.' },
};
const stateHandle = (code) => `cat-curfew-${STATE_HUBS[code].slug}`;

const councils = data.councils
  .filter((council) => RULES[council.rule] && council.source_url)
  .sort((a, b) => a.short_name.localeCompare(b.short_name));

function summary(council) {
  const name = council.short_name;
  if (council.rule === '24-hour') {
    return `${name} requires cats to stay on their owner's property at all times, day and night.`;
  }
  if (council.rule === 'night') {
    return `${name} has an overnight cat curfew${council.hours ? ` (${council.hours})` : ''}: cats must stay on their owner's property during those hours.`;
  }
  if (council.rule === 'partial') {
    return `${name} has cat containment rules that apply only to some cats or some areas.`;
  }
  if (council.upcoming) {
    return `${name} has no cat curfew in force yet, but one has been adopted and is due to start.`;
  }
  return `${name} does not have a cat curfew, going by the council's own page.`;
}

function article(council) {
  const rule = council.rule === 'none' && council.upcoming ? { answer: 'Not yet' } : RULES[council.rule];
  const state = STATE_NAMES[council.state] || council.state;
  const stateNote = data.states?.[council.state];
  const rows = [
    ['Hours', council.hours],
    ['In force since', council.in_force_since],
    ['Enforcement', council.enforcement_note],
    ['Coming up', council.upcoming],
    ['Fine', council.fine || (council.rule === 'none' ? null : 'Not stated on the council page we read')],
    ["What's allowed", council.allowed],
    ['Registration', council.registration],
  ].filter(([, value]) => value);

  const comply =
    council.rule === 'none'
      ? `<h2>No curfew does not mean no rules</h2>
<p>Councils without a curfew can still act on cats that wander onto other people's property or cause a nuisance, and many owners keep cats in at night anyway for the cat's safety. The options below are the same ones curfew councils point owners to.</p>`
      : `<h2>How owners keep to a curfew</h2>
<p>A curfew is about where the cat is, not about locking it in a room. These are the usual ways owners keep to one:</p>`;

  return `<p class="cat-check__eyebrow">${esc(state)} &middot; ${esc(council.council)}</p>
<h1 class="cat-check__title">Cat curfew in ${esc(council.short_name)}</h1>
<div class="cat-check__answer cat-check__answer--${esc(council.rule)}">
  <span class="cat-check__answer-label">Is there a cat curfew?</span>
  <strong>${esc(rule.answer)}</strong>
  <p>${esc(summary(council))}</p>
</div>
<dl class="cat-check__facts">
${rows.map(([label, value]) => `  <div><dt>${esc(label)}</dt><dd>${esc(sentence(value))}</dd></div>`).join('\n')}
</dl>
${
  council.quote
    ? `<figure class="cat-check__quote">
  <blockquote>&ldquo;${esc(council.quote)}&rdquo;</blockquote>
  <figcaption>${esc(council.council)}</figcaption>
</figure>`
    : ''
}
<p class="cat-check__source">Source: <a href="${esc(council.source_url)}" rel="noopener" target="_blank">${esc(council.council)}'s own page</a>. Checked ${esc(council.checked)}.${council.caveat ? ` Note: ${esc(sentence(council.caveat))}` : ''} Councils change these rules, so confirm on the council's page before relying on this summary. It is general information, not legal advice.</p>
${comply}
<ul class="cat-check__ways">
  <li><strong>Indoors.</strong> The simplest way, especially overnight.</li>
  <li><strong>A cat enclosure or catio.</strong> A roofed, meshed outdoor space the cat cannot climb out of, free-standing or against the house. <a href="{{ routes.collections_url }}/catios">See walk-in cat enclosures</a>.</li>
  <li><strong>A window box or balcony netting.</strong> Fresh air without access to the street, useful for units and rentals.</li>
  <li><strong>Cat-proof fencing.</strong> Rollers or angled netting on top of an existing fence.</li>
  <li><strong>A harness and lead.</strong> Supervised time outside, where the council allows it.</li>
</ul>
${
  stateNote?.text
    ? `<h2>Cat rules in ${esc(state)}</h2>
<p>${esc(stateNote.text)}${stateNote.source_url ? ` <a href="${esc(stateNote.source_url)}" rel="noopener" target="_blank">Official source</a>.` : ''}</p>`
    : ''
}${
  STATE_HUBS[council.state]
    ? `\n<p><a href="/pages/${stateHandle(council.state)}">Compare every ${esc(state)} council we have checked</a>.</p>`
    : ''
}`;
}

// ---- State guides: one page per state with enough checked councils to compare. ----
function stateFacts(code) {
  const list = councils.filter((council) => council.state === code);
  const count = (rule) => list.filter((council) => council.rule === rule).length;
  const parts = [
    [count('24-hour'), 'keep cats in at all times', 'keeps cats in at all times'],
    [count('night'), 'have an overnight curfew', 'has an overnight curfew'],
    [count('partial'), 'have rules for some cats or some areas', 'has rules for some cats or some areas'],
    [count('none'), 'have no curfew in force', 'has no curfew in force'],
  ]
    .filter(([n]) => n)
    .map(([n, many, one]) => `${n} ${n === 1 ? one : many}`);
  const joined = parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}` : parts[0];
  return { list, text: `Of the ${list.length} councils we have checked in ${STATE_NAMES[code]}, ${joined}.` };
}

function stateArticle(code) {
  const state = STATE_NAMES[code];
  const hub = STATE_HUBS[code];
  const note = data.states?.[code];
  const { list, text } = stateFacts(code);
  const item = (council) => {
    const badge = council.rule === 'none' && council.upcoming ? 'Not yet in force' : RULES[council.rule].badge;
    const bits = [council.rule !== 'none' && council.hours, council.in_force_since && `since ${council.in_force_since}`].filter(Boolean);
    return `  <li data-rule="${esc(council.rule)}"><a href="/pages/${handleFor(council)}"><span>${esc(council.short_name)}</span><small>${esc(badge)}${bits.length ? ` &middot; ${esc(bits.join(', '))}` : ''}</small></a></li>`;
  };
  const dated = list.filter((council) => council.upcoming || council.enforcement_note);
  return `<p class="cat-check__eyebrow">State guide &middot; ${list.length} councils checked</p>
<h1 class="cat-check__title">Cat curfew in ${esc(state)}</h1>
<div class="cat-check__answer cat-check__answer--partial">
  <span class="cat-check__answer-label">Is there a cat curfew in ${esc(state)}?</span>
  <strong>${esc(hub.answer)}</strong>
  <p>${esc(hub.lead)} ${esc(text)}</p>
</div>
${note?.text ? `<h2>What ${esc(state)} law says</h2>
<p>${esc(note.text)}${note.source_url ? ` <a href="${esc(note.source_url)}" rel="noopener" target="_blank">Official source</a>.` : ''}</p>` : ''}
<h2>${esc(state)} councils, rule by rule</h2>
<p>Each council below links to its own page with the hours, start date, what is allowed and the council's source.</p>
<ul class="cat-check__list cat-check__list--state">
${list.map(item).join('\n')}
</ul>
${dated.length ? `<h2>Dates and changes to watch</h2>
<ul class="cat-check__ways">
${dated.map((council) => `  <li><strong><a href="/pages/${handleFor(council)}">${esc(council.short_name)}</a>.</strong> ${esc(sentence(council.upcoming || council.enforcement_note))}</li>`).join('\n')}
</ul>` : ''}
<h2>Council not on the list?</h2>
<p>We only list a council after reading its own website, so this is not every council in ${esc(state)}. If yours is missing, search its website for &ldquo;cat curfew&rdquo; or &ldquo;cat containment&rdquo;, or <a href="/pages/contact">tell us</a> and we will check it.</p>
<h2>Keeping a cat at home</h2>
<p>Most owners manage with the cat indoors overnight and somewhere to climb and scratch, such as a <a href="{{ routes.collections_url }}/cat-trees">cat tree</a>. For outdoor time that stays on your property, councils point to <a href="{{ routes.collections_url }}/catios">cat enclosures</a>, cat-proof fencing or a harness and lead.</p>
<p class="cat-check__source">Checked ${esc(data.checked)} against each council's own page. Councils change these rules, so confirm on the council's page before relying on this summary. It is general information, not legal advice.</p>`;
}


const header = (what) =>
  `{%- comment -%}\n  Generated by tools/generate-council-pages.mjs from tools/councils.json. Do not edit by hand.\n  ${what}\n{%- endcomment -%}\n`;

let articles = header('The written part of one council page, chosen by the page handle.') + '{%- case handle -%}\n';
let meta = header('The search description of one council page, chosen by the page handle.') + '{%- case handle -%}\n';
for (const council of councils) {
  articles += `{%- when '${handleFor(council)}' -%}\n${article(council)}\n`;
  meta += `{%- when '${handleFor(council)}' -%}${plain(summary(council))} Hours, start date, what is allowed and the council's own source, checked ${plain(council.checked)}.\n`;
}
let stateLinks = header('One link per state guide.');
for (const code of Object.keys(STATE_HUBS)) {
  articles += `{%- when '${stateHandle(code)}' -%}\n${stateArticle(code)}\n`;
  meta += `{%- when '${stateHandle(code)}' -%}${plain(STATE_HUBS[code].lead)} ${plain(stateFacts(code).text)} Checked ${plain(data.checked)}.\n`;
  stateLinks += `<a href="/pages/${stateHandle(code)}">${esc(STATE_NAMES[code])}</a>\n`;
}
articles += '{%- endcase -%}\n';
meta += '{%- endcase -%}\n';

let links = header('One list item per council, for the checker list.');
for (const council of councils) {
  links += `<li data-council="${esc(`${council.short_name} ${council.council} ${council.state}`.toLowerCase())}" data-rule="${esc(council.rule)}"><a href="/pages/${handleFor(council)}"><span>${esc(council.short_name)}</span><small>${esc(council.state)} &middot; ${esc(council.rule === 'none' && council.upcoming ? 'Not yet in force' : RULES[council.rule].badge)}${council.rule === 'night' && council.hours ? `, ${esc(council.hours)}` : ''}</small></a></li>\n`;
}

writeFileSync(join(root, 'snippets/cat-council-article.liquid'), articles);
writeFileSync(join(root, 'snippets/cat-council-meta.liquid'), meta);
writeFileSync(join(root, 'snippets/cat-council-links.liquid'), links);
writeFileSync(join(root, 'snippets/cat-state-links.liquid'), stateLinks);

// The list of pages to create in Shopify (title, handle, template "council-cat").
const pages = councils.map((council) => ({
  title: `Cat curfew in ${council.short_name}: hours, rules and fines`,
  handle: handleFor(council),
}));
for (const code of Object.keys(STATE_HUBS)) {
  pages.push({ title: `Cat curfew in ${STATE_NAMES[code]}: rules by council`, handle: stateHandle(code) });
}
writeFileSync(join(root, 'tools/council-pages.json'), `${JSON.stringify(pages, null, 2)}\n`);
console.log(`${councils.length} councils written.`);
