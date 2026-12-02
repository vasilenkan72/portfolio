// Hash router: #/, #/journal, #/dds, #/articles, #/counterparties, #/upload.
export const ROUTES = {
  '': { page: 'home', title: 'Главная', ready: true },
  journal: { page: 'journal', title: 'Журнал операций', ready: true },
  dds: { page: 'dds', title: 'Движение денег (ДДС)', ready: true },
  articles: { page: 'articles', title: 'Статьи', ready: true },
  counterparties: { page: 'counterparties', title: 'Контрагенты', ready: true },
  upload: { page: 'upload', title: 'Загрузка файла', ready: true },
};

export function currentRoute() {
  const key = location.hash.replace(/^#\/?/, '').split('?')[0];
  return key in ROUTES ? key : '';
}

export function startRouter(ctx) {
  const go = async () => {
    const key = currentRoute();
    const r = ROUTES[key];
    document.querySelectorAll('.nav a').forEach((a) => a.classList.toggle('active', a.dataset.route === key));
    document.getElementById('app').classList.remove('menu-open');
    document.title = `${r.title} – дашборд собственника (демо)`;
    const el = document.getElementById('page');
    if (!r.ready) {
      el.innerHTML = `<h1>${r.title}</h1><p class="muted">Раздел в работе.</p>`;
      return;
    }
    const mod = await import(`./ui/page-${r.page}.js`);
    el.innerHTML = '';
    mod.render(el, ctx);
  };
  ctx.rerender = go;
  window.addEventListener('hashchange', go);
  go();
}
