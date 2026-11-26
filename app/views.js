// Page templates. Each page names the source and year of every figure it
// shows, and every link on it goes somewhere real on this site.

import {
  AGE_STRUCTURE, GDP_SERIES, HDI_SERIES, HEADLINE, INFLATION_SERIES, ISLANDS,
  META, PEOPLE_FACTS, POPULATION_SERIES, POVERTY_SERIES, RELEASES, SECTORS,
  SOURCES, TRADE_2024, UNEMPLOYMENT_SERIES, fmtInt, fmtMillions, fmtShare,
} from './data.js';
import { PROVINCES, ISLAND_FILTERS } from './provinces.js';
import { barChart, donut, esc, hbars, lineChart } from './charts.js';

const sourceLine = (s) => `<p class="source">Source: ${esc(s)}</p>`;
const sectionHead = (kicker, title, intro) =>
  `<p class="kicker">${esc(kicker)}</p><h1>${esc(title)}</h1>${intro ? `<p class="lede">${intro}</p>` : ''}`;

function statTiles(items, four = false) {
  return `<div class="tiles${four ? ' tiles-4' : ''}">${items
    .map(
      (t) => `<article class="tile"><p class="tile-label">${esc(t.label)}</p><p class="tile-value">${esc(t.value)}</p><p class="tile-note">${esc(t.note ?? '')}</p><p class="tile-source">${esc(t.source)}</p></article>`,
    )
    .join('')}</div>`;
}

function panel(title, body, source) {
  return `<section class="panel"><h2>${esc(title)}</h2>${body}${source ? sourceLine(source) : ''}</section>`;
}

export function overview() {
  const top5 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `
${sectionHead('Indonesia in figures · Updated ' + META.updated, 'Indonesia, counted.', 'One country, 38 provinces, 17,508 islands. The figures that matter, each with its source and year, kept in one place and kept current.')}
${statTiles(HEADLINE)}
<div class="grid-2">
${panel('The economy keeps growing', lineChart({ values: GDP_SERIES.slice(4).map((g) => ({ label: String(g.year), value: g.growth })), fmt: (v) => `${v.toFixed(2)}%`, height: 220 }), 'BPS, 2019–2024. Real GDP growth, year on year. The 2020 dip is the pandemic year.')}
${panel('More people every year', lineChart({ values: POPULATION_SERIES.map((p) => ({ label: String(p.year), value: p.value })), fmt: (v) => `${v.toFixed(1)}m`, height: 220 }), 'BPS. 2010 and 2020 are censuses; 2015 is the intercensal survey; 2024 and 2025 are mid-year estimates.')}
</div>
<div class="grid-2">
${panel(
  'Where people live',
  hbars({ items: ISLANDS.map((i) => ({ label: i.name, value: i.value })), fmt: (v) => `${fmtMillions(v)} · ${fmtShare(v, META.nationalPop2025)}` }),
  'BPS, mid-2025. Java holds 55.6% of the country on 6.7% of its land.',
)}
<section class="panel"><h2>Latest releases</h2><ul class="releases">${RELEASES.map(
    (r) => `<li><span class="release-date">${esc(r.date)}</span><span><strong>${esc(r.title)}</strong> — ${esc(r.detail)} <span class="tile-source">${esc(r.source)}</span></span></li>`,
  ).join('')}</ul></section>
</div>
${panel(
  'The five largest provinces',
  `<ol class="ranked">${top5.map((p, i) => `<li><span class="rank">${i + 1}</span><a href="#/provinces">${esc(p.en)}</a><span class="rank-value">${fmtMillions(p.pop)} · ${fmtShare(p.pop, META.nationalPop2025)}</span></li>`).join('')}</ol><p class="more-link"><a href="#/provinces">Explore all 38 provinces &rarr;</a></p>`,
  'BPS, mid-2025.',
)}
<p class="fineprint">Sensus is an independent reference site. It is not affiliated with Badan Pusat Statistik. Figures are rounded; see <a href="#/sources">Sources and methods</a>.</p>`;
}

