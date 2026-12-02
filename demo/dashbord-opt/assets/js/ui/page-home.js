// Главная: наблюдения → 4 плашки → график → кольцо расходов → топ-10 покупателей и получателей.
import { periodRange, shiftAnchor, periodLabel } from '../period.js';
import { totals, balanceAt, change, byArticle, topCounterparties, series } from '../calc.js';
import { insights } from '../insights.js';
import { fmtNumber, fmtPercent, esc } from '../format.js';
import { flowBars, ring } from './charts.js';

const VS = { day: 'к прошлому дню', week: 'к прошлой неделе', month: 'к прошлому месяцу', quarter: 'к прошлому кварталу', year: 'к прошлому году' };
// keep numbers and «BYN» on one line
const nb = (s) => esc(s).replace(/(\d) (?=\d)/g, '$1 ').replace(/ BYN/g, ' BYN');
const WARN_RULES = new Set([1, 2, 5]);
const BUCKETS = { day: 'Дни', week: 'Недели', month: 'Месяцы', quarter: 'Кварталы', year: 'Годы' };
let bucket = null;

function tile(label, value, delta) {
  return `<div class="card tile"><small>${label}</small><strong class="num">${fmtNumber(Math.round(value))}</strong><span class="delta">${delta}</span></div>`;
}

function topList(items, color) {
  if (!items.length) return '<p class="muted">Нет операций за период</p>';
  return `<ul class="toplist">${items.map((t) => `<li><span class="name" title="${esc(t.name)}">${esc(t.name)}</span>
    <span class="num">${fmtNumber(Math.round(t.sum))} · ${Math.round(t.share * 100)}%</span>
    <span class="bar"><i style="width:${(t.share * 100).toFixed(1)}%;background:${color}"></i></span></li>`).join('')}</ul>`;
}

function chartRange(state, step, range) {
  if (bucket === 'day' || bucket === 'week') {
    return step === 'day' ? periodRange('week', range.from) : range;
  }
  const dates = state.ops.map((o) => o.date).sort();
  return { from: dates[0], to: dates[dates.length - 1] };
}

export function render(el, ctx) {
  const { state } = ctx;
  const { step, anchor } = state.ui;
  const range = periodRange(step, anchor);
  const prev = periodRange(step, shiftAnchor(step, anchor, -1));
  const cur = totals(state.ops, range.from, range.to);
  const was = totals(state.ops, prev.from, prev.to);
  const closing = balanceAt(state, range.to), closingPrev = balanceAt(state, prev.to);
  const vs = VS[step];
  bucket ??= ['quarter', 'year'].includes(step) ? 'month' : 'day';
  const isSale = (o) => o.amount > 0 && (state.articles[o.article] ?? 'operating') === 'operating';

  el.innerHTML = `
    <h1>Деньги за период: ${periodLabel(step, anchor).toLowerCase()}</h1>
    <h2>Ключевые наблюдения</h2>
    <div class="insights">${insights(state, { ...range, step }).map((i) =>
      `<div class="insight${WARN_RULES.has(i.rule) ? ' warn' : ''}">${nb(i.text)}</div>`).join('')}</div>
    <div class="tiles">
      ${tile('Поступления, BYN', cur.inflow, `${fmtPercent(change(cur.inflow, was.inflow))} ${vs}`)}
      ${tile('Выплаты, BYN', cur.outflow, `${fmtPercent(change(cur.outflow, was.outflow))} ${vs}`)}
      ${tile('Чистый поток, BYN', cur.net, `было ${fmtNumber(Math.round(was.net))}`)}
      ${tile('Остаток на конец, BYN', closing, `${fmtPercent(change(closing, closingPrev))} ${vs}`)}
    </div>
    <h2>Поступления и выплаты</h2>
    <div class="card">
      <div class="seg" role="group" aria-label="Группировка">${Object.entries(BUCKETS).map(([k, v]) =>
        `<button data-b="${k}" class="${k === bucket ? 'on' : ''}">${v}</button>`).join('')}</div>
      <div class="chart-box"><canvas id="flow" aria-label="График поступлений и выплат"></canvas></div>
    </div>
    <div class="grid2">
      <div><h2>Расходы по статьям</h2><div class="card"><div class="chart-box"><canvas id="ring" aria-label="Расходы по статьям"></canvas></div></div></div>
      <div><h2>Топ-10 покупателей</h2><div class="card">${topList(topCounterparties(state.ops.filter(isSale), range.from, range.to, 1, 10), 'var(--in)')}</div></div>
    </div>
    <h2>Топ-10 получателей платежей</h2>
    <div class="card">${topList(topCounterparties(state.ops, range.from, range.to, -1, 10), 'var(--out)')}</div>`;

  const draw = () => {
    const r = chartRange(state, step, range);
    flowBars('flow', el.querySelector('#flow'), series(state.ops, r.from, r.to, bucket));
  };
  draw();
  ring('ring', el.querySelector('#ring'), byArticle(state.ops, range.from, range.to, -1).map((a) => ({ label: a.article, value: a.sum })));
  el.querySelectorAll('.seg button').forEach((b) => b.addEventListener('click', () => {
    bucket = b.dataset.b;
    el.querySelectorAll('.seg button').forEach((x) => x.classList.toggle('on', x === b));
    draw();
  }));
}
