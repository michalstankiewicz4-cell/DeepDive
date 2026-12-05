import './i18n/apply.js'; // najpierw: podmiana danych na wybrany język
import { VERSION, BUILD_DATE } from './version.js';
import { LANG, LANGS, t, setLang } from './i18n/index.js';
import { mount } from './ui/screens.js';

document.documentElement.lang = LANG;
document.title = t('docTitle');

// stopka
document.getElementById('version').textContent = `v${VERSION} · ${BUILD_DATE}`;
document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });

// przełącznik języka
const sw = document.getElementById('lang-switch');
sw.setAttribute('aria-label', t('langSwitch'));
sw.innerHTML = LANGS.map(l =>
  `<button data-lang="${l}" class="${l === LANG ? 'on' : ''}" aria-pressed="${l === LANG}">${l.toUpperCase()}</button>`).join('');
sw.querySelectorAll('button').forEach(b => b.onclick = () => { if (b.dataset.lang !== LANG) setLang(b.dataset.lang); });

mount(document.getElementById('app'));
