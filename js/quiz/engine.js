// Silnik quizu: buduje pulę pytań i zbiera odpowiedzi.
// Każde pytanie ma `type`, żeby łatwo dodać kolejne poziomy (np. 'calc' z prostymi obliczeniami).
import { SCIENTISTS } from '../data/scientists.js';
import { shuffle } from '../utils.js';

export const ANSWERS = [
  { key: '1', label: 'Tak', value: 2 },
  { key: '2', label: 'Trochę', value: 1 },
  { key: '3', label: 'Nie', value: 0 },
];

export const LEVELS = {
  quick:  { name: 'Szybki',  perScientist: 1, desc: '1 pytanie na uczonego' },
  normal: { name: 'Średni',  perScientist: 2, desc: '2 pytania na uczonego' },
  full:   { name: 'Pełny',   perScientist: 3, desc: 'wszystkie pytania' },
  // calc: { name: 'Z obliczeniami', ... }  ← miejsce na przyszły poziom trudności
};

export function buildQuestions(levelKey) {
  const { perScientist } = LEVELS[levelKey];
  const pool = [];
  for (const s of SCIENTISTS) {
    shuffle(s.q.map((text, i) => ({ sid: s.id, text, idx: i, type: 'self' })))
      .slice(0, perScientist).forEach(q => pool.push(q));
  }
  return shuffle(pool);
}

export class Quiz {
  constructor(levelKey) {
    this.level = levelKey;
    this.questions = buildQuestions(levelKey);
    this.answers = new Array(this.questions.length).fill(null);
    this.pos = 0;
  }
  get current() { return this.questions[this.pos]; }
  get done() { return this.pos >= this.questions.length; }
  get answeredCount() { return this.answers.filter(a => a !== null).length; }
  answer(value) { this.answers[this.pos] = value; this.pos++; }
  back() { if (this.pos > 0) this.pos--; }
}
