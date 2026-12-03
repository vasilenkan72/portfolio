// Payment calendar: 13-week rolling cash forecast with a minimum reserve (spec v2). No DOM.
import { addDays, shiftAnchor } from './period.js';
import { totals, balanceAt } from './calc.js';
import { findRecurring, forecast } from './forecast.js';

// «Неснижаемый остаток» by default = one month of payroll and taxes (average of the last 3 months).
export const RESERVE_ARTICLES = ['Зарплата', 'Взносы ФСЗН', 'Белгосстрах', 'НДС', 'Налог на прибыль'];

export function defaultReserve(state, today) {
  const from = addDays(shiftAnchor('month', today, -3), 1);
  const ops = state.ops.filter((o) => RESERVE_ARTICLES.includes(o.article));
  return Math.round(totals(ops, from, today).outflow / 3);
}

// Recurring payments repeated monthly over the horizon.
export function plannedPayments(state, today, days) {
  const end = addDays(today, days);
  const base = findRecurring(state.ops, today);
  const out = [];
  for (let k = 0; k < Math.ceil(days / 28) + 1; k++) {
    for (const p of base) {
      const date = shiftAnchor('month', p.date, k);
      if (date > today && date <= end) out.push({ ...p, date });
    }
  }
  return out;
}

const levelOf = (min, reserve) => (min < 0 ? 'red' : min < reserve ? 'yellow' : 'green');

export function cashCalendar(state, today, { weeks = 13, reserve } = {}) {
  const days = weeks * 7;
  reserve ??= defaultReserve(state, today);
  const { inflowPerDay } = forecast(state, today, 30);
  const outByDay = new Map();
  for (const p of plannedPayments(state, today, days)) outByDay.set(p.date, (outByDay.get(p.date) ?? 0) + p.amount);

  let bal = balanceAt(state, today);
  const daily = [];
  const list = [];
  for (let w = 0; w < weeks; w++) {
    const wk = { from: addDays(today, w * 7 + 1), to: addDays(today, w * 7 + 7), inflow: 0, outflow: 0, min: Infinity };
    for (let d = wk.from; d <= wk.to; d = addDays(d, 1)) {
      const out = outByDay.get(d) ?? 0;
      bal += inflowPerDay - out;
      wk.inflow += inflowPerDay;
      wk.outflow += out;
      wk.min = Math.min(wk.min, bal);
      daily.push({ date: d, balance: bal });
    }
    wk.end = bal;
    wk.level = levelOf(wk.min, reserve);
    list.push(wk);
  }
  const worst = list.reduce((a, b) => (b.min < a.min ? b : a));
  return { weeks: list, daily, reserve, start: balanceAt(state, today), worst, worstIndex: list.indexOf(worst) };
}

// One line for the owner, as a treasurer would report it.
export function calendarSummary(cal, fmt) {
  const n = cal.worstIndex + 1;
  const gaps = cal.weeks.filter((w) => w.level === 'red').length;
  if (gaps) return `Кассовый разрыв: ${gaps} нед. из ${cal.weeks.length}, худшая – ${n}-я неделя, до ${fmt(Math.round(cal.worst.min))}`;
  const low = cal.weeks.filter((w) => w.level === 'yellow').length;
  if (low) return `Разрывов нет, но ${low} нед. ниже неснижаемого остатка; минимум ${fmt(Math.round(cal.worst.min))} в ${n}-ю неделю`;
  return `Разрывов нет, минимальный остаток ${fmt(Math.round(cal.worst.min))} в ${n}-ю неделю`;
}
