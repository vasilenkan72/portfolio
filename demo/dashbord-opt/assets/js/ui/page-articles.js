// Справочник статей: тип потока для ДДС.
import { FLOW_NAMES } from '../defaults.js';
import { renderDirectory } from './directory.js';

export function render(el, ctx) {
  renderDirectory(el, ctx, {
    id: 'articles', title: 'Статьи', key: 'article', map: 'articles',
    types: FLOW_NAMES, typeCol: 'Поток', newType: 'operating',
    hint: 'Статьи собраны из выписки. Поток определяет строку в ДДС: смените его – отчёт пересчитается.',
  });
}
