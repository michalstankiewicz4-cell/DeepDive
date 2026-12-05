import { FIELDS, fieldsOf } from '../data/scientists.js';
import { formatYears, wikiUrl } from '../utils.js';
import { medallion } from './medallion.js';

export function cardHtml(s, { pct, size = 96 } = {}) {
  return `<article class="card" data-field="${s.f}" data-fields="${fieldsOf(s).join(' ')}" id="card-${s.id}" style="--c:${FIELDS[s.f].color}">
    ${medallion(s, size)}
    <div class="card-body">
      <h3>${s.n}</h3>
      <div class="meta"><span class="years">${formatYears(s)}</span>
        ${fieldsOf(s).map((f, i) => `<span class="tag${i ? ' minor' : ''}" data-f="${f}" style="--c:${FIELDS[f].color}">${FIELDS[f].name}</span>`).join('')}
        ${pct !== undefined ? `<span class="pct">${Math.round(pct * 100)}%</span>` : ''}</div>
      <p>${s.d}</p>
      <a href="${wikiUrl(s)}" target="_blank" rel="noopener">Wikipedia ↗</a>
    </div></article>`;
}
