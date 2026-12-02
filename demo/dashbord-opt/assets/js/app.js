// Entry: load state (localStorage or demo CSV), draw shell, start router.
import { loadState, saveState, buildState, clearState } from './store.js';
import { parseCsv, decodeBytes } from './csv.js';
import { OPENING_BALANCE, DEMO_CSV } from './defaults.js';
import { todayOf } from './forecast.js';
import { renderShell } from './ui/shell.js';
import { startRouter } from './router.js';

let storage = null;
try { storage = window.localStorage; } catch { /* private mode: keep in memory */ }

async function loadDemo() {
  const res = await fetch(DEMO_CSV);
  const bytes = new Uint8Array(await res.arrayBuffer());
  return buildState(parseCsv(decodeBytes(bytes)).rows, OPENING_BALANCE);
}

const state = loadState(storage) ?? (await loadDemo());
if (!state.ui.anchor) state.ui.anchor = todayOf(state);

const ctx = {
  state,
  save: () => saveState(storage, state),
  reset: () => { clearState(storage); location.reload(); },
  rerender: () => {},
};

renderShell(ctx);
startRouter(ctx);
