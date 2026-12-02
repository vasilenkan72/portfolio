// Журнал: дни (сворачиваются) → строки с правкой на месте; поиск, фильтры, «+».
import { periodRange, periodLabel, toDate } from '../period.js';
import { parseAmount, parseDateRu, fmtNumber, fmtDate, esc } from '../format.js';
import { addOp, updateOp } from '../store.js';
import { todayOf } from '../forecast.js';
import { applyFilters, checklist } from './filters.js';

const WD = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
const f = { q: '', articles: null, cps: null };
let openKey = null;
let openDays = new Set();

const signed = (n) => (n > 0 ? '+' : '') + fmtNumber(n);
const tone = (n) => (n >= 0 ? 'in' : 'out');
const sum = (ops) => ops.reduce((s, o) => s + o.amount, 0);

function rowHtml(o) {
  return `<div class="op" data-id="${o.id}">
    <input class="cell" data-k="date" value="${fmtDate(o.date)}" aria-label="Дата" inputmode="numeric">
    <input class="cell num ${tone(o.amount)}" data-k="amount" value="${signed(o.amount)}" aria-label="Сумма" inputmode="decimal">
    <input class="cell" data-k="purpose" value="${esc(o.purpose)}" aria-label="Назначение платежа">
    <input class="cell" data-k="counterparty" value="${esc(o.counterparty)}" list="dl-cp" aria-label="Контрагент">
    <input class="cell" data-k="article" value="${esc(o.article)}" list="dl-art" aria-label="Статья"></div>`;
}

// Parse one edited field; null = invalid.
function parseField(k, v) {
  if (k === 'date') return parseDateRu(v);
  if (k === 'amount') { const a = parseAmount(v); return a ? a : null; }
  const t = v.trim();
  return t || k === 'purpose' ? t : null;
}

