// Загрузка CSV: перетащить или выбрать → предпросмотр (всего / новые / дубли / ошибки) → «Загрузить».
import { decodeBytes, parseCsv } from '../csv.js';
import { mergeRows, previewMerge } from '../store.js';
import { parseAmount, fmtNumber, esc } from '../format.js';

const RULES = [
  'Столбцы: Дата; Сумма; Назначение платежа; Контрагент; Статья.',
  'Дата – ДД.ММ.ГГГГ, например 05.12.2026.',
  'Сумма со знаком: поступление «12 450,00», выплата «-8 200,00». Пробелы внутри числа допустимы.',
  'Разделитель столбцов – «;» или «,».',
  'Кодировка – UTF-8 или Windows-1251 (так сохраняют Excel и 1С).',
  'Строка «ИТОГО» пропускается. Повторные операции не задваиваются.',
  'Новые статьи попадают в операционный поток – его можно сменить в «Статьях».',
];

export function render(el, ctx) {
  const { state } = ctx;
  el.innerHTML = `
    <h1>Загрузка файла</h1>
    <div class="grid2">
      <div class="card">
        <h2>Правила формата</h2>
        <ul class="rules">${RULES.map((r) => `<li>${r}</li>`).join('')}</ul>
        <a class="btn" href="data/primer.csv" download="primer.csv">Пример файла</a>
        <span class="muted small">XLSX – следующим шагом.</span>
      </div>
      <div>
        <label class="drop card" tabindex="0">
          <input type="file" accept=".csv,text/csv" hidden>
          <strong>Перетащите CSV сюда</strong><span class="muted">или нажмите, чтобы выбрать файл</span>
        </label>
        <form class="card balance">
          <label for="ob">Остаток на начало периода, BYN</label>
          <div class="row"><input id="ob" class="field num" inputmode="decimal" value="${fmtNumber(state.openingBalance)}">
          <button class="btn">Сохранить</button></div>
          <p class="muted note small" hidden></p>
        </form>
      </div>
    </div>
    <div class="preview"></div>`;

  const preview = el.querySelector('.preview');
  const drop = el.querySelector('.drop');
  const input = drop.querySelector('input');

  async function take(file) {
    if (!file) return;
    const { rows, errors } = parseCsv(decodeBytes(new Uint8Array(await file.arrayBuffer())));
    const { added, dups } = previewMerge(state, rows);
    const total = rows.length + errors.length;
    const tile = (label, n, cls = '') => `<div class="card tile"><small>${label}</small><strong class="num ${cls}">${n}</strong></div>`;
    preview.innerHTML = `
      <h2>Предпросмотр: ${esc(file.name)}</h2>
      <div class="tiles">${tile('Всего строк', total)}${tile('Новые', added, added ? 'in' : '')}${tile('Дубли', dups)}${tile('Ошибки', errors.length, errors.length ? 'warn' : '')}</div>
      ${errors.length ? `<div class="card errs"><strong>Строки с ошибками – не будут загружены:</strong>
        <ul>${errors.map((e) => `<li>Строка ${e.line}: ${esc(e.reason)}</li>`).join('')}</ul></div>` : ''}
      <div class="actions">
        <button type="button" class="btn btn-primary go"${added ? '' : ' disabled'}>Загрузить новые: ${added}</button>
        <button type="button" class="btn cancel">Отмена</button>
      </div>`;
    preview.querySelector('.cancel').addEventListener('click', () => { preview.innerHTML = ''; input.value = ''; });
    preview.querySelector('.go').addEventListener('click', () => {
      const r = mergeRows(state, rows);
      ctx.save();
      preview.innerHTML = `<div class="card done">Загружено операций: ${r.added}, пропущено дублей: ${r.dups}.
        <a href="#/journal">Открыть журнал</a> · <a href="#/">На главную</a></div>`;
      input.value = '';
    });
  }

  input.addEventListener('change', () => take(input.files[0]));
  drop.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); } });
  ['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, () => drop.classList.remove('over')));
  drop.addEventListener('drop', (e) => { e.preventDefault(); take(e.dataTransfer.files[0]); });

  const form = el.querySelector('.balance');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = parseAmount(form.ob.value);
    const note = form.querySelector('.note');
    form.ob.classList.toggle('bad', v === null);
    note.hidden = false;
    if (v === null) { note.textContent = 'Введите число, например 150 000.'; return; }
    state.openingBalance = v;
    ctx.save();
    form.ob.value = fmtNumber(v);
    note.textContent = 'Сохранено – остатки на всех страницах пересчитаны.';
  });
}
