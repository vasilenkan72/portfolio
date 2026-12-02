// Period math on ISO date strings (UTC, no time zones). No DOM.

const MONTHS_RU = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];
const MONTHS_SHORT = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];

export const toDate = (iso) => new Date(`${iso}T00:00:00Z`);
export const toIso = (d) => d.toISOString().slice(0, 10);
export const addDays = (iso, n) => { const d = toDate(iso); d.setUTCDate(d.getUTCDate() + n); return toIso(d); };
const lastDay = (y, m) => new Date(Date.UTC(y, m + 1, 0)).getUTCDate();

export function periodRange(step, anchor) {
  const d = toDate(anchor);
  const y = d.getUTCFullYear(), m = d.getUTCMonth();
  const iso = (yy, mm, dd) => toIso(new Date(Date.UTC(yy, mm, dd)));
  switch (step) {
    case 'day': return { from: anchor, to: anchor };
    case 'week': {
      const from = addDays(anchor, -((d.getUTCDay() + 6) % 7));
      return { from, to: addDays(from, 6) };
    }
    case 'quarter': {
      const q = Math.floor(m / 3) * 3;
      return { from: iso(y, q, 1), to: iso(y, q + 2, lastDay(y, q + 2)) };
    }
    case 'year': return { from: iso(y, 0, 1), to: iso(y, 11, 31) };
    default: return { from: iso(y, m, 1), to: iso(y, m, lastDay(y, m)) };
  }
}

export function shiftAnchor(step, anchor, dir) {
  if (step === 'day') return addDays(anchor, dir);
  if (step === 'week') return addDays(anchor, 7 * dir);
  const d = toDate(anchor);
  const months = step === 'quarter' ? 3 : step === 'year' ? 12 : 1;
  const y = d.getUTCFullYear(), m = d.getUTCMonth() + months * dir;
  const ny = y + Math.floor(m / 12), nm = ((m % 12) + 12) % 12;
  return toIso(new Date(Date.UTC(ny, nm, Math.min(d.getUTCDate(), lastDay(ny, nm)))));
}

export function periodLabel(step, anchor) {
  const { from, to } = periodRange(step, anchor);
  const d = toDate(anchor);
  const y = d.getUTCFullYear(), m = d.getUTCMonth();
  const dm = (iso) => `${iso.slice(8)}.${iso.slice(5, 7)}`;
  switch (step) {
    case 'day': return `${dm(from)}.${y}`;
    case 'week': return `${dm(from)} – ${dm(to)}.${to.slice(0, 4)}`;
    case 'quarter': return `${Math.floor(m / 3) + 1} квартал ${y}`;
    case 'year': return `${y} год`;
    default: return `${MONTHS_RU[m][0].toUpperCase()}${MONTHS_RU[m].slice(1)} ${y}`;
  }
}

// Bucket key and label for a date.
export function bucketOf(iso, bucket) {
  const d = toDate(iso);
  const y = d.getUTCFullYear(), m = d.getUTCMonth();
  switch (bucket) {
    case 'day': return { key: iso, label: `${iso.slice(8)}.${iso.slice(5, 7)}` };
    case 'week': { const f = periodRange('week', iso).from; return { key: f, label: `${f.slice(8)}.${f.slice(5, 7)}` }; }
    case 'quarter': return { key: `${y}-Q${Math.floor(m / 3) + 1}`, label: `${Math.floor(m / 3) + 1} кв ${y}` };
    case 'year': return { key: `${y}`, label: `${y}` };
    default: return { key: iso.slice(0, 7), label: `${MONTHS_SHORT[m]} ${String(y).slice(2)}` };
  }
}

export function monthKeys(from, to) {
  const out = [];
  let cur = `${from.slice(0, 7)}-01`;
  while (cur <= to) { out.push(cur.slice(0, 7)); cur = shiftAnchor('month', cur, 1); }
  return out;
}

export const monthLabel = (key) => `${MONTHS_SHORT[Number(key.slice(5)) - 1]} ${key.slice(2, 4)}`;