export function render(el, ctx) {
  const { state } = ctx;
  const { step, anchor } = state.ui;
  const range = periodRange(step, anchor);
  const articles = Object.keys(state.articles).sort((a, b) => a.localeCompare(b, 'ru'));
  const cps = Object.keys(state.counterparties).sort((a, b) => a.localeCompare(b, 'ru'));

  el.innerHTML = `
    <h1>Журнал операций: ${periodLabel(step, anchor).toLowerCase()}</h1>
    <div class="toolbar">
      <input class="field search" type="search" placeholder="Поиск: текст или сумма" aria-label="Поиск по тексту или сумме" value="${esc(f.q)}">
      <span class="f-art"></span><span class="f-cp"></span>
      <button type="button" class="btn btn-primary add" title="Добавить операцию" aria-label="Добавить операцию">+ <span>Операция</span></button>
    </div>
    <form class="card addform" hidden>
      <input class="field" name="date" placeholder="ДД.ММ.ГГГГ" aria-label="Дата" inputmode="numeric">
      <input class="field" name="amount" placeholder="Сумма, напр. −1 234,50" aria-label="Сумма" inputmode="decimal">
      <input class="field" name="purpose" placeholder="Назначение платежа" aria-label="Назначение платежа">
      <input class="field" name="counterparty" placeholder="Контрагент" list="dl-cp" aria-label="Контрагент">
      <input class="field" name="article" placeholder="Статья" list="dl-art" aria-label="Статья">
      <button class="btn btn-primary">Сохранить</button>
      <button type="button" class="btn cancel">Отмена</button>
      <p class="muted note" hidden></p>
    </form>
    <datalist id="dl-cp">${cps.map((n) => `<option value="${esc(n)}">`).join('')}</datalist>
    <datalist id="dl-art">${articles.map((n) => `<option value="${esc(n)}">`).join('')}</datalist>
    <p class="muted summary"></p>
    <div class="days"></div>`;

  const days = el.querySelector('.days');
  const listOps = () => applyFilters(state.ops.filter((o) => o.date >= range.from && o.date <= range.to), f);
  const byDay = () => {
    const m = new Map();
    for (const o of listOps()) (m.get(o.date) ?? m.set(o.date, []).get(o.date)).push(o);
    return [...m.entries()].sort((a, b) => (a[0] < b[0] ? 1 : -1));
  };

  function fillDay(d) {
    const box = d.querySelector('.rows');
    if (box.childElementCount) return;
    const ops = listOps().filter((o) => o.date === d.dataset.d);
    box.innerHTML = ops.map(rowHtml).join('');
  }

  function drawList() {
    const groups = byDay();
    const key = `${range.from}|${range.to}`;
    if (openKey !== key) { openKey = key; openDays = new Set(groups.slice(0, groups.length <= 31 ? 31 : 7).map((g) => g[0])); }
    const all = groups.flatMap((g) => g[1]);
    const inflow = all.filter((o) => o.amount > 0), outflow = all.filter((o) => o.amount < 0);
    el.querySelector('.summary').innerHTML = `Операций: ${all.length} · поступления <span class="num in">+${fmtNumber(sum(inflow))}</span> · выплаты <span class="num out">${fmtNumber(sum(outflow))}</span>`;
    days.innerHTML = groups.length ? groups.map(([d, ops]) => {
      const t = sum(ops);
      return `<details class="day card" data-d="${d}"${openDays.has(d) ? ' open' : ''}>
        <summary><span>${WD[toDate(d).getUTCDay()]}, ${fmtDate(d)}</span><span class="muted">${ops.length} оп.</span>
        <span class="num ${tone(t)} total">${signed(t)}</span></summary><div class="rows"></div></details>`;
    }).join('') : '<p class="muted">Нет операций по условиям поиска</p>';
    days.querySelectorAll('details[open]').forEach(fillDay);
  }

  function drawFilters() {
    const set = (k) => (sel) => { f[k] = sel; drawFilters(); drawList(); };
    el.querySelector('.f-art').replaceChildren(checklist('Статьи', articles, f.articles, set('articles')));
    el.querySelector('.f-cp').replaceChildren(checklist('Контрагенты', cps, f.cps, set('cps')));
  }

  days.addEventListener('toggle', (e) => {
    const d = e.target;
    if (d.open) { openDays.add(d.dataset.d); fillDay(d); } else openDays.delete(d.dataset.d);
  }, true);

  days.addEventListener('change', (e) => {
    const inp = e.target, k = inp.dataset.k;
    const op = state.ops.find((o) => o.id === inp.closest('.op').dataset.id);
    const v = parseField(k, inp.value);
    inp.classList.toggle('bad', v === null);
    inp.setAttribute('aria-invalid', v === null);
    if (v === null) { inp.title = k === 'date' ? 'Дата в формате ДД.ММ.ГГГГ' : 'Неверное значение – не сохранено'; return; }
    inp.removeAttribute('title');
    updateOp(state, op, { [k]: v });
    ctx.save();
    if (k === 'date') { openDays.add(v); drawList(); return; }
    if (k === 'amount') {
      inp.value = signed(v);
      inp.className = `cell num ${tone(v)}`;
      const day = inp.closest('.day'), t = sum(state.ops.filter((o) => o.date === day.dataset.d && listOps().includes(o)));
      const tot = day.querySelector('.total');
      tot.textContent = signed(t);
      tot.className = `num ${tone(t)} total`;
    }
  });

  let timer;
  el.querySelector('.search').addEventListener('input', (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => { f.q = e.target.value; drawList(); }, 200);
  });

  const form = el.querySelector('.addform');
  const note = form.querySelector('.note');
  el.querySelector('.add').addEventListener('click', () => {
    form.hidden = !form.hidden;
    const today = todayOf(state);
    form.date.value = fmtDate(today >= range.from && today <= range.to ? today : range.to);
    if (!form.hidden) form.amount.focus();
  });
  form.querySelector('.cancel').addEventListener('click', () => { form.hidden = true; });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const vals = {};
    let ok = true;
    for (const k of ['date', 'amount', 'purpose', 'counterparty', 'article']) {
      const v = parseField(k, form[k].value);
      form[k].classList.toggle('bad', v === null);
      if (v === null) ok = false; else vals[k] = v;
    }
    note.hidden = ok;
    if (!ok) { note.textContent = 'Проверьте подсвеченные поля: дата ДД.ММ.ГГГГ, сумма со знаком, контрагент и статья обязательны.'; return; }
    const o = addOp(state, vals);
    ctx.save();
    form.reset();
    form.hidden = o.date >= range.from && o.date <= range.to;
    note.hidden = form.hidden;
    note.textContent = `Операция добавлена на ${fmtDate(o.date)} – она в другом периоде.`;
    openDays.add(o.date);
    drawList();
  });

  drawFilters();
  drawList();
}
