// Small SVG chart builders. No library: the site stays light and every chart
// is drawn from the figures in data.js, so the first load stays small.

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const PINE = '#14532d';
const TERRA = '#b4481f';
const GOLD = '#9a7418';
const GRID = '#e2dcc9';
const INK = '#1e2a22';
const MUTED = '#5d675f';

function niceTicks(min, max, count = 4) {
  const span = max - min || 1;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const rounded = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = rounded * mag;
  const lo = Math.floor(min / size) * size;
  const out = [];
  for (let v = lo; v <= max + size * 0.01; v += size) out.push(v);
  return out;
}

// A line chart with labelled points. values: [{label, value}], fmt formats a value.
export function lineChart({ values, fmt, color = PINE, height = 240, ymin = null, ymax = null }) {
  const w = 760;
  const h = height;
  const padL = 56;
  const padR = 14;
  const padT = 26;
  const padB = 34;
  const vals = values.map((v) => v.value);
  const lo = ymin ?? Math.min(...vals);
  const hi = ymax ?? Math.max(...vals);
  const span = hi - lo || 1;
  const x = (i) => padL + ((w - padL - padR) * i) / (values.length - 1);
  const y = (v) => padT + ((h - padT - padB) * (hi - v)) / span;
  const ticks = niceTicks(lo, hi);
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v.value).toFixed(1)}`).join(' ');
  const grid = ticks
    .map(
      (t) =>
        `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/><text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${esc(fmt(t))}</text>`,
    )
    .join('');
  const labels = values
    .map((v, i) => `<text x="${x(i)}" y="${h - 10}" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(v.label)}</text>`)
    .join('');
  const dots = values
    .map(
      (v, i) =>
        `<circle cx="${x(i)}" cy="${y(v.value)}" r="4" fill="#fffdf7" stroke="${color}" stroke-width="2.5"/><text x="${x(i)}" y="${y(v.value) - 10}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${esc(fmt(v.value))}</text>`,
    )
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart: ${esc(values.map((v) => `${v.label} ${fmt(v.value)}`).join(', '))}" preserveAspectRatio="xMidYMid meet" class="chart-svg"><g>${grid}<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${labels}</g></svg>`;
}

// Vertical bars with a value on top of each bar.
export function barChart({ values, fmt, color = PINE, height = 240 }) {
  const w = 760;
  const h = height;
  const padL = 56;
  const padR = 14;
  const padT = 30;
  const padB = 34;
  const vals = values.map((v) => v.value);
  const hi = Math.max(...vals) * 1.08;
  const lo = Math.min(0, ...vals);
  const span = hi - lo || 1;
  const slot = (w - padL - padR) / values.length;
  const bw = Math.min(54, slot * 0.62);
  const y = (v) => padT + ((h - padT - padB) * (hi - v)) / span;
  const ticks = niceTicks(lo, hi);
  const grid = ticks
    .map(
      (t) =>
        `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/><text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${esc(fmt(t))}</text>`,
    )
    .join('');
  const bars = values
    .map((v, i) => {
      const cx = padL + slot * i + slot / 2;
      const negative = v.value < 0;
      const top = negative ? y(0) : y(v.value);
      const bottom = negative ? y(v.value) : y(0);
      const fill = negative ? TERRA : color;
      return `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, bottom - top).toFixed(1)}" fill="${fill}" rx="2"/><text x="${cx}" y="${(negative ? bottom + 16 : top - 8).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${esc(fmt(v.value))}</text><text x="${cx}" y="${h - 10}" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(v.label)}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart: ${esc(values.map((v) => `${v.label} ${fmt(v.value)}`).join(', '))}" preserveAspectRatio="xMidYMid meet" class="chart-svg"><g>${grid}${bars}</g></svg>`;
}

// Horizontal bars: a labelled row per item, the bar sized to the largest value.
export function hbars({ items, fmt, color = PINE }) {
  const max = Math.max(...items.map((i) => i.value));
  return `<ul class="hbars">${items
    .map(
      (i) => `<li><span class="hbar-label">${esc(i.label)}</span><span class="hbar-track"><span class="hbar-fill" style="width:${((i.value / max) * 100).toFixed(1)}%;background:${color}"></span></span><span class="hbar-value">${esc(fmt(i.value))}</span></li>`,
    )
    .join('')}</ul>`;
}

// A donut: segments share a ring, with a legend beside it.
export function donut({ segments, centerTop, centerBottom }) {
  const total = segments.reduce((s, g) => s + g.value, 0);
  const colors = [PINE, TERRA, GOLD, '#2f6f4f', '#7a8b6f', '#c9b896'];
  const r = 78;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const rings = segments
    .map((g, i) => {
      const frac = g.value / total;
      const dash = `${(frac * c).toFixed(1)} ${(c - frac * c).toFixed(1)}`;
      const el = `<circle cx="100" cy="100" r="${r}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="30" stroke-dasharray="${dash}" stroke-dashoffset="${(-offset * c).toFixed(1)}" />`;
      offset += frac;
      return el;
    })
    .join('');
  const legend = segments
    .map(
      (g, i) =>
        `<li><span class="swatch" style="background:${colors[i % colors.length]}"></span><span class="legend-name">${esc(g.name)}</span><span class="legend-value">${g.value.toFixed(2)}%</span></li>`,
    )
    .join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 200 200" role="img" aria-label="Shares of GDP: ${esc(segments.map((g) => `${g.name} ${g.value.toFixed(2)} percent`).join(', '))}" class="donut-svg"><g transform="rotate(-90 100 100)">${rings}</g><text x="100" y="96" text-anchor="middle" font-size="22" font-weight="700" fill="${INK}">${esc(centerTop)}</text><text x="100" y="118" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(centerBottom)}</text></svg><ul class="legend">${legend}</ul></div>`;
}

export { PINE, TERRA, GOLD };
