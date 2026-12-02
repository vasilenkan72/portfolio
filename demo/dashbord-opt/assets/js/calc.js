// Aggregates over operations. Dates are ISO strings, ranges inclusive. No DOM.
import { addDays, bucketOf, monthKeys, monthLabel } from './period.js';

const inRange = (o, from, to) => o.date >= from && o.date <= to;
const r2 = (x) => Math.round(x * 100) / 100;

export function totals(ops, from, to) {
  let inflow = 0, outflow = 0;
  for (const o of ops) {
    if (!inRange(o, from, to)) continue;
    if (o.amount > 0) inflow += o.amount; else outflow -= o.amount;
  }
  return { inflow: r2(inflow), outflow: r2(outflow), net: r2(inflow - outflow) };
}

export function balanceAt(state, iso) {
  let b = state.openingBalance;
  for (const o of state.ops) if (o.date <= iso) b += o.amount;
  return r2(b);
}

export function change(cur, prev) {
  if (!prev) return null;
  return (cur - prev) / Math.abs(prev);
}

function groupSum(ops, from, to, sign, keyFn) {
  const m = new Map();
  let total = 0;
  for (const o of ops) {
    if (!inRange(o, from, to) || Math.sign(o.amount) !== sign) continue;
    const v = Math.abs(o.amount);
    m.set(keyFn(o), (m.get(keyFn(o)) ?? 0) + v);
    total += v;
  }
  return { list: [...m].map(([k, sum]) => ({ k, sum: r2(sum) })).sort((a, b) => b.sum - a.sum), total };
}

export function byArticle(ops, from, to, sign) {
  return groupSum(ops, from, to, sign, (o) => o.article).list.map(({ k, sum }) => ({ article: k, sum }));
}

export function topCounterparties(ops, from, to, sign, n = 10) {
  const { list, total } = groupSum(ops, from, to, sign, (o) => o.counterparty);
  return list.slice(0, n).map(({ k, sum }) => ({ name: k, sum, share: total ? sum / total : 0 }));
}

export function series(ops, from, to, bucket) {
  const points = new Map();
  for (let d = from; d <= to; d = addDays(d, 1)) {
    const b = bucketOf(d, bucket);
    if (!points.has(b.key)) points.set(b.key, { label: b.label, inflow: 0, outflow: 0 });
  }
  for (const o of ops) {
    if (!inRange(o, from, to)) continue;
    const p = points.get(bucketOf(o.date, bucket).key);
    if (o.amount > 0) p.inflow += o.amount; else p.outflow -= o.amount;
  }
  return [...points.values()].map((p) => ({ ...p, inflow: r2(p.inflow), outflow: r2(p.outflow) }));
}

export function ddsTable(state, from, to) {
  const months = monthKeys(from, to);
  const idx = new Map(months.map((k, i) => [k, i]));
  const flows = ['operating', 'investing', 'financing'].map((flow) => ({ flow, total: 0, byMonth: months.map(() => 0), articles: new Map() }));
  const fIdx = { operating: 0, investing: 1, financing: 2 };
  for (const o of state.ops) {
    if (!inRange(o, from, to)) continue;
    const f = flows[fIdx[state.articles[o.article] ?? 'operating']];
    if (!f.articles.has(o.article)) f.articles.set(o.article, { article: o.article, byMonth: months.map(() => 0), total: 0 });
    const a = f.articles.get(o.article);
    const i = idx.get(o.date.slice(0, 7));
    a.byMonth[i] += o.amount; a.total += o.amount;
    f.byMonth[i] += o.amount; f.total += o.amount;
  }
  const opening = balanceAt(state, addDays(from, -1));
  const closing = balanceAt(state, to);
  return {
    months, labels: months.map(monthLabel), opening, closing,
    flows: flows.map((f) => ({ ...f, total: r2(f.total), articles: [...f.articles.values()].sort((a, b) => a.total - b.total) })),
  };
}

// Directory sums: Map name → {inflow, outflow (positive), count} for key 'article' | 'counterparty'.
export function turnover(ops, from, to, key) {
  const m = new Map();
  for (const o of ops) {
    if (!inRange(o, from, to)) continue;
    const t = m.get(o[key]) ?? m.set(o[key], { inflow: 0, outflow: 0, count: 0 }).get(o[key]);
    if (o.amount > 0) t.inflow = r2(t.inflow + o.amount); else t.outflow = r2(t.outflow - o.amount);
    t.count++;
  }
  return m;
}
