// Builds the council cat-curfew snippets from tools/councils.json.
// Run: node tools/generate-council-pages.mjs
// Every fact in councils.json must come from the council's own page (source_url) and carry the date checked.
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs';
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
// A curfew that has been adopted with a start date but is not in force yet (set by hand in councils.json).
const pending = (council) => council.rule === 'none' && Boolean(council.upcoming) && council.upcoming_adopted === true;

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

// ---- City guides: only where a city's councils are a clear subset of the state guide (so the page is not a copy of it). ----
const METRO_HUBS = {
  'greater-melbourne': {
    city: 'Melbourne',
    state: 'VIC',
    total: 31,
    slugs: ['banyule', 'boroondara', 'brimbank', 'cardinia', 'casey', 'darebin', 'frankston', 'glen-eira', 'greater-dandenong', 'hobsons-bay', 'kingston', 'knox', 'manningham', 'maribyrnong', 'maroondah', 'melbourne', 'melton', 'merri-bek', 'monash', 'mornington-peninsula', 'nillumbik', 'port-phillip', 'stonnington', 'whitehorse', 'whittlesea', 'wyndham', 'yarra', 'yarra-ranges'],
    unchecked: ['Bayside', 'Hume', 'Moonee Valley'],
    centre: 'melbourne',
  },
};
const metroHandle = (key) => `cat-curfew-${key}`;
const metroList = (key) => {
  const hub = METRO_HUBS[key];
  const list = councils.filter((council) => council.state === hub.state && hub.slugs.includes(council.slug));
  if (list.length !== hub.slugs.length) throw new Error(`${key}: a listed council is missing from councils.json`);
  return list;
};
const METRO_GROUPS = [
  ['24-hour', 'Cats kept in at all times'],
  ['night', 'Overnight curfew'],
  ['partial', 'Rules for some cats or some areas'],
  ['pending', 'Adopted, not yet in force'],
  ['none', 'No curfew in force'],
];
const metroGroupOf = (council) => (pending(council) ? 'pending' : council.rule);
function metroCounts(key) {
  const list = metroList(key);
  const n = (group) => list.filter((council) => metroGroupOf(council) === group).length;
  const parts = [
    [n('24-hour'), 'keep cats in at all times', 'keeps cats in at all times'],
    [n('night'), 'have an overnight curfew', 'has an overnight curfew'],
    [n('partial'), 'have rules for some cats or areas', 'has rules for some cats or areas'],
    [n('pending'), 'have adopted a curfew that has not started', 'has adopted a curfew that has not started'],
    [n('none'), 'have no curfew', 'has no curfew'],
  ]
    .filter(([count]) => count)
    .map(([count, many, one]) => `${count} ${count === 1 ? one : many}`);
  return `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}`;
}
function metroArticle(key) {
  const hub = METRO_HUBS[key];
  const list = metroList(key);
  const state = STATE_NAMES[hub.state];
  const item = (council) => {
    const since = council.since_short || council.in_force_since;
    const bits = [council.rule !== 'none' && (council.hours_short || council.hours), since && `since ${since}`, pending(council) && council.upcoming].filter(Boolean);
    return `  <li data-rule="${esc(council.rule)}"><a href="/pages/${handleFor(council)}"><span>${esc(council.short_name)}</span>${bits.length ? `<small>${esc(bits.join(', '))}</small>` : ''}</a></li>`;
  };
  const groups = METRO_GROUPS.map(([group, heading]) => {
    const members = list.filter((council) => metroGroupOf(council) === group);
    if (!members.length) return '';
    return `<h2>${esc(heading)} (${members.length})</h2>
<ul class="cat-check__list cat-check__list--state">
${members.map(item).join('\n')}
</ul>`;
  }).filter(Boolean).join('\n');
  const centre = councils.find((council) => council.slug === hub.centre);
  const dated = list.filter((council) => council.upcoming || council.enforcement_note);
  return `${crumbs([['Cat curfew checker', '/'], [state, `/pages/${stateHandle(hub.state)}`], [hub.city, null]])}
<p class="cat-check__eyebrow">City guide &middot; ${list.length} of ${hub.total} ${esc(hub.city)} councils checked</p>
<h1 class="cat-check__title">Cat curfew in ${esc(hub.city)}</h1>
<div class="cat-check__answer cat-check__answer--partial">
  <span class="cat-check__answer-label">Is there a cat curfew in ${esc(hub.city)}?</span>
  <strong>It depends on your council</strong>
  <p>${esc(hub.city)} has no single cat curfew. Greater ${esc(hub.city)} is split into ${hub.total} councils and each sets its own rule. Of the ${list.length} we have checked, ${esc(metroCounts(key))}.</p>
</div>
<p>Find your council below. Each one links to its own page with the hours, the start date, what is allowed and the link to the council's own source. Not sure which council you are in? The Victorian Government's <a href="https://www.vic.gov.au/know-your-council" rel="noopener" target="_blank">Know Your Council</a> site finds it from your address.</p>
${groups}
${centre ? `<h2>The City of ${esc(hub.city)} itself</h2>
<p>&ldquo;${esc(hub.city)}&rdquo; can also mean the central council, the City of ${esc(hub.city)}, which covers the CBD and nearby suburbs. ${esc(summary(centre))} <a href="/pages/${handleFor(centre)}">See the City of ${esc(hub.city)} page</a>.</p>` : ''}
${dated.length ? `<h2>Dates and changes to watch in ${esc(hub.city)}</h2>
<ul class="cat-check__ways">
${dated.map((council) => `  <li><strong><a href="/pages/${handleFor(council)}">${esc(council.short_name)}</a>.</strong> ${esc(sentence(council.upcoming || council.enforcement_note))}</li>`).join('\n')}
</ul>` : ''}
<h2>Councils we have not checked yet</h2>
<p>${esc(hub.unchecked.slice(0, -1).join(', '))} and ${esc(hub.unchecked.at(-1))} are also ${esc(hub.city)} councils. We have not been able to confirm their rules on their own websites, so we do not state one. Check the council's website directly, or <a href="/pages/contact">tell us</a> what you find.</p>
<h2>Living near a council boundary</h2>
<p>The rule that applies is the one for the council where the cat lives. Neighbouring ${esc(hub.city)} councils often have different hours, so a move of a few streets can change the rule. <a href="/pages/${stateHandle(hub.state)}">See every ${esc(state)} council we have checked</a>, including regional ones.</p>
<h2>Keeping a cat at home in ${esc(hub.city)}</h2>
<p>Councils with a curfew point owners to the same options: indoors overnight, a <a href="{{ routes.collections_url }}/catios">cat enclosure</a>, cat-proof fencing, or a harness and lead. Indoors, somewhere to climb and scratch such as a <a href="{{ routes.collections_url }}/cat-trees">cat tree</a> helps a cat settle.</p>
<p class="cat-check__source">Checked ${esc(data.checked)} against each council's own page. Councils change these rules, so confirm on the council's page before relying on this summary. It is general information, not legal advice.</p>`;
}

