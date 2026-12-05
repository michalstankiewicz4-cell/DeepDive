// Zadania „uzupełnij wzór”: □ to luka, o[0] to poprawny element (liczba, litera albo znak).
// Kilka wariantów na uczonego; w quizie losowany jest jeden.

export const FORMULAS = {
  pitagoras:  [{ f: 'a² + b² = c<sup>□</sup>', o: ['2', '3', '1'] },
               { f: 'a² □ b² = c²', o: ['+', '−', '×'] }],
  archimedes: [{ f: 'P<sub>koła</sub> = π · r<sup>□</sup>', o: ['2', '3', '1'] }],
  kepler:     [{ f: 'T<sup>□</sup> ∝ a³', o: ['2', '3', '1'] }],
  galileusz:  [{ f: 's = ½ · g · t<sup>□</sup>', o: ['2', '1', '3'] }],
  kartezjusz: [{ f: '(x − a)² + (y − b)² = r<sup>□</sup>', o: ['2', '1', '4'] }],
  fermat:     [{ f: 'xⁿ + yⁿ □ zⁿ  (dla n > 2, liczby naturalne)', o: ['≠', '=', '<'] }],
  pascal:     [{ f: '(<sup>n</sup><sub>2</sub>) = n(n − 1) / □', o: ['2', '1', 'n'] }],
  huygens:    [{ f: 'v = λ · □', o: ['f', 'T', 'm'] }],
  newton:     [{ f: 'F = m · □', o: ['a', 'v', 'g²'] },
               { f: 'F = G · m₁m₂ / r<sup>□</sup>', o: ['2', '1', '3'] }],
  leibniz:    [{ f: '(x²)′ = □ · x', o: ['2', '1', 'x'] }],
  bayes:      [{ f: 'P(A|B) = P(B|A) · P(A) / P(□)', o: ['B', 'A', 'A|B'] }],
  euler:      [{ f: 'e<sup>iπ</sup> + □ = 0', o: ['1', '0', 'i'] },
               { f: 'W − K + S = □', o: ['2', '0', '1'] }],
  gauss:      [{ f: '1 + 2 + … + n = n(n + □) / 2', o: ['1', '2', '0'] }],
  ohm:        [{ f: 'U = R · □', o: ['I', 'P', 'U'] }],
  boole:      [{ f: '¬(A ∧ B) = ¬A □ ¬B', o: ['∨', '∧', '→'] }],
  maxwell:    [{ f: 'c ≈ 3 · 10<sup>□</sup> m/s', o: ['8', '5', '3'] }],
  boltzmann:  [{ f: 'S = k · ln □', o: ['W', 'T', 'S'] }],
  tesla:      [{ f: 'U₂ / U₁ = n₂ / □', o: ['n₁', 'U₂', 'n₂'] }],
  planck:     [{ f: 'E = h · □', o: ['ν', 'λ', 'c²'] }],
  curie:      [{ f: 'm = m₀ · (½)<sup>t / □</sup>', o: ['T', 't', 'm₀'] }],
  einstein:   [{ f: 'E = mc<sup>□</sup>', o: ['2', '3', '1'] },
               { f: '□ = mc²', o: ['E', 'F', 'p'] },
               { f: 'E □ mc²', o: ['=', '+', '×'] }],
  heisenberg: [{ f: 'Δx · Δp □ ħ / 2', o: ['≥', '≤', '='] }],
  shannon:    [{ f: 'liczba bitów = log<sub>□</sub> N', o: ['2', '10', 'e'] }],
  mandelbrot: [{ f: 'z → z<sup>□</sup> + c', o: ['2', '3', '½'] }],
  // chemia
  boyle:      [{ f: 'p₁ · V₁ = p₂ · □', o: ['V₂', 'V₁', 'p₁'] }],
  lavoisier:  [{ f: '2H₂ + O₂ → 2H₂□', o: ['O', 'O₂', 'H'] }],
  dalton:     [{ f: 'H₂SO□  (kwas siarkowy)', o: ['₄', '₃', '₂'] }],
  avogadro:   [{ f: 'N = n · N<sub>□</sub>', o: ['A', 'm', '0'] }],
  arrhenius:  [{ f: 'pH = −log[□]', o: ['H⁺', 'OH⁻', 'H₂O'] }],
  // informatyka
  codd:       [{ f: 'SELECT * □ uczeni', o: ['FROM', 'WHERE', 'INTO'] }],
  ritchie:    [{ f: 'printf("Hello, world")□', o: [';', ':', '.'] }],
  // astronomia
  hubble:     [{ f: 'v = H₀ · □', o: ['d', 't', 'c'] }],
  leavitt:    [{ f: 'jasność ∝ 1 / r<sup>□</sup>', o: ['2', '1', '3'] }],
  // logika
  demorgan:   [{ f: '¬(A ∨ B) = ¬A □ ¬B', o: ['∧', '∨', '→'] }],
  church:     [{ f: '(λx. x + 1)(2) = □', o: ['3', '2', 'x'] }],
  // literatura i SF
  bradbury:   [{ f: 'C = (F − □) · 5/9', o: ['32', '100', '273'] }],
  // średniowiecze i optyka
  zuchongzhi:  [{ f: 'π ≈ 355 / □', o: ['113', '100', '71'] }],
  brahmagupta: [{ f: 'a + 0 = □', o: ['a', '0', '∞'] }],
  oresme:      [{ f: 's = ½ · v · □', o: ['t', 'v', 's'] }],
  grosseteste: [{ f: 'kąt padania □ kąt odbicia', o: ['=', '>', '<'] }],
  snell:       [{ f: 'n₁ · sin α = n₂ · sin □', o: ['β', 'α', 'n₁'] }],
  young:       [{ f: 'Δx = λ · L / □', o: ['d', 'λ', 'L'] }],
  // biologia i medycyna
  mendel:      [{ f: 'Aa × Aa → AA : Aa : aa = 1 : □ : 1', o: ['2', '3', '4'] }],
  crick:       [{ f: 'A – T,  C – □', o: ['G', 'A', 'U'] }],
  harvey:      [{ f: 'pojemność minutowa = objętość wyrzutowa × □', o: ['tętno', 'ciśnienie', 'masa ciała'] }],
};