export function population() {
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  return `
${sectionHead('People', '284.4 million people, on 17,508 islands.', 'Indonesia is the world\u2019s fourth most populous country. Most of its people live on Java, the youngest provinces are in Papua, and the population is still growing by about one percent a year.')}
${statTiles([
  { label: 'Population', value: '284.4 million', note: 'Mid-2025 estimate', source: 'BPS, 2025' },
  { label: 'Population density', value: '150 people / km²', note: 'Land area 1,890,180 km²', source: 'BPS, 2025' },
  { label: 'Share living on Java', value: '55.6%', note: '158.1 million people', source: 'BPS, 2025' },
  { label: 'Total fertility rate', value: '2.14', note: 'Children per woman', source: 'BPS, 2024' },
], true)}
<div class="grid-2">
${panel('Population, 2010–2025', lineChart({ values: POPULATION_SERIES.map((p) => ({ label: String(p.year), value: p.value })), fmt: (v) => `${v.toFixed(1)}m`, height: 230 }), 'BPS. 2010 and 2020 are censuses; 2015 is the intercensal survey; 2024 and 2025 are mid-year estimates.')}
${panel('Age structure, 2024', hbars({ items: AGE_STRUCTURE.map((a) => ({ label: `${a.group} — ${a.note}`, value: a.value })), fmt: (v) => `${v.toFixed(1)}%` }), 'BPS population projection, 2024. Shares are rounded; they sum to 100%.')}
</div>
${panel(
  'The ten largest provinces',
  hbars({ items: top10.map((p) => ({ label: p.en, value: p.pop })), fmt: (v) => fmtMillions(v) }),
  'BPS, mid-2025. Three provinces on Java hold 45.9% of the country.',
)}
<p class="more-link"><a href="#/provinces">See the full table of 38 provinces &rarr;</a></p>`;
}

export function economy(range) {
  const years = range === '10' ? GDP_SERIES : GDP_SERIES.slice(5);
  return `
${sectionHead('Economy', 'A Rp 22,139 trillion economy, growing 5.03% a year.', 'Indonesia is the largest economy in Southeast Asia and the world\u2019s 16th largest. Manufacturing is its biggest industry; household spending is its biggest engine.')}
${statTiles([
  { label: 'GDP, current prices', value: 'Rp 22,139 trillion', note: '2024', source: 'BPS, 2024' },
  { label: 'GDP per person', value: 'Rp 78.6 million', note: 'US$4,960 in 2024', source: 'BPS, 2024' },
  { label: 'Growth', value: '5.03%', note: '2024, year on year', source: 'BPS, 2024' },
  { label: 'Inflation', value: '1.57%', note: 'Consumer prices, 2024', source: 'BPS, 2024' },
], true)}
${panel(
  'GDP at current prices',
  `<div class="toggle" role="group" aria-label="Years shown"><button type="button" data-range="5" aria-pressed="${range === '5'}" class="${range === '5' ? 'active' : ''}">2019–2024</button><button type="button" data-range="10" aria-pressed="${range === '10'}" class="${range === '10' ? 'active' : ''}">2015–2024</button></div>` +
    barChart({ values: years.map((g) => ({ label: String(g.year), value: g.nominal })), fmt: (v) => fmtInt(v), height: 250 }),
  'BPS. Rupiah trillion, current prices.',
)}
<div class="grid-2">
${panel('Growth, year on year', lineChart({ values: GDP_SERIES.map((g) => ({ label: String(g.year), value: g.growth })), fmt: (v) => `${v.toFixed(2)}%`, height: 220, ymin: -3, ymax: 6 }), 'BPS, 2015–2024. Real GDP growth.')}
${panel('What makes up the economy', donut({ segments: SECTORS, centerTop: '100%', centerBottom: 'of GDP, 2024' }), 'BPS, 2024. Shares of GDP at current prices.')}
</div>
<div class="grid-2">
${panel('Inflation, 2019–2024', lineChart({ values: INFLATION_SERIES.map((g) => ({ label: String(g.year), value: g.value })), fmt: (v) => `${v.toFixed(2)}%`, height: 220 }), 'BPS. Consumer price inflation, annual average. The 2022 spike followed the fuel-price adjustment.')}
<section class="panel"><h2>Trade, 2024</h2><dl class="facts"><div><dt>Exports</dt><dd>US$${TRADE_2024.exports.toFixed(2)} billion</dd></div><div><dt>Imports</dt><dd>US$${TRADE_2024.imports.toFixed(2)} billion</dd></div><div><dt>Trade surplus</dt><dd>US$${TRADE_2024.surplus.toFixed(2)} billion</dd></div></dl>${sourceLine('BPS, 2024.')}</section>
</div>`;
}