function summary(council) {
  if (council.summary) return council.summary;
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
  if (pending(council)) {
    return `${name} has no cat curfew in force yet, but one has been adopted and is due to start.`;
  }
  return `${name} does not have a cat curfew, going by the council's own page.`;
}

// Visible breadcrumb plus the same trail as structured data. Kept on separate lines so Liquid never sees double braces.
function crumbs(trail) {
  const items = trail
    .map(([name, path], index) =>
      [
        '    {',
        '      "@type": "ListItem",',
        `      "position": ${index + 1},`,
        `      "name": ${JSON.stringify(name)}${path ? ',' : ''}`,
        path ? `      "item": "{{ shop.url }}${path}"` : null,
        '    }',
      ]
        .filter(Boolean)
        .join('\n')
    )
    .join(',\n');
  return `<nav aria-label="Breadcrumb">
<ol class="cat-check__crumbs">
${trail.map(([name, path]) => (path ? `  <li><a href="${path === '/' ? '{{ routes.root_url }}' : path}">${esc(name)}</a></li>` : `  <li aria-current="page">${esc(name)}</li>`)).join('\n')}
</ol>
</nav>
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
${items}
  ]
}
</script>`;
}

const SIBLING_HEADINGS = {
  '24-hour': 'with a 24-hour rule',
  night: 'with an overnight curfew',
  partial: 'with rules for some cats or areas',
  none: 'with no curfew in force',
};

