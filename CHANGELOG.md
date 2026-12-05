# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).
Numer wersji trzymany jest w `js/version.js`.

## [1.14.0] – 2026-12-05
### Dodane
- 25 postaci wypełniających oś czasu przed XVI wiekiem (razem 273): Imhotep, Enheduanna, Ahmes, Anaksymander, Mozi, Arystarch z Samos, Ktesibios, Lukrecjusz, Witruwiusz, Pliniusz Starszy, Cai Lun, Zhang Heng, Beda Czcigodny, Dżabir ibn Hajjan, ar-Razi, Gerbert z Aurillac, al-Dżazari, Ibn an-Nafis, Roger Bacon, Ramon Llull, Ibn Chaldun, Madhava, Gutenberg, Regiomontanus, Wojciech z Brudzewa (`js/data/fields/dawni.js`).
### Zmienione
- Oś czasu sięga XXVIII w. p.n.e.: trzy odcinki skali (do 700 r. p.n.e. mocno ściśnięty, do 1400 r. średni, nowożytność szeroka).
- Oś czasu ma ograniczoną wysokość z przewijaniem w obu kierunkach i etykietami lat także u góry; przewija się do Twojego uczonego.

## [1.13.0] – 2026-12-05
### Dodane
- Cztery nowe dziedziny (razem 21) i 32 nowe postaci (razem 248):
  - Meteorologia i klimat: Torricelli, Fahrenheit, Celsjusz, Beaufort, Coriolis, Bjerknes, Edward Lorenz, Keeling; dodatkowo Fourier, Arrhenius, Humboldt.
  - Językoznawstwo: Panini, Grimm, Champollion, Sequoyah, Baudouin de Courtenay, Saussure, Zamenhof, Ventris; dodatkowo Young, al-Kindi, Spärck Jones.
  - Psychologia: Wundt, William James, Pawłow, Ebbinghaus, Piaget, Skinner, Asch, Kahneman; dodatkowo Lorenz, Bacon.
  - Ekonomia (z teorią gier): Smith, Malthus, Ricardo, Cournot, Pareto, Keynes, Kalecki, Ostrom; dodatkowo Nash, von Neumann, Kopernik, Kahneman.
- Zadania i luki we wzorach dla nowych postaci (m.in. przeliczanie °F, kij i piłka, mnożnik Keynesa).
### Zmienione
- Nowe pytania: Arrhenius (CO₂ a klimat), Young (odczytywanie pism), Kopernik (prawo Kopernika–Greshama), PL i EN.

## [1.12.1] – 2026-12-05
### Dodane
- Przycisk „🗑 Usuń zapis” także w trakcie quizu (widoczny, gdy zapis istnieje).

## [1.12.0] – 2026-12-05
### Dodane
- Zapis postępu na życzenie: „💾 Zapisz” (pamięć przeglądarki) i „⬇ Eksport” (plik JSON) w trakcie quizu; na starcie „Kontynuuj”, „Usuń zapis” i „⬆ Wczytaj postęp z pliku” (`js/quiz/save.js`).
- Kontrola wersji zapisu: numer formatu (`SAVE_SCHEMA`), wersja aplikacji i odcisk danych. Niezgodny format jest odrzucany z komunikatem; przy zmienionych danych odtwarzane są pasujące pytania, a pominięte zgłaszane.
- Pytania zapisywane przez identyfikatory (uczony, numer pytania, odpowiedź), więc zapis działa po zmianie języka.
- Wczytanie zapisu z wcześniejszej wersji dokłada pytania nowych uczonych z wybranych dziedzin.
- Zapis ukończonego quizu jest automatycznie usuwany.
### Zmienione
- Tekst o prywatności: zapis tylko po kliknięciu „Zapisz”, do usunięcia w każdej chwili.

## [1.11.0] – 2026-12-05
### Dodane
- Sześć nowych dziedzin (razem 17) i 44 nowe postaci (razem 216):
  - Kryptografia: al-Kindi, Alberti, Vigenère, Vernam, Rejewski, Zygalski, Różycki; dodatkowo Turing, Shannon, Babbage.
  - Nauki o Ziemi: Merkator, Hutton, Humboldt, Lyell, Domeyko, Wegener, Richter, Tharp; dodatkowo Eratostenes, Ptolemeusz, al-Biruni, Shen Kuo, Snellius.
  - Inżynieria: Heron, Leonardo da Vinci, Watt, Ignacy Łukasiewicz, bracia Wright, Hedy Lamarr; dodatkowo Archimedes, Babbage, Huygens, Tesla.
  - Kosmonautyka: Ciołkowski, Goddard, Oberth, Kondratiuk, Korolow, Katherine Johnson; dodatkowo Verne, Żuławski, Clarke.
  - Muzyka i akustyka: Vincenzo Galilei, Mersenne, Sauveur, Rameau, Chladni, Helmholtz, Moog; dodatkowo Fourier, Doppler, Lovelace.
  - Elektromagnetyzm: Gilbert, Franklin, Coulomb, Galvani, Volta, Ampère, Ørsted, Kirchhoff, Edison, Hertz; przeniesieni Faraday, Ohm, Tesla; dodatkowo Maxwell.
