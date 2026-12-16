# Obrona — opracowanie pytań na egzamin dyplomowy

Opracowanie 30 pytań z listy na egzamin dyplomowy dla studiów pierwszego stopnia na kierunku **Teleinformatyka** (lista obowiązująca od 1.10.2025, [PDF](docs/pytania-egzamin-dyplomowy-S1-T.pdf)).

**Start:** otwórz [`index.html`](index.html) w przeglądarce (dwuklik w pliku wystarczy, serwer nie jest potrzebny).

## Założenia

- Każde pytanie (numer 1–30, razem z podpunktami a, b, c…) to osobna strona HTML przygotowana na **ok. 8–10 minut wypowiedzi**.
- Treść oparta na **rzetelnych źródłach**: podręczniki akademickie, artykuły recenzowane, normy (ISO, IEC, ITU, IEEE, NIST, RFC). Bez blogów i niezweryfikowanych stron jako źródeł końcowych.
- Strony zawierają schematy, wykresy, wzory i animacje tam, gdzie pomagają zrozumieć zagadnienie.
- Wszystko działa **offline** (biblioteki w `vendor/`, bez CDN), żeby dało się to otworzyć z dysku bez internetu.
- Główny `index.html` linkuje wszystkie pytania; między pytaniami można przechodzić przyciskami poprzednie/następne.

## Struktura

```
index.html                  spis 30 pytań: wyszukiwarka, filtr obszaru i statusu
pytania/01.html … 30.html   jedna strona na pytanie
pytania/_szablon.html       szablon z opisem wszystkich elementów (do kopiowania)
pytania/_demo.html          działający przykład: KaTeX, Mermaid, Chart.js, kod, animacja krokowa
assets/css/style.css        wspólny styl: motyw jasny/ciemny, druk, prefers-reduced-motion
assets/js/pytania.js        lista pytań i STATUS opracowania (jedno miejsce)
assets/js/common.js         pasek, stoper, spis treści, czas wypowiedzi, źródła, nawigacja ← →
assets/img/                 własne grafiki i SVG
vendor/                     biblioteki offline z licencjami (opis: vendor/README.md)
docs/                       PDF z oryginalną listą pytań
```

## Co jest na stronie pytania

- Nagłówek z numerem, pełną treścią pytania i podpunktami. Odznaki obszaru, statusu i **szacowanego czasu wypowiedzi** (słowa tekstu głównego / 130 słów na minutę; zielony = 1000–1400 słów).
- **Ściąga**: 5–7 punktów do powiedzenia, wyróżniona na górze.
- Sekcje a, b, c… odpowiadające podpunktom, z automatycznym **spisem treści** (z boku na szerokim ekranie, zwijany na telefonie). W spisie przy każdej sekcji widać jej czas.
- **Źródła** w stylu IEEE. Odwołania `[n]` numerują się same i linkują do pozycji; pozycja ma link powrotny do tekstu.
- Nawigacja poprzednie / spis / następne, również klawiszami <kbd>←</kbd> <kbd>→</kbd>.
- **Stoper ⏱** do ćwiczenia wypowiedzi (strefa docelowa 8–10 min) i przełącznik motywu ◐ (automatyczny / jasny / ciemny).
- Wydruk (<kbd>Ctrl</kbd>+<kbd>P</kbd>) bez paska i nawigacji, z wykresami i źródłami na końcu.

## Jak opracować pytanie

1. Otwórz `pytania/NN.html` (szkielet z nagłówkiem i podpunktami już jest). Elementy do użycia są opisane w `pytania/_szablon.html`, a ich działanie widać w `pytania/_demo.html`.
2. Wypełnij `section.sciaga`, sekcje `section.podpunkt` (a, b, c…) i `section.zrodla`. Usuń elementy `class="zaslepka"`.
3. Odwołania: `<a class="cyt" href="#zr-klucz"></a>` w tekście, `<li id="zr-klucz">…</li>` w `ol.bibliografia`. Kolejność pozycji = kolejność pierwszego cytowania; jeśli coś się nie zgadza, strona pokaże ostrzeżenie pod źródłami.
4. Sprawdź odznakę czasu wypowiedzi w nagłówku (cel: 1000–1400 słów, 8–10 min).
5. W `assets/js/pytania.js` zmień `status` pytania na `"opracowane"` (albo `"szkic"`). Index i odznaka na stronie biorą status stamtąd.
6. Otwórz stronę z dysku bez internetu i sprawdź wzory, diagramy, wykresy oraz przejścia ← →.
7. Commit: `Pytanie N: krótki opis (closes #N)`.

Nowe pytanie spoza listy (nie powinno być potrzebne): skopiuj `pytania/_szablon.html` jako `pytania/NN.html`, ustaw `data-nr="NN"` w `<body>` i dopisz wpis do `assets/js/pytania.js`.

## Organizacja pracy

- Issue **#1–#30** odpowiadają pytaniom 1–30 (numer issue = numer pytania).
- Issue **#31** to szkielet strony (index, wspólny styl, szablon pytania, biblioteki offline). Robi się go **jako pierwszy**.
- Konwencja commitów: `Pytanie N: … (closes #N)`, np. `Pytanie 1: struktury danych i szablony C++ (closes #1)`. Pozostałe zmiany: krótki opis po polsku w trybie rozkazującym, np. `Popraw styl wydruku`.
- Każda strona musi działać z `file://`: bez CDN, bez modułów ES (`type="module"`), bez `fetch()` lokalnych plików. Kontrola przed commitem:

  ```
  grep -rnE '<(script|link|img|iframe|source)[^>]*(src|href)="(https?:)?//' index.html pytania assets
  ```

  nie powinien nic zwrócić. Zwykłe linki `<a href="https://…">` w bibliografii (np. DOI) są dozwolone, bo niczego nie ładują.
