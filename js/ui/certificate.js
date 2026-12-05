// Certyfikat reinkarnacji: rysowany na canvasie, eksport do PDF (A4 poziomo) lub PNG.
// Wszystko dzieje się w przeglądarce: imię nie jest nigdzie zapisywane ani wysyłane.
import { FIELDS } from '../data/scientists.js';
import { formatYears } from '../utils.js';
import { medallion } from './medallion.js';

const W = 2339, H = 1654;                 // A4 poziomo, ok. 200 dpi
const GOLD = '#c9952e', INK = '#2b2418', PAPER = '#f7f0de';
const SERIF = 'Georgia, "Times New Roman", serif';
const SANS = 'system-ui, "Segoe UI", Roboto, sans-serif';
const SCRIPT = '"Brush Script MT", "Segoe Script", "Lucida Handwriting", cursive';

/* ---------- rysowanie ---------- */

function loadSvg(svg) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); res(img); };
    img.onerror = rej;
    img.src = url;
  });
}

function centered(ctx, text, y, font, color = INK) {
  ctx.font = font; ctx.fillStyle = color; ctx.textAlign = 'center';
  ctx.fillText(text, W / 2, y);
}

function fit(ctx, text, maxW, size, family, weight = '') {
  let s = size;
  do { ctx.font = `${weight} ${s}px ${family}`; s -= 4; } while (ctx.measureText(text).width > maxW && s > 20);
  return ctx.font;
}

function seal(ctx, x, y, r) {
  ctx.save(); ctx.translate(x, y);
  const g = ctx.createRadialGradient(-r * .3, -r * .3, r * .1, 0, 0, r);
  g.addColorStop(0, '#e9c46a'); g.addColorStop(1, '#a8741c');
  ctx.fillStyle = g; ctx.beginPath();
  for (let i = 0; i < 48; i++) {               // ząbkowany brzeg pieczęci
    const a = (i / 48) * Math.PI * 2, rr = i % 2 ? r : r * 0.93;
    ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#fff6'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2); ctx.stroke();
  const text = 'ALGORYTM FRENOLOGICZNY · 1823 · ';
  ctx.fillStyle = '#fffbe9'; ctx.font = `bold ${r * 0.13}px ${SANS}`; ctx.textAlign = 'center';
  [...text].forEach((ch, i) => {
    ctx.save(); ctx.rotate((i / text.length) * Math.PI * 2);
    ctx.fillText(ch, 0, -r * 0.78); ctx.restore();
  });
  ctx.font = `${r * 0.6}px serif`; ctx.textBaseline = 'middle';
  ctx.fillText('🍉', 0, r * 0.04);
  ctx.restore(); ctx.textBaseline = 'alphabetic';
}

function signature(ctx, x, y, name, role) {
  ctx.textAlign = 'center';
  ctx.font = `64px ${SCRIPT}`; ctx.fillStyle = '#1f3a6b';
  ctx.fillText(name, x, y);
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x - 210, y + 22); ctx.lineTo(x + 210, y + 22); ctx.stroke();
  ctx.font = `28px ${SANS}`; ctx.fillStyle = '#6b5f4a';
  ctx.fillText(role, x, y + 62);
}

export async function drawCertificate(canvas, r, quiz, person) {
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  const w = r.winner.s, field = FIELDS[w.f];

  // papier i ramka
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, H);
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.7);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(120,90,30,.18)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 14; ctx.strokeRect(60, 60, W - 120, H - 120);
  ctx.lineWidth = 3; ctx.strokeRect(92, 92, W - 184, H - 184);
  for (const [cx, cy] of [[92, 92], [W - 92, 92], [92, H - 92], [W - 92, H - 92]]) {
    ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(cx, cy, 16, 0, Math.PI * 2); ctx.fill();
  }

  // nagłówek
  ctx.letterSpacing = '12px';
  centered(ctx, 'CERTYFIKAT REINKARNACJI', 230, `600 40px ${SANS}`, GOLD);
  ctx.letterSpacing = '0px';
  centered(ctx, 'Świadectwo Poprzedniego Życia', 345, `92px ${SERIF}`);
  centered(ctx, 'Niniejszym zaświadcza się, że', 445, `italic 40px ${SERIF}`, '#5a4e3a');
  const who = person.trim() || 'Posiadacz tej czaszki';
  centered(ctx, who, 560, fit(ctx, who, 1500, 100, SERIF, 'bold'));
  ctx.strokeStyle = GOLD; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(W / 2 - 600, 590); ctx.lineTo(W / 2 + 600, 590); ctx.stroke();
  centered(ctx, 'w poprzednim życiu był(a) najprawdopodobniej', 670, `italic 40px ${SERIF}`, '#5a4e3a');

  // zwycięzca z medalionem
  const medal = await loadSvg(medallion(w, 300));
  ctx.drawImage(medal, W / 2 - 700, 700, 300, 300);
  ctx.textAlign = 'left';
  ctx.font = fit(ctx, w.n, 880, 96, SERIF, 'bold'); ctx.fillStyle = INK;
  ctx.fillText(w.n, W / 2 - 340, 810);
  ctx.font = `40px ${SANS}`; ctx.fillStyle = '#5a4e3a';
  ctx.fillText(`${formatYears(w)}  ·  ${field.name}  ·  dopasowanie ${Math.round(r.winner.pct * 100)}%`, W / 2 - 340, 880);
  ctx.font = `italic 32px ${SERIF}`;
  const desc = w.d.length > 95 ? w.d.slice(0, 92).replace(/\s+\S*$/, '') + '…' : w.d;
  ctx.fillText(desc, W / 2 - 340, 945);

  // wyniki w dziedzinach
  const fs = Object.keys(r.fields);
  const colW = Math.min(300, 1700 / fs.length), x0 = W / 2 - (colW * fs.length) / 2;
  fs.forEach((k, i) => {
    const x = x0 + colW * i + colW / 2;
    ctx.textAlign = 'center';
    ctx.font = `bold 52px ${SERIF}`; ctx.fillStyle = INK;
    ctx.fillText(`${Math.round(r.fields[k] * 100)}%`, x, 1110);
    ctx.font = `28px ${SANS}`; ctx.fillStyle = '#6b5f4a';
    ctx.fillText(FIELDS[k].name, x, 1155);
  });
  if (r.calc.asked) centered(ctx, `Zadania z obliczeniami: ${r.calc.right} / ${r.calc.asked} poprawnie`, 1225, `30px ${SANS}`, '#6b5f4a');

  // podpisy i pieczęć
  signature(ctx, 520, 1380, 'F. J. Gall', 'Główny Frenolog');
  signature(ctx, W - 520, 1380, 'J. Spurzheim', 'Kierownik Działu Czaszek');
  seal(ctx, W / 2, 1385, 125);

  // stopka
  const date = new Date().toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
  const no = Math.random().toString(16).slice(2, 8).toUpperCase();
  ctx.textAlign = 'left'; ctx.font = `24px ${SANS}`; ctx.fillStyle = '#8a7c63';
  ctx.fillText(`Wydano: ${date}  ·  Nr ${no}`, 140, H - 125);
  ctx.textAlign = 'right';
  ctx.fillText('michalstankiewicz4-cell.github.io/DeepDive', W - 140, H - 125);
  centered(ctx, 'Certyfikat nie jest uznawany przez żaden urząd, uczelnię ani dział HR. Rekrutera może jednak rozbawić.',
    H - 168, `italic 24px ${SERIF}`, '#8a7c63');
}

