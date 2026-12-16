# Obrona — opracowanie pytań na egzamin dyplomowy

Opracowanie 30 pytań z listy na egzamin dyplomowy dla studiów pierwszego stopnia na kierunku **Teleinformatyka** (lista obowiązująca od 1.10.2025, [PDF](docs/pytania-egzamin-dyplomowy-S1-T.pdf)).

## Założenia

- Każde pytanie (numer 1–30, razem z podpunktami a, b, c…) to osobna strona HTML przygotowana na **ok. 8–10 minut wypowiedzi**.
- Treść oparta na **rzetelnych źródłach**: podręczniki akademickie, artykuły recenzowane, normy (ISO, IEC, ITU, IEEE, NIST, RFC). Bez blogów i niezweryfikowanych stron jako źródeł końcowych.
- Strony zawierają schematy, wykresy, wzory i animacje tam, gdzie pomagają zrozumieć zagadnienie.
- Wszystko działa **offline** (biblioteki w `vendor/`, bez CDN), żeby dało się to otworzyć z dysku bez internetu.
- Główny `index.html` linkuje wszystkie pytania; między pytaniami można przechodzić przyciskami poprzednie/następne.

## Organizacja pracy

- Issue **#1–#30** odpowiadają pytaniom 1–30 (numer issue = numer pytania).
- Issue **#31** to szkielet strony (index, wspólny styl, szablon pytania, biblioteki offline). Robi się go **jako pierwszy**.
- Commit zamykający pytanie: `Pytanie N: … (closes #N)`.
