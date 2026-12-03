// App frame: sidebar (collapsible, phone drawer), topbar, demo badge, CTA, reset.
import { renderPeriod } from './period-picker.js';
import { ROLES, roleOf } from './roles.js';

export const BOT_URL = 'https://t.me/natallia_assistant_bot';
const ICON = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  journal: '<path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5"/>',
  dds: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  articles: '<path d="M4 6h16M4 12h16M4 18h10"/>',
  counterparties: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2 .7 3.2 2.6 3.5 5.5"/>',
  upload: '<path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  reset: '<path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4"/>',
};
const svg = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
const NAV = [
  ['', 'home', 'Главная', 'Главная: деньги, покупатели, наблюдения'],
  ['journal', 'journal', 'Журнал', 'Журнал операций по счёту'],
  ['calendar', 'calendar', 'Календарь', 'Платёжный календарь на 13 недель'],
  ['dds', 'dds', 'ДДС', 'Отчёт о движении денег по месяцам'],
  ['articles', 'articles', 'Статьи', 'Справочник статей'],
  ['counterparties', 'counterparties', 'Контрагенты', 'Справочник контрагентов'],
  ['upload', 'upload', 'Загрузка', 'Загрузить свой файл CSV'],
];

const THEMES = { auto: 'Тема: авто', light: 'Тема: светлая', dark: 'Тема: тёмная' };

// auto = dark from 20:00 to 07:00 visitor's local time
export function applyTheme(mode, hour = new Date().getHours()) {
  const dark = mode === 'dark' || (mode !== 'light' && (hour >= 20 || hour < 7));
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}

export function renderShell(ctx) {
  ctx.state.ui.theme ??= 'auto';
  applyTheme(ctx.state.ui.theme);
  const app = document.getElementById('app');
  const isPhone = () => window.matchMedia('(max-width: 899px)').matches;
  app.classList.toggle('collapsed', !!ctx.state.ui.sidebarCollapsed);
  app.innerHTML = `
    <aside class="sidebar" aria-label="Разделы">
      <div class="brand">Дашборд собственника</div>
      <nav class="nav">${NAV.filter(([r]) => roleOf(ctx.state).nav.includes(r)).map(([r, ic, label, tip]) => `<a href="#/${r}" data-route="${r}" title="${tip}">${svg(ic)}<span>${label}</span></a>`).join('')}</nav>
      <div class="side-foot">
        <button class="ghost" id="theme" title="Авто: тёмная с 20:00 до 7:00">${THEMES[ctx.state.ui.theme]}</button>
        <button class="ghost" id="reset" title="Вернуть исходные демо-данные">Сбросить демо</button>
      </div>
    </aside>
    <div class="scrim" id="scrim"></div>
    <div class="main">
      <header class="topbar">
        <button class="icon-btn" id="menu" title="Показать или скрыть меню" aria-label="Меню">${svg('menu')}<span class="only-phone">Меню</span></button>
        <label class="role" title="Каждый сотрудник видит свои разделы и сигналы"><span class="muted small">Вы смотрите как</span>
          <select id="role" class="field">${Object.entries(ROLES).map(([k, r]) => `<option value="${k}"${r === roleOf(ctx.state) ? ' selected' : ''}>${r.label}</option>`).join('')}</select></label>
        <div class="period" id="period"></div>
        <a class="cta top-cta" href="${BOT_URL}" target="_blank" rel="noopener">Хочу такой для своего бизнеса</a>
      </header>
      <div class="content">
        <span class="demo-badge">Демо на выдуманных данных</span>
        <div id="page"></div>
        <div class="bottom-cta"><a class="cta" href="${BOT_URL}" target="_blank" rel="noopener">Хочу такой для своего бизнеса</a></div>
      </div>
    </div>`;
  renderPeriod(document.getElementById('period'), ctx);
  document.getElementById('menu').addEventListener('click', () => {
    if (isPhone()) { app.classList.toggle('menu-open'); return; }
    ctx.state.ui.sidebarCollapsed = !ctx.state.ui.sidebarCollapsed;
    app.classList.toggle('collapsed', ctx.state.ui.sidebarCollapsed);
    ctx.save();
  });
  document.getElementById('role').addEventListener('change', (e) => {
    ctx.state.ui.role = e.target.value;
    ctx.save();
    renderShell(ctx);
    if (!roleOf(ctx.state).nav.includes(location.hash.replace(/^#\/?/, ''))) location.hash = '#/';
    ctx.rerender();
  });
  document.getElementById('scrim').addEventListener('click', () => app.classList.remove('menu-open'));
  document.getElementById('theme').addEventListener('click', (e) => {
    const order = Object.keys(THEMES);
    ctx.state.ui.theme = order[(order.indexOf(ctx.state.ui.theme) + 1) % order.length];
    e.target.textContent = THEMES[ctx.state.ui.theme];
    applyTheme(ctx.state.ui.theme);
    ctx.save();
    ctx.rerender();
  });
  document.getElementById('reset').addEventListener('click', () => {
    if (confirm('Вернуть исходные демо-данные? Ваши изменения будут удалены.')) ctx.reset();
  });
}