// Up to six other councils in the same state with the same kind of rule, starting after this one in the alphabet.
function siblings(council) {
  const same = councils.filter((other) => other.state === council.state && other.rule === council.rule);
  const at = same.indexOf(council);
  const picked = [...same.slice(at + 1), ...same.slice(0, at)].slice(0, 6);
  if (!picked.length) return '';
  return `<h2>Other ${esc(STATE_NAMES[council.state] || council.state)} councils ${SIBLING_HEADINGS[council.rule]}</h2>
<ul class="cat-check__siblings">
${picked.map((other) => `  <li><a href="/pages/${handleFor(other)}">${esc(other.short_name)}</a></li>`).join('\n')}
</ul>`;
}

// Search description: the answer, then only the details this council's page really has.
function description(council) {
  const has = [
    council.rule !== 'none' && council.hours && 'hours',
    council.in_force_since && 'start date',
    council.fine && 'the fine',
    council.allowed && 'what is allowed',
  ].filter(Boolean);
  const list = has.length > 1 ? `${has.slice(0, -1).join(', ')} and ${has.at(-1)}` : has[0];
  const first = summary(council);
  const tail = `${list ? `See ${list}, with the council's own source. ` : `With the council's own source. `}Checked ${council.checked}.`;
  const short = `Checked ${council.checked} against the council's own page.`;
  return `${first} ${tail}`.length <= 158 ? `${first} ${tail}` : `${first} ${short}`.length <= 165 ? `${first} ${short}` : first;
}

