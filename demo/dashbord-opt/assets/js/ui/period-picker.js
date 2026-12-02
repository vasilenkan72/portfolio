// Shared period control: step select + ‹ label › arrows. Writes state.ui.
import { shiftAnchor, periodLabel } from '../period.js';

const STEPS = { day: 'День', week: 'Неделя', month: 'Месяц', quarter: 'Квартал', year: 'Год' };

export function renderPeriod(el, ctx) {
  const ui = ctx.state.ui;
  el.innerHTML = `
    <select aria-label="Шаг периода" title="Шаг периода">${Object.entries(STEPS)
      .map(([k, v]) => `<option value="${k}"${k === ui.step ? ' selected' : ''}>${v}</option>`).join('')}</select>
    <button class="icon-btn" data-dir="-1" title="Предыдущий период" aria-label="Предыдущий период">‹</button>
    <span class="label">${periodLabel(ui.step, ui.anchor)}</span>
    <button class="icon-btn" data-dir="1" title="Следующий период" aria-label="Следующий период">›</button>`;
  const update = () => { ctx.save(); renderPeriod(el, ctx); ctx.rerender(); };
  el.querySelector('select').addEventListener('change', (e) => { ui.step = e.target.value; update(); });
  el.querySelectorAll('[data-dir]').forEach((b) => b.addEventListener('click', () => {
    ui.anchor = shiftAnchor(ui.step, ui.anchor, Number(b.dataset.dir));
    update();
  }));
}
