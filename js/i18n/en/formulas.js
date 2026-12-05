// English overrides for formulas that contain words. id → array matching FORMULAS[id]; null = keep as is.
export default {
  archimedes: [{ f: 'A<sub>circle</sub> = π · r<sup>□</sup>' }],
  fermat:     [{ f: 'xⁿ + yⁿ □ zⁿ  (for n > 2, natural numbers)' }],
  dalton:     [{ f: 'H₂SO□  (sulfuric acid)' }],
  shannon:    [{ f: 'number of bits = log<sub>□</sub> N' }],
  codd:       [{ f: 'SELECT * □ scientists' }],
  euler:      [null, { f: 'V − E + F = □' }],
  grosseteste: [{ f: 'angle of incidence □ angle of reflection' }],
  harvey:     [{ f: 'cardiac output = stroke volume × □', o: ['heart rate', 'blood pressure', 'body mass'] }],
  kirchhoff:  [{ f: 'ΣI<sub>in</sub> □ ΣI<sub>out</sub>' }],
  ciolkowski: [{ f: 'Δv = vₑ · ln(m₀ / □)', o: ['m_f', 'm₀', 'vₑ'] }],
  heron:      [{ f: 'A = √(s(s − a)(s − b)(s − □))' }],
  leavitt:    [{ f: 'brightness ∝ 1 / r<sup>□</sup>' }],
};
