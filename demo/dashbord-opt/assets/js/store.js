// App state: build from parsed rows, merge uploads, persist to localStorage. No DOM.
import { DEFAULT_ARTICLES, OTHER_CP_ARTICLES } from './defaults.js';

export const STORAGE_KEY = 'dashOpt.v1';

export function opKey(op) {
  return [op.date, Number(op.amount).toFixed(2), op.purpose.trim(), op.counterparty.trim()].join('|');
}

function toOp(row, id) {
  const { line, ...rest } = row;
  return { id: `o${id.toString(36)}`, ...rest };
}

function cpType(ops) {
  if (ops.some((o) => o.article === 'Зарплата')) return 'employee';
  if (ops.every((o) => OTHER_CP_ARTICLES.has(o.article))) return 'other';
  if (ops.every((o) => o.amount > 0)) return 'buyer';
  return 'supplier';
}

function addDerived(state, ops) {
  for (const o of ops) {
    if (!(o.article in state.articles)) state.articles[o.article] = DEFAULT_ARTICLES[o.article] ?? 'operating';
  }
  const byCp = new Map();
  for (const o of state.ops) {
    if (!byCp.has(o.counterparty)) byCp.set(o.counterparty, []);
    byCp.get(o.counterparty).push(o);
  }
  for (const o of ops) {
    if (!(o.counterparty in state.counterparties)) state.counterparties[o.counterparty] = cpType(byCp.get(o.counterparty));
  }
}

export function buildState(rows, openingBalance) {
  const state = {
    ops: rows.map((r, i) => toOp(r, i)),
    nextId: rows.length,
    articles: { ...DEFAULT_ARTICLES },
    counterparties: {},
    openingBalance,
    ui: { sidebarCollapsed: false, step: 'month', anchor: null },
  };
  addDerived(state, state.ops);
  return state;
}

// Same dedupe rule as mergeRows, but only counts (for the upload preview).
export function previewMerge(state, rows) {
  const keys = new Set(state.ops.map(opKey));
  let added = 0, dups = 0;
  for (const r of rows) {
    const k = opKey(r);
    if (keys.has(k)) dups++; else { keys.add(k); added++; }
  }
  return { added, dups };
}

export function mergeRows(state, rows) {
  const keys = new Set(state.ops.map(opKey));
  const fresh = [];
  let dups = 0;
  for (const r of rows) {
    const k = opKey(r);
    if (keys.has(k)) { dups++; continue; }
    keys.add(k);
    fresh.push(toOp(r, state.nextId++));
  }
  state.ops.push(...fresh);
  addDerived(state, fresh);
  return { state, added: fresh.length, dups };
}

export function addOp(state, op) {
  const o = toOp(op, state.nextId++);
  state.ops.push(o);
  addDerived(state, [o]);
  return o;
}

// Apply an inline edit; new article/counterparty names enter the directories.
export function updateOp(state, op, patch) {
  Object.assign(op, patch);
  addDerived(state, [op]);
  return op;
}

export function loadState(storage) {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveState(storage, state) {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearState(storage) {
  try { storage?.removeItem(STORAGE_KEY); } catch { /* storage unavailable */ }
}
