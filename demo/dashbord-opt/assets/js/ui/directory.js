// Shared directory page (статьи / контрагенты): тип меняется на месте, сумма за период, поиск, «+».
import { periodRange, periodLabel } from '../period.js';
import { turnover } from '../calc.js';
import { fmtNumber, esc } from '../format.js';

const queries = {};

// cfg: {id, title, key: 'article'|'counterparty', map: 'articles'|'counterparties', types: {code: label}, typeCol, newType, hint}
export function renderDirectory(el, ctx, cfg) {
  const { state } = ctx;
  const dict = state[cfg.map];
  const { step, anchor } = state.ui;
  const range = periodRange(step, anchor);
  const sums = turnover(state.ops, range.from, range.to, cfg.key);
  const zero = { inflow: 0, outflow: 0, count: 0 };
  const names = Object.keys(dict).sort((a, b) => {
    const ta = sums.get(a) ?? zero, tb = sums.get(b) ?? zero;
    return (tb.inflow + tb.outflow) - (ta.inflow + ta.outflow) || a.localeCompare(b, 'ru');
  });
  const options = (cur) => Object.entries(cfg.types)
    .map(([k, v]) => `<option value="${k}"${k === cur ? ' selected' : ''}>${v}</option>`).join('');

  el.innerHTML = `
    <h1>${cfg.title}</h1>
    <p class="muted">${cfg.hint} Суммы – за период: ${periodLabel(step, anchor).toLowerCase()}.</p>
    <div class="toolbar">
      <input class="field search" type="search" placeholder="Поиск по названию" aria-label="Поиск по названию" value="${esc(queries[cfg.id] ?? '')}">
      <button type="button" class="btn btn-primary add" title="Добавить" aria-label="Добавить">+ <span>Добавить</span></button>
    </div>
    <form class="card addform dirform" hidden>
      <input class="field" name="name" placeholder="Название" aria-label="Название" maxlength="120">
      <select class="field" name="type" aria-label="${cfg.typeCol}">${options(cfg.newType)}</select>
      <button class="btn btn-primary">Сохранить</button>
      <button type="button" class="btn cancel">Отмена</button>
      <p class="muted note" hidden></p>
    </form>
    <div class="table-wrap card">
      <table class="dds dir">
        <thead><tr><th scope="col">Название</th><th scope="col">${cfg.typeCol}</th><th scope="col" class="num">Операций</th>
          <th scope="col" class="num">Поступления</th><th scope="col" class="num">Выплаты</th></tr></thead>
        <tbody>${names.map((n) => {
          const t = sums.get(n) ?? zero;
          return `<tr data-name="${esc(n)}"${t.count ? '' : ' class="idle"'}><th scope="row" title="${esc(n)}">${esc(n)}</th>
            <td><select class="field" aria-label="${cfg.typeCol}: ${esc(n)}">${options(dict[n])}</select></td>
            <td class="num">${t.count || '–'}</td>
            <td class="num in">${t.inflow ? fmtNumber(Math.round(t.inflow)) : '–'}</td>
            <td class="num out">${t.outflow ? fmtNumber(-Math.round(t.outflow)) : '–'}</td></tr>`;
        }).join('')}</tbody>
      </table>
    </div>`;

  const rows = [...el.querySelectorAll('tbody tr')];
  const search = el.querySelector('.search');
  const applySearch = () => {
    const q = search.value.trim().toLowerCase();
    queries[cfg.id] = search.value;
    rows.forEach((r) => { r.hidden = q !== '' && !r.dataset.name.toLowerCase().includes(q); });
  };
  search.addEventListener('input', applySearch);
  applySearch();

  el.querySelector('tbody').addEventListener('change', (e) => {
    dict[e.target.closest('tr').dataset.name] = e.target.value;
    ctx.save();
  });

  const form = el.querySelector('.dirform');
  const note = form.querySelector('.note');
  el.querySelector('.add').addEventListener('click', () => { form.hidden = !form.hidden; if (!form.hidden) form.name.focus(); });
  form.querySelector('.cancel').addEventListener('click', () => { form.hidden = true; });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const err = !name ? 'Введите название.' : Object.hasOwn(dict, name) ? 'Такое название уже есть.' : '';
    form.name.classList.toggle('bad', !!err);
    note.hidden = !err;
    note.textContent = err;
    if (err) return;
    dict[name] = form.type.value;
    ctx.save();
    renderDirectory(el, ctx, cfg);
  });
}
