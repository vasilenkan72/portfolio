(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const money = (n) => n.toFixed(2).replace('.', ',') + ' руб.';

  const CATALOG = [
    { name: 'Петли нижние', text: 'На раму и на створку, накладки белые и коричневые', img: 'marina/petlya-rama-niz.jpg', art: 'EL.K / FL.K' },
    { name: 'Засовы и приводы', text: 'Подбираются по высоте створки, от 510 до 2400 мм', img: 'marina/privod-2.jpg', art: 'GAM / XPO' },
    { name: 'Петли на створку', text: 'С регулировкой по высоте ±3 мм, заглушки и накладки', img: 'marina/petlya-stv-dlin.jpg', art: 'FL.K' },
    { name: 'Ручки оконные', img: 'marina/ruchka-kluch.jpg', text: 'Белые, коричневые, с ключом – для детской безопасности', art: 'ручки' },
    { name: 'Ножницы', img: 'marina/nozhnicy.jpg', text: 'Для откидывания на проветривание, 400–1400 мм', art: 'NO / XNO' },
    { name: 'Угловые передачи', img: 'marina/ugol-2.jpg', text: 'Основные, узкие, с пошаговым проветриванием', art: 'XU / XUU' },
    { name: 'Зацепы и цапфы', img: 'marina/planka-winkhaus.jpg', text: 'Периметральные и откидные, под разные профили', art: 'Z / XZSP' },
    { name: 'Опции и дверная фурнитура', img: 'marina/ruchka-dvust.jpg', text: 'Микролифт, микровентиляция, балконная защёлка, ограничитель', art: 'PLS / BZ' }
  ];

  // ---------- Order list (persisted per viewer) ----------
  let list = [];
  try { list = JSON.parse(localStorage.getItem('orderList') || '[]'); } catch (e) { list = []; }
  const save = () => { try { localStorage.setItem('orderList', JSON.stringify(list)); } catch (e) {} };

  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2400);
  }
  function addItem(name, art, price) {
    const key = name + '|' + art;
    const found = list.find((i) => i.key === key);
    if (found) { found.qty++; if (price) found.price = price; } else list.push({ key, name, art, price, qty: 1 });
    save(); renderList(); toast('Добавлено: ' + name);
  }
  function renderList() {
    const n = list.reduce((s, i) => s + i.qty, 0);
    $$('[data-count]').forEach((el) => (el.textContent = n));
    const box = $('#listItems');
    if (!list.length) { box.innerHTML = '<p class="empty">Пока пусто. Добавляйте детали со схемы, подбора или каталога.</p>'; return; }
    box.innerHTML = list.map((i, idx) => `<div class="list-item"><span>${esc(i.name)} <span class="mono">${esc(i.art)}</span> × ${i.qty}${i.price ? ` · ${money(i.price)} за шт.` : ''}</span><button aria-label="Убрать: ${esc(i.name)}" data-del="${idx}">×</button></div>`).join('');
  }
  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) addItem(add.dataset.name, add.dataset.art, parseFloat(add.dataset.price) || 0);
    const del = e.target.closest('[data-del]');
    if (del) { list.splice(+del.dataset.del, 1); save(); renderList(); }
    const opener = e.target.closest('[data-open-list]');
    if (opener) openDrawer(opener);
    const send = e.target.closest('[data-send]');
    if (send) sendList(send.dataset.send);
  });

  // ---------- Drawer and modal: focus moves in, Esc closes, focus returns ----------
  let drawerOpener = null;
  let sendOpener = null;
  function openDrawer(opener) { drawerOpener = opener; $('#drawer').classList.add('open'); $('#closeList').focus(); }
  function closeDrawer() { $('#drawer').classList.remove('open'); if (drawerOpener) drawerOpener.focus(); }
  function closeSend() { $('#sendModal').hidden = true; if (sendOpener) sendOpener.focus(); }
  $('#closeList').addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    const modal = $('#sendModal');
    if (e.key === 'Escape') {
      if (!modal.hidden) closeSend();
      else if ($('#drawer').classList.contains('open')) closeDrawer();
    }
    if (e.key === 'Tab' && !modal.hidden) {
      const items = $$('a, button', modal);
      const edge = e.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement === edge || !modal.contains(document.activeElement)) {
        e.preventDefault();
        (e.shiftKey ? items[items.length - 1] : items[0]).focus();
      }
    }
  });

  // Messengers do not let a site send a message for the user: we copy the text,
  // pass it as a draft in the link (works in some app versions) and show how to paste it.
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
    try { const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok; } catch (e) { return false; }
  }
  async function sendList(where) {
    const lines = list.map((i) => `– ${[i.name, i.art].filter(Boolean).join(' ')} × ${i.qty}${i.price ? ` (${money(i.price)} за шт.)` : ''}`);
    const note = $('#listNote').value.trim();
    if (!list.length && !note) { toast('Список пуст. Добавьте деталь или напишите, что нужно'); $('#listNote').focus(); return; }
    sendOpener = $(`[data-send="${where}"]`);
    const text = ['Здравствуйте! Хочу заказать:', ...lines, note && 'Комментарий: ' + note].filter(Boolean).join('\n');
    const copied = await copyText(text);
    const enc = encodeURIComponent(text);
    const isViber = where === 'viber';
    const url = isViber ? `${SHOP.viber}&draft=${enc}` : (SHOP.tgUser ? `https://t.me/${SHOP.tgUser}?text=${enc}` : SHOP.telegram);
    const app = isViber ? 'Viber' : 'Telegram';
    const box = $('#sendModal');
    box.innerHTML = `<div class="send-card" role="dialog" aria-modal="true" aria-labelledby="sendTitle">
      <h3 id="sendTitle">${copied ? '✓ Текст заявки скопирован' : 'Скопируйте текст заявки'}</h3>
      <pre class="send-text">${esc(text)}</pre>
      <ol class="send-steps"><li>Нажмите «Открыть ${app}» – откроется чат с нами</li>
      <li>Если поле сообщения пустое: <b>нажмите и удерживайте его → «Вставить»</b> (на компьютере Ctrl+V)</li>
      <li>Нажмите «Отправить»</li></ol>
      <div class="hero-cta"><a class="btn btn-accent" href="${url}">Открыть ${app}</a><button class="btn btn-sm" data-copy-again>Скопировать ещё раз</button><button class="btn btn-sm" data-close-send>Закрыть</button></div>
    </div>`;
    box.hidden = false;
    box.querySelector('a').focus();
    box.querySelector('[data-copy-again]').onclick = async () => toast((await copyText(text)) ? 'Скопировано' : 'Выделите текст и скопируйте вручную');
    box.querySelector('[data-close-send]').onclick = closeSend;
  }

  // ---------- Symptom finder ----------
  $('#symList').innerHTML = SYMPTOMS.map((s) => `<button class="sym-btn" data-sym="${s.id}" aria-pressed="false"><span class="ico">${s.icon}</span><span>${esc(s.title)}</span></button>`).join('');
  $('#symList').addEventListener('click', (e) => {
    const b = e.target.closest('[data-sym]'); if (!b) return;
    $$('.sym-btn').forEach((x) => x.setAttribute('aria-pressed', x === b));
    const s = SYMPTOMS.find((x) => x.id === b.dataset.sym);
    const out = $('#symOut');
    out.innerHTML = `<span class="tag">Скорее всего нужно: ${esc(s.part)}</span><h3>${esc(s.title)}</h3><p>${esc(s.fix)}</p>
      <p style="margin-top:12px"><b>Что сфотографировать:</b></p><ol>${s.photo.map((p) => `<li>${esc(p)}</li>`).join('')}</ol>
      <div class="hero-cta"><a class="btn btn-accent" href="${SHOP.viber}">Отправить фото в Viber</a><a class="btn" href="${SHOP.telegram}">В Telegram</a></div>`;
    out.hidden = false;
    out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  // ---------- Scheme hotspots ----------
  const NS = 'http://www.w3.org/2000/svg';
  SCHEME.forEach((p, i) => {
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'hot'); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
    g.setAttribute('aria-label', p.name); g.dataset.id = p.id;
    g.innerHTML = `<circle cx="${p.x}" cy="${p.y}" r="13"></circle><text x="${p.x}" y="${p.y}">${i + 1}</text>`;
    $('#hots').appendChild(g);
  });
  function showPart(id) {
    const p = SCHEME.find((x) => x.id === id);
    $$('.hot').forEach((h) => h.classList.toggle('active', h.dataset.id === id));
    $('#schemeInfo').innerHTML = `<span class="mono art">${esc(p.art)}</span><h3 style="margin:4px 0 8px">${esc(p.name)}</h3><p>${esc(p.text)}</p>
      <div class="hero-cta" style="margin-top:16px"><button class="btn btn-accent btn-sm" data-add data-name="${esc(p.name)}" data-art="${esc(p.art)}">В список заказа</button><a class="btn btn-sm" href="${SHOP.viber}">Спросить цену</a></div>`;
  }
  $('#hots').addEventListener('click', (e) => { const g = e.target.closest('.hot'); if (g) showPart(g.dataset.id); });
  $('#hots').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { const g = e.target.closest('.hot'); if (g) { e.preventDefault(); showPart(g.dataset.id); } } });

  // ---------- Size calculator ----------
  function pick(input, data, out, hint) {
    const v = parseInt(input.value, 10);
    if (!v) { out.innerHTML = `<p class="empty">${hint}</p>`; return; }
    const m = data.filter((d) => v >= d.min && v <= d.max);
    out.innerHTML = m.length ? m.map((d) => `<div class="res-row"><div><b>${esc(d.brand)}</b> ${esc(d.name)} <span class="mono">${esc(d.art)}</span><small>для ${d.min}–${d.max} мм · ${d.price ? `<b class="price">${money(d.price)}</b> · ` : ''}наличие уточняйте</small></div><button class="btn btn-sm" aria-label="Добавить в список: ${esc(d.brand + ' ' + d.name + ' ' + d.art)}" data-add data-name="${esc(d.brand + ' ' + d.name)}" data-art="${esc(d.art)}" data-price="${d.price || ''}">+</button></div>`).join('')
      : '<p class="empty">Нестандартный размер – пришлите фото и размеры, подберём вручную.</p>';
  }
  $('#h').addEventListener('input', (e) => pick(e.target, DRIVES, $('#hRes'), 'Введите высоту – подберём засов (привод)'));
  $('#w').addEventListener('input', (e) => pick(e.target, SCISSORS, $('#wRes'), 'Введите ширину – подберём ножницы'));

  // ---------- Catalog ----------
  $('#catalogGrid').innerHTML = CATALOG.map((c) => `<article class="card cat-card">
    <div class="pic${/^marina/.test(c.img) ? ' photo' : ''}">${c.img ? `<img src="assets/img/${c.img}" alt="${esc(c.name)}" loading="lazy">` : '<span class="ph">фото скоро</span>'}</div>
    <h3>${esc(c.name)}</h3><p>${esc(c.text)}</p><span class="stock">● Узнать цену и наличие</span>
    <button class="btn btn-sm" data-add data-name="${esc(c.name)}" data-art="${esc(c.art)}">В список</button></article>`).join('');

  // Groups are collapsed on phones (the catalog took 60% of the page) and open on wider screens.
  const openGroups = window.matchMedia('(min-width: 700px)').matches ? ' open' : '';

  // ---------- Price list ----------
  $('#priceDate').textContent = PRICES_DATE;
  $('#priceList').innerHTML = PRICES.map((g) => `<details class="parts-fold"${openGroups}><summary><h4 class="parts-group">${esc(g.group)} <span class="parts-n">${g.items.length}</span></h4></summary><ul class="price-rows">${g.items.map((c) => `<li class="price-row">
    <span class="price-name">${esc(c.name)}${c.size ? `<small>${esc(c.size)}</small>` : ''}</span><b class="price">${money(c.price)}</b>
    <button class="btn btn-sm" aria-label="Добавить в список: ${esc([c.name, c.size].filter(Boolean).join(', '))}" data-add data-name="${esc(c.name)}" data-art="${esc(c.art ?? c.size ?? '')}" data-price="${c.price}">+</button></li>`).join('')}</ul></details>`).join('');

  // ---------- Real parts from the shop ----------
  $('#partsGrid').innerHTML = PARTS.map((g) => `<details class="parts-fold"${openGroups}><summary><h4 class="parts-group">${esc(g.group)} <span class="parts-n">${g.items.length}</span></h4></summary><div class="parts-row">${g.items.map((c) => `<article class="card cat-card part-card">
    <div class="pic"><img src="assets/img/marina/${c.img}" alt="${esc(c.name)}" loading="lazy"></div>
    <h5>${esc(c.name)}</h5><p>${esc(c.text)}</p>${c.price ? `<b class="price">${money(c.price)}</b>` : ''}
    <button class="btn btn-sm" data-add data-name="${esc(c.name)}" data-art="" data-price="${c.price || ''}">В список</button></article>`).join('')}</div></details>`).join('');

  renderList();
})();
