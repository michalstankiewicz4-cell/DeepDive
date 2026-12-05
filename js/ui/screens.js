// Ekrany aplikacji: start, quiz, analiza, wynik, udostępniony wynik, panteon.
import { SCIENTISTS, FIELDS, byId, fieldsOf } from '../data/scientists.js';
import { Quiz, ANSWERS, LEVELS, CALC_LETTERS, DONT_KNOW, calcCount, countQuestions } from '../quiz/engine.js';
import { score } from '../quiz/scoring.js';
import { renderTimeline } from './timeline.js';
import { cardHtml } from './card.js';
import { medallion } from './medallion.js';
import { formatYears, era } from '../utils.js';
import { openCertificate } from './certificate.js';
import { shareResult, readSharedHash, clearHash } from './share.js';
import { t } from '../i18n/index.js';
import { VERSION } from '../version.js';
import { saveLocal, readLocal, clearLocal, exportFile, importFile, deserialize, answeredIn, SaveError } from '../quiz/save.js';

let app, keyHandler = null;
let calcOn = false; // stan przełącznika na czas sesji (bez zapisywania)
let chosenFields = Object.keys(FIELDS); // domyślnie wszystkie dziedziny

function setKeys(fn) {
  if (keyHandler) document.removeEventListener('keydown', keyHandler);
  keyHandler = fn;
  if (fn) document.addEventListener('keydown', fn);
}

export function mount(root) {
  app = root;
  const shared = readSharedHash();
  if (shared && byId[shared.id]) showShared(byId[shared.id], shared.pct);
  else showStart();
}

const winnerBlock = (w, pct) => `<div class="winner">
    ${medallion(w, 180)}
    <div>
      <h1>${w.n}</h1>
      <div class="meta"><span class="years">${formatYears(w)}</span>
        ${fieldsOf(w).map((f, i) => `<span class="tag${i ? ' minor' : ''}" style="--c:${FIELDS[f].color}">${FIELDS[f].name}</span>`).join('')}
        ${pct != null ? `<span class="pct">${t('match', { p: pct })}</span>` : ''}</div>
      <p>${w.d}</p>
      <p class="muted">${t('soulEra', { era: era(w.y[0]) })}</p>
    </div>
  </div>`;

/* ---------- START ---------- */
export function showStart() {
  setKeys(null);
  clearHash();
  const counts = Object.fromEntries(Object.keys(FIELDS).map(k => [k, SCIENTISTS.filter(s => fieldsOf(s).includes(k)).length]));
  app.innerHTML = `<section class="screen start">
    <h1>${t('title')}</h1>
    <p class="lead">${t('intro1')}</p>
    <p class="lead">${t('intro2')}</p>
    <p class="disclaimer">${t('disclaimer')}</p>
    <p class="privacy">${t('privacy')}</p>
    <div id="notice" class="notice" hidden></div>
    ${resumeBanner()}
    <h2>${t('chooseFields')}</h2>
    <div class="fields">${Object.entries(FIELDS).map(([k, f]) =>
      `<button class="tag big field-toggle${chosenFields.includes(k) ? ' on' : ''}" data-f="${k}" style="--c:${f.color}"
        aria-pressed="${chosenFields.includes(k)}">${f.name} · ${counts[k]}</button>`).join('')}</div>
    <h2>${t('chooseLength')}</h2>
    <label class="toggle"><input type="checkbox" id="with-calc" ${calcOn ? 'checked' : ''}>
      <span class="switch"></span>
      <span>${t('calcLabel', { n: calcCount() })}</span></label>
    <p class="hint-line">${t('lengthHint')}</p>
    <div class="levels">${Object.entries(LEVELS).map(([k, l]) =>
      `<button class="level" data-level="${k}"><b>${l.name}</b>
        <span>${l.desc} · <span class="qcount" data-level="${k}"></span> ${t('questions')}</span></button>`).join('')}</div>
    <div class="start-links">
      <button class="link" id="go-pantheon">${t('seeAll', { n: SCIENTISTS.length })}</button>
      <button class="link" id="import">${t('importBtn')}</button>
      <input type="file" id="import-file" accept="application/json,.json" hidden>
    </div>
  </section>`;
  const calcBox = app.querySelector('#with-calc');
  calcBox.onchange = () => { calcOn = calcBox.checked; };
  const updateCounts = () => app.querySelectorAll('.qcount').forEach(c =>
    c.textContent = countQuestions(c.dataset.level, chosenFields));
  app.querySelectorAll('.field-toggle').forEach(b => b.onclick = () => {
    const k = b.dataset.f, on = chosenFields.includes(k);
    if (on && chosenFields.length === 1) { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); return; }
    chosenFields = on ? chosenFields.filter(x => x !== k) : [...chosenFields, k];
    b.classList.toggle('on', !on); b.setAttribute('aria-pressed', String(!on));
    updateCounts();
  });
  updateCounts();
  app.querySelectorAll('.levels .level').forEach(b => b.onclick = () =>
    showQuiz(new Quiz(b.dataset.level, calcBox.checked, Object.keys(FIELDS).filter(k => chosenFields.includes(k)))));
  app.querySelector('#go-pantheon').onclick = () => showPantheon();
  const fileInput = app.querySelector('#import-file');
  app.querySelector('#import').onclick = () => fileInput.click();
  fileInput.onchange = async () => {
    try { startRestored(await importFile(fileInput.files[0])); }
    catch (e) { notice(errorText(e)); }
    fileInput.value = '';
  };
  app.querySelector('#resume')?.addEventListener('click', () => {
    try { startRestored(deserialize(readLocal())); }
    catch (e) { notice(errorText(e)); }
  });
  app.querySelector('#discard')?.addEventListener('click', () => {
    clearLocal(); app.querySelector('.resume')?.remove();
  });
}

