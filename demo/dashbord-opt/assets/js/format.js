// Number and date parsing/formatting (ru-BY conventions). No DOM.

export function parseAmount(s) {
  if (s == null) return null;
  const t = String(s).replace(/[\s  ]/g, '').replace('−', '-').replace(',', '.');
  if (!/^[+-]?\d+(\.\d+)?$/.test(t)) return null;
  return Math.round(parseFloat(t) * 100) / 100;
}

export function parseDateRu(s) {
  const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(String(s ?? '').trim());
  if (!m) return null;
  const [, d, mo, y] = m.map(Number);
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
  return `${m[3]}-${m[2]}-${m[1]}`;
}

function groupThousands(intStr) {
  return intStr.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function fmtNumber(n) {
  const abs = Math.abs(Math.round(n * 100) / 100);
  const [i, f] = abs.toFixed(2).split('.');
  const body = f === '00' ? groupThousands(i) : `${groupThousands(i)},${f}`;
  return (n < 0 && abs !== 0 ? '−' : '') + body;
}

export function fmtMoney(n) {
  return `${fmtNumber(n)} BYN`;
}

export function fmtDate(iso) {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

export function fmtPercent(x) {
  if (x == null || !isFinite(x)) return '–';
  const v = Math.round(x * 100);
  return `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}%`;
}

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
// Escape user/file text before putting it into innerHTML.
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC[c]);
