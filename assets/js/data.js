/* ============================================================
   data.js – Данные портфолио Натальи Василенко
   ============================================================ */

const SKILLS = [
  { name: 'Claude AI',           category: 'ai' },
  { name: 'Gemini API',          category: 'ai' },
  { name: 'ChatGPT / GPT-4',    category: 'ai' },
  { name: 'Prompt Engineering',  category: 'ai' },
  { name: 'Telegram Bot API',    category: 'dev' },
  { name: 'HTML / CSS',          category: 'dev' },
  { name: 'JavaScript',          category: 'dev' },
  { name: 'Python',              category: 'dev' },
  { name: 'Make (Integromat)',   category: 'tools' },
  { name: 'n8n',                 category: 'tools' },
  { name: 'Claude Code',         category: 'tools' },
  { name: 'VS Code',             category: 'tools' },
  { name: 'GitHub',              category: 'tools' },
  { name: 'Figma',               category: 'design' },
  { name: 'Midjourney',          category: 'design' },
  { name: 'Canva Pro',           category: 'design' },
];

const PROJECTS = [
  {
    id: 1,
    category: 'app',
    title: { ru: 'Astroline Mini App', en: 'Astroline Mini App' },
    description: {
      ru: 'ИИ-экосистема для астропсихологической платформы: Telegram-бот и Mini App с анализом переписок, хорарными ответами и чатом с душевным другом Лео. Разработала под ключ – от технической части до автомаркетинга.',
      en: 'AI ecosystem for an astropsychology platform: Telegram bot and Mini App with correspondence analysis, horary answers, and chats with Leo, a kind-hearted AI companion. Built end-to-end – from technical setup to automated marketing.',
    },
    tech: ['Claude AI', 'Gemini API', 'Python', 'Telegram Mini App'],
    link: 'https://t.me/astroline_application_bot',
    page: 'cases/astroline.html',
    image: 'assets/img/cases/astroline/cover-sm.webp',
  },
  {
    id: 2,
    category: 'bot',
    title: { ru: 'ASTRA – контент-агент', en: 'ASTRA – Content Agent' },
    description: {
      ru: 'ИИ-агент ведёт канал Astroline: план на неделю, тексты для Telegram, Instagram, Facebook и Threads, фирменные карусели и публикация в 10:00. Владелец только одобряет.',
      en: 'An AI agent runs the Astroline channel: a weekly plan, posts for Telegram, Instagram, Facebook and Threads, branded carousels and publishing at 10:00. The owner only approves.',
    },
    tech: ['Gemini API', 'Python', 'PostgreSQL', 'Render'],
    link: 'https://t.me/astroline_page',
    page: 'cases/astra.html',
    image: 'assets/img/cases/astra/cover-sm.webp',
  },
  {
    id: 10,
    category: 'automation',
    title: { ru: 'Мини-CRM для заявок', en: 'Mini CRM for leads' },
    description: {
      ru: 'Заявка с сайта сама попадает в таблицу-CRM со стадиями, а владелец через 10 минут получает уведомление в Telegram. Защита персональных данных по закону РБ.',
      en: 'A site lead lands in a CRM sheet with stages by itself, and the owner gets a Telegram alert within 10 minutes. Personal data protection under Belarusian law.',
    },
    tech: ['Google Таблицы', 'Apps Script', 'Telegram Bot API', 'Formspree'],
    link: '#',
    page: 'cases/leadbot.html',
    image: 'assets/img/cases/leadbot/cover-sm.webp',
  },
  {
    id: 3,
    hidden: true, // нет обложки и ссылки – вернуть, когда будут
    category: 'bot',
    title: { ru: 'Velvet Night Jazz Agent', en: 'Velvet Night Jazz Agent' },
    description: {
      ru: 'Контент-агент для YouTube-канала Velvet Night Jazz. Автоматически генерирует описания, теги и Telegram-посты на основе ИИ – экономит 4+ часа ручной работы в неделю.',
      en: 'Content agent for the Velvet Night Jazz YouTube channel. Auto-generates descriptions, tags, and Telegram posts using AI – saving 4+ hours of manual work per week.',
    },
    tech: ['Gemini API', 'Claude AI', 'Python'],
    link: '#',
    image: null,
  },
  {
    id: 4,
    hidden: true, // нет обложки; «полная конфиденциальность» неверна (данные уходят в Gemini)
    category: 'web',
    title: { ru: 'AI Relationship Analyzer', en: 'AI Relationship Analyzer' },
    description: {
      ru: 'Веб-приложение для анализа совместимости двух людей с помощью ИИ. Чистый JS + Gemini API без бэкенда – молниеносная загрузка и полная конфиденциальность данных.',
      en: 'Web app for compatibility analysis using AI. Pure JS + Gemini API with no backend – lightning-fast and fully private.',
    },
    tech: ['JavaScript', 'Gemini API', 'HTML/CSS'],
    link: 'https://github.com/vasilenkan72/ai-relationship-analyzer',
    image: null,
  },
  {
    id: 8,
    category: 'web',
    title: { ru: 'Интерактивная визитка', en: 'Interactive business card' },
    description: {
      ru: 'Личная продающая визитка в стиле сайта: фото, услуги, кнопка ИИ-ассистента и связь в Telegram. Один лёгкий файл, красиво на телефоне и компьютере, публикация на бесплатном хостинге.',
      en: 'A personal selling card in the site’s style: photo, services, an AI assistant button and Telegram contact. One lightweight file that looks great on phone and desktop, published on free hosting.',
    },
    tech: ['HTML/CSS', 'JavaScript', 'GitHub Pages'],
    link: 'vizitka/',
    image: 'assets/img/cases/vizitka-cover-sm.webp',
  },
  {
    id: 11,
    category: 'web',
    title: { ru: 'Визитка психолога + бот записи (демо)', en: 'Psychologist card + booking bot (demo)' },
    description: {
      ru: 'Готовое решение для психологов: визитка с подходом и ценами, бот записи с деликатной анкетой и напоминаниями. Заявки падают в Telegram и таблицу. Это демо-пример: бота можно попробовать.',
      en: 'A ready-made solution for psychologists: a card with approach and prices, a booking bot with a gentle intake and reminders. Leads go to Telegram and a sheet. This is a demo: the bot is live.',
    },
    tech: ['HTML/CSS', 'JavaScript', 'Бот записи', 'GitHub Pages'],
    link: 'demo/psiholog/',
    image: 'assets/img/cases/demo-psiholog-cover-sm.webp?v=2',
  },
  {
    id: 12,
    category: 'web',
    title: { ru: 'Визитка мастерской мебели + бот-калькулятор (демо)', en: 'Furniture workshop card + price bot (demo)' },
    description: {
      ru: 'Готовое решение для мастеров перетяжки и мебели на заказ: примерка ткани на диван в интерьере, работы, бот считает цену по виду мебели и ткани, принимает фото и записывает на замер. Это демо-пример: бота можно попробовать.',
      en: 'A ready-made solution for upholstery and custom furniture makers: fabric try-on on a sofa in a room, work gallery, a bot that estimates price by item and fabric, takes photos and books a visit. This is a demo: the bot is live.',
    },
    tech: ['HTML/CSS', 'JavaScript', 'Калькулятор', 'GitHub Pages'],
    link: 'demo/mebel/',
    image: 'assets/img/cases/demo-mebel-cover-sm.webp?v=2',
  },
  {
    id: 16,
    category: 'web',
    title: { ru: 'Страница мастера красоты + онлайн-запись (демо)', en: 'Beauty master page + online booking (demo)' },
    description: {
      ru: 'Готовое решение для маникюра, бровей, косметологов и массажистов: услуги с ценами, свободные окна на неделю, запись без звонков, код акции со Сливок и напоминание накануне. Записи падают мастеру в Telegram. Это демо-пример: запись и бота можно попробовать.',
      en: 'A ready-made solution for nail, brow, skincare and massage masters: services with prices, free slots for the week, booking without calls, a promo code from deal sites and a reminder the day before. Bookings go to the master in Telegram. This is a demo: booking and the bot are live.',
    },
    tech: ['HTML/CSS', 'JavaScript', 'Онлайн-запись', 'GitHub Pages'],
    link: 'demo/krasota/',
    image: 'assets/img/cases/demo-krasota-cover-sm.webp',
  },
  {
    id: 15,
    category: 'web',
    title: { ru: 'Сайт агроусадьбы с онлайн-бронью (демо)', en: 'Country stay website with online booking (demo)' },
    description: {
      ru: 'Шаблон для усадеб, гостевых домов и прокатов: гость выбирает даты и сразу видит свободные домики и цену с выходными, сезоном, скидкой и допуслугами. Бронь за 2 минуты, календарь хозяина, русский и английский. Это демо-пример: расчёт и бронь можно попробовать.',
      en: 'A template for country stays, guest houses and rentals: guests pick dates and instantly see free cabins and the price with weekends, season, discounts and extras. Booking in 2 minutes, an owner calendar, Russian and English. This is a demo: pricing and booking are live.',
    },
    tech: ['HTML/CSS', 'JavaScript', 'Калькулятор', 'i18n'],
    link: 'demo/bronirovanie/',
    image: 'assets/img/cases/demo-bronirovanie-cover-sm.webp',
  },
  {
    id: 13,
    category: 'web',
    type: 'leadmagnet', // подпись типа; фильтр остаётся «Веб»
    title: { ru: 'Калькулятор честной цены услуги', en: 'Fair service price calculator' },
    description: {
      ru: 'Лид-магнит для соцсетей: 63 услуги от маникюра до кровли или своя, расходы и налог – и видно минимальную цену и сколько денег в месяц вы теряете, когда нет заказов. 5 языков и 5 валют. Кнопка ведёт в ИИ-ассистента, который уже знает нишу и сумму потерь.',
      en: 'A lead magnet for social media: 63 services from manicure to roofing, or your own, plus costs and tax – showing the minimum price and how much empty slots cost per month. 5 languages and 5 currencies. The button opens the AI assistant, which already knows the niche and the loss.',
    },
    tech: ['JavaScript', 'i18n', 'Telegram-бот', 'Gemini API'],
    link: 'cena/',
    image: 'assets/img/cases/cena-cover-sm.webp?v=2',
  },
  {
    id: 14,
    category: 'web',
    type: 'leadmagnet',
    title: { ru: 'Тест «Находят ли вас клиенты онлайн»', en: '“Can clients find you online?” quiz' },
    description: {
      ru: 'Квиз-лид-магнит: 8 вопросов про карты, запись, отзывы и ответы в 23:00, балл от 0 до 100 и три шага под ответы. В конце мост в калькулятор и разбор у ИИ-ассистента: он получает балл и слабые места. Ответы считаются в браузере.',
      en: 'A quiz lead magnet: 8 questions on maps, booking, reviews and late-night replies, a 0–100 score and three next steps. It ends with a bridge to the calculator and a review by the AI assistant, which receives the score and weak spots. Answers stay in the browser.',
    },
    tech: ['JavaScript', 'i18n', 'Telegram-бот', 'Gemini API'],
    link: 'proverka/',
    image: 'assets/img/cases/proverka-cover-sm.webp?v=2',
  },
  {
    id: 17,
    category: 'web',
    type: 'leadmagnet',
    title: { ru: 'Квиз «ИИ-сканер бизнеса»', en: '“AI business scanner” quiz' },
    description: {
      ru: '6 вопросов за 2 минуты: какой нейросотрудник нужен вашему делу первым – бот-администратор, контент-агент, ИИ-аналитик или ИИ-секретарь, и что он возьмёт на себя. Результат и стоимость запуска выдаёт ИИ-ассистент в Telegram, он уже знает ответы квиза.',
      en: '6 questions in 2 minutes: which AI employee your business needs first – an admin bot, a content agent, an AI analyst or an AI secretary – and what it will take off your plate. The result and launch cost come from the AI assistant in Telegram, which already has your quiz answers.',
    },
    tech: ['JavaScript', 'Квиз', 'Telegram-бот', 'Gemini API'],
    link: 'kviz/',
    image: 'assets/img/cases/kviz-cover-sm.webp',
  },
  {
    id: 18,
    category: 'automation',
    title: { ru: 'Дашборд собственника (демо)', en: 'Owner dashboard (demo)' },
    description: {
      ru: 'Деньги бизнеса на одном экране, на примере оптового склада бытовой химии: поступления, выплаты, остаток, движение денег по статьям и контрагентам. Светофор на первом экране, платёжный календарь на 13 недель с провалами остатка, пороги тревоги задаёте вы, у руководителя, бухгалтера, продаж и закупок свой вид. Ваши данные не уходят в нейросеть: она только пишет программу, которая работает у вас. Это демо на выдуманных данных: всё можно пощёлкать.',
      en: 'A business’s money on one screen, shown on a wholesale household-chemicals warehouse: incoming, outgoing, balance, cash flow by category and counterparty. A traffic light on the first screen, a 13-week payment calendar showing balance dips, alarm thresholds you set yourself, and separate views for the owner, accountant, sales and purchasing. Your data never goes to the AI: it only writes the program that runs on your side. This is a demo on made-up data: everything is clickable.',
    },
    tech: ['JavaScript', 'Графики', 'ДДС', 'GitHub Pages'],
    link: 'demo/dashbord-opt/',
    image: 'assets/img/cases/dashbord-opt-cover-sm.webp',
  },
  {
    id: 9,
    category: 'web',
    type: 'landing', // подпись типа; фильтр остаётся «Веб»
    title: { ru: 'Лендинг «Тренажёр уверенности»', en: '“Confidence Trainer” landing page' },
    description: {
      ru: 'Продающая страница ИИ-тренажёра разговоров для сетевого бизнеса. Живое демо прямо на странице: посетитель отвечает ИИ-клиенту и получает разбор. Кнопки ведут в ИИ-ассистента, который сразу предлагает пилот и передаёт заявку.',
      en: 'Sales page for an AI conversation trainer for network marketing teams. A live demo on the page: visitors answer an AI client and get feedback. Buttons lead to the AI assistant, which offers a pilot and passes on the lead.',
    },
    tech: ['HTML/CSS', 'JavaScript', 'Telegram-бот', 'Gemini API'],
    link: 'trener/',
    image: 'assets/img/cases/trener-cover-sm.webp',
  },
  {
    id: 5,
    category: 'presentation',
    title: { ru: '105 лет солидарности', en: '105 Years of Solidarity' },
    description: {
      ru: 'Классный час к 105-летию Белорусского профсоюза работников образования и науки: таймлайн истории, цифры, блок для молодёжи и интерактивная игра «Верю – не верю».',
      en: 'Class-hour deck for the 105th anniversary of the Belarusian trade union of education and science workers: history timeline, key numbers, a youth block and an interactive quiz.',
    },
    tech: ['35 слайдов', 'Claude + NotebookLM', 'Русский'],
    page: 'cases/solidarity.html',
    slides: { dir: 'assets/img/cases/solidarity', pick: [1, 6, 15, 29] },
  },
  {
    id: 6,
    category: 'presentation',
    title: { ru: 'Маркетинговая стратегия Bi-Oil', en: 'Bi-Oil Marketing Strategy' },
    description: {
      ru: 'Проект для клиента: стратегия продвижения средства для ухода за кожей на рынке Чехии: сегменты аудитории, пирамида УТП, каналы и идеи контента с целевыми метриками.',
      en: 'Go-to-market strategy for a skincare oil in Czechia: audience segments, USP pyramid, channels and content ideas with target metrics.',
    },
    tech: ['8 слайдов', 'ChatGPT + Gamma', 'Чешский'],
    page: 'cases/bioil-strategy.html',
    slides: { dir: 'assets/img/cases/bioil-strategy', pick: [1, 2, 4, 5] },
  },
  {
    id: 7,
    category: 'presentation',
    title: { ru: 'Анализ конкурентов Bi-Oil', en: 'Bi-Oil Competitor Analysis' },
    description: {
      ru: 'Проект для клиента: JTBD-сравнение с Palmers, Mixa и Bioderma, пирамида конкурентных позиций и разбор коммуникации брендов Blistex и Batiste с рекомендациями.',
      en: 'JTBD comparison with Palmers, Mixa and Bioderma, competitive positioning and a breakdown of Blistex and Batiste communication with recommendations.',
    },
    tech: ['8 слайдов', 'ChatGPT + Gamma', 'Чешский'],
    page: 'cases/bioil-competitors.html',
    slides: { dir: 'assets/img/cases/bioil-competitors', pick: [1, 2, 3, 6] },
  },
];

