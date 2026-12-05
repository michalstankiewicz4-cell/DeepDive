// Generowany medalion-portret: symbol odkrycia + inicjały, kolor dziedziny.
import { FIELDS } from '../data/scientists.js';

const initials = name => name.split(/[\s-]+/).filter(w => /^[A-ZĄĆĘŁŃÓŚŹŻÉ]/.test(w))
  .map(w => w[0]).slice(0, 2).join('');

export function medallion(s, size = 96) {
  const c = FIELDS[s.f].color;
  const len = [...s.e].length;
  const fs = len <= 2 ? 34 : len <= 4 ? 26 : len <= 7 ? 18 : len <= 9 ? 14 : 11;
  const gid = `g-${s.id}-${size}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="medal" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="${s.n}">
    <defs><radialGradient id="${gid}" cx="35%" cy="30%" r="75%">
      <stop offset="0" stop-color="${c}" stop-opacity=".55"/>
      <stop offset=".6" stop-color="#1a1d2e"/><stop offset="1" stop-color="#0d0f1a"/></radialGradient></defs>
    <circle cx="50" cy="50" r="48" fill="url(#${gid})" stroke="${c}" stroke-width="2"/>
    <circle cx="50" cy="50" r="42" fill="none" stroke="${c}" stroke-opacity=".35" stroke-dasharray="1.5 3"/>
    <text x="50" y="${50 + fs * 0.35}" text-anchor="middle" font-size="${fs}" fill="#f4ecd8"
      font-family="Georgia, 'Times New Roman', serif">${s.e}</text>
    <text x="50" y="84" text-anchor="middle" font-size="9" fill="${c}" letter-spacing="2"
      font-family="Georgia, serif">${initials(s.n)}</text>
  </svg>`;
}