- Zadania i luki we wzorach dla nowych postaci (m.in. szyfr Cezara, XOR, wzór rakietowy, prawo Coulomba).
### Zmienione
- Nowe pytania z kryptografii u Turinga, Shannona i Babbage'a (PL i EN).
- Certyfikat pokazuje 6 najmocniejszych dziedzin; teksty startowe bez pełnej listy dziedzin.
- Miniatura: „17 fields · 216 scientists”.

## [1.10.1] – 2026-12-05
### Dodane
- Podpowiedź przy wyborze długości: mniej pytań przez wyłączenie dziedzin.

## [1.10.0] – 2026-12-05
### Dodane
- Dziedzina „Biologia” (10 postaci): Hooke, Linneusz, Darwin, Mendel, Morgan, McClintock, Lorenz, Carson, Crick, Margulis.
- Dziedzina „Medycyna” (12 postaci): Hipokrates, Galen, Paracelsus, Vesalius, Harvey, Jenner, Snow, Semmelweis, Nightingale, Koch, Fleming, Hirszfeld; Röntgen w fizyce z medycyną jako dziedziną dodatkową.
- Biologia jako dziedzina dodatkowa u Pasteura, Franklin, Leeuwenhoeka, Younga, Wellsa i Herberta; medycyna u Awicenny (nowe pytanie o badanie leków).
- Razem 172 postaci w 11 dziedzinach.

## [1.9.0] – 2026-12-05
### Dodane
- Uczeni w kilku dziedzinach: każde pytanie może należeć do innej dziedziny (pole `qf`), np. u Newtona pryzmat to optyka, a ruch Księżyca fizyka. 44 postaci ma przypisane dziedziny dodatkowe.
- Procenty w dziedzinach liczone po pytaniach, a nie po uczonych; wybór dziedzin daje tylko pytania z tych dziedzin.
- Karty pokazują wszystkie dziedziny uczonego (dodatkowe przerywaną ramką); podświetlanie dziedziny obejmuje dziedziny dodatkowe.
- Dziedzina „Filozofia” (filozofia nauki): Sokrates, Platon, Bacon, Hume, Kant, Popper, Kuhn; filozofia jako dziedzina dodatkowa m.in. u Arystotelesa, Kartezjusza, Ockhama, Awicenny, Russella i Wittgensteina.
- Razem 149 postaci w 9 dziedzinach.
### Zmienione
- Pytania Kartezjusza (dodane „myślę, więc jestem”) i Newtona (dodany pryzmat) w obu językach.

## [1.8.0] – 2026-12-05
### Dodane
- Dziedzina „Optyka” (13 postaci): Ibn al-Hajsam, Grosseteste, Witelon, Snellius, Leeuwenhoek, Young, Fraunhofer, Fresnel, Foucault, Abbe, Gabor, Maiman; Huygens przeniesiony z fizyki.
- Wypełniona luka 400–1500 i mniej europocentryczna baza: Hypatia, Zu Chongzhi, Aryabhata, Brahmagupta, al-Battani, Awicenna, al-Biruni, Shen Kuo, Omar Chajjam, Bhaskara II, at-Tusi, Burydan, Oresme, Ulugh Beg.
- Zadania, luki we wzorach i tłumaczenia EN dla nowych postaci; razem 142 postaci w 8 dziedzinach.

## [1.7.1] – 2026-12-05
### Poprawione
- Linki do Wikipedii: pole `w` z lepszą frazą tam, gdzie nazwa nie jest tytułem artykułu lub trafiała na stronę ujednoznaczniającą (PL: 8 postaci, EN: 12).

## [1.7.0] – 2026-12-05
### Dodane
- Wersja angielska całego quizu: interfejs, 116 postaci, pytania, zadania, wzory, certyfikat (`js/i18n/`).
  Język wykrywany z przeglądarki (polski dla polskiej przeglądarki, w pozostałych angielski), przełącznik PL/EN zapisuje wybór tylko w adresie (`?lang=`).
- Udostępnianie wyniku: link `#r=<uczony>.<procent>` otwiera kartę uczonego z zachętą do quizu; na telefonie systemowe menu udostępniania, na komputerze kopiowanie do schowka.
- Walidacja danych (`tools/validate.mjs`, `npm run validate`) uruchamiana przed każdym deployem; błąd w danych zatrzymuje publikację.
### Zmienione
- SEO głównie po angielsku (tytuł, opisy, Open Graph, JSON-LD, treść statyczna), z hreflang dla PL/EN; angielska miniatura.

## [1.6.2] – 2026-12-05
### Dodane
- Stopka: telefon kontaktowy (klikalny na telefonach).

