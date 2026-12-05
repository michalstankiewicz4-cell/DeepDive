# DeepDive · Kim byłeś w poprzednim życiu?

Quiz z matematyki, fizyki, logiki, chemii, informatyki, astronomii oraz literatury naukowej i SF. Odpowiadasz, co rozumiesz i co potrafisz, a na końcu dowiadujesz się,
którym uczonym prawdopodobnie byłeś. Wynik pokazuje też oś czasu ze wszystkimi uczonymi.

Strona: https://michalstankiewicz4-cell.github.io/DeepDive/

## Struktura

```
index.html            punkt wejścia
css/style.css         style
js/main.js            start aplikacji
js/version.js         numer wersji (SemVer)
js/utils.js           pomocnicze funkcje
js/data/scientists.js baza uczonych i pytań (matematyka, fizyka, logika) + złączenie dziedzin
js/data/fields/       pliki dziedzin (uzupełnienia i nowe dziedziny), np. chemia.js, kryptografia.js, muzyka.js
js/data/calc.js       zadania z obliczeniami (a/b/c)
js/data/formulas.js   zadania „uzupełnij wzór”
js/ui/certificate.js  certyfikat (canvas → PDF/PNG, bez bibliotek)
js/ui/share.js        udostępnianie wyniku linkiem
js/i18n/              tłumaczenia: ui.js (interfejs), en/ (dane po angielsku), apply.js
tools/validate.mjs    walidacja danych (npm run validate, uruchamiana też w CI)
js/quiz/engine.js     budowanie puli pytań, poziomy
js/quiz/scoring.js    punktacja i ranking
js/quiz/save.js       zapis postępu (pamięć przeglądarki / plik JSON) z kontrolą wersji
js/ui/screens.js      ekrany: start, quiz, wynik, uczeni
js/ui/timeline.js     oś czasu (SVG)
js/ui/card.js         karta uczonego
js/ui/medallion.js    generowany medalion
img/                  miniatura OG, favicon
tools/og.html         generator miniatury (otwórz na serwerze, zrób zrzut 1200×630)
robots.txt, sitemap.xml
```

## Rozwój

- Nowy uczony: dopisz obiekt w `js/data/scientists.js` albo w pliku dziedziny w `js/data/fields/`.
- Nowa dziedzina: nowy plik w `js/data/fields/`, wpis w `FIELDS` i import w `scientists.js`.
- Nowy poziom (np. z prostymi obliczeniami): dodaj wpis w `LEVELS` w `js/quiz/engine.js`
  i pytania typu `calc` w danych.
- Nowy uczony wymaga też tłumaczenia w `js/i18n/en/` (walidator przypomni).
- Zmiana formatu zapisu postępu: podbij `SAVE_SCHEMA` w `js/quiz/save.js` (stare zapisy zostaną odrzucone z komunikatem).
- Przy każdej zmianie podbij `js/version.js` i dopisz wpis do `CHANGELOG.md`.

Lokalnie: `npx serve .` (moduły ES wymagają serwera, nie działają z `file://`).
