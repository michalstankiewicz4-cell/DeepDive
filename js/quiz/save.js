// Zapis i odtwarzanie postępu quizu: pamięć przeglądarki (na życzenie) albo plik JSON.
// Pytania zapisujemy przez identyfikatory (uczony + numer pytania / zadania), nie przez treść,
// więc zapis przetrwa zmianę języka i drobne zmiany w danych.
import { VERSION } from '../version.js';
import { t } from '../i18n/index.js';
import { SCIENTISTS, FIELDS, byId, questionField } from '../data/scientists.js';
import { Quiz, LEVELS, taskPool, makeTask, buildQuestions } from './engine.js';

export const SAVE_SCHEMA = 1;          // podbij przy niezgodnej zmianie formatu zapisu
const STORAGE_KEY = 'deepdive.save';

// Odcisk danych: zmienia się, gdy zmienią się uczeni, pytania albo zadania.
export function dataFingerprint() {
  const src = SCIENTISTS.map(s => `${s.id}:${s.q.length}:${(s.qf || []).join('')}:${taskPool(s).map(x => x.ref).join('')}`).join('|');
  let h = 2166136261;
  for (let i = 0; i < src.length; i++) { h ^= src.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(36);
}

export function serialize(quiz) {
  return {
    app: 'DeepDive', schema: SAVE_SCHEMA, version: VERSION, data: dataFingerprint(),
    savedAt: new Date().toISOString(), id: quiz.id,
    level: quiz.level, withCalc: quiz.withCalc, fields: quiz.fields, pos: quiz.pos,
    items: quiz.questions.map((q, i) => ({
      s: q.sid, t: q.type === 'calc' ? q.task : q.idx, a: quiz.answers[i],
    })),
  };
}

export class SaveError extends Error {}

// Odtwarza quiz z zapisu. Zwraca { quiz, dropped, versionChanged } albo rzuca SaveError(kod).
export function deserialize(data) {
  if (!data || typeof data !== 'object' || data.app !== 'DeepDive') throw new SaveError('notSave');
  if (data.schema !== SAVE_SCHEMA) throw new SaveError('schema');
  if (!LEVELS[data.level] || !Array.isArray(data.items) || !data.items.length) throw new SaveError('broken');
  const fields = Array.isArray(data.fields) ? data.fields.filter(f => FIELDS[f]) : null;

  const questions = [], answers = [];
  let dropped = 0;
  data.items.forEach(it => {
    const s = byId[it?.s];
    const a = [0, 1, 2].includes(it?.a) ? it.a : null;
    let q = null;
    if (s && Number.isInteger(it.t) && it.t >= 0 && it.t < s.q.length) {
      q = { sid: s.id, text: s.q[it.t], idx: it.t, type: 'self', f: questionField(s, it.t) };
    } else if (s && typeof it.t === 'string') {
      const x = taskPool(s).find(x => x.ref === it.t);
      if (x) q = makeTask(s, x);
    }
    if (!q) { dropped++; return; }
    questions.push(q); answers.push(a);
  });
  if (!questions.length) throw new SaveError('empty');
  // pozycja: pierwsze pytanie bez odpowiedzi (po odrzuceniu nieistniejących)
  const firstOpen = answers.findIndex(a => a === null);
  let pos = firstOpen === -1 ? questions.length : firstOpen;

  // Nowa wersja danych: dokładamy pytania uczonych, których nie było w zapisie,
  // w losowe miejsca wśród pytań jeszcze bez odpowiedzi.
  const versionChanged = data.data !== dataFingerprint();
  let added = 0;
  if (versionChanged) {
    const known = new Set(data.items.map(it => it?.s));
    const extra = buildQuestions(data.level, !!data.withCalc, fields?.length ? fields : null).filter(q => !known.has(q.sid));
    for (const q of extra) {
      const at = pos + Math.floor(Math.random() * (questions.length - pos + 1));
      questions.splice(at, 0, q); answers.splice(at, 0, null);
    }
    added = extra.length;
    if (added && firstOpen === -1) pos = questions.length - added; // wszystko było odpowiedziane: zaczynamy od nowych
    pos = answers.findIndex(a => a === null); if (pos === -1) pos = questions.length;
  }
  const quiz = new Quiz(data.level, !!data.withCalc, fields?.length ? fields : null,
    { questions, answers, picks: new Array(questions.length).fill(null), pos, id: typeof data.id === 'string' ? data.id : undefined });
  return { quiz, dropped, added, versionChanged, fromVersion: String(data.version || '?') };
}

/* ---------- pamięć przeglądarki (tylko gdy użytkownik kliknie „Zapisz”) ---------- */

export function saveLocal(quiz) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(serialize(quiz))); return true; }
  catch { return false; }
}

export function readLocal() {
  try { const raw = localStorage.getItem(STORAGE_KEY); return raw ? JSON.parse(raw) : null; }
  catch { return null; }
}

export function clearLocal(id) {
  try {
    if (id) { const d = readLocal(); if (d && d.id !== id) return; }
    localStorage.removeItem(STORAGE_KEY);
  } catch { /* przeglądarka bez pamięci: nic do usunięcia */ }
}

/* ---------- pliki ---------- */

export function exportFile(quiz) {
  const blob = new Blob([JSON.stringify(serialize(quiz), null, 1)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${t('saveFile')}-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export function importFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || file.size > 2_000_000) return reject(new SaveError('broken'));
    const r = new FileReader();
    r.onload = () => {
      try { resolve(deserialize(JSON.parse(r.result))); }
      catch (e) { reject(e instanceof SaveError ? e : new SaveError('broken')); }
    };
    r.onerror = () => reject(new SaveError('broken'));
    r.readAsText(file);
  });
}

export const answeredIn = data => (data?.items || []).filter(it => [0, 1, 2].includes(it?.a)).length;
