// Demo data. Sizes/articles come from Winkhaus activPilot and UPT catalogs sent by the client.
// Prices are not known yet -> price: null shows "Узнать цену".
window.SHOP = {
  phone: '+375293779075',
  phoneHuman: '+375 29 377-90-75',
  viber: 'viber://chat?number=%2B375293779075',
  telegram: 'https://t.me/+375293779075',
  // Marina's Telegram @username without @. Only username links can prefill the message text
  // (t.me/<username>?text=...); phone-number links open an empty chat.
  tgUser: '',
  address: 'г. Гродно, ул. Карского, 31',
  map: 'https://yandex.by/maps/?text=%D0%93%D1%80%D0%BE%D0%B4%D0%BD%D0%BE%2C%20%D1%83%D0%BB.%20%D0%9A%D0%B0%D1%80%D1%81%D0%BA%D0%BE%D0%B3%D0%BE%2C%2031'
};

// Sash height (FFH) -> drive (gear) options
window.DRIVES = [
  { brand: 'Winkhaus', name: 'Засов activPilot', art: 'GAM 600', min: 510, max: 800 },
  { brand: 'Winkhaus', name: 'Засов activPilot', art: 'GAM 1050', min: 710, max: 1050 },
  { brand: 'Winkhaus', name: 'Засов activPilot', art: 'GAM 1400', min: 900, max: 1400 },
  { brand: 'Winkhaus', name: 'Засов activPilot', art: 'GAM 1800', min: 1300, max: 1800 },
  { brand: 'Winkhaus', name: 'Засов activPilot', art: 'GAM 2300', min: 1800, max: 2300 },
  { brand: 'UPT', name: 'Привод поворотно-откидной', art: 'PO.740', min: 530, max: 740 },
  { brand: 'UPT', name: 'Привод поворотно-откидной', art: 'XPO.800-1', min: 590, max: 800 },
  { brand: 'UPT', name: 'Привод поворотно-откидной', art: 'XPO.1200-1', min: 800, max: 1200 },
  { brand: 'UPT', name: 'Привод поворотно-откидной', art: 'XPO.1300-1', min: 900, max: 1300 },
  { brand: 'UPT', name: 'Привод поворотно-откидной', art: 'XPO.1450-1', min: 1050, max: 1450 },
  { brand: 'UPT', name: 'Привод поворотно-откидной', art: 'XPO.1600-2', min: 1200, max: 1600 },
  { brand: 'UPT', name: 'Привод поворотно-откидной', art: 'XPO.2000-2', min: 1600, max: 2000 },
  { brand: 'UPT', name: 'Привод поворотно-откидной', art: 'XPO.2400-4', min: 2000, max: 2400 }
];

// Sash width -> scissor stay options
window.SCISSORS = [
  { brand: 'UPT', name: 'Ножницы поворотно-откидные', art: 'NO.600', min: 400, max: 600 },
  { brand: 'UPT', name: 'Ножницы поворотно-откидные', art: 'NO.700', min: 500, max: 700 },
  { brand: 'UPT', name: 'Ножницы поворотно-откидные', art: 'XNO.800-1', min: 600, max: 800 },
  { brand: 'UPT', name: 'Ножницы поворотно-откидные', art: 'XNO.1000-1', min: 800, max: 1000 },
  { brand: 'UPT', name: 'Ножницы поворотно-откидные', art: 'XNO.1200-1', min: 1000, max: 1200 },
  { brand: 'UPT', name: 'Ножницы поворотно-откидные', art: 'XNO.1400-1', min: 1200, max: 1400 }
];

