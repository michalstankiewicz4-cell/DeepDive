// Silnik quizu: buduje pulę pytań i zbiera odpowiedzi.
// Każde pytanie ma `type`, żeby łatwo dodać kolejne poziomy (np. 'calc' z prostymi obliczeniami).
import { SCIENTISTS } from '../data/scientists.js';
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
function taskPool(sid) {
  const pool = [];
  if (CALC[sid]) pool.push({ text: CALC[sid].t, o: CALC[sid].o });
  for (const f of FORMULAS[sid] || []) pool.push({ text: t('fillFormula'), formula: f.f, o: f.o });
  return pool;
}

// Tryb z obliczeniami nie wydłuża quizu: zadanie zastępuje jedno pytanie uczonego.
// Przy 1 pytaniu na uczonego zamieniamy losowo połowę, żeby nie zrobił się z tego sam test.
export function buildQuestions(levelKey, withCalc = false, fields = null) {
  const { perScientist } = LEVELS[levelKey];
  const pool = [];
  for (const s of SCIENTISTS.filter(x => !fields || fields.includes(x.f))) {
    const qs = shuffle(s.q.map((text, i) => ({ sid: s.id, text, idx: i, type: 'self' }))).slice(0, perScientist);
    const tasks = withCalc ? taskPool(s.id) : [];
    if (tasks.length && (perScientist > 1 || Math.random() < 0.5)) {
      const t = tasks[Math.floor(Math.random() * tasks.length)];
      const options = shuffle(t.o);
      qs[qs.length - 1] = { sid: s.id, type: 'calc', text: t.text, formula: t.formula, options, correct: options.indexOf(t.o[0]) };
    }
    pool.push(...qs);
  }
  return shuffle(pool);
}

export const calcCount = () => SCIENTISTS.reduce((n, s) => n + taskPool(s.id).length, 0);

export class Quiz {
  constructor(levelKey, withCalc = false, fields = null) {
    this.level = levelKey;
    this.withCalc = withCalc;
    this.fields = fields;
    this.questions = buildQuestions(levelKey, withCalc, fields);
    this.answers = new Array(this.questions.length).fill(null);
    this.picks = new Array(this.questions.length).fill(null); // wybrana opcja w zadaniach calc
    this.pos = 0;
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