/* ---------- ZAPIS POSTĘPU ---------- */
function resumeBanner() {
  const d = readLocal();
  if (!d || !Array.isArray(d.items)) return '';
  const date = new Date(d.savedAt);
  const when = isNaN(date) ? '' : date.toLocaleString(t('locale'), { dateStyle: 'medium', timeStyle: 'short' });
  return `<div class="resume"><div><b>${t('resumeTitle')}</b>
      <span class="muted">${t('resumeInfo', { a: answeredIn(d), n: d.items.length, d: when })}</span></div>
    <div class="resume-actions"><button class="level cert-btn" id="resume"><b>${t('resume')}</b></button>
      <button class="link" id="discard">${t('deleteSave')}</button></div></div>`;
}

function errorText(e) {
  const code = e instanceof SaveError ? e.message : 'broken';
  return t({ notSave: 'errNotSave', schema: 'errSchema', empty: 'errEmpty' }[code] || 'errBroken');
}

function notice(msg) {
  const el = app.querySelector('#notice');
  if (!el) return;
  el.textContent = msg; el.hidden = false;
}

function startRestored({ quiz, dropped, added, versionChanged, fromVersion }) {
  const parts = [];
  if (versionChanged) parts.push(t('restoredChanged', { from: fromVersion, to: VERSION }));
  if (dropped) parts.push(t('droppedN', { n: dropped }));
  if (added) parts.push(t('addedN', { n: added }));
  if (versionChanged && !dropped && !added) parts.push(t('droppedNone'));
  const msg = parts.join(' ');
  if (quiz.done) return showAnalysis(quiz);
  showQuiz(quiz, msg);
}

function toast(el, msg) {
  if (!el) return;
  el.textContent = msg; el.hidden = false;
  clearTimeout(el._t); el._t = setTimeout(() => { el.hidden = true; }, 4000);
}

