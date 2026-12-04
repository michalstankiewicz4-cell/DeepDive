// Ekrany aplikacji: start, quiz, wynik, panteon.
import { SCIENTISTS, FIELDS, byId } from '../data/scientists.js';
import { Quiz, ANSWERS, LEVELS } from '../quiz/engine.js';
import { score } from '../quiz/scoring.js';
import { renderTimeline } from './timeline.js';
import { cardHtml } from './card.js';
import { medallion } from './medallion.js';
import { formatYears, era } from '../utils.js';

let app, keyHandler = null;

function setKeys(fn) {
  if (keyHandler) document.removeEventListener('keydown', keyHandler);
  keyHandler = fn;
  if (fn) document.addEventListener('keydown', fn);
}

export function mount(root) { app = root; showStart(); }

/* ---------- START ---------- */
export function showStart() {
  setKeys(null);
  const counts = Object.fromEntries(Object.keys(FIELDS).map(k => [k, SCIENTISTS.filter(s => s.f === k).length]));
  app.innerHTML = `<section class="screen start">
    <h1>Kim byłeś w poprzednim życiu?</h1>
    <p class="lead">…ale najpierw odpowiedz na kilka prostych pytań, a nasz specjalny
      <strong>algorytm frenologiczny</strong> (opatentowany w 1823 roku, skalibrowany na trzech czaszkach
      i jednym arbuzie) obliczy, czyja genialna dusza mieszkała w Twojej głowie, zanim przeprowadziłeś się
      tam Ty i zacząłeś oglądać seriale.</p>
    <p class="lead">Badanie obejmuje <strong>trzy dziedziny: matematykę, fizykę i logikę</strong>.
      Niczego nie musisz liczyć, bo algorytm liczy za Ciebie, wyczuwając guzy rozumu przez ekran
      (dla lepszego kontaktu możesz przyłożyć czoło do monitora). Pytania są wymieszane, żeby duchy uczonych
      nie podpowiadały. Odpowiadaj szczerze: duchy uczonych wyczuwają ściemę szybciej niż recenzenci.</p>
    <p class="disclaimer">Frenologia jest pseudonauką. Ten quiz też. Ale przynajmniej o tym wie.</p>
    <p class="privacy">🍪 <strong>Zero ciasteczek, zero śmieci.</strong> Algorytm bada Twoją czaszkę wyłącznie
      na miejscu, w Twojej przeglądarce. Nic nie zapisuje, nic nie wysyła i nikogo nie śledzi. Kiedy zamkniesz kartę,
      Twoja poprzednia inkarnacja wraca w zaświaty, a my zapominamy, że w ogóle tu byłeś. Nawet arbuz nic nie pamięta.</p>
    <div class="fields">${Object.entries(FIELDS).map(([k, f]) =>
      `<span class="tag big" style="--c:${f.color}">${f.name} · ${counts[k]}</span>`).join('')}</div>
    <h2>Wybierz długość</h2>
    <div class="levels">${Object.entries(LEVELS).map(([k, l]) =>
      `<button class="level" data-level="${k}"><b>${l.name}</b>
        <span>${l.desc} · ${SCIENTISTS.length * l.perScientist} pytań</span></button>`).join('')}</div>
    <button class="link" id="go-pantheon">Zobacz wszystkich uczonych (${SCIENTISTS.length}) i oś czasu →</button>
  </section>`;
  app.querySelectorAll('.level').forEach(b => b.onclick = () => showQuiz(new Quiz(b.dataset.level)));
  app.querySelector('#go-pantheon').onclick = () => showPantheon();
}

/* ---------- QUIZ ---------- */
function showQuiz(quiz) {
  const render = () => {
    if (quiz.done) return showAnalysis(quiz);
    const q = quiz.current, n = quiz.questions.length;
    app.innerHTML = `<section class="screen quiz">
      <div class="progress"><div style="width:${(quiz.pos / n) * 100}%"></div></div>
      <div class="qmeta">Pytanie ${quiz.pos + 1} / ${n}</div>
      <h2 class="question">${q.text}</h2>
      <div class="answers">${ANSWERS.map(a =>
        `<button class="ans" data-v="${a.value}"><kbd>${a.key}</kbd>${a.label}</button>`).join('')}</div>
      <div class="qnav">
        <button class="link" id="back" ${quiz.pos ? '' : 'disabled'}>← Wstecz</button>
        <button class="link" id="finish" ${quiz.answeredCount >= 10 ? '' : 'disabled'}
          title="Dostępne po 10 odpowiedziach">Zakończ i pokaż wynik</button>
      </div>
      <p class="hint">Skróty: 1 / 2 / 3, Backspace = wstecz</p></section>`;
    app.querySelectorAll('.ans').forEach(b => b.onclick = () => { quiz.answer(+b.dataset.v); render(); });
    app.querySelector('#back').onclick = () => { quiz.back(); render(); };
    app.querySelector('#finish').onclick = () => showAnalysis(quiz);
  };
  const next = () => (quiz.done ? showAnalysis(quiz) : render());
  setKeys(e => {
    const a = ANSWERS.find(x => x.key === e.key);
    if (a) { quiz.answer(a.value); next(); }
    else if (e.key === 'Backspace') { e.preventDefault(); quiz.back(); render(); }
  });
  render();
}

