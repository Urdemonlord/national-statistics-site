// Sensus: hash router and the controls that must work — the province
// explorer (search, island filter, sort, row detail) and the economy
// year-range toggle. window.__shotReady tells a screenshot script the
// page has finished rendering.
//
//   #/                Overview
//   #/population      Population
//   #/economy         Economy
//   #/people          People: health, education, welfare
//   #/provinces       Province explorer
//   #/sources         Sources and methods

import { META } from './data.js';
import { PROVINCES } from './provinces.js';
import { economy, missing, overview, people, population, provinces, sources } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-nav]')];

const state = {
  query: '',
  island: 'All',
  sort: 'pop-desc',
  selected: PROVINCES.find((p) => p.en === 'West Java') ?? null,
  economyRange: '5',
};

const rankOf = (p) => [...PROVINCES].sort((a, b) => b.pop - a.pop).findIndex((x) => x.en === p.en) + 1;

function filteredProvinces() {
  const q = state.query.trim().toLowerCase();
  let rows = PROVINCES.filter(
    (p) =>
      (state.island === 'All' || p.island === state.island) &&
      (q === '' || p.en.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)),
  );
  const by = {
    'pop-desc': (a, b) => b.pop - a.pop,
    'pop-asc': (a, b) => a.pop - b.pop,
    name: (a, b) => a.en.localeCompare(b.en),
    'area-desc': (a, b) => b.area - a.area,
    'density-desc': (a, b) => b.pop / b.area - a.pop / a.area,
  }[state.sort];
  return rows.sort(by);
}

function renderProvinces() {
  const rows = filteredProvinces();
  const viewState = { ...state, rankOf };
  app.innerHTML = provinces(viewState, rows, state.selected);

  const search = document.getElementById('prov-search');
  search.addEventListener('input', () => {
    state.query = search.value;
    renderProvinces();
    const again = document.getElementById('prov-search');
    again.focus();
    again.setSelectionRange(again.value.length, again.value.length);
  });
  document.getElementById('prov-sort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderProvinces();
  });
  app.querySelectorAll('[data-island]').forEach((b) =>
    b.addEventListener('click', () => {
      state.island = b.dataset.island;
      renderProvinces();
    }),
  );
  const selectRow = (tr) => {
    const found = PROVINCES.find((p) => p.en === tr.dataset.prov);
    if (!found) return;
    state.selected = state.selected && state.selected.en === found.en ? null : found;
    renderProvinces();
    const detail = document.getElementById('province-detail');
    if (detail && state.selected) detail.scrollIntoView({ block: 'nearest' });
  };
  app.querySelectorAll('tr[data-prov]').forEach((tr) => {
    tr.addEventListener('click', () => selectRow(tr));
    tr.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectRow(tr);
      }
    });
  });
}

function renderEconomy() {
  app.innerHTML = economy(state.economyRange);
  app.querySelectorAll('[data-range]').forEach((b) =>
    b.addEventListener('click', () => {
      state.economyRange = b.dataset.range;
      renderEconomy();
    }),
  );
}

const TITLES = {
  '': 'Sensus — Indonesia in Figures',
  population: 'Population | Sensus',
  economy: 'Economy | Sensus',
  people: 'People | Sensus',
  provinces: 'Provinces | Sensus',
  sources: 'Sources and methods | Sensus',
};

function render() {
  window.__shotReady = false;
  const route = (location.hash.match(/^#\/([^/?]+)/) || [])[1] || '';
  document.title = TITLES[route] ?? 'Not found | Sensus';
  navLinks.forEach((a) => {
    const on = (a.dataset.nav || '') === route;
    if (on) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
    a.classList.toggle('active', on);
  });
  if (route === '') app.innerHTML = overview();
  else if (route === 'population') app.innerHTML = population();
  else if (route === 'economy') renderEconomy();
  else if (route === 'people') app.innerHTML = people();
  else if (route === 'provinces') renderProvinces();
  else if (route === 'sources') app.innerHTML = sources();
  else app.innerHTML = missing();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();

// Sanity the numbers agree: the 38 provinces must sum to the national total.
const sum = PROVINCES.reduce((s, p) => s + p.pop, 0);
if (sum !== META.nationalPop2025) console.warn('province sum', sum, '!= national', META.nationalPop2025);
