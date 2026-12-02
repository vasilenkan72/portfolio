// Cash forecast from recurring payments (spec 7, rule 1). No DOM.
import { addDays, shiftAnchor } from './period.js';
import { balanceAt } from './calc.js';

const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

export function todayOf(state) {
  let max = '';
  for (const o of state.ops) if (o.date > max) max = o.date;
  return max;
}

// Recurring outflow = same article + counterparty in >= 3 of the last 4 months.
// Each payment of the last 30 days is projected one month ahead; amounts are
// scaled so the group's projected total equals the median of its last 3 monthly totals.
export function findRecurring(ops, today) {
  const monthsBack = [0, 1, 2, 3].map((i) => shiftAnchor('month', today, -i).slice(0, 7));
  const groups = new Map();
  for (const o of ops) {
    if (o.amount >= 0 || o.date > today) continue;
    const mk = o.date.slice(0, 7);
    if (!monthsBack.includes(mk)) continue;
    const key = `${o.article}|${o.counterparty}`;
    if (!groups.has(key)) groups.set(key, { article: o.article, counterparty: o.counterparty, byMonth: new Map(), recent: [] });
    const g = groups.get(key);
    g.byMonth.set(mk, (g.byMonth.get(mk) ?? 0) - o.amount);
    if (o.date > addDays(today, -30)) g.recent.push(o);
  }
  const out = [];
  for (const g of groups.values()) {
    if (g.byMonth.size < 3 || !g.recent.length) continue;
    const target = median(monthsBack.slice(0, 3).map((m) => g.byMonth.get(m) ?? 0));
    const recentSum = g.recent.reduce((s, o) => s - o.amount, 0);
    for (const o of g.recent) {
      const date = shiftAnchor('month', o.date, 1);
      out.push({ article: g.article, counterparty: g.counterparty, date, day: Number(date.slice(8)), amount: (-o.amount / recentSum) * target });
    }
  }
  return out;
}

export function forecast(state, today, days = 30) {
  const end = addDays(today, days);
  const planned = findRecurring(state.ops, today).filter((p) => p.date > today && p.date <= end);
  let in60 = 0;
  const from60 = addDays(today, -60);
  for (const o of state.ops) if (o.amount > 0 && o.date > from60 && o.date <= today) in60 += o.amount;
  const inflowPerDay = (in60 / 60) * 0.8;
  const outByDay = new Map();
  for (const p of planned) outByDay.set(p.date, (outByDay.get(p.date) ?? 0) + p.amount);
  let bal = balanceAt(state, today), minBalance = Infinity, minDate = addDays(today, 1);
  for (let d = addDays(today, 1); d <= end; d = addDays(d, 1)) {
    bal += inflowPerDay - (outByDay.get(d) ?? 0);
    if (bal < minBalance) { minBalance = bal; minDate = d; }
  }
  const plannedOut = planned.reduce((s, p) => s + p.amount, 0);
  return { minBalance, minDate, plannedOut, inflowPerDay };
}
