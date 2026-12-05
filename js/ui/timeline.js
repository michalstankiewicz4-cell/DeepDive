// Oś czasu życia uczonych (SVG). Skala łamana: starożytność ściśnięta, nowożytność rozciągnięta.
import { SCIENTISTS, FIELDS } from '../data/scientists.js';
import { formatYears } from '../utils.js';
import { t } from '../i18n/index.js';

// Trzy odcinki skali: najdawniejsze czasy mocno ściśnięte, starożytność i średniowiecze średnio, nowożytność szeroko.
const SEGMENTS = [
  { from: -2800, to: -700, share: 0.07 },
  { from: -700, to: 1400, share: 0.27 },
  { from: 1400, to: 2030, share: 0.66 },
];
const BREAKS = [-700, 1400];

export function renderTimeline(container, { pctById = {}, winnerId = null, onPick } = {}) {
  const W = 3000, PAD = 30, LANE = 22, TOP = 62;
  const x = y => {
    let acc = 0;
    for (const sg of SEGMENTS) {
      if (y <= sg.to || sg === SEGMENTS[SEGMENTS.length - 1]) {
        const r = Math.max(0, Math.min(1, (y - sg.from) / (sg.to - sg.from)));
        return PAD + (W - 2 * PAD) * (acc + sg.share * r);
      }
      acc += sg.share;
    }
  };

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

  const ticks = [-2500, -1500, -600, -400, -200, 1, 200, 400, 600, 800, 1000, 1200, 1400,
    1500, 1600, 1700, 1800, 1900, 2000];
  const tickSvg = ticks.map(y => `<g><line x1="${x(y)}" x2="${x(y)}" y1="${TOP - 10}" y2="${H - 26}" class="tl-grid"/>
    <text x="${x(y)}" y="16" class="tl-tick" text-anchor="middle">${y < 0 ? -y + ' ' + t('bc') : y}</text>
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
    ${BREAKS.map(b => `<line x1="${x(b)}" x2="${x(b)}" y1="${TOP - 20}" y2="${H - 26}" class="tl-break"/>`).join('')}
    <text x="${x(1400) + 6}" y="36" class="tl-tick tl-note">${t('scaleNote')}</text>
    <text x="${x(-700) + 6}" y="36" class="tl-tick tl-note">${t('scaleNoteOld')}</text>
    ${tickSvg}${bars}</svg></div>`;

  container.querySelectorAll('.tl-item').forEach(g =>
    g.addEventListener('click', () => onPick && onPick(g.dataset.id)));

  const win = container.querySelector('.tl-win');
  if (win) {
    const sc = container.querySelector('.tl-scroll');
    const bb = win.getBBox();
    sc.scrollLeft = Math.max(0, bb.x - sc.clientWidth / 2);
    sc.scrollTop = Math.max(0, bb.y - sc.clientHeight / 2);
  }
}