export function people() {
  return `
${sectionHead('People', 'Living standards are rising, unevenly.', 'Poverty is at its lowest on record and unemployment at its lowest in 30 years, but one in five children under five is still stunted and the rural poverty rate is nearly twice the urban one.')}
${statTiles([
  { label: 'Poverty rate', value: '8.47%', note: '23.85 million people, March 2025', source: 'BPS, 2025' },
  { label: 'Unemployment', value: '4.76%', note: 'Lowest since 1995, February 2025', source: 'BPS, 2025' },
  { label: 'Human Development Index', value: '75.02', note: 'Up from 74.39 in 2023', source: 'BPS, 2024' },
  { label: 'Life expectancy', value: '74.2 years', note: 'At birth, 2024', source: 'BPS, 2024' },
])}
<div class="grid-2">
${panel('Poverty is falling', lineChart({ values: POVERTY_SERIES.map((p) => ({ label: String(p.year), value: p.value })), fmt: (v) => `${v.toFixed(2)}%`, height: 220 }), 'BPS. Poverty rate each March. Urban 6.73%, rural 11.03% in March 2025.')}
${panel('Unemployment is falling too', lineChart({ values: UNEMPLOYMENT_SERIES.map((p) => ({ label: String(p.year), value: p.value })), fmt: (v) => `${v.toFixed(2)}%`, height: 220 }), 'BPS. Open unemployment rate each February. The 2021 peak is the pandemic.')}
</div>
${panel('Human Development Index, 2020–2024', barChart({ values: HDI_SERIES.map((g) => ({ label: String(g.year), value: g.value })), fmt: (v) => v.toFixed(2), height: 220 }), 'BPS. HDI combines health, education and income; 75.02 is high human development.')}
<section class="panel"><h2>Health, education and daily life</h2><dl class="facts facts-3">${PEOPLE_FACTS.map(
    (f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}${f.note ? ` <span class="fact-note">${esc(f.note)}</span>` : ''}</dd><dd class="fact-source">${esc(f.source)}</dd></div>`,
  ).join('')}</dl></section>`;
}

export function provinces(state, rows, selected) {
  const total = META.nationalPop2025;
  const detail = selected
    ? `<section class="panel detail" id="province-detail"><h2>${esc(selected.en)} <span class="detail-id">${esc(selected.id)}</span></h2><p class="lede">Capital ${esc(selected.capital)} · ${esc(selected.island)}</p><div class="tiles">${[
        { label: 'Population', value: fmtInt(selected.pop), note: `Rank ${state.rankOf(selected)} of 38`, source: 'BPS, mid-2025' },
        { label: 'Share of Indonesia', value: fmtShare(selected.pop, total), note: `${fmtMillions(selected.pop)} people`, source: 'BPS, mid-2025' },
        { label: 'Land area', value: `${fmtInt(selected.area)} km²`, note: `${fmtShare(selected.area, META.landAreaKm2)} of the country`, source: 'BPS, 2025' },
        { label: 'Density', value: `${fmtInt(selected.pop / selected.area)} / km²`, note: 'People per square kilometre', source: 'Computed from BPS figures' },
      ].map((t) => `<article class="tile"><p class="tile-label">${esc(t.label)}</p><p class="tile-value">${esc(t.value)}</p><p class="tile-note">${esc(t.note)}</p><p class="tile-source">${esc(t.source)}</p></article>`).join('')}</div><div class="hbar-row"><span class="hbar-label">Share of the country</span><span class="hbar-track"><span class="hbar-fill" style="width:${((selected.pop / total) * 100).toFixed(1)}%"></span></span><span class="hbar-value">${fmtShare(selected.pop, total)}</span></div></section>`
    : `<section class="panel detail"><h2>Pick a province</h2><p class="lede">Select any row in the table to see its population, share, area and density here.</p></section>`;
  return `
${sectionHead('Provinces', 'All 38 provinces, in one table.', 'Search by name, filter by island, sort by any column. Select a row for the detail. Population and area are BPS mid-2025 estimates.')}
${detail}
<section class="panel"><h2>Explorer</h2>
<div class="controls">
<label class="search-label" for="prov-search">Search provinces</label>
<input id="prov-search" type="search" placeholder="Type a province name, in English or Indonesian…" value="${esc(state.query)}" autocomplete="off">
<div class="filter-row" role="group" aria-label="Filter by island">${ISLAND_FILTERS.map(
    (f) => `<button type="button" data-island="${esc(f)}" aria-pressed="${state.island === f}" class="${state.island === f ? 'active' : ''}">${esc(f)}</button>`,
  ).join('')}</div>
