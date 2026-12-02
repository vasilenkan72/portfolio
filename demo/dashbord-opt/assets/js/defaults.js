// Default article -> cash flow type (spec 5). New articles default to 'operating'.
export const DEFAULT_ARTICLES = {
  'Оплата от покупателей': 'operating',
  'Закупка товара': 'operating',
  'Доставка и топливо': 'operating',
  'Аренда склада': 'operating',
  'Зарплата': 'operating',
  'Взносы ФСЗН': 'operating',
  'Белгосстрах': 'operating',
  'НДС': 'operating',
  'Налог на прибыль': 'operating',
  'Коммунальные': 'operating',
  'Связь и 1С': 'operating',
  'Банковские комиссии и эквайринг': 'operating',
  'Лизинг погрузчика': 'investing',
  'Покупка оборудования': 'investing',
  'Овердрафт – получение': 'financing',
  'Овердрафт – погашение': 'financing',
  'Вывод собственнику': 'financing',
};

export const FLOW_NAMES = { operating: 'Операционный', investing: 'Инвестиционный', financing: 'Финансовый' };
export const CP_TYPES = { buyer: 'Покупатель', supplier: 'Поставщик', employee: 'Сотрудник', other: 'Прочее' };
// Articles whose counterparties are not suppliers (budget, funds, bank, owner).
export const OTHER_CP_ARTICLES = new Set(['НДС', 'Налог на прибыль', 'Взносы ФСЗН', 'Белгосстрах', 'Вывод собственнику', 'Овердрафт – получение', 'Овердрафт – погашение', 'Банковские комиссии и эквайринг']);
export const OPENING_BALANCE = 150000;
export const DEMO_CSV = 'data/demo_opt_himiya.csv';
