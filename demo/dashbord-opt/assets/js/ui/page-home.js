// Главная: светофор → наблюдения → пороги → 4 плашки → график → кольцо расходов → топ-10 покупателей и получателей.
import { periodRange, shiftAnchor, periodLabel } from '../period.js';
import { totals, balanceAt, change, byArticle, topCounterparties, series } from '../calc.js';
import { insights, worstLevel, DEFAULT_THRESHOLDS } from '../insights.js';
import { roleOf } from './roles.js';
import { fmtNumber, fmtPercent, esc } from '../format.js';
import { flowBars, ring } from './charts.js';

const VS = { day: 'к прошлому дню', week: 'к прошлой неделе', month: 'к прошлому месяцу', quarter: 'к прошлому кварталу', year: 'к прошлому году' };
// keep numbers and «BYN» on one line
const nb = (s) => esc(s).replace(/(\d) (?=\d)/g, '$1 ').replace(/ BYN/g, ' BYN');
const LIGHT = { red: 'Пожар: есть риск остаться без денег', yellow: 'Внимание: есть отклонения', green: 'Всё спокойно' };
const TH = [['buyerDrop', 'Покупатель заплатил меньше обычного на'], ['articleGrowth', 'Расходы по статье выросли на'],
  ['season', 'Поступления отклонились от среднего на'], ['concentration', 'Топ-3 покупателя дают больше']];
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

  const role = roleOf(state);
  const on = (k) => role.home.includes(k);
  const th = { ...DEFAULT_THRESHOLDS, ...state.thresholds };
  const found = insights(state, { ...range, step }, th).filter((i) => !role.rules || role.rules.includes(i.rule));
  const list = found.length ? found : [{ rule: 0, level: 'green', text: 'По вашему участку отклонений нет' }];
  const light = worstLevel(list);

  el.innerHTML = `
    <h1>Деньги за период: ${periodLabel(step, anchor).toLowerCase()}</h1>
    ${on('light') ? `<div class="verdict lvl-${light}"><span class="dot"></span>${LIGHT[light]}<span class="muted small"> · ${role.label.toLowerCase()}</span></div>` : ''}
    <h2>Ключевые наблюдения</h2>
    <div class="insights">${list.map((i) => `<div class="insight lvl-${i.level}"><span class="dot"></span>${nb(i.text)}</div>`).join('')}</div>
    ${on('thresholds') ? `<details class="card thresholds"><summary>Пороги тревоги – задаёте вы</summary>
      <form class="th-form">${TH.map(([k, label]) => `<label>${label} <input class="field num" name="${k}" inputmode="numeric" value="${th[k]}"> %</label>`).join('')}
      <div class="row"><button class="btn btn-primary">Сохранить</button><button type="button" class="btn th-reset">Как было</button></div></form></details>` : ''}
    ${on('tiles') ? `<div class="tiles">
      ${tile('Поступления, BYN', cur.inflow, `${fmtPercent(change(cur.inflow, was.inflow))} ${vs}`)}
      ${tile('Выплаты, BYN', cur.outflow, `${fmtPercent(change(cur.outflow, was.outflow))} ${vs}`)}
      ${tile('Чистый поток, BYN', cur.net, `было ${fmtNumber(Math.round(was.net))}`)}
      ${tile('Остаток на конец, BYN', closing, `${fmtPercent(change(closing, closingPrev))} ${vs}`)}
    </div>` : ''}
    ${on('flow') ? `<h2>Поступления и выплаты</h2>
    <div class="card">
      <div class="seg" role="group" aria-label="Группировка">${Object.entries(BUCKETS).map(([k, v]) =>
        `<button data-b="${k}" class="${k === bucket ? 'on' : ''}">${v}</button>`).join('')}</div>
      <div class="chart-box"><canvas id="flow" aria-label="График поступлений и выплат"></canvas></div>
    </div>` : ''}
    <div class="grid2">
      ${on('ring') ? `<div><h2>Расходы по статьям</h2><div class="card"><div class="chart-box"><canvas id="ring" aria-label="Расходы по статьям"></canvas></div></div></div>` : ''}
      ${on('buyers') ? `<div><h2>Топ-10 покупателей</h2><div class="card">${topList(topCounterparties(state.ops.filter(isSale), range.from, range.to, 1, 10), 'var(--in)')}</div></div>` : ''}
      ${on('payees') && !on('buyers') ? `<div><h2>Топ-10 получателей платежей</h2><div class="card">${topList(topCounterparties(state.ops, range.from, range.to, -1, 10), 'var(--out)')}</div></div>` : ''}
    </div>
    ${on('payees') && on('buyers') ? `<h2>Топ-10 получателей платежей</h2>
    <div class="card">${topList(topCounterparties(state.ops, range.from, range.to, -1, 10), 'var(--out)')}</div>` : ''}`;

  const form = el.querySelector('.th-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const next = {};
    let ok = true;
    for (const [k] of TH) {
      const v = Number(form[k].value.replace(',', '.'));
      const bad = !Number.isFinite(v) || v < 1 || v > 100;
      form[k].classList.toggle('bad', bad);
      if (bad) ok = false; else next[k] = Math.round(v);
    }
    if (!ok) return;
    state.thresholds = next;
    ctx.save();
    render(el, ctx);
    el.querySelector('.thresholds').open = true;
  });
  form?.querySelector('.th-reset').addEventListener('click', () => { delete state.thresholds; ctx.save(); render(el, ctx); });

  const draw = () => {
    const r = chartRange(state, step, range);
    flowBars('flow', el.querySelector('#flow'), series(state.ops, r.from, r.to, bucket));
  };
  if (on('flow')) draw();
  if (on('ring')) ring('ring', el.querySelector('#ring'), byArticle(state.ops, range.from, range.to, -1).map((a) => ({ label: a.article, value: a.sum })));
  el.querySelectorAll('.seg button').forEach((b) => b.addEventListener('click', () => {
    bucket = b.dataset.b;
    el.querySelectorAll('.seg button').forEach((x) => x.classList.toggle('on', x === b));
    draw();
  }));
}