/* ---------- QUIZ ---------- */
function showQuiz(quiz, startMsg = '') {
  let pendingMsg = startMsg;
  const render = () => {
    if (quiz.done) return showAnalysis(quiz);
    const q = quiz.current, n = quiz.questions.length;
    const answersHtml = q.type === 'calc'
      ? `<div class="answers calc">${q.options.map((o, i) =>
          `<button class="ans opt" data-pick="${i}"><kbd>${CALC_LETTERS[i]}</kbd><span class="letter">${CALC_LETTERS[i]})</span> ${o}</button>`).join('')}
          <button class="ans opt dunno" data-pick="-1"><kbd>${DONT_KNOW.key}</kbd>${DONT_KNOW.label}</button></div>`
      : `<div class="answers">${ANSWERS.map(a =>
          `<button class="ans" data-v="${a.value}"><kbd>${a.key}</kbd>${a.label}</button>`).join('')}</div>`;
    app.innerHTML = `<section class="screen quiz">
      <div class="progress"><div style="width:${(quiz.pos / n) * 100}%"></div></div>
      <div class="qmeta">${t('question', { i: quiz.pos + 1, n })}${q.type === 'calc' ? ` · <span class="calc-badge">${t('task')}</span>` : ''}</div>
      <h2 class="question${q.formula ? ' short' : ''}">${q.text}</h2>
      ${q.formula ? `<div class="formula">${q.formula.replace('□', '<span class="gap">□</span>')}</div>` : ''}
      ${answersHtml}
      <div class="qnav">
        <button class="link" id="back" ${quiz.pos ? '' : 'disabled'}>${t('back')}</button>
        <span class="save-btns">
          <button class="link" id="save">${t('saveLocal')}</button>
          <button class="link" id="export">${t('saveExport')}</button>
          <button class="link" id="delsave" ${readLocal() ? '' : 'hidden'}>${t('deleteSave')}</button>
        </span>
        <button class="link" id="finish" ${quiz.answeredCount >= 10 ? '' : 'disabled'}
          title="${t('finishTitle')}">${t('finish')}</button>
      </div>
      <div id="qtoast" class="toast" hidden></div>
      <p class="hint">${q.type === 'calc' ? t('hintCalc') : t('hintSelf')}</p></section>`;
    app.querySelectorAll('.ans[data-v]').forEach(b => b.onclick = () => { quiz.answer(+b.dataset.v); next(); });
    app.querySelectorAll('.ans[data-pick]').forEach(b => b.onclick = () => pickCalc(+b.dataset.pick));
    app.querySelector('#back').onclick = () => { if (!locked) { quiz.back(); render(); } };
    app.querySelector('#finish').onclick = () => showAnalysis(quiz);
    const qtoast = app.querySelector('#qtoast');
    const delBtn = app.querySelector('#delsave');
    app.querySelector('#save').onclick = () => {
      const ok = saveLocal(quiz);
      toast(qtoast, ok ? t('saved') : t('saveFailed'));
      if (ok) delBtn.hidden = false;
    };
    delBtn.onclick = () => { clearLocal(); delBtn.hidden = true; toast(qtoast, t('saveDeleted')); };
    app.querySelector('#export').onclick = () => { exportFile(quiz); toast(qtoast, t('exported')); };
    if (pendingMsg) { toast(qtoast, pendingMsg); pendingMsg = ''; }
  };
  const next = () => (quiz.done ? showAnalysis(quiz) : render());
  let locked = false;
  // Zadanie: pokaż przez chwilę dobrą (zielona) i złą (czerwona) odpowiedź, potem dalej.
  const pickCalc = pick => {
    if (locked) return;
    locked = true;
    const q = quiz.current;
    app.querySelectorAll('.ans[data-pick]').forEach(b => {
      const i = +b.dataset.pick;
      b.disabled = true;
      if (i === q.correct) b.classList.add('right');
      else if (i === pick) b.classList.add('wrong');
    });
    setTimeout(() => { locked = false; quiz.answerCalc(pick); next(); }, pick === q.correct ? 600 : 1100);
  };
  setKeys(e => {
    if (locked) return;
    const q = quiz.current;
    if (q && q.type === 'calc') {
      const i = CALC_LETTERS.indexOf(e.key.toLowerCase());
      if (i !== -1 && i < q.options.length) return pickCalc(i);
      if (e.key.toLowerCase() === DONT_KNOW.key) return pickCalc(-1);
    }
    const a = q && q.type !== 'calc' && ANSWERS.find(x => x.key === e.key);
    if (a) { quiz.answer(a.value); next(); }
    else if (e.key === 'Backspace') { e.preventDefault(); quiz.back(); next(); }
  });
  render();
}

/* ---------- ANALIZA FRENOLOGICZNA ---------- */
function showAnalysis(quiz) {
  setKeys(null);
  const steps = t('analysisSteps');
  app.innerHTML = `<section class="screen analysis">
    <div class="skull">🧠</div>
    <h2>${t('analysisTitle')}</h2>
    <p class="step"></p>
    <div class="progress"><div></div></div></section>`;
  const step = app.querySelector('.step'), bar = app.querySelector('.progress div');
  let i = 0;
  const tick = () => {
    if (i >= steps.length) return showResults(quiz);
    step.textContent = steps[i];
    bar.style.width = `${((i + 1) / steps.length) * 100}%`;
    i++; setTimeout(tick, 650);
  };
  tick();
}

/* ---------- WYNIK ---------- */
const calcVerdict = p => t(p >= 0.9 ? 'verdict90' : p >= 0.7 ? 'verdict70' : p >= 0.4 ? 'verdict40' : 'verdict0');

