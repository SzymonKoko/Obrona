# Instrukcja opracowania pytania (dla sesji roboczych)

Wspólne zasady dla każdej sesji opracowującej `pytania/NN.html` (NN = numer pytania, issue #N ma ten sam numer).

## Co przeczytać
1. `gh issue view N -R SzymonKoko/Obrona`: treść pytania, konspekt, proponowane wizualizacje, źródła startowe.
2. `README.md`, sekcja „Jak opracować pytanie”.
3. Wzorce: `pytania/01.html` i `pytania/04.html`; dla bogatszych wizualizacji np. `pytania/12.html` (symulator), `pytania/17.html` (wykres Gantta), `pytania/08.html` (kalkulator).
4. `pytania/_szablon.html` (opis elementów w komentarzach) i `pytania/_demo.html`.

## Wymagania
- Wypełnij `pytania/NN.html`: sekcje zgodne z podpunktami z PDF (a, b, c…; gdy pytanie nie ma podpunktów, podział z konspektu issue), `section.sciaga` z 5–7 punktami, `section.zrodla` w stylu IEEE z odwołaniami `a.cyt`. Usuń wszystkie `.zaslepka`.
- Tekst główny 1000–1400 słów (8–10 min wypowiedzi, odznaka czasu w nagłówku ma być zielona). Przy wielu podpunktach trzymaj się istoty każdego.
- Obrona jest ustna: NIE wklejaj bloków kodu. Zamiast nich opis słowny, tabela, schemat, animacja. (Wyjątek tylko wtedy, gdy issue wprost żąda kodu, i to najwyżej 2–3 krótkie fragmenty omawialne na głos.)
- Styl: po polsku, naturalnie i rzeczowo, jak ktoś, kto rozumie temat i mówi przed komisją. Bez lania wody, bez tonu marketingowego, bez wyświechtanych fraz.
- Wizualizacje z issue tam, gdzie pomagają: SVG, Mermaid, Chart.js, animacje krokowe z szablonu, interaktywne elementy w czystym JS (bez zewnętrznych bibliotek poza tymi z `vendor/`). Algorytmy i obliczenia zaimplementuj poprawnie i sprawdź na prostych przypadkach. Wartości poglądowe opisuj jawnie jako poglądowe; nie wymyślaj pomiarów. Schematy SVG szersze niż ekran: `<div class="svg-przewijany">` (styl jest już w `style.css`, nie dodawaj lokalnego).
- Wzory w KaTeX (`\( … \)` i bloki `.wzor`).

## Źródła (najważniejsze)
- Min. 4 pozycje, w tym min. 3 naukowe (podręczniki akademickie, artykuły recenzowane, normy i Zalecenia). Bez blogów, forów, Wikipedii i materiałów marketingowych jako źródeł końcowych. Dokumentacja producenta lub oficjalna dokumentacja platformy jest dopuszczalna jako źródło faktów o konkretnym układzie/narzędziu, oznaczona jako dokumentacja, z datą dostępu.
- Lista w issue to tylko punkt wyjścia. Zweryfikuj każdą pozycję: artykuły w Crossref/na stronie wydawcy/DOI (autorzy, czasopismo, tom, numer, rok, strony); podręczniki na stronie wydawcy lub w Open Library/WorldCat (autorzy, wydanie, wydawca, rok, ISBN); normy i RFC pobierz z oficjalnej strony (itu.int, rfc-editor.org, nvlpubs.nist.gov, iso.org/iec.ch do danych katalogowych) i sprawdź w tekście każdą liczbę.
- NIE podawaj numerów stron, rozdziałów, ISBN ani liczb, których nie sprawdziłeś. NIE przypisuj źródłu twierdzeń, których w nim nie widziałeś. Jeśli czytałeś tylko abstrakt lub spis treści, cytuj tylko to, co tam stoi. Co opierasz na wiedzy ogólnej, zaznacz w tekście („wiedza ogólna” / „obliczenie własne”) i wypisz w raporcie.
- Nie przepisuj pozycji z issue, których nie umiesz zweryfikować; pomiń je i napisz o tym w raporcie.

## Kontrola jakości
Sprawdź stronę z `file://` w headless Chrome (panel przeglądarki aplikacji nie uruchamia lokalnych skryptów; użyj własnego portu lub pliku `file://`, żeby nie kolidować z innymi sesjami):
- konsola bez błędów, `Obrona.problemyZrodel` puste, brak błędów KaTeX, brak żądań poza `file:`,
- animacje i interaktywne elementy działają,
- motyw ciemny i telefon 375 px wyglądają dobrze (brak poziomego przewijania strony),
- grep kontrolny z README pusty.

## Współpraca z innymi sesjami (w jednym checkoucie)
- Edytuj WYŁĄCZNIE `pytania/NN.html` i ewentualnie nowe pliki w `assets/img/` z prefiksem `qNN-`. NIE zmieniaj `assets/js/pytania.js`, `common.js`, `style.css` ani `README.md`. Potrzebną zmianę we wspólnym pliku opisz w raporcie. Statusy ustawia koordynator.
- Commituj tylko swój plik: `git add pytania/NN.html` i `git commit -m "…" -- pytania/NN.html` (commit ograniczony do ścieżki), nigdy `git add -A` ani `git commit -a`. Przy błędzie `index.lock` odczekaj kilka sekund i ponów kilka razy.
- Wiadomość commita: `Pytanie N: krótki opis (closes #N)`, ostatnia linia `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.
- NIE wypychaj (no push).
- Limit użycia konta jest ograniczony, a sesji pracuje naraz kilka: zatwierdzaj pracę na bieżąco (najpierw działająca strona z tekstem, źródłami i podstawowymi wizualizacjami, potem dopracowanie). Jeśli kończy się limit albo coś przerywa pracę, zatwierdź to, co masz, i napisz w raporcie, co zostało niedokończone.

## Raport końcowy (zwięzły, do 250 słów)
Liczba słów i czas; lista wizualizacji; źródła ze wskazaniem, co zweryfikowałeś i gdzie, a co opierasz na wiedzy ogólnej lub tylko na abstrakcie; wszystko niepewne; potrzebne zmiany we wspólnych plikach.