/* ---------- eksport ---------- */

// Minimalny PDF: jedna strona A4 poziomo z obrazem JPEG (DCTDecode). Bez bibliotek.
function jpegToPdf(jpeg, wPx, hPx) {
  const PW = 842, PH = 595, enc = s => new TextEncoder().encode(s);
  const parts = [], offsets = [];
  let len = 0;
  const push = b => { parts.push(b); len += b.length; };
  const obj = (n, body) => { offsets[n] = len; push(enc(`${n} 0 obj\n`)); body(); push(enc('\nendobj\n')); };
  push(enc('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n'));
  obj(1, () => push(enc('<< /Type /Catalog /Pages 2 0 R >>')));
  obj(2, () => push(enc('<< /Type /Pages /Kids [3 0 R] /Count 1 >>')));
  obj(3, () => push(enc(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] ` +
    '/Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>')));
  obj(4, () => {
    push(enc(`<< /Type /XObject /Subtype /Image /Width ${wPx} /Height ${hPx} /ColorSpace /DeviceRGB ` +
      `/BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`));
    push(jpeg); push(enc('\nendstream'));
  });
  const content = `q ${PW} 0 0 ${PH} 0 0 cm /Im0 Do Q`;
  obj(5, () => push(enc(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`)));
  obj(6, () => push(enc('<< /Title (Certyfikat reinkarnacji) /Producer (DeepDive) >>')));
  const xref = len;
  let x = `xref\n0 7\n0000000000 65535 f \n`;
  for (let i = 1; i <= 6; i++) x += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  push(enc(x + `trailer\n<< /Size 7 /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xref}\n%%EOF`));
  return new Blob(parts, { type: 'application/pdf' });
}

const canvasBlob = (canvas, type, q) => new Promise(res => canvas.toBlob(res, type, q));

function download(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

const fileName = (r, ext) => `certyfikat-${r.winner.s.id}.${ext}`;

/* ---------- okno ---------- */

export function openCertificate(r, quiz) {
  const box = document.createElement('div');
  box.className = 'modal';
  box.innerHTML = `<div class="modal-card" role="dialog" aria-label="Certyfikat">
    <h2>🎓 Certyfikat do CV</h2>
    <p class="muted">Wpisz imię i nazwisko (opcjonalnie). Certyfikat powstaje w Twojej przeglądarce, nic nie jest zapisywane ani wysyłane.</p>
    <input type="text" id="cert-name" maxlength="60" placeholder="Imię i nazwisko" autocomplete="name">
    <canvas id="cert-canvas"></canvas>
    <div class="actions">
      <button class="level cert-btn" id="cert-pdf"><b>Pobierz PDF</b></button>
      <button class="level" id="cert-png"><b>Pobierz PNG</b></button>
      <button class="level" id="cert-close"><b>Zamknij</b></button>
    </div></div>`;
  document.body.append(box);
  const canvas = box.querySelector('#cert-canvas'), input = box.querySelector('#cert-name');
  let t;
  const redraw = () => drawCertificate(canvas, r, quiz, input.value);
  input.oninput = () => { clearTimeout(t); t = setTimeout(redraw, 200); };
  redraw();
  const close = () => { box.remove(); document.removeEventListener('keydown', esc); };
  const esc = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', esc);
  box.onclick = e => { if (e.target === box) close(); };
  box.querySelector('#cert-close').onclick = close;
  box.querySelector('#cert-png').onclick = async () => download(await canvasBlob(canvas, 'image/png'), fileName(r, 'png'));
  box.querySelector('#cert-pdf').onclick = async () => {
    const jpg = new Uint8Array(await (await canvasBlob(canvas, 'image/jpeg', 0.92)).arrayBuffer());
    download(jpegToPdf(jpg, canvas.width, canvas.height), fileName(r, 'pdf'));
  };
  setTimeout(() => input.focus(), 50);
}
