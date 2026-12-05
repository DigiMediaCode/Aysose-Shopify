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
  <li><strong>A cat enclosure or catio.</strong> A roofed, meshed outdoor space the cat cannot climb out of, free-standing or against the house.</li>
  <li><strong>A window box or balcony netting.</strong> Fresh air without access to the street, useful for units and rentals.</li>
  <li><strong>Cat-proof fencing.</strong> Rollers or angled netting on top of an existing fence.</li>
  <li><strong>A harness and lead.</strong> Supervised time outside, where the council allows it.</li>
</ul>
${
  stateNote?.text
    ? `<h2>Cat rules in ${esc(state)}</h2>
<p>${esc(stateNote.text)}${stateNote.source_url ? ` <a href="${esc(stateNote.source_url)}" rel="noopener" target="_blank">Official source</a>.` : ''}</p>`
    : ''
}`;
}

const header = (what) =>
  `{%- comment -%}\n  Generated by tools/generate-council-pages.mjs from tools/councils.json. Do not edit by hand.\n  ${what}\n{%- endcomment -%}\n`;

let articles = header('The written part of one council page, chosen by the page handle.') + '{%- case handle -%}\n';
let meta = header('The search description of one council page, chosen by the page handle.') + '{%- case handle -%}\n';
for (const council of councils) {
  articles += `{%- when '${handleFor(council)}' -%}\n${article(council)}\n`;
  meta += `{%- when '${handleFor(council)}' -%}${plain(summary(council))} Hours, start date, what is allowed and the council's own source, checked ${plain(council.checked)}.\n`;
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

// The list of pages to create in Shopify (title, handle, template "council-cat").
const pages = councils.map((council) => ({
  title: `Cat curfew in ${council.short_name}: hours, rules and fines`,
  handle: handleFor(council),
}));
writeFileSync(join(root, 'tools/council-pages.json'), `${JSON.stringify(pages, null, 2)}\n`);
console.log(`${councils.length} councils written.`);
