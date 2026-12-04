# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).
Numer wersji trzymany jest w `js/version.js`.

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
