// Udostępnianie wyniku linkiem: #r=<id>.<procent>. Wynik żyje tylko w adresie, nic nie jest zapisywane.
import { t, LANG } from '../i18n/index.js';

export function shareUrl(id, pct) {
  const url = new URL(location.href);
  url.search = '';
  url.searchParams.set('lang', LANG);
  url.hash = `r=${id}.${pct}`;
  return url.toString();
}

export function readSharedHash() {
  const m = location.hash.match(/^#r=([a-z]+)\.(\d{1,3})$/);
  return m ? { id: m[1], pct: Math.min(100, +m[2]) } : null;
}

export function clearHash() {
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
}

function toast(el, msg) {
  if (!el) return;
  el.textContent = msg; el.hidden = false;
  clearTimeout(el._t); el._t = setTimeout(() => { el.hidden = true; }, 2500);
}

export async function shareResult(w, pct, toastEl) {
  const url = shareUrl(w.id, pct);
  const text = t('shareText', { name: w.n, p: pct });
  if (navigator.share) {
    try { await navigator.share({ title: t('title'), text, url }); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  try {
    await navigator.clipboard.writeText(`${text} ${url}`);
    toast(toastEl, t('copied'));
  } catch {
    toast(toastEl, url); // brak schowka: pokaż link do ręcznego skopiowania
  }
}
