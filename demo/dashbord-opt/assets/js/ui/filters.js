// Journal filters: pure applyFilters + a reusable checklist dropdown.
import { esc } from '../format.js';

const norm = (s) => String(s ?? '').toLowerCase();

// f = {q, articles: Set|null, cps: Set|null}; null set = no filter.
export function applyFilters(ops, f = {}) {
  const q = norm(f.q).trim();
  const digits = q.replace(/[\s\u00a0]/g, '').replace(/^[+−-]/, '').replace(',', '.');
  const numeric = /^\d+(\.\d*)?$/.test(digits);
  return ops.filter((o) => {
    if (f.articles && !f.articles.has(o.article)) return false;
    if (f.cps && !f.cps.has(o.counterparty)) return false;
    if (!q) return true;
    if (numeric && Math.abs(o.amount).toFixed(2).includes(digits)) return true;
    return norm(o.purpose).includes(q) || norm(o.counterparty).includes(q) || norm(o.article).includes(q);
  });
}

// Dropdown with checkboxes. sel: Set|null (null = all). onChange(newSel).
export function checklist(label, names, sel, onChange) {
  const box = document.createElement('details');
  box.className = 'dd';
  const count = sel ? `${sel.size} из ${names.length}` : 'все';
  box.innerHTML = `<summary class="btn">${label}: ${count}</summary>
    <div class="dd-panel card">
      <div class="dd-actions"><button type="button" class="btn" data-a="all">Выбрать все</button>
      <button type="button" class="btn" data-a="none">Сбросить</button></div>
      <div class="dd-list">${names.map((n) => `<label><input type="checkbox" value="${esc(n)}"${!sel || sel.has(n) ? ' checked' : ''}> ${esc(n)}</label>`).join('')}</div>
    </div>`;
  box.querySelector('[data-a="all"]').addEventListener('click', () => onChange(null));
  box.querySelector('[data-a="none"]').addEventListener('click', () => onChange(new Set()));
  box.querySelector('.dd-list').addEventListener('change', () => {
    const on = [...box.querySelectorAll('.dd-list input:checked')].map((i) => i.value);
    onChange(on.length === names.length ? null : new Set(on));
  });
  return box;
}
