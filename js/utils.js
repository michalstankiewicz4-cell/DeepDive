import { t, LANG } from './i18n/index.js';

export const $ = (sel, root = document) => root.querySelector(sel);

export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else if (k === 'html') node.innerHTML = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  for (const c of children.flat()) {
    if (c == null || c === false) continue;
    node.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return node;
}

const yr = y => (y < 0 ? `${-y}` : `${y}`);

export function formatYears(s) {
  const [b, d] = s.y;
  const ok = s.a ? t('approx') : '';
  if (b < 0 && d < 0) return `${ok}${yr(b)}–${yr(d)} ${t('bc')}`;
  if (b < 0) return `${ok}${yr(b)} ${t('bc')}–${d} ${t('ad')}`;
  return `${ok}${b}–${d}`;
}

export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Wyszukiwarka Wikipedii otwiera artykuł, gdy tytuł pasuje; inaczej pokazuje wyniki. s.w = lepsza fraza niż nazwa.
export const wikiUrl = s => `https://${LANG}.wikipedia.org/w/index.php?search=${encodeURIComponent(s.w || s.n)}`;

export function era(year) {
  if (year < 500) return t('eraAncient');
  if (year < 1450) return t('eraMedieval');
  if (year < 1700) return t('eraRenaissance');
  if (year < 1800) return t('eraEnlightenment');
  if (year < 1900) return t('era19');
  return t('era20');
}
