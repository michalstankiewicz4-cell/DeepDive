// Podmienia dane na wybrany język. Importowane jako pierwsze w main.js, zanim powstanie jakikolwiek ekran.
import { LANG } from './index.js';
import { FIELD_NAMES } from './ui.js';
import { SCIENTISTS, FIELDS } from '../data/scientists.js';
import { CALC } from '../data/calc.js';
import { FORMULAS } from '../data/formulas.js';
import EN_SCI from './en/scientists.js';
import EN_CALC from './en/calc.js';
import EN_FORM from './en/formulas.js';

for (const [k, name] of Object.entries(FIELD_NAMES[LANG])) if (FIELDS[k]) FIELDS[k].name = name;

if (LANG === 'en') {
  for (const s of SCIENTISTS) { delete s.w; Object.assign(s, EN_SCI[s.id] || {}); }
  for (const [id, c] of Object.entries(EN_CALC)) if (CALC[id]) CALC[id] = c;
  for (const [id, list] of Object.entries(EN_FORM)) {
    list.forEach((o, i) => { if (o && FORMULAS[id]?.[i]) FORMULAS[id][i] = { ...FORMULAS[id][i], ...o }; });
  }
}