function article(council) {
  const rule = pending(council) ? { answer: 'Not yet' } : { ...RULES[council.rule], ...(council.answer ? { answer: council.answer } : {}) };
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

  const trail = [['Cat curfew checker', '/']];
  if (STATE_HUBS[council.state]) trail.push([state, `/pages/${stateHandle(council.state)}`]);
  trail.push([council.short_name, null]);

  return `${crumbs(trail)}
<p class="cat-check__eyebrow">${esc(state)} &middot; ${esc(council.council)}</p>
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
}
${siblings(council)}${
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
    const badge = pending(council) ? 'Not yet in force' : RULES[council.rule].badge;
    const since = council.since_short || council.in_force_since;
    const bits = [council.rule !== 'none' && (council.hours_short || council.hours), since && `since ${since}`].filter(Boolean);
    return `  <li data-rule="${esc(council.rule)}"><a href="/pages/${handleFor(council)}"><span>${esc(council.short_name)}</span><small>${esc(badge)}${bits.length ? ` &middot; ${esc(bits.join(', '))}` : ''}</small></a></li>`;
  };
  const dated = list.filter((council) => council.upcoming || council.enforcement_note);
  return `${crumbs([['Cat curfew checker', '/'], [state, null]])}
<p class="cat-check__eyebrow">State guide &middot; ${list.length} councils checked</p>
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

// ---- National page: what each state's or territory's law says, with a link to its guide. ----
const NATIONAL_HANDLE = 'cat-containment-laws-australia';
const NATIONAL_ORDER = ['VIC', 'NSW', 'QLD', 'SA', 'WA', 'TAS', 'ACT', 'NT'];
const NATIONAL_SHORT = {
  VIC: 'Set by each council',
  NSW: 'No general requirement',
  QLD: 'Set by each council',
  SA: 'Set by each council',
  WA: 'Set by each council',
  TAS: 'No statewide requirement',
  ACT: 'Set by territory law',
  NT: 'Set by each council',
};

function nationalArticle() {
  const covered = NATIONAL_ORDER.filter((code) => data.states?.[code]?.text);
  const block = (code) => {
    const state = STATE_NAMES[code];
    const note = data.states[code];
    const list = councils.filter((council) => council.state === code);
    const more = STATE_HUBS[code]
      ? `<p><a href="/pages/${stateHandle(code)}">See the ${list.length} ${esc(state)} councils we have checked</a>.</p>`
      : list.length === 1
        ? `<p><a href="/pages/${handleFor(list[0])}">See the ${esc(list[0].short_name)} page</a>.</p>`
        : '';
    return `<h2 id="${code.toLowerCase()}">${esc(state)}</h2>
<p><strong>${esc(NATIONAL_SHORT[code])}.</strong> ${esc(note.text)}${note.source_url ? ` <a href="${esc(note.source_url)}" rel="noopener" target="_blank">Official source</a>.` : ''}</p>
${more}`;
  };
  return `${crumbs([['Cat curfew checker', '/'], ['Cat containment laws', null]])}
<p class="cat-check__eyebrow">Australia &middot; ${covered.length} states and territories</p>
<h1 class="cat-check__title">Cat containment laws in Australia</h1>
<div class="cat-check__answer cat-check__answer--partial">
  <span class="cat-check__answer-label">Is there one national cat curfew?</span>
  <strong>No</strong>
  <p>There is no national cat containment law. Each state and territory has its own Act, and in most of them the actual curfew is made by the local council. This page sets out what each one says, with the official source.</p>
</div>
<h2>At a glance</h2>
<dl class="cat-check__facts">
${covered.map((code) => `  <div><dt><a href="#${code.toLowerCase()}">${esc(STATE_NAMES[code])}</a></dt><dd>${esc(NATIONAL_SHORT[code])}.</dd></div>`).join('\n')}
</dl>
${covered.map(block).join('\n')}
<h2>Northern Territory</h2>
<p>We have not read a territory-wide source, so we do not state a territory rule. Rules there sit in council by-laws: see <a href="/pages/cat-curfew-darwin">Darwin</a> and <a href="/pages/cat-curfew-alice-springs">Alice Springs</a>.</p>
<h2>Curfew or containment: what is the difference?</h2>
<p>Councils use both words. A curfew usually means set hours, most often overnight, when a cat must be on its owner's property. Containment usually means at all times. Either way the rule is about the cat staying on your property, not about locking it in a room: a secure yard, a <a href="{{ routes.collections_url }}/catios">cat enclosure</a> or a harness and lead can all meet it where the council allows.</p>
<h2>Fines</h2>
<p>Fines are set by each council or Act. See <a href="/pages/cat-curfew-fines-australia">the fines councils actually state</a>.</p>
<h2>Find your council</h2>
<p>The law above only tells you who makes the rule. To see whether your own council has one, and its hours and start date, use the <a href="{{ routes.root_url }}">council checker</a>.</p>
<p class="cat-check__source">Checked ${esc(data.checked)} against the legislation and government pages linked above. Laws change, so confirm with the official source before relying on this summary. It is general information, not legal advice.</p>`;
}

// ---- Fines page: only the fines a council or Act actually states, each with its source. ----
const FINES_HANDLE = 'cat-curfew-fines-australia';
function finesArticle() {
  const withFine = councils.filter((council) => council.fine);
  const withRule = councils.filter((council) => council.rule !== 'none');
  const vic = data.states?.VIC;
  return `${crumbs([['Cat curfew checker', '/'], ['Cat curfew fines', null]])}
<p class="cat-check__eyebrow">Australia &middot; ${withFine.length} councils state a fine</p>
<h1 class="cat-check__title">Cat curfew fines in Australia</h1>
<div class="cat-check__answer cat-check__answer--partial">
  <span class="cat-check__answer-label">What is the fine for breaking a cat curfew?</span>
  <strong>It depends on the council</strong>
  <p>There is no single fine. Of the ${withRule.length} councils we have checked that have a cat curfew, a containment rule or cat prohibited areas, ${withFine.length} state a fine on the page we read. The rest do not give an amount, and several say they start with education or a warning.</p>
</div>
<h2>Fines councils state</h2>
<dl class="cat-check__facts">
${withFine.map((council) => `  <div><dt><a href="/pages/${handleFor(council)}">${esc(council.short_name)}</a> (${esc(council.state)})</dt><dd>${esc(sentence(council.fine))} <a href="${esc(council.source_url)}" rel="noopener" target="_blank">Council source</a>, checked ${esc(council.checked)}.</dd></div>`).join('\n')}
</dl>
${vic?.text ? `<h2>Victoria: what the Act allows</h2>
<p>${esc(vic.text)}${vic.source_url ? ` <a href="${esc(vic.source_url)}" rel="noopener" target="_blank">Official source</a>.` : ''}</p>` : ''}
<h2>Why most pages give no amount</h2>
<p>Many councils describe the rule but not the penalty, or say only that an infringement may be issued. Where a council's page gives no amount, our page for that council says &ldquo;not stated&rdquo; instead of guessing. Amounts also change, usually each July, so check the council's page before relying on a figure here.</p>
<h2>Other costs councils mention</h2>
<p>Some councils say a roaming cat can be trapped or impounded, and that the owner pays a release fee to collect it. Some also fine separately for an unregistered cat. These are on the individual council pages where the council states them.</p>
<h2>Check your own council</h2>
<p>Use the <a href="{{ routes.root_url }}">council checker</a> to see your council's rule, hours and source, or read <a href="/pages/${NATIONAL_HANDLE}">what each state's law says</a>.</p>
<p class="cat-check__source">Checked ${esc(data.checked)} against each council's own page. It is general information, not legal advice.</p>`;
}

function stateDescription(code) {
  const full = `${STATE_HUBS[code].lead} ${stateFacts(code).text}`;
  const text = full.length <= 160 ? full : stateFacts(code).text;
  return text.length <= 160 ? text : `${STATE_HUBS[code].lead} ${stateFacts(code).list.length} councils checked, each with its hours, start date and source.`;
}

const header = (what) =>
  `{%- comment -%}\n  Generated by tools/generate-council-pages.mjs from tools/councils.json. Do not edit by hand.\n  ${what}\n{%- endcomment -%}\n`;

// Shopify rejects theme files over 256 KB, so the council articles are written in parts of at most
// ARTICLES_PER_FILE councils per state, and cat-council-article.liquid only picks the right part.
const ARTICLES_PER_FILE = 12;
const articleParts = [];
{
  const byState = {};
  for (const council of councils) (byState[council.state] ??= []).push(council);
  for (const code of Object.keys(byState).sort()) {
    for (let i = 0; i < byState[code].length; i += ARTICLES_PER_FILE) {
      articleParts.push({
        name: `cat-council-article-${code.toLowerCase()}-${i / ARTICLES_PER_FILE + 1}`,
        councils: byState[code].slice(i, i + ARTICLES_PER_FILE),
      });
    }
  }
}
let articles =
  header('Picks the part that holds the written text of one council page, by the page handle.') + '{%- case handle -%}\n';
for (const part of articleParts) {
  articles += `{%- when ${part.councils.map((c) => `'${handleFor(c)}'`).join(', ')} -%}{%- render '${part.name}', handle: handle -%}\n`;
}
let meta = header('The search description of one council page, chosen by the page handle.') + '{%- case handle -%}\n';
for (const council of councils) {
  meta += `{%- when '${handleFor(council)}' -%}${plain(description(council))}\n`;
}
let stateLinks = header('One link per state guide.');
let guides = header('The written part of a state guide or the national laws page, chosen by the page handle.') + '{%- case handle -%}\n';
for (const code of Object.keys(STATE_HUBS)) {
  guides += `{%- when '${stateHandle(code)}' -%}\n${stateArticle(code)}\n`;
  meta += `{%- when '${stateHandle(code)}' -%}${plain(stateDescription(code))}\n`;
  stateLinks += `<a href="/pages/${stateHandle(code)}">${esc(STATE_NAMES[code])}</a>\n`;
}
for (const key of Object.keys(METRO_HUBS)) {
  const hub = METRO_HUBS[key];
  guides += `{%- when '${metroHandle(key)}' -%}\n${metroArticle(key)}\n`;
  meta += `{%- when '${metroHandle(key)}' -%}${plain(`${hub.city} has no single cat curfew: each of its ${hub.total} councils sets its own. See the ${metroList(key).length} we have checked, with hours, start dates and sources.`)}\n`;
  stateLinks += `<a href="/pages/${metroHandle(key)}">${esc(hub.city)}</a>\n`;
}
guides += `{%- when '${NATIONAL_HANDLE}' -%}\n${nationalArticle()}\n`;
guides += `{%- when '${FINES_HANDLE}' -%}\n${finesArticle()}\n`;
meta += `{%- when '${FINES_HANDLE}' -%}Cat curfew fines differ by council. See the fines Australian councils actually state on their own pages, with sources, and why most give no amount.\n`;
guides += '{%- endcase -%}\n';
meta += `{%- when '${NATIONAL_HANDLE}' -%}There is no national cat curfew in Australia. See what each state and territory's law says about keeping cats contained, with official sources. Checked ${plain(data.checked)}.\n`;
stateLinks += `<a href="/pages/${NATIONAL_HANDLE}">All states: the law</a>\n`;
articles += '{%- endcase -%}\n';
meta += '{%- endcase -%}\n';

let links = header('One list item per council, for the checker list.');
for (const council of councils) {
  links += `<li data-council="${esc(`${council.short_name} ${council.council} ${council.state}`.toLowerCase())}" data-rule="${esc(council.rule)}"><a href="/pages/${handleFor(council)}"><span>${esc(council.short_name)}</span><small>${esc(council.state)} &middot; ${esc(pending(council) ? 'Not yet in force' : RULES[council.rule].badge)}${council.rule === 'night' && council.hours ? `, ${esc(council.hours)}` : ''}</small></a></li>\n`;
}

writeFileSync(join(root, 'snippets/cat-council-article.liquid'), articles);
for (const file of readdirSync(join(root, 'snippets'))) {
  if (/^cat-council-article-[a-z]+-\d+\.liquid$/.test(file)) unlinkSync(join(root, 'snippets', file));
}
for (const part of articleParts) {
  let text = header('The written part of council pages, chosen by the page handle.') + '{%- case handle -%}\n';
  for (const council of part.councils) text += `{%- when '${handleFor(council)}' -%}\n${article(council)}\n`;
  text += '{%- endcase -%}\n';
  if (Buffer.byteLength(text) > 200000) throw new Error(`${part.name} is too large for Shopify; lower ARTICLES_PER_FILE`);
  writeFileSync(join(root, `snippets/${part.name}.liquid`), text);
}
writeFileSync(join(root, 'snippets/cat-council-meta.liquid'), meta);
writeFileSync(join(root, 'snippets/cat-council-links.liquid'), links);
writeFileSync(join(root, 'snippets/cat-state-links.liquid'), stateLinks);
writeFileSync(join(root, 'snippets/cat-guide-article.liquid'), guides);

function pageTitle(council) {
  const name = council.short_name;
  if (council.rule === 'none') return pending(council) ? `Cat curfew in ${name}: start date and rules` : `Does ${name} have a cat curfew? Council rules checked`;
  if (council.rule === 'partial' && !council.hours) return `Does ${name} have a cat curfew? Council rules checked`;
  return council.fine ? `Cat curfew in ${name}: hours, rules and fines` : `Cat curfew in ${name}: hours and rules`;
}

// The list of pages to create in Shopify (title, handle, template "council-cat").
const pages = councils.map((council) => ({
  title: pageTitle(council),
  handle: handleFor(council),
}));
for (const code of Object.keys(STATE_HUBS)) {
  pages.push({ title: `Cat curfew in ${STATE_NAMES[code]}: rules by council`, handle: stateHandle(code) });
}
for (const key of Object.keys(METRO_HUBS)) {
  pages.push({ title: `Cat curfew in ${METRO_HUBS[key].city}: all ${metroList(key).length} councils checked`, handle: metroHandle(key) });
}
pages.push({ title: 'Cat containment laws in Australia, state by state', handle: NATIONAL_HANDLE });
pages.push({ title: 'Cat curfew fines in Australia: what councils state', handle: FINES_HANDLE });
writeFileSync(join(root, 'tools/council-pages.json'), `${JSON.stringify(pages, null, 2)}\n`);
console.log(`${councils.length} councils written.`);
