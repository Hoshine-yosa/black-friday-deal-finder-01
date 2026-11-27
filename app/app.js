// DealHunt app: renders the deals, and wires up search + filters + sort.
// All maths (discount %, saving $) is computed from the two prices in deals.js,
// so a card can never show a discount that does not match its prices.
import { DEALS, CHECKED, CYBER_MONDAY } from './deals.js';

const $ = (id) => document.getElementById(id);
const grid = $('grid'), countEl = $('count'), emptyEl = $('empty');

const money = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const pctOff = (d) => Math.round((1 - d.sale / d.was) * 100);
const saved = (d) => d.was - d.sale;

// Honest "is it really a deal" signal, from the discount depth alone.
function verdict(d) {
  const p = pctOff(d);
  if (p >= 50) return ['hot', '🔥 Rare low', 'Half price or better vs the usual price.'];
  if (p >= 35) return ['good', '✅ Strong deal', 'A deep cut vs the usual price.'];
  if (p >= 20) return ['ok', '👍 Solid saving', 'A real saving, not a record low.'];
  return ['meh', '⚠️ Routine sale', 'A small cut — only buy if you need it now.'];
}

function card(d) {
  const [cls, label, why] = verdict(d);
  const el = document.createElement('article');
  el.className = 'card';
  el.innerHTML =
    '<div class="tags"><span class="cat">' + d.c + '</span><span class="store">' + d.s + '</span></div>' +
    '<h2>' + d.n + '</h2>' +
    '<div class="price-row"><span class="sale">' + money(d.sale) + '</span>' +
    '<span class="was">was ' + money(d.was) + '</span>' +
    '<span class="off">−' + pctOff(d) + '%</span></div>' +
    '<p class="save">You save ' + money(saved(d)) + '</p>' +
    '<span class="pill ' + cls + '" title="' + why + '">' + label + '</span>' +
    (d.note ? '<p class="note">' + d.note + '</p>' : '') +
    '<p class="checked">✓ Checked ' + CHECKED + ' · Source: <b>' + d.src + '</b></p>' +
    '<a class="visit" href="' + d.url + '" target="_blank" rel="noopener">View at ' + d.s + ' →</a>';
  return el;
}

function fillSelect(el, values) {
  for (const v of values) {
    const o = document.createElement('option');
    o.value = v; o.textContent = v; el.appendChild(o);
  }
}
fillSelect($('cat'), [...new Set(DEALS.map((d) => d.c))].sort());
fillSelect($('store'), [...new Set(DEALS.map((d) => d.s))].sort());

// Stats strip: deals, stores, best discount, average discount.
const best = Math.max(...DEALS.map(pctOff));
const avg = Math.round(DEALS.reduce((a, d) => a + pctOff(d), 0) / DEALS.length);
$('stats').innerHTML =
  '<div><dt>verified deals</dt><dd>' + DEALS.length + '</dd></div>' +
  '<div><dt>stores</dt><dd>' + new Set(DEALS.map((d) => d.s)).size + '</dd></div>' +
  '<div><dt>biggest discount</dt><dd>−' + best + '%</dd></div>' +
  '<div><dt>average discount</dt><dd>−' + avg + '%</dd></div>' +
  '<div><dt>Cyber Monday ends</dt><dd>' + CYBER_MONDAY + '</dd></div>';

// State lives in the URL hash, so a filtered view is a shareable link and the
// screenshots show real filtered states of the same page.
function readState() {
  const p = new URLSearchParams(location.hash.slice(1));
  return { q: p.get('q') || '', cat: p.get('cat') || '', store: p.get('store') || '',
    min: Number(p.get('min') || 0), sort: p.get('sort') || 'pct' };
}
function writeState(s) {
  const p = new URLSearchParams();
  if (s.q) p.set('q', s.q);
  if (s.cat) p.set('cat', s.cat);
  if (s.store) p.set('store', s.store);
  if (s.min) p.set('min', String(s.min));
  if (s.sort !== 'pct') p.set('sort', s.sort);
  history.replaceState(null, '', '#' + p.toString());
}

function applyFilters() {
  const s = readState();
  $('q').value = s.q; $('cat').value = s.cat; $('store').value = s.store;
  $('min').value = String(s.min); $('sort').value = s.sort;
  const q = s.q.trim().toLowerCase();
  let list = DEALS.filter((d) =>
    (!q || (d.n + ' ' + d.s + ' ' + d.c).toLowerCase().includes(q)) &&
    (!s.cat || d.c === s.cat) && (!s.store || d.s === s.store) && pctOff(d) >= s.min);
  const sorts = { pct: (a, b) => pctOff(b) - pctOff(a), save: (a, b) => saved(b) - saved(a),
    price: (a, b) => a.sale - b.sale, name: (a, b) => a.n.localeCompare(b.n) };
  list = [...list].sort(sorts[s.sort] || sorts.pct);
  grid.replaceChildren(...list.map(card));
  emptyEl.hidden = list.length > 0;
  countEl.textContent = list.length === DEALS.length
    ? 'Showing all ' + DEALS.length + ' deals, biggest discount first.'
    : 'Showing ' + list.length + ' of ' + DEALS.length + ' deals.';
}

function currentState() {
  return { q: $('q').value, cat: $('cat').value, store: $('store').value,
    min: Number($('min').value), sort: $('sort').value };
}
for (const id of ['q', 'cat', 'store', 'min', 'sort']) {
  $(id).addEventListener('input', () => { writeState(currentState()); applyFilters(); });
}
$('reset').addEventListener('click', () => {
  history.replaceState(null, '', '#');
  $('q').value = ''; $('cat').value = ''; $('store').value = '';
  $('min').value = '0'; $('sort').value = 'pct';
  applyFilters();
});
addEventListener('hashchange', applyFilters);
applyFilters();
