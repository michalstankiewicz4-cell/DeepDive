// Silnik quizu: buduje pulę pytań i zbiera odpowiedzi.
// Każde pytanie ma `type`, żeby łatwo dodać kolejne poziomy (np. 'calc' z prostymi obliczeniami).
import { SCIENTISTS, questionField, fieldsOf } from '../data/scientists.js';
import { CALC } from '../data/calc.js';
import { FORMULAS } from '../data/formulas.js';
import { shuffle } from '../utils.js';
import { t } from '../i18n/index.js';

export const ANSWERS = [
  { key: '1', label: t('ansYes'), value: 2 },
  { key: '2', label: t('ansPartly'), value: 1 },
  { key: '3', label: t('ansNo'), value: 0 },
];

export const LEVELS = {
  quick:  { name: t('lvlQuick'),  perScientist: 1, desc: t('lvlQuickDesc') },
  normal: { name: t('lvlNormal'), perScientist: 2, desc: t('lvlNormalDesc') },
  full:   { name: t('lvlFull'),   perScientist: 3, desc: t('lvlFullDesc') },
};

// Zadania (a/b/c + „Nie wiem”): dobra odpowiedź 2 pkt, zła lub „Nie wiem” 0 pkt.
export const CALC_LETTERS = ['a', 'b', 'c'];
export const DONT_KNOW = { key: 'd', label: t('dontKnow') };

// Pula zadań uczonego: zadanie tekstowe + warianty „uzupełnij wzór”.
// Zadanie może mieć własną dziedzinę (pole f), domyślnie dziedzinę główną uczonego.
// ref identyfikuje zadanie niezależnie od języka i kolejności opcji (potrzebne przy zapisie postępu).
export function taskPool(s) {
  const pool = [];
  const c = CALC[s.id];
  if (c) pool.push({ ref: 'c', text: c.t, o: c.o, f: c.f || s.f });
  (FORMULAS[s.id] || []).forEach((x, i) => pool.push({ ref: `f${i}`, text: t('fillFormula'), formula: x.f, o: x.o, f: x.fd || s.f }));
  return pool;
}

// Buduje pytanie-zadanie z losową kolejnością odpowiedzi.
export function makeTask(s, x) {
  const options = shuffle(x.o);
  return { sid: s.id, type: 'calc', task: x.ref, f: x.f, text: x.text, formula: x.formula, options, correct: options.indexOf(x.o[0]) };
}

// Pytania uczonego z wybranych dziedzin (każde pytanie ma swoją dziedzinę).
export function selfQuestions(s, fields) {
  return s.q.map((text, i) => ({ sid: s.id, text, idx: i, type: 'self', f: questionField(s, i) }))
    .filter(q => !fields || fields.includes(q.f));
}

const inFields = (s, fields) => !fields || fieldsOf(s).some(f => fields.includes(f));

// Ile pytań da dany poziom przy wybranych dziedzinach (do podglądu na starcie).
export function countQuestions(levelKey, fields) {
  const { perScientist } = LEVELS[levelKey];
  return SCIENTISTS.filter(s => inFields(s, fields))
    .reduce((n, s) => n + Math.min(perScientist, selfQuestions(s, fields).length), 0);
}

// Tryb z obliczeniami nie wydłuża quizu: zadanie zastępuje jedno pytanie uczonego.
// Przy 1 pytaniu na uczonego zamieniamy losowo połowę, żeby nie zrobił się z tego sam test.
export function buildQuestions(levelKey, withCalc = false, fields = null) {
  const { perScientist } = LEVELS[levelKey];
  const pool = [];
  for (const s of SCIENTISTS.filter(x => inFields(x, fields))) {
    const qs = shuffle(selfQuestions(s, fields)).slice(0, perScientist);
    if (!qs.length) continue;
    const tasks = withCalc ? taskPool(s).filter(x => !fields || fields.includes(x.f)) : [];
    if (tasks.length && (qs.length > 1 || Math.random() < 0.5)) {
      qs[qs.length - 1] = makeTask(s, tasks[Math.floor(Math.random() * tasks.length)]);
    }
    pool.push(...qs);
  }
  return shuffle(pool);
}

export const calcCount = () => SCIENTISTS.reduce((n, s) => n + taskPool(s).length, 0);

export class Quiz {
  constructor(levelKey, withCalc = false, fields = null, preset = null) {
    this.level = levelKey;
    this.withCalc = withCalc;
    this.fields = fields;
    this.id = Math.random().toString(36).slice(2, 10); // identyfikator sesji (do czyszczenia zapisu)
    this.questions = preset ? preset.questions : buildQuestions(levelKey, withCalc, fields);
    this.answers = preset ? preset.answers : new Array(this.questions.length).fill(null);
    this.picks = preset ? preset.picks : new Array(this.questions.length).fill(null); // wybrana opcja w zadaniach calc
    this.pos = preset ? preset.pos : 0;
    if (preset?.id) this.id = preset.id;
  }
  get current() { return this.questions[this.pos]; }
  get done() { return this.pos >= this.questions.length; }
  get answeredCount() { return this.answers.filter(a => a !== null).length; }
  answer(value) { this.answers[this.pos] = value; this.pos++; }
  // pick: indeks opcji albo -1 dla „Nie wiem”
  answerCalc(pick) {
    const q = this.current;
    this.picks[this.pos] = pick;
    this.answer(pick === q.correct ? 2 : 0);
  }
  back() { if (this.pos > 0) this.pos--; }
}