const REVIEWS = [
  {
    text: {
      ru: 'Презентация прошла на УРА! Несмотря на серьёзную тему о профсоюзах, дети слушали с интересом. Спасибо большое!',
      en: 'The presentation was a huge success! Despite the serious topic of trade unions, the kids listened with interest. Thank you so much!',
    },
    author: 'Наталья Богатырева',
    photo: 'assets/img/reviews/bogatyreva.webp',
    role: { ru: 'Педагог · презентация «105 лет солидарности»', en: 'Teacher · “105 Years of Solidarity” deck' },
    link: 'cases/solidarity.html',
  },
  {
    text: {
      ru: 'Самым полезным оказались JTBD-анализ и детальная проработка болей целевой аудитории: это дало железобетонное понимание продукта и рынка. Проект был подготовлен мощный, и это избавило от страха оказаться некомпетентной. Работа, на которую я сама потратила бы куда больше времени, энергии и сил, была готова за достаточно короткий срок. Несомненно, буду обращаться и в дальнейшем.',
      en: 'The most useful parts were the JTBD analysis and the detailed work on the target audience’s pain points: it gave me a rock-solid understanding of the product and the market. The project was powerful and took away my fear of looking incompetent. Work that would have cost me much more time, energy and effort was ready in a short time. I will definitely come back.',
    },
    author: 'Мария',
    avatar: 'assets/img/reviews/maria.webp',
    role: { ru: 'Маркетинговый проект Bi-Oil', en: 'Bi-Oil marketing project' },
    link: 'cases/bioil-competitors.html',
  },];

