// Справочник контрагентов: тип и обороты за период.
import { CP_TYPES } from '../defaults.js';
import { renderDirectory } from './directory.js';

export function render(el, ctx) {
  renderDirectory(el, ctx, {
    id: 'counterparties', title: 'Контрагенты', key: 'counterparty', map: 'counterparties',
    types: CP_TYPES, typeCol: 'Тип', newType: 'buyer',
    hint: 'Контрагенты собраны из выписки, тип определён по платежам – его можно поправить.',
  });
}
