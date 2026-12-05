// Punktacja: dla każdego uczonego procent zdobytych punktów z zadanych mu pytań.
import { SCIENTISTS, FIELDS } from '../data/scientists.js';

export function score(quiz) {
  const per = {};
  quiz.questions.forEach((q, i) => {
    const a = quiz.answers[i];
    if (a === null) return;
    const r = (per[q.sid] ||= { got: 0, max: 0 });
    r.got += a; r.max += 2;
  });

  const rows = SCIENTISTS
    .filter(s => per[s.id])
    .map(s => ({ s, pct: per[s.id].got / per[s.id].max, got: per[s.id].got, max: per[s.id].max }));

  const fields = {};
  for (const k of quiz.fields || Object.keys(FIELDS)) {
    const rs = rows.filter(r => r.s.f === k);
    const got = rs.reduce((t, r) => t + r.got, 0), max = rs.reduce((t, r) => t + r.max, 0);
    fields[k] = max ? got / max : 0;
  }

  // remis: więcej pytań, potem najmocniejsza dziedzina gracza, na końcu los (duchy są kapryśne)
  const tie = new Map(rows.map(r => [r, Math.random()]));
  const ranking = rows.sort((a, b) => b.pct - a.pct || b.max - a.max
    || fields[b.s.f] - fields[a.s.f] || tie.get(a) - tie.get(b));

  const pctById = Object.fromEntries(ranking.map(r => [r.s.id, r.pct]));
  const total = ranking.reduce((t, r) => t + r.got, 0) / Math.max(1, ranking.reduce((t, r) => t + r.max, 0));
  let calcAsked = 0, calcRight = 0;
  quiz.questions.forEach((q, i) => {
    if (q.type !== 'calc' || quiz.answers[i] === null) return;
    calcAsked++; if (quiz.answers[i] === 2) calcRight++;
  });
  return { ranking, fields, pctById, total, winner: ranking[0] || null, calc: { asked: calcAsked, right: calcRight } };
}