<div class="sort-row"><label for="prov-sort">Sort by</label><select id="prov-sort"><option value="pop-desc" ${state.sort === 'pop-desc' ? 'selected' : ''}>Population, largest first</option><option value="pop-asc" ${state.sort === 'pop-asc' ? 'selected' : ''}>Population, smallest first</option><option value="name" ${state.sort === 'name' ? 'selected' : ''}>Name, A to Z</option><option value="area-desc" ${state.sort === 'area-desc' ? 'selected' : ''}>Area, largest first</option><option value="density-desc" ${state.sort === 'density-desc' ? 'selected' : ''}>Density, highest first</option></select><span class="count" id="prov-count">${rows.length} of 38 provinces</span></div>
</div>
<div class="table-wrap"><table><thead><tr><th scope="col">#</th><th scope="col">Province</th><th scope="col">Capital</th><th scope="col">Island</th><th scope="col" class="num">Population</th><th scope="col" class="num">Share</th><th scope="col" class="num">Area (km²)</th><th scope="col" class="num">Density / km²</th></tr></thead><tbody>
${rows.length
    ? rows.map((p, i) => `<tr data-prov="${esc(p.en)}" tabindex="0" class="${selected && selected.en === p.en ? 'selected' : ''}"><td>${i + 1}</td><td><strong>${esc(p.en)}</strong><br><span class="muted">${esc(p.id)}</span></td><td>${esc(p.capital)}</td><td>${esc(p.island)}</td><td class="num">${fmtInt(p.pop)}</td><td class="num">${fmtShare(p.pop, total)}</td><td class="num">${fmtInt(p.area)}</td><td class="num">${fmtInt(p.pop / p.area)}</td></tr>`).join('')
    : `<tr><td colspan="8">No province matches “${esc(state.query)}”. Try a shorter search, or clear the island filter.</td></tr>`}
</tbody></table></div>
${sourceLine('BPS, mid-2025. Density is computed from the published population and land area.')}
</section>`;
}

export function sources() {
  return `
${sectionHead('Sources and methods', 'Where every number comes from.', 'A statistics site is only as good as its sources. Every figure on this site names its publisher and year where it appears; this page collects them in one place.')}
<section class="panel"><h2>Sources</h2><div class="table-wrap"><table><thead><tr><th scope="col">Publisher</th><th scope="col">What it covers</th><th scope="col">Years</th><th scope="col">Note</th></tr></thead><tbody>
${SOURCES.map((s) => `<tr><td><strong>${esc(s.publisher)}</strong></td><td>${esc(s.what)}</td><td>${esc(s.years)}</td><td>${esc(s.note)}</td></tr>`).join('')}
</tbody></table></div></section>
<section class="panel"><h2>Methods and notes</h2><ul class="notes">
<li>Population figures for 2010 and 2020 are census counts; 2015 is the intercensal survey; later years are mid-year estimates.</li>
<li>Provincial population and area are BPS mid-2025 estimates. Density is population divided by land area, computed here from the published figures.</li>
<li>GDP is at current prices unless a chart says otherwise. Growth is real GDP growth, year on year.</li>
<li>Poverty is measured each March, unemployment each February, following the BPS survey calendar.</li>
<li>Figures are rounded for display; shares may not sum to exactly 100%.</li>
<li>Sensus is an independent reference site and is not affiliated with Badan Pusat Statistik or any government body.</li>
</ul></section>
<section class="panel"><h2>How to cite a figure</h2><p class="lede">“Population of West Java, 50.8 million (BPS, mid-2025), via Sensus, Indonesia in Figures, November 2026.” Give the publisher and year with the number, as this site does.</p></section>`;
}

export function missing() {
  return `
<p class="kicker">Not found</p><h1>There is no page at this address.</h1><p class="lede">The site has six pages: <a href="#/">Overview</a>, <a href="#/population">Population</a>, <a href="#/economy">Economy</a>, <a href="#/people">People</a>, <a href="#/provinces">Provinces</a> and <a href="#/sources">Sources and methods</a>.</p>`;
}