## [1.6.1] – 2026-12-05
### Dodane
- Stopka: autorzy (Michał Stankiewicz i Claude Opus 5.5) i link do kodu na GitHubie.

## [1.6.0] – 2026-12-05
### Dodane
- Dziedzina „Literatura i SF” (13 postaci): Shelley, Verne, Wells, Żuławski, Čapek, Asimov, Herbert, Bradbury, Lem, Clarke, Dick, Le Guin, Adams.
- Logika uzupełniona o 7 postaci (Chryzyp, Ockham, De Morgan, Carroll, Peirce, Wittgenstein, Church): z 8 do 15.
- Zadania i luki we wzorach dla nowych postaci; razem 116 postaci w 7 dziedzinach.
### Zmienione
- Teksty, SEO i miniatura z siedmioma dziedzinami.

## [1.5.0] – 2026-12-05
### Dodane
- Trzy nowe dziedziny: chemia (12 uczonych), informatyka (12) i astronomia (13); razem 96 uczonych.
- Wybór dziedzin na starcie (domyślnie wszystkie włączone), liczba pytań przelicza się na bieżąco.
- Zadania z obliczeniami i luki we wzorach dla nowych uczonych (np. 2H₂ + O₂ → 2H₂□, SELECT * □ uczeni, v = H₀ · □).
- Certyfikat reinkarnacji do CV: PDF (A4) lub PNG, generowany w przeglądarce bez bibliotek, z opcjonalnym imieniem.
### Zmienione
- Lovelace, Turing, Shannon i von Neumann przeniesieni do informatyki; Kopernik i Kepler do astronomii.
- Nowa miniatura do udostępniania z sześcioma dziedzinami, zaktualizowane opisy SEO.

## [1.4.0] – 2026-12-05
### Dodane
- Tryb „Z obliczeniami”: część pytań zamienia się w zadania z odpowiedziami a/b/c i „Nie wiem”; długość quizu się nie zmienia
  (zadanie zastępuje jedno pytanie uczonego, w trybie szybkim losowo połowę).
- 65 prostych zadań tekstowych (`js/data/calc.js`) i zadania „uzupełnij wzór” z luką na liczbę, literę lub znak,
  np. E = mc^□, □ = mc², E □ mc² (`js/data/formulas.js`).
- Dobra odpowiedź 2 pkt, zła lub „Nie wiem” 0 pkt, liczone do dopasowania uczonego.
- Po odpowiedzi chwilowe podświetlenie dobrej (zielona) i złej (czerwona) opcji; podsumowanie zadań w wyniku.
### Zmienione
- Intro: autorzy algorytmu frenologicznego (Gall i Spurzheim); dopisek, że liczenie jest tylko w trybie z obliczeniami.

## [1.3.2] – 2026-12-05
### Zmienione
- Lepsze dopasowanie do telefonów: szerokie przyciski odpowiedzi, karty w wąskich ekranach, brak skrótów klawiszowych i „przyklejonego” hovera na dotyku.

## [1.3.1] – 2026-12-05
### Dodane
- Zabawna informacja o prywatności: strona nie zapisuje ani nie wysyła żadnych danych.

## [1.3.0] – 2026-12-05
### Zmienione
- Widok uczonych: wybór dziedziny podświetla jej uczonych na osi czasu i w kartach (reszta przygasa) zamiast ich ukrywać.
- Tag dziedziny na karcie jest klikalny i działa jak filtr.

## [1.2.1] – 2026-12-05
### Zmienione
- Paski przewijania w stylu strony (cienkie, złote przy najechaniu).

## [1.2.0] – 2026-12-05
### Dodane
- SEO: tytuł, opis, canonical, Open Graph, Twitter Card, dane strukturalne JSON-LD.
- Miniatura do udostępniania `img/og.jpg` (1200×630), favicon, ikona Apple.
- `robots.txt`, `sitemap.xml`, statyczna treść startowa widoczna bez JS.
- `tools/og.html`: generator miniatury z medalionów.

## [1.1.0] – 2026-12-05
### Dodane
- Zabawne intro o „algorytmie frenologicznym” i przymrużone oko w stopce startu.
- Ekran „analizy frenologicznej” przed wynikiem.

## [1.0.0] – 2026-12-05
### Dodane
- Quiz „Kim byłeś w poprzednim życiu?” z trzech dziedzin: matematyka, fizyka, logika.
- 65 uczonych (lata życia, odkrycia, 3 pytania samooceny bez nazwisk).
- Trzy długości quizu (1, 2 lub 3 pytania na uczonego), pytania tasowane.
- Wynik: uczony z najlepszym dopasowaniem, procenty w dziedzinach, pokrewne dusze.
- Oś czasu (SVG) z podświetleniem dopasowania, widok wszystkich uczonych z filtrem dziedzin.
- Generowane medaliony z symbolem odkrycia zamiast zdjęć.
### Usunięte
- Poprzednia zawartość repozytorium (DeepDive 3D).
