// Oś czasu życia uczonych (SVG). Skala łamana: starożytność ściśnięta, nowożytność rozciągnięta.
import { SCIENTISTS, FIELDS } from '../data/scientists.js';
import { formatYears } from '../utils.js';
import { t } from '../i18n/index.js';

const Y0 = -650, YB = 1400, Y1 = 2030, BREAK = 0.24;

export function renderTimeline(container, { pctById = {}, winnerId = null, onPick } = {}) {
  const W = 2400, PAD = 30, LANE = 26, TOP = 40;
  const x = y => PAD + (W - 2 * PAD) * (y < YB
    ? BREAK * (y - Y0) / (YB - Y0)
    : BREAK + (1 - BREAK) * (y - YB) / (Y1 - YB));

  const items = SCIENTISTS.slice().sort((a, b) => a.y[0] - b.y[0]);
  const laneEnds = [];
  const placed = items.map(s => {
    const x1 = x(s.y[0]), x2 = Math.max(x(s.y[1]), x1 + 4);
    const end = Math.max(x2, x1 + s.n.length * 7 + 10);
    let lane = laneEnds.findIndex(e => e + 8 < x1);
    if (lane === -1) { lane = laneEnds.length; laneEnds.push(0); }
    laneEnds[lane] = end;
    return { s, x1, x2, lane };
  });
  const H = TOP + laneEnds.length * LANE + 40;

  const ticks = [-600, -400, -200, 1, 200, 400, 600, 800, 1000, 1200, 1400,
    1500, 1600, 1700, 1800, 1900, 2000];
  const tickSvg = ticks.map(y => `<g><line x1="${x(y)}" x2="${x(y)}" y1="${TOP - 10}" y2="${H - 26}" class="tl-grid"/>
    <text x="${x(y)}" y="${H - 10}" class="tl-tick" text-anchor="middle">${y < 0 ? -y + ' ' + t('bc') : y}</text></g>`).join('');

  const bars = placed.map(({ s, x1, x2, lane }) => {
    const y = TOP + lane * LANE;
    const p = pctById[s.id];
    const op = p === undefined ? 0.35 : 0.25 + 0.75 * p;
    const win = s.id === winnerId;
    return `<g class="tl-item${win ? ' tl-win' : ''}" data-id="${s.id}" style="opacity:${op}">
      <title>${s.n} (${formatYears(s)})${p !== undefined ? ` · ${t('matchShort')} ${Math.round(p * 100)}%` : ''}</title>
      <rect x="${x1}" y="${y}" width="${x2 - x1}" height="10" rx="5" fill="${FIELDS[s.f].color}"/>
      <text x="${x1}" y="${y + 21}" class="tl-label">${win ? '★ ' : ''}${s.n}</text></g>`;
  }).join('');

  container.innerHTML = `<div class="tl-scroll"><svg class="timeline" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <line x1="${x(YB)}" x2="${x(YB)}" y1="${TOP - 20}" y2="${H - 26}" class="tl-break"/>
    <text x="${x(YB) + 6}" y="${TOP - 24}" class="tl-tick">${t('scaleNote')}</text>
    ${tickSvg}${bars}</svg></div>`;

  container.querySelectorAll('.tl-item').forEach(g =>
    g.addEventListener('click', () => onPick && onPick(g.dataset.id)));

  const win = container.querySelector('.tl-win');
  if (win) {
    const sc = container.querySelector('.tl-scroll');
    sc.scrollLeft = Math.max(0, win.getBBox().x - sc.clientWidth / 2);
  }
}