/* ---------- ANALIZA FRENOLOGICZNA ---------- */
const ANALYSIS_STEPS = [
  'Kalibruję czaszkomierz…',
  'Wyczuwam guz rozumu przez ekran…',
  'Porównuję z czaszką wzorcową (i arbuzem)…',
  'Odsiewam wpływ seriali…',
  'Konsultuję wynik z duchami…',
];

function showAnalysis(quiz) {
  setKeys(null);
  app.innerHTML = `<section class="screen analysis">
    <div class="skull">🧠</div>
    <h2>Algorytm frenologiczny pracuje</h2>
    <p class="step"></p>
    <div class="progress"><div></div></div></section>`;
  const step = app.querySelector('.step'), bar = app.querySelector('.progress div');
  let i = 0;
  const tick = () => {
    if (i >= ANALYSIS_STEPS.length) return showResults(quiz);
    step.textContent = ANALYSIS_STEPS[i];
    bar.style.width = `${((i + 1) / ANALYSIS_STEPS.length) * 100}%`;
    i++; setTimeout(tick, 650);
  };
  tick();
}

/* ---------- WYNIK ---------- */
function showResults(quiz) {
  setKeys(null);
  const r = score(quiz);
  if (!r.winner) return showStart();
  const w = r.winner.s;
  const top = r.ranking.slice(1, 6);
  app.innerHTML = `<section class="screen results">
    <p class="overline">W poprzednim życiu prawdopodobnie byłeś</p>
    <div class="winner">
      ${medallion(w, 180)}
      <div>
        <h1>${w.n}</h1>
        <div class="meta"><span class="years">${formatYears(w)}</span>
          <span class="tag" style="--c:${FIELDS[w.f].color}">${FIELDS[w.f].name}</span>
          <span class="pct">dopasowanie ${Math.round(r.winner.pct * 100)}%</span></div>
        <p>${w.d}</p>
        <p class="muted">Twoja dusza pamięta ${era(w.y[0])}.</p>
      </div>
    </div>

    <h2>Twoje dziedziny</h2>
    <div class="bars">${Object.entries(FIELDS).map(([k, f]) => `
      <div class="bar"><span>${f.name}</span>
        <div class="track"><div style="width:${r.fields[k] * 100}%;background:${f.color}"></div></div>
        <b>${Math.round(r.fields[k] * 100)}%</b></div>`).join('')}
      <div class="bar total"><span>Razem</span><div class="track"><div style="width:${r.total * 100}%"></div></div>
        <b>${Math.round(r.total * 100)}%</b></div>
    </div>

    <h2>Pokrewne dusze</h2>
    <div class="grid">${top.map(t => cardHtml(t.s, { pct: t.pct, size: 72 })).join('')}</div>

    <h2>Oś czasu</h2>
    <p class="muted">Im jaśniejszy pasek, tym lepiej pasujesz do uczonego. Gwiazdka to ty. Kliknij pasek, aby zobaczyć kartę.</p>
    <div id="tl"></div>
    <div id="tl-card"></div>

    <div class="actions">
      <button class="level" id="again"><b>Jeszcze raz</b></button>
      <button class="level" id="pantheon"><b>Wszyscy uczeni</b></button>
    </div></section>`;
  renderTimeline(app.querySelector('#tl'), {
    pctById: r.pctById, winnerId: w.id,
    onPick: id => { app.querySelector('#tl-card').innerHTML = cardHtml(byId[id], { pct: r.pctById[id] }); },
  });
  app.querySelector('#again').onclick = showStart;
  app.querySelector('#pantheon').onclick = () => showPantheon();
  window.scrollTo(0, 0);
}

/* ---------- PANTEON ---------- */
export function showPantheon() {
  setKeys(null);
  app.innerHTML = `<section class="screen pantheon">
    <button class="link" id="home">← Start</button>
    <h1>Uczeni</h1>
    <p class="muted">${SCIENTISTS.length} uczonych z trzech dziedzin: matematyki, fizyki i logiki.</p>
    <div class="filters"><button class="chip on" data-f="all">Wszyscy</button>${Object.entries(FIELDS).map(([k, f]) =>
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
    app.querySelectorAll('#grid .card').forEach(c => c.classList.toggle('hl', f !== 'all' && c.dataset.field === f));
    app.querySelectorAll('.tl-item').forEach(g => g.classList.toggle('hl', f !== 'all' && byId[g.dataset.id].f === f));
  };
  app.querySelectorAll('.chip').forEach(ch => ch.onclick = () => pick(ch.dataset.f));
  app.querySelectorAll('#grid .card .tag').forEach(t => {
    t.classList.add('clickable');
    t.title = 'Podświetl całą dziedzinę';
    t.onclick = () => pick(t.closest('.card').dataset.field);
  });
  window.scrollTo(0, 0);
}