function showResults(quiz) {
  setKeys(null);
  const r = score(quiz);
  if (!r.winner) return showStart();
  clearLocal(quiz.id); // quiz ukończony: zapis tej sesji nie jest już potrzebny
  const w = r.winner.s, pct = Math.round(r.winner.pct * 100);
  const top = r.ranking.slice(1, 6);
  app.innerHTML = `<section class="screen results">
    <p class="overline">${t('resOver')}</p>
    ${winnerBlock(w, pct)}

    <div class="actions top-actions">
      <button class="level cert-btn" id="share"><b>${t('share')}</b><span>${t('shareSub')}</span></button>
      <button class="level cert-btn" id="cert"><b>${t('cert')}</b><span>${t('certSub')}</span></button>
    </div>
    <div id="toast" class="toast" hidden></div>

    <h2>${t('yourFields')}</h2>
    <div class="bars">${Object.entries(FIELDS).filter(([k]) => r.fields[k] !== undefined).map(([k, f]) => `
      <div class="bar"><span>${f.name}</span>
        <div class="track"><div style="width:${r.fields[k] * 100}%;background:${f.color}"></div></div>
        <b>${Math.round(r.fields[k] * 100)}%</b></div>`).join('')}
      <div class="bar total"><span>${t('total')}</span><div class="track"><div style="width:${r.total * 100}%"></div></div>
        <b>${Math.round(r.total * 100)}%</b></div>
    </div>
    ${r.calc.asked ? `<p class="calc-sum">${t('tasksSum', { r: r.calc.right, n: r.calc.asked })} ${calcVerdict(r.calc.right / r.calc.asked)}</p>` : ''}

    <h2>${t('kindred')}</h2>
    <div class="grid">${top.map(x => cardHtml(x.s, { pct: x.pct, size: 72 })).join('')}</div>

    <h2>${t('timeline')}</h2>
    <p class="muted">${t('timelineHint')}</p>
    <div id="tl"></div>
    <div id="tl-card"></div>

    <div class="actions">
      <button class="level" id="again"><b>${t('again')}</b></button>
      <button class="level" id="pantheon"><b>${t('everyone')}</b></button>
    </div></section>`;
  renderTimeline(app.querySelector('#tl'), {
    pctById: r.pctById, winnerId: w.id,
    onPick: id => { app.querySelector('#tl-card').innerHTML = cardHtml(byId[id], { pct: r.pctById[id] }); },
  });
  app.querySelector('#again').onclick = showStart;
  app.querySelector('#cert').onclick = () => openCertificate(r, quiz);
  app.querySelector('#share').onclick = () => shareResult(w, pct, app.querySelector('#toast'));
  app.querySelector('#pantheon').onclick = () => showPantheon();
  window.scrollTo(0, 0);
}

/* ---------- UDOSTĘPNIONY WYNIK ---------- */
function showShared(w, pct) {
  setKeys(null);
  app.innerHTML = `<section class="screen results shared">
    <p class="overline">${t('sharedOver')}</p>
    ${winnerBlock(w, pct)}
    <div class="actions">
      <button class="level cert-btn" id="try"><b>${t('sharedCta')}</b></button>
      <button class="level" id="pantheon"><b>${t('everyone')}</b></button>
    </div></section>`;
  app.querySelector('#try').onclick = showStart;
  app.querySelector('#pantheon').onclick = () => { clearHash(); showPantheon(); };
}

/* ---------- PANTEON ---------- */
export function showPantheon() {
  setKeys(null);
  app.innerHTML = `<section class="screen pantheon">
    <button class="link" id="home">${t('home')}</button>
    <h1>${t('pantheonTitle')}</h1>
    <p class="muted">${t('pantheonDesc', { n: SCIENTISTS.length })}</p>
    <div class="filters"><button class="chip on" data-f="all">${t('all')}</button>${Object.entries(FIELDS).map(([k, f]) =>
      `<button class="chip" data-f="${k}" style="--c:${f.color}">${f.name}</button>`).join('')}</div>
    <div id="tl"></div>
    <div class="grid" id="grid">${SCIENTISTS.slice().sort((a, b) => a.y[0] - b.y[0]).map(s => cardHtml(s)).join('')}</div>
  </section>`;
  renderTimeline(app.querySelector('#tl'), {
    onPick: id => {
      const c = document.getElementById('card-' + id);
      c.scrollIntoView({ behavior: 'smooth', block: 'center' });
      c.classList.add('flash'); setTimeout(() => c.classList.remove('flash'), 1200);
    },
  });
  app.querySelector('#home').onclick = showStart;
  // Podświetlenie dziedziny: jej uczeni na osi czasu i w kartach świecą, reszta przygasa.
  const pick = f => {
    const root = app.querySelector('.pantheon');
    root.dataset.hl = f;
    app.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.dataset.f === f));
    app.querySelectorAll('#grid .card').forEach(c => c.classList.toggle('hl', f !== 'all' && c.dataset.fields.split(' ').includes(f)));
    app.querySelectorAll('.tl-item').forEach(g => g.classList.toggle('hl', f !== 'all' && fieldsOf(byId[g.dataset.id]).includes(f)));
  };
  app.querySelectorAll('.chip').forEach(ch => ch.onclick = () => pick(ch.dataset.f));
  app.querySelectorAll('#grid .card .tag').forEach(tag => {
    tag.classList.add('clickable');
    tag.title = t('highlightField');
    tag.onclick = () => pick(tag.dataset.f);
  });
  window.scrollTo(0, 0);
}