/* ПРАЙС (утверждён Натальей 16.10.2026, расширен 22.10.2026; 29.11.2026 – ТВЁРДЫЕ цены без «от»,
   требование банков для эквайринга; сверено с рынком РБ и ориентирами Ледовских). BYN.
   Один источник для блока «Услуги и цены», ответов ассистента и квиза «Рассчитать стоимость».
   topic = id темы ассистента из chat-script.js. */
const PRICE_GROUPS = [
  { topic: 'analysis',     title: { ru: 'Анализ', en: 'Analysis' } },
  { topic: 'presentation', title: { ru: 'Презентации', en: 'Presentations' } },
  { topic: 'site',         title: { ru: 'Сайты', en: 'Websites' } },
  { topic: 'agent',        title: { ru: 'Боты и ИИ-агенты', en: 'Bots & AI agents' } },
  { topic: 'ready',        title: { ru: 'Готовые решения: услуги', en: 'Ready-made: services' } },
  { topic: 'automation',   title: { ru: 'Автоматизации', en: 'Automations' } },
  { topic: 'dashboard',    title: { ru: 'Дашборды', en: 'Dashboards' } },
  { topic: 'webapp',       title: { ru: 'Приложения', en: 'Apps' } },
];

const PRICES = [
  { topic: 'analysis', price: 120,
    name: { ru: 'Полный разбор сайта: 10–15 пунктов со скриншотами, план правок и блок «чем вас обходят соседи»; сумма засчитывается в доработку, если заказать её в течение 14 дней', en: 'Full website review: 10–15 points with screenshots, a fix plan and a "how competitors beat you" section; credited toward fixes ordered within 14 days' }, term: { ru: '2–3 дня', en: '2–3 days' } },
  { topic: 'analysis', price: 600,
    name: { ru: 'Аудит + анализ конкурентов (JTBD)', en: 'Audit + competitor analysis (JTBD)' }, term: { ru: '5 дней', en: '5 days' } },
  { topic: 'presentation', price: 450,
    name: { ru: 'Презентация до 15 слайдов', en: 'Presentation up to 15 slides' }, term: { ru: '2–3 дня', en: '2–3 days' } },
  { topic: 'presentation', price: 800,
    name: { ru: 'Стратегическая презентация с исследованием', en: 'Strategy deck with research' }, term: { ru: '3–5 дней', en: '3–5 days' } },
  { topic: 'site', price: 800,
    name: { ru: 'Лендинг с текстами и формой', en: 'Landing page with copy and form' }, term: { ru: '7–10 дней', en: '7–10 days' } },
  { topic: 'site', price: 150,
    name: { ru: 'Интерактивная визитка + публикация на хостинге', en: 'Interactive business card + hosting setup' }, term: { ru: '1–2 дня', en: '1–2 days' } },
  /* Вход через карты, «сайт без сайта», цена утверждена Натальей 08.12.2026 */
  { topic: 'site', price: 150,
    name: { ru: 'Оформление Яндекс Карт за один адрес: описание, услуги с вашими ценами, фото, график и контакты, один круг правок', en: 'Yandex Maps listing setup, per location: description, services with your prices, photos, hours and contacts, one round of edits' }, term: { ru: '3 рабочих дня после материалов и доступа', en: '3 business days after materials and access' } },
  /* Первая ступень для компаний с сайтом, решение Натальи 28.11.2026 */
  { topic: 'site', price: 250,
    name: { ru: 'Доработка сайта по аудиту: мессенджеры, форма заявки, согласие на данные, правки по топ-3', en: 'Site fixes from an audit: messengers, lead form, data consent, top-3 fixes' }, term: { ru: '2–4 дня', en: '2–4 days' } },
  { topic: 'site', price: 150,
    name: { ru: 'Техническая чистка: Яндекс.Вебмастер, Google Search Console, sitemap, ошибки 404, вид в поиске', en: 'Technical cleanup: Yandex Webmaster, Google Search Console, sitemap, 404 errors, search snippet' }, term: { ru: '1–2 дня', en: '1–2 days' } },
  { topic: 'site', price: 550,
    name: { ru: 'Квиз или калькулятор для сайта', en: 'Quiz or calculator for your site' }, term: { ru: '3–5 дней', en: '3–5 days' } },
  /* Готовые решения на шаблоне ниши (психологи, мастера, усадьбы); цены пересмотрены 31.10.2026; демо в demo/ */
  { topic: 'ready', price: 650,
    name: { ru: 'Старт: визитка + запись или калькулятор, заявки в Telegram и таблицу', en: 'Start: card + booking or calculator, leads to Telegram and a sheet' }, term: { ru: '4–5 дней, на готовом шаблоне', en: '4–5 days, ready template' } },
  { topic: 'ready', price: 1200,
    name: { ru: 'Под ключ: + Telegram-бот, база услуг или тканей, которую правите сами', en: 'Turnkey: + Telegram bot, a services or fabrics base you edit yourself' }, term: { ru: '7–10 дней, до 30 позиций в базе', en: '7–10 days, up to 30 items in the base' } },
  { topic: 'ready', price: 1800,
    name: { ru: 'Бронь Pro: календарь занятости без двойных броней, онлайн-предоплата, бот', en: 'Booking Pro: availability calendar with no double bookings, online prepayment, bot' }, term: { ru: '3–4 недели', en: '3–4 weeks' } },
  { topic: 'ready', price: 150,
    name: { ru: 'Лид-магнит: тест для клиентов под вашу нишу, кнопка в ваш Telegram', en: 'Lead magnet: a client quiz for your niche, button to your Telegram' }, term: { ru: '2 дня, на готовом движке', en: '2 days, ready engine' } },
  { topic: 'ready', price: 300,
    name: { ru: 'Лид-магнит: калькулятор цены под вашу нишу, кнопка в ваш Telegram', en: 'Lead magnet: a price calculator for your niche, button to your Telegram' }, term: { ru: '3 дня, на готовом движке', en: '3 days, ready engine' } },
  { topic: 'ready', price: 100,
    name: { ru: 'Поддержка готового решения', en: 'Ready-made solution support' }, term: { ru: 'в месяц', en: 'per month' } },
  { topic: 'agent', price: 700,
    name: { ru: 'Telegram-бот для заявок / FAQ', en: 'Telegram bot for leads / FAQ' }, term: { ru: '5–7 дней', en: '5–7 days' } },
  { topic: 'agent', price: 900,
    name: { ru: 'Бот для записи на услуги', en: 'Booking bot for services' }, term: { ru: '7–10 дней', en: '7–10 days' } },
  { topic: 'agent', price: 1200,
    name: { ru: 'ИИ-ассистент с базой знаний', en: 'AI assistant with knowledge base' }, term: { ru: '2 недели', en: '2 weeks' } },
  { topic: 'agent', price: 1100,
    name: { ru: 'СММ-агент: посты в вашем стиле', en: 'SMM agent: posts in your voice' }, term: { ru: '2 недели', en: '2 weeks' } },
  { topic: 'agent', price: 2000,
    name: { ru: 'ИИ-агент под процесс, с интеграциями', en: 'AI agent for a process, with integrations' }, term: { ru: '3–4 недели', en: '3–4 weeks' } },
  { topic: 'automation', price: 700,
    name: { ru: 'Заявки с сайта в таблицу или CRM + уведомление в Telegram', en: 'Site leads to a sheet or CRM + Telegram alert' }, term: { ru: '5–7 дней', en: '5–7 days' } },
  { topic: 'automation', price: 900,
    name: { ru: 'Автоматические отчёты по продажам и рекламе', en: 'Automated sales and ads reports' }, term: { ru: '1–2 недели', en: '1–2 weeks' } },
  { topic: 'automation', price: 1200,
    name: { ru: 'Связка CRM + рассылка + уведомления', en: 'CRM + mailing + notifications workflow' }, term: { ru: '2 недели', en: '2 weeks' } },
  /* Дашборды: цены утверждены Натальей 03.12.2026 (ориентир – канал t.me/vibeboarding: «от 50 тыс. ₽»). Демо в demo/dashbord-opt/ */
  { topic: 'dashboard', price: 300,
    name: { ru: 'Прототип дашборда на ваших данных: один экран, согласуем до работы; сумма засчитывается в заказ', en: 'Dashboard prototype on your data: one screen, agreed before the build; credited toward the order' }, term: { ru: '2–3 дня', en: '2–3 days' } },
  { topic: 'dashboard', price: 1500,
    name: { ru: 'Дашборд собственника: деньги из банковской выписки, ДДС, светофор, платёжный календарь на 13 недель, пороги тревоги, вход по паролю', en: 'Owner dashboard: money from bank statements, cash flow report, traffic light, 13-week payment calendar, alarm thresholds, password login' }, term: { ru: '2–3 недели', en: '2–3 weeks' } },
  { topic: 'dashboard', price: 600,
    name: { ru: 'Каждый следующий отдел: продажи, склад, маркетинг, бухгалтерия', en: 'Each additional department: sales, warehouse, marketing, accounting' }, term: { ru: '+1 неделя', en: '+1 week' } },
  { topic: 'dashboard', price: 400,
    name: { ru: 'Подключение нового источника данных: 1С, iiko, CRM, Google Таблицы', en: 'New data source: 1C, iiko, CRM, Google Sheets' }, term: { ru: '+2–3 дня', en: '+2–3 days' } },
  { topic: 'dashboard', price: 600,
    name: { ru: 'Сеть: каждая следующая точка (кафе, магазин, склад) со сравнением точек между собой', en: 'Chains: each additional location (café, shop, warehouse) with location-to-location comparison' }, term: { ru: 'за точку', en: 'per location' } },
  { topic: 'dashboard', price: 150,
    name: { ru: 'Небольшая доработка: новый сигнал, отчёт, график или колонка; без поддержки – и починка после смены формата выгрузки', en: 'Small upgrade: a new alert, report, chart or column; without support – also a fix after an export format change' }, term: { ru: '1–2 дня', en: '1–2 days' } },
  { topic: 'dashboard', price: 150,
    name: { ru: 'Поддержка дашборда: исправление ошибок, починка при смене формата выгрузки банка или 1С, новые статьи и контрагенты, мелкие правки до 2 часов, резервная копия. Без поддержки дашборд остаётся вашим и работает', en: 'Dashboard support: bug fixes, repairs when the bank or 1C export format changes, new categories and counterparties, small edits up to 2 hours, backups. Without support the dashboard stays yours and keeps working' }, term: { ru: 'в месяц', en: 'per month' } },
  { topic: 'webapp', price: 2350,
    name: { ru: 'Telegram Mini App: запись, каталог, бронирование', en: 'Telegram Mini App: booking, catalogue, reservations' }, term: { ru: '3–4 недели', en: '3–4 weeks' } },
  { topic: 'webapp', price: 2800,
    name: { ru: 'Приложение с подпиской и оплатой', en: 'App with subscriptions and payments' }, term: { ru: '4–5 недель', en: '4–5 weeks' } },
];

