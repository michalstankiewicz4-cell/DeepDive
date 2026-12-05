// Walidacja danych quizu. Uruchamiana lokalnie (npm run validate) i przed każdym deployem na GitHub Pages.
// Kończy się kodem 1, jeśli znajdzie choć jeden błąd.
import { SCIENTISTS, FIELDS } from '../js/data/scientists.js';
import { CALC } from '../js/data/calc.js';
import { FORMULAS } from '../js/data/formulas.js';
import { UI, FIELD_NAMES } from '../js/i18n/ui.js';
import EN_SCI from '../js/i18n/en/scientists.js';
import EN_CALC from '../js/i18n/en/calc.js';
import EN_FORM from '../js/i18n/en/formulas.js';

const errors = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const ids = new Set();
const uniq3 = a => Array.isArray(a) && a.length === 3 && new Set(a).size === 3 && a.every(x => typeof x === 'string' && x.trim());

for (const s of SCIENTISTS) {
  const w = `uczony ${s.id ?? '?'}`;
  if (!/^[a-z]+$/.test(s.id ?? '')) err(w, 'id musi składać się z małych liter a-z (używane w linkach)');
  if (ids.has(s.id)) err(w, 'zdublowane id');
  ids.add(s.id);
  if (!FIELDS[s.f]) err(w, `nieznana dziedzina „${s.f}”`);
  if (!s.n?.trim()) err(w, 'brak nazwy');
  if (!s.d?.trim()) err(w, 'brak opisu odkryć');
  if (!s.e?.trim()) err(w, 'brak symbolu na medalion');
  if (!Array.isArray(s.y) || s.y.length !== 2 || !s.y.every(Number.isFinite) || s.y[0] >= s.y[1]) err(w, 'złe lata życia');
  if (!uniq3(s.q)) err(w, 'potrzebne 3 różne pytania');
  if (s.qf !== undefined) {
    if (!Array.isArray(s.qf) || s.qf.length !== 3) err(w, 'qf musi mieć 3 dziedziny (po jednej na pytanie)');
    else s.qf.forEach(f => { if (!FIELDS[f]) err(w, `qf: nieznana dziedzina „${f}”`); });
  }
  const en = EN_SCI[s.id];
  if (!en) err(w, 'brak tłumaczenia EN');
  else {
    if (!en.d?.trim()) err(w, 'brak opisu EN');
    if (!uniq3(en.q)) err(w, 'potrzebne 3 różne pytania EN');
  }
  const c = CALC[s.id], ce = EN_CALC[s.id];
  if (!c) err(w, 'brak zadania z obliczeniami');
  else if (!c.t?.trim() || !uniq3(c.o)) err(w, 'zadanie: potrzebna treść i 3 różne odpowiedzi');
  if (!ce) err(w, 'brak zadania EN');
  else if (!ce.t?.trim() || !uniq3(ce.o)) err(w, 'zadanie EN: potrzebna treść i 3 różne odpowiedzi');
}

for (const id of Object.keys(CALC)) if (!ids.has(id)) err(`zadanie ${id}`, 'nie ma takiego uczonego');
for (const id of Object.keys(EN_CALC)) if (!ids.has(id)) err(`zadanie EN ${id}`, 'nie ma takiego uczonego');
for (const id of Object.keys(EN_SCI)) if (!ids.has(id)) err(`tłumaczenie EN ${id}`, 'nie ma takiego uczonego');

const gapOk = f => typeof f === 'string' && f.split('□').length === 2;
for (const [id, list] of Object.entries(FORMULAS)) {
  if (!ids.has(id)) err(`wzór ${id}`, 'nie ma takiego uczonego');
  list.forEach((x, i) => {
    if (!gapOk(x.f)) err(`wzór ${id}[${i}]`, 'wzór musi mieć dokładnie jedną lukę □');
    if (!uniq3(x.o)) err(`wzór ${id}[${i}]`, 'potrzebne 3 różne odpowiedzi');
  });
}
for (const [id, list] of Object.entries(EN_FORM)) {
  if (!FORMULAS[id]) { err(`wzór EN ${id}`, 'brak polskiego odpowiednika'); continue; }
  list.forEach((x, i) => {
    if (!x) return;
    if (!FORMULAS[id][i]) err(`wzór EN ${id}[${i}]`, 'brak polskiego wariantu o tym numerze');
    if (x.f && !gapOk(x.f)) err(`wzór EN ${id}[${i}]`, 'wzór musi mieć dokładnie jedną lukę □');
  });
}

const kp = Object.keys(UI.pl).sort(), ke = Object.keys(UI.en).sort();
for (const k of kp) if (!(k in UI.en)) err('UI', `brak klucza EN „${k}”`);
for (const k of ke) if (!(k in UI.pl)) err('UI', `brak klucza PL „${k}”`);
for (const k of kp) {
  const a = UI.pl[k], b = UI.en[k];
  if (Array.isArray(a) !== Array.isArray(b) || (Array.isArray(a) && a.length !== b.length)) err('UI', `klucz „${k}” ma różną postać w PL i EN`);
  const vars = v => [...String(v).matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort().join();
  if (!Array.isArray(a) && vars(a) !== vars(b)) err('UI', `klucz „${k}”: różne zmienne {…} w PL i EN`);
}
for (const lang of Object.keys(FIELD_NAMES)) for (const k of Object.keys(FIELDS))
  if (!FIELD_NAMES[lang][k]) err('dziedziny', `brak nazwy dziedziny „${k}” w ${lang}`);

const formulasCount = Object.values(FORMULAS).reduce((n, l) => n + l.length, 0);
if (errors.length) {
  console.error(`✖ Znaleziono ${errors.length} błędów:\n` + errors.map(e => '  - ' + e).join('\n'));
  process.exit(1);
}
console.log(`✔ Dane poprawne: ${SCIENTISTS.length} uczonych, ${Object.keys(FIELDS).length} dziedzin, ` +
  `${Object.keys(CALC).length} zadań, ${formulasCount} luk we wzorach, ${kp.length} tekstów UI w 2 językach.`);