// Line icons for the symptom finder (24x24, stroke = currentColor)
const ICONS = {
  handle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.5" width="6" height="8.5" rx="2"/><path d="M12 8.5V21" stroke-width="3"/><path d="M5.5 11.5a7 7 0 0 0 1.8 6.2"/><path d="M5 17.5l2.3.2.3-2.3"/></svg>',
  sag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="1.5"/><path d="M6.5 6.5l11 1.3v10.7h-11z"/><path d="M12 10.5v5m-2-2l2 2 2-2"/></svg>',
  tilt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="2.5" width="17" height="19" rx="1.5"/><path d="M3.5 2.5L12 21.5l8.5-19" stroke-dasharray="2.4 2.4"/></svg>',
  fall: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 2.5h19v19h-19z" opacity=".45"/><path d="M5.5 5.5l7.5-1.5 6 12.5-8 3.5z"/><circle cx="5.5" cy="5.5" r="1.3" fill="currentColor"/></svg>',
  draft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.5h10.5a2.8 2.8 0 1 0-2.8-2.8"/><path d="M3 12.5h15a3 3 0 1 1-3 3"/><path d="M3 16.5h6.5"/></svg>',
  door: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="1.5"/><rect x="8.8" y="4.8" width="6.4" height="8.4" rx="1"/><path d="M15.3 15.3v2.6" stroke-width="2.4"/></svg>',
};
// "What broke?" symptom finder
window.SYMPTOMS = [
  { id: 'handle', icon: ICONS.handle, title: 'Ручка болтается или не поворачивается',
    part: 'Ручка или засов (привод)', fix: 'Если ручка болтается – чаще всего достаточно новой ручки. Если не поворачивается до конца – изношен засов внутри створки.',
    photo: ['Ручку целиком', 'Торец створки, где ходит металлическая планка', 'Высоту створки рулеткой'] },
  { id: 'sag', icon: ICONS.sag, title: 'Створка провисла, задевает раму',
    part: 'Нижняя петля створки и петля рамы', fix: 'Иногда помогает регулировка петли, но если петля сломана или треснула – нужна замена.',
    photo: ['Нижнюю петлю крупно', 'Маркировку на петле (буквы и цифры)', 'Окно целиком'] },
  { id: 'tilt', icon: ICONS.tilt, title: 'Окно не откидывается на проветривание',
    part: 'Ножницы и угловая передача', fix: 'Ножницы стоят сверху створки. Нужна ширина створки, чтобы подобрать размер.',
    photo: ['Верхний угол створки в открытом положении', 'Ширину створки рулеткой'] },
  { id: 'fall', icon: ICONS.fall, title: 'Створка выпала, висит на одной петле',
    part: 'Ножницы, верхняя петля, блокиратор', fix: 'Не пытайтесь закрывать с силой. Сфотографируйте и напишите – подскажем, что взять.',
    photo: ['Верхнюю часть створки', 'Обе петли', 'Окно целиком'] },
  { id: 'draft', icon: ICONS.draft, title: 'Дует, окно плохо прижимается',
    part: 'Зацепы (запорные планки) и цапфы', fix: 'Часто это не поломка, а сезонная регулировка прижима. Если зацеп стёрт – меняем.',
    photo: ['Зацепы на раме', 'Цапфы (грибки) на торце створки'] },
  { id: 'door', icon: ICONS.door, title: 'Балконная дверь не держится закрытой',
    part: 'Балконная защёлка', fix: 'Защёлка ставится сверху или сбоку двери – удобно, когда выходите на балкон.',
    photo: ['Торец двери', 'Место на раме напротив'] }
];

// Clickable sash scheme (coords in SVG viewBox 0 0 300 400)
window.SCHEME = [
  { id: 'corner', x: 252, y: 40, name: 'Угловая передача', art: 'XU / XU1', text: 'Передаёт движение от засова по углу створки. Ломается, если окно часто дёргают в откинутом положении.' },
  { id: 'scissor', x: 150, y: 34, name: 'Ножницы', art: 'NO / XNO', text: 'Держат створку в режиме проветривания. Размер подбирается по ширине створки.' },
  { id: 'tophinge', x: 44, y: 40, name: 'Верхняя петля', art: 'SV / RV', text: 'Верхняя опора створки. Работает вместе с ножницами.' },
  { id: 'handle', x: 262, y: 210, name: 'Ручка и засов', art: 'GAM / XPO', text: 'Засов (привод) подбирается по высоте створки. Ручка крепится винтами М5, расстояние 43 мм.' },
  { id: 'keeper', x: 262, y: 120, name: 'Зацепы', art: 'Z… / XZSP', text: 'Ответные планки на раме. От них зависит, насколько плотно прижата створка.' },
  { id: 'microlift', x: 262, y: 300, name: 'Микролифт', art: 'PLS / MBU', text: 'Приподнимает тяжёлую створку при закрывании, чтобы она не провисала.' },
  { id: 'bothinge', x: 44, y: 362, name: 'Нижние петли', art: 'EL.K / FL.K', text: 'Петля на раму и петля на створку. Держат вес до 130 кг (усиленные).' }
];

// Real parts from the shop. TEMPORARY: cut from one group photo (05.12), names to be confirmed by Marina,
// replace with single-part photos later (assets/img/marina/).
window.PARTS = [
  { name: 'Петля на раму', img: 'm-petlya-rama.jpg', text: 'Нижняя петля, крепится к раме. Ось проходит через две втулки.' },
  { name: 'Петля на створку', img: 'm-petlya-stv.jpg', text: 'Нижняя петля створки, ставится на два штифта.' },
  { name: 'Ось петли', img: 'm-os.jpg', text: 'Стальная ось, соединяет петлю на раму и петлю на створку.' },
  { name: 'Опора ножниц на раму', img: 'm-opora.jpg', text: 'Верхняя опора створки, с регулировкой винтом под шестигранник.' },
  { name: 'Накладка на петлю рамы', img: 'm-nakl-rama.jpg', text: 'Белая декоративная накладка, закрывает нижнюю петлю.' },
  { name: 'Колпачок на петлю створки', img: 'm-kolpachok.jpg', text: 'Небольшая накладка на втулку петли створки.' },
  { name: 'Накладка на верхнюю опору', img: 'm-nakl-opora.jpg', text: 'Белая накладка, закрывает опору ножниц на раме.' },
  { name: 'Заглушка оси', img: 'm-zaglushka.jpg', text: 'Колпачок на конец оси верхней опоры.' }
];