const PRICE_SUPPORT = { price: 150,
  name: { ru: 'Поддержка ИИ-решений', en: 'AI solution support' }, unit: { ru: 'в месяц', en: 'per month' } };

/* Частые вопросы. {price:Название} подставляет цену из PRICES, чтобы FAQ не расходился с прайсом. */
const FAQ = [
  {
    q: { ru: 'Чем вы занимаетесь?', en: 'What do you do?' },
    a: {
      ru: 'Моя специализация – автоматизация продаж и маркетинга с помощью ИИ. Делаю анализ сайта и конкурентов и маркетинговую стратегию, когда продажи просели и нужен план роста; сайты, лендинги, квизы и калькуляторы; презентации и коммерческие предложения; ботов и ИИ-агентов, которые отвечают клиентам 24/7, записывают на услуги и пишут посты в вашем стиле; автоматизации, чтобы заявки сами попадали в CRM, а отчёты собирались без ручной работы; Telegram-приложения, в том числе с подпиской и оплатой.',
      en: 'I specialise in automating sales and marketing with AI. I do website and competitor audits and a marketing strategy when sales dip and you need a growth plan; websites, landing pages, quizzes and calculators; presentations and proposals; bots and AI agents that answer clients 24/7, book appointments and write posts in your voice; automations so leads land in your CRM and reports build themselves; Telegram apps, including ones with subscriptions and payments.',
    },
  },
  {
    q: { ru: 'Сколько это стоит?', en: 'How much does it cost?' },
    a: {
      ru: 'Цены фиксированные: полный разбор сайта {price:Полный разбор сайта: 10–15 пунктов со скриншотами, план правок и блок «чем вас обходят соседи»; сумма засчитывается в доработку, если заказать её в течение 14 дней}, лендинг {price:Лендинг с текстами и формой}, Telegram-бот {price:Telegram-бот для заявок / FAQ}, ИИ-агент {price:ИИ-агент под процесс, с интеграциями}. Цена указана за весь состав работ из прайса, без доплат. Если задача больше, заранее предложу подходящий пакет. Стоимость под вашу задачу можно посчитать прямо здесь.',
      en: 'Fixed prices: full website review {price:Полный разбор сайта: 10–15 пунктов со скриншотами, план правок и блок «чем вас обходят соседи»; сумма засчитывается в доработку, если заказать её в течение 14 дней}, landing page {price:Лендинг с текстами и формой}, Telegram bot {price:Telegram-бот для заявок / FAQ}, AI agent {price:ИИ-агент под процесс, с интеграциями}. The price covers the full scope listed, with no extras. If your task is bigger, I will suggest a fitting package in advance. You can calculate your task right here.',
    },
    action: { mode: 'price', ru: 'Рассчитать стоимость', en: 'Get a price estimate' },
  },
  {
    q: { ru: 'Какие сроки?', en: 'How long does it take?' },
    a: {
      ru: 'Аудит 2–3 дня, лендинг 7–10 дней, Telegram-бот 5–7 дней. Стратегию и анализ конкурентов для клиента я сделала за 1 день.',
      en: 'An audit takes 2–3 days, a landing page 7–10 days, a Telegram bot 5–7 days. A strategy and competitor analysis for a client took me 1 day.',
    },
  },
  {
    q: { ru: 'Как начать работу?', en: 'How do we start?' },
    a: {
      ru: 'Напишите мне в Telegram @NatalliaVas, задайте вопрос ИИ-ассистенту @natallia_assistant_bot (отвечает 24/7) или оставьте заявку в форме ниже. Расскажите о задаче, и я предложу 2–3 варианта решения с ценами. Это ни к чему не обязывает.',
      en: 'Message me on Telegram @NatalliaVas, ask my AI assistant @natallia_assistant_bot (24/7) or leave a request in the form below. Tell me about your task and I will suggest 2–3 options with prices. No obligation.',
    },
    action: { mode: '', ru: 'Обсудить проект', en: 'Discuss a project' },
  },
];
