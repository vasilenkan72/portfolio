// ДДС: статьи × месяцы, три потока с раскрытием, остатки на начало и конец месяца.
import { periodRange, periodLabel } from '../period.js';
import { ddsTable } from '../calc.js';
import { FLOW_NAMES } from '../defaults.js';
import { fmtNumber, esc } from '../format.js';

const open = new Set(['operating']);
const cell = (n) => {
  const r = Math.round(n);
  return `<td class="num${r < 0 ? ' out' : ''}">${r === 0 ? '–' : fmtNumber(r)}</td>`;
};
const row = (cls, head, values, total) =>
  `<tr class="${cls}"><th scope="row">${head}</th>${values.map(cell).join('')}${total === undefined ? '<td></td>' : cell(total)}</tr>`;
// inflows first (largest on top), then outflows (largest on top)
const byWeight = (a, b) => (Math.sign(b.total) - Math.sign(a.total)) || (Math.abs(b.total) - Math.abs(a.total));

export function render(el, ctx) {
  const { state } = ctx;
  const { step, anchor } = state.ui;
  const range = periodRange(step, anchor);
  const t = ddsTable(state, range.from, range.to);
  const net = t.months.map((_, i) => t.flows.reduce((s, f) => s + f.byMonth[i], 0));
  const closing = [];
  net.forEach((n, i) => closing.push((i ? closing[i - 1] : t.opening) + n));
  const openingByMonth = [t.opening, ...closing.slice(0, -1)];

  const flowRows = t.flows.map((f) => {
    const isOpen = open.has(f.flow);
    const head = `<button type="button" class="flow-btn" data-flow="${f.flow}" aria-expanded="${isOpen}">
      <span class="caret">${isOpen ? '▾' : '▸'}</span> ${FLOW_NAMES[f.flow]}</button>`;
    const arts = isOpen ? [...f.articles].sort(byWeight)
      .map((a) => row('art', `<span title="${esc(a.article)}">${esc(a.article)}</span>`, a.byMonth, a.total)).join('') : '';
    return row('flow', head, f.byMonth, f.total) + arts;
  }).join('');

  el.innerHTML = `
    <h1>Движение денег (ДДС): ${periodLabel(step, anchor).toLowerCase()}</h1>
    <p class="muted">Суммы в BYN, со знаком: поступления плюс, выплаты минус. Нажмите на поток, чтобы раскрыть статьи.</p>
    <div class="table-wrap card">
      <table class="dds">
        <thead><tr><th scope="col">Статья</th>${t.labels.map((l) => `<th scope="col" class="num">${l}</th>`).join('')}<th scope="col" class="num">Итого</th></tr></thead>
        <tbody>
          ${row('bal', 'Остаток на начало', openingByMonth)}
          ${flowRows}
          ${row('net', 'Чистый поток', net, net.reduce((s, n) => s + n, 0))}
          ${row('bal', 'Остаток на конец', closing, t.closing)}
        </tbody>
      </table>
    </div>`;

  el.querySelectorAll('.flow-btn').forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.flow;
    if (open.has(f)) open.delete(f); else open.add(f);
    render(el, ctx);
  }));
}
