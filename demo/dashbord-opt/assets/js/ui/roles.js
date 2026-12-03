// Roles (spec v2): each person sees only their sections and signals. In a real system – login with a password.
export const ROLES = {
  owner: {
    label: 'Руководитель',
    nav: ['', 'calendar', 'dds', 'journal'],
    home: ['light', 'insights', 'thresholds', 'tiles', 'flow', 'ring', 'buyers', 'payees'],
    rules: null,
  },
  accountant: {
    label: 'Бухгалтер',
    nav: ['', 'journal', 'calendar', 'dds', 'articles', 'counterparties', 'upload'],
    home: ['light', 'insights', 'thresholds', 'tiles', 'flow', 'ring', 'buyers', 'payees'],
    rules: null,
  },
  sales: {
    label: 'Продажи',
    nav: ['', 'journal', 'counterparties'],
    home: ['light', 'insights', 'flow', 'buyers'],
    rules: [0, 2, 3, 4],
  },
  purchase: {
    label: 'Закупки',
    nav: ['', 'calendar', 'journal', 'articles'],
    home: ['light', 'insights', 'ring', 'payees'],
    rules: [0, 1, 5, 6],
  },
};

export const roleOf = (state) => ROLES[state.ui.role] ?? ROLES.owner;
