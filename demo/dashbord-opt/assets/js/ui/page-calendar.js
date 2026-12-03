// Платёжный календарь: одна строка вывода → столбики остатка по неделям → 13 недель светофором → неснижаемый остаток.
import { cashCalendar, calendarSummary, defaultReserve } from '../cashcal.js';
import { todayOf } from '../forecast.js';
import { fmtNumber, fmtMoney, fmtDate, parseAmount } from '../format.js';
import { weekBars } from './charts.js';

const DOT = { red: 'Разрыв', yellow: 'Ниже резерва', green: 'Норма' };

export function render(el, ctx) {
  const { state } = ctx;
  const today = todayOf(state);
  const auto = defaultReserve(state, today);
  const cal = cashCalendar(state, today, { reserve: state.reserve ?? auto });
  const lvl = cal.weeks.some((w) => w.level === 'red') ? 'red' : cal.weeks.some((w) => w.level === 'yellow') ? 'yellow' : 'green';

  el.innerHTML = `
    <h1>Платёжный календарь на 13 недель</h1>
    <div class="verdict lvl-${lvl}"><span class="dot"></span><span class="grow">${calendarSummary(cal, fmtMoney)}</span></div>
    <p class="muted small">Прогноз от ${fmtDate(today)}: регулярные платежи (аренда, зарплата, налоги, лизинг, постоянные поставщики) повторяются помесячно,
      поступления взяты осторожно – 80% от среднего за 60 дней. Обновляется сам, когда вы загружаете новую выписку.</p>
    <div class="card"><div class="chart-box"><canvas id="bal" aria-label="Самый низкий остаток каждой недели"></canvas></div>
      <p class="muted small">Каждый столбик – самый низкий остаток за неделю. Ниже нуля – денег не хватит.</p></div>
    <h2>По неделям</h2>
    <div class="table-wrap card">
      <table class="dds weeks">
        <thead><tr><th scope="col">Неделя</th><th scope="col">Сигнал</th><th scope="col" class="num">Поступления</th><th scope="col" class="num">Выплаты</th>
          <th scope="col" class="num">Минимум</th><th scope="col" class="num">Остаток на конец</th></tr></thead>
        <tbody>${cal.weeks.map((w, i) => `<tr><th scope="row">${i + 1}. ${fmtDate(w.from).slice(0, 5)}–${fmtDate(w.to).slice(0, 5)}</th>
          <td><span class="tag lvl-${w.level}"><span class="dot"></span>${DOT[w.level]}</span></td>
          <td class="num in">${fmtNumber(Math.round(w.inflow))}</td><td class="num out">${fmtNumber(-Math.round(w.outflow))}</td>
          <td class="num">${fmtNumber(Math.round(w.min))}</td><td class="num">${fmtNumber(Math.round(w.end))}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <form class="card reserve">
      <label for="rs"><strong>Неснижаемый остаток, BYN</strong> – ниже него неделя подсвечивается жёлтым</label>
      <div class="row"><input id="rs" class="field num" inputmode="decimal" value="${fmtNumber(cal.reserve)}">
        <button class="btn">Сохранить</button><button type="button" class="btn auto">По умолчанию</button></div>
      <p class="muted small">По умолчанию – месячная зарплата и налоги: ${fmtNumber(auto)} BYN (среднее за 3 месяца).</p>
      <p class="muted note small" hidden></p>
    </form>`;

  weekBars('bal', el.querySelector('#bal'), cal.weeks, cal.reserve);

  const form = el.querySelector('.reserve');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = parseAmount(form.rs.value);
    const note = form.querySelector('.note');
    form.rs.classList.toggle('bad', v === null || v < 0);
    if (v === null || v < 0) { note.hidden = false; note.textContent = 'Введите число не меньше нуля, например 50 000.'; return; }
    state.reserve = v;
    ctx.save();
    render(el, ctx);
  });
  form.querySelector('.auto').addEventListener('click', () => { delete state.reserve; ctx.save(); render(el, ctx); });
}
