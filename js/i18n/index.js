// Język: parametr ?lang= w adresie (wybór ręczny), w przeciwnym razie język przeglądarki.
// Nic nie jest zapisywane: wybór żyje tylko w adresie strony.
import { UI } from './ui.js';

export const LANGS = ['pl', 'en'];

function detect() {
  const param = new URLSearchParams(location.search).get('lang');
  if (LANGS.includes(param)) return param;
  const prefs = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
  return prefs.some(l => l.toLowerCase().startsWith('pl')) ? 'pl' : 'en';
}

export const LANG = typeof location !== 'undefined' ? detect() : 'pl';

export function t(key, vars = {}) {
  const v = UI[LANG][key] ?? UI.pl[key] ?? key;
  return typeof v === 'string' ? v.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`) : v;
}

export function setLang(lang) {
  const url = new URL(location.href);
  url.searchParams.set('lang', lang);
  url.hash = '';
  location.href = url.toString();
}
