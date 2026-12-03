// "Ключевые наблюдения": rule-based findings for a period (spec 7). No DOM.
import { totals, balanceAt, byArticle } from './calc.js';
import { periodRange, shiftAnchor, addDays, periodLabel } from './period.js';
import { forecast, todayOf } from './forecast.js';
import { fmtMoney } from './format.js';

const pct = (x) => `${Math.round(Math.abs(x) * 100)}%`;
// Owner-set alarm thresholds, % (spec v2). Stored in state.thresholds.
export const DEFAULT_THRESHOLDS = { buyerDrop: 30, concentration: 40, season: 20, articleGrowth: 30 };
const PERIODS_PER_YEAR = { day: 365, week: 52, month: 12, quarter: 4 };

function prevRanges(step, from, n) {
  const out = [];
  let a = from;
  for (let i = 0; i < n; i++) { a = shiftAnchor(step, a, -1); out.push(periodRange(step, a)); }
  return out;
}

// Operating inflows only: overdraft and other financing receipts are not buyers.
const isSale = (state, o) => o.amount > 0 && (state.articles[o.article] ?? 'operating') === 'operating';

function buyerSums(state, from, to) {
  const m = new Map();
  for (const o of state.ops) if (isSale(state, o) && o.date >= from && o.date <= to) m.set(o.counterparty, (m.get(o.counterparty) ?? 0) + o.amount);
  return m;
}

function ruleForecast(state, { from, to }) {
  const today = todayOf(state);
  if (!today || today < from || today > to) return null;
  const f = forecast(state, today, 30);
  const monthOut = totals(state.ops, addDays(today, -29), today).outflow;
  if (f.minBalance >= 0 && f.minBalance >= 0.1 * monthOut) return null;
  const days = Math.round((Date.parse(f.minDate) - Date.parse(today)) / 864e5);
  return `Через ${days} дн. плановые выплаты (${fmtMoney(Math.round(f.plannedOut))} за месяц) съедят остаток: прогноз до ${fmtMoney(Math.round(f.minBalance))}`;
}

function ruleBuyerDrop(state, { from, to, step }, th) {
  if (step === 'year') return null;
  const prev = prevRanges(step, from, 6);
  const base = buyerSums(state, prev[5].from, prev[0].to);
  const baseTotal = [...base.values()].reduce((s, v) => s + v, 0);
  const cur = buyerSums(state, from, to);
  let worst = null;
  for (const [name, sum] of base) {
    if (sum < 0.03 * baseTotal) continue;
    const avg = sum / 6, now = cur.get(name) ?? 0;
    const drop = (avg - now) / avg;
    if (drop >= th.buyerDrop / 100 && (!worst || drop > worst.drop)) worst = { name, drop };
  }
  return worst && `Покупатель ${worst.name} заплатил на ${pct(worst.drop)} меньше, чем в среднем за полгода`;
}

function ruleConcentration(state, { from, to }, th) {
  const m = [...buyerSums(state, from, to).values()].sort((a, b) => b - a);
  const total = m.reduce((s, v) => s + v, 0);
  const top3 = m.slice(0, 3).reduce((s, v) => s + v, 0);
  return total && top3 / total >= th.concentration / 100 ? `Топ-3 покупателя дают ${pct(top3 / total)} поступлений` : null;
}

function ruleSeason(state, { from, to, step }, th) {
  if (step === 'year') return null;
  const today = todayOf(state);
  const sum = (f, t) => [...buyerSums(state, f, t).values()].reduce((s, v) => s + v, 0);
  const avg = sum(addDays(today, -364), today) / PERIODS_PER_YEAR[step];
  const cur = sum(from, to);
  if (!avg || to > today) return null;
  const diff = (cur - avg) / avg;
  if (Math.abs(diff) < th.season / 100) return null;
  return diff > 0 ? `Поступления на ${pct(diff)} выше среднего – сезонный пик` : `Поступления на ${pct(diff)} ниже среднего – сезонный спад`;
}

function ruleNegative(state, { from, to, step }) {
  let bal = balanceAt(state, addDays(from, -1)), min = Infinity;
  const ops = state.ops.filter((o) => o.date >= from && o.date <= to).sort((a, b) => (a.date < b.date ? -1 : 1));
  for (const o of ops) { bal += o.amount; min = Math.min(min, bal); }
  if (min >= 0) return null;
  const od = ops.some((o) => o.article === 'Овердрафт – получение');
  return `${periodLabel(step, from)}: остаток уходил в минус до ${fmtMoney(Math.round(min))}${od ? ' – закрыто овердрафтом' : ''}`;
}

function ruleArticleGrowth(state, { from, to, step }, th) {
  const [p] = prevRanges(step, from, 1);
  const prev = new Map(byArticle(state.ops, p.from, p.to, -1).map((a) => [a.article, a.sum]));
  const cur = byArticle(state.ops, from, to, -1);
  const total = cur.reduce((s, a) => s + a.sum, 0);
  let best = null;
  for (const a of cur) {
    const before = prev.get(a.article);
    if (!before || a.sum < 0.02 * total) continue;
    const g = (a.sum - before) / before;
    if (g >= th.articleGrowth / 100 && (!best || g > best.g)) best = { article: a.article, g };
  }
  return best && `Расходы по статье «${best.article}» выросли на ${pct(best.g)} к прошлому периоду`;
}

const RULES = [ruleForecast, ruleBuyerDrop, ruleConcentration, ruleSeason, ruleNegative, ruleArticleGrowth];

// Traffic light: red = «пожар» (money runs out), yellow = needs attention, green = fine.
const LEVEL = { 1: 'red', 5: 'red', 2: 'yellow', 3: 'yellow', 6: 'yellow' };
const levelOf = (rule, text) => (rule === 4 ? (text.includes('пик') ? 'green' : 'yellow') : LEVEL[rule] ?? 'green');

export function insights(state, period, th = { ...DEFAULT_THRESHOLDS, ...state.thresholds }) {
  const out = [];
  RULES.forEach((fn, i) => {
    const text = fn(state, period, th);
    if (text && out.length < 4) out.push({ rule: i + 1, text, level: levelOf(i + 1, text) });
  });
  return out.length ? out : [{ rule: 0, text: 'Существенных отклонений нет', level: 'green' }];
}

// Worst level of a list: red > yellow > green.
export const worstLevel = (list) => (list.some((i) => i.level === 'red') ? 'red' : list.some((i) => i.level === 'yellow') ? 'yellow' : 'green');
