// CSV decoding and parsing for bank journal files. No DOM.
import { parseAmount, parseDateRu } from './format.js';

const COLS = { date: 'дата', amount: 'сумма', purpose: 'назначение', counterparty: 'контрагент', article: 'статья' };

export function decodeBytes(bytes) {
  const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(u8);
  } catch {
    return new TextDecoder('windows-1251').decode(u8);
  }
}

// Split text into records of fields; each record keeps the file line it starts on.
function tokenize(text, sep) {
  const records = [];
  let field = '', rec = [], inQ = false, line = 1, start = 1;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQ) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') inQ = false;
      else { if (ch === '\n') line++; field += ch; }
    } else if (ch === '"') inQ = true;
    else if (ch === sep) { rec.push(field); field = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      rec.push(field);
      records.push({ line: start, fields: rec });
      field = ''; rec = []; line++; start = line;
    } else field += ch;
  }
  if (field !== '' || rec.length) { rec.push(field); records.push({ line: start, fields: rec }); }
  return records;
}

function mapHeader(fields) {
  const idx = {};
  const low = fields.map((f) => f.trim().toLowerCase());
  for (const [key, word] of Object.entries(COLS)) idx[key] = low.findIndex((f) => f.startsWith(word));
  if (Object.values(idx).some((i) => i < 0)) return { date: 0, amount: 1, purpose: 2, counterparty: 3, article: 4 };
  return idx;
}

export function parseCsv(text) {
  const firstLine = text.split(/\r?\n/, 1)[0] ?? '';
  const sep = firstLine.includes(';') ? ';' : ',';
  const [header, ...records] = tokenize(text, sep);
  const idx = mapHeader(header ? header.fields : []);
  const rows = [], errors = [];
  for (const { line, fields } of records) {
    if (fields.every((f) => f.trim() === '')) continue;
    if (/^\s*итого/i.test(fields[0] ?? '')) continue;
    const get = (k) => (fields[idx[k]] ?? '').trim();
    const date = parseDateRu(get('date'));
    const amount = parseAmount(get('amount'));
    const counterparty = get('counterparty');
    const reason = !date ? 'Неверная дата' : amount === null ? 'Неверная сумма' : !counterparty ? 'Нет контрагента' : null;
    if (reason) { errors.push({ line, reason }); continue; }
    rows.push({ line, date, amount, purpose: get('purpose'), counterparty, article: get('article') || 'Без статьи' });
  }
  return { rows, errors };
}
