# Biblioteki offline (`vendor/`)

Wszystkie biblioteki są w repozytorium, żeby strony działały po otwarciu z dysku (`file://`), bez serwera i bez internetu. Strony nie odwołują się do żadnego CDN.

Pliki skopiowano bez zmian z gotowych buildów (`dist/`) oficjalnych paczek npm. Paczki pobrano poleceniem `npm pack <paczka>@<wersja>` z `registry.npmjs.org` (16.12.2026). Sumy `integrity` poniżej to SHA-512 całego tarballa podane przez registry.

| Biblioteka | Wersja | Paczka npm | Licencja | Pliki w repo |
|---|---|---|---|---|
| KaTeX | 0.19.1 | [`katex`](https://www.npmjs.com/package/katex) | MIT | `katex/katex.min.js`, `katex/katex.min.css`, `katex/fonts/*.woff2`, `*.woff`, `katex/contrib/auto-render.min.js`, `katex/contrib/mhchem.min.js` |
| Mermaid | 12.4.1 | [`mermaid`](https://www.npmjs.com/package/mermaid) | MIT | `mermaid/mermaid.min.js` (build IIFE, ustawia `window.mermaid`) |
| Chart.js | 4.6.3 | [`chart.js`](https://www.npmjs.com/package/chart.js) | MIT | `chartjs/chart.umd.min.js` (build UMD, ustawia `window.Chart`) |
| highlight.js | 11.13.0 | [`@highlightjs/cdn-assets`](https://www.npmjs.com/package/@highlightjs/cdn-assets) | BSD-3-Clause | `highlightjs/highlight.min.js`, `highlightjs/languages/*.min.js`, `highlightjs/styles/github*.min.css` |

Integralność tarballi (`npm pack --json`):

```
katex-0.19.1.tgz                     sha512-jG8uKntjSEcm2EpQOh0XturpPuuC9r3Sq5HLHdsFdWZT27E672SF19QEi+of0/YeOy15lDgRhKvr5614uRrEfA==
mermaid-12.4.1.tgz                   sha512-8uCLCSeow+N6CrNzAB54lbNFipC1DOPXZeOTeSlfvJaNUohg0A9eebmJNxs4Ik/OyEDqmF2thvyCzkwkmNnTtg==
chart.js-4.6.3.tgz                   sha512-KbF9XJ3USE/eqhh5yNJh5fNIu/yDtVabYaNk2SueG86wpmN4XPAp+EAiOsTMQWdvnhUEDfvqd3RJuM37cWEKXg==
highlightjs-cdn-assets-11.13.0.tgz   sha512-MLjGCvvXhQmBPuCFA0UWl7FGwL8mAsHASG6XJ2PdEq2ZGy/bVwEZRejnUIWzvfbtxUFR0ULNYU0jaw6pHjYJPg==
```

Pliki licencji leżą obok bibliotek: `katex/LICENSE`, `mermaid/LICENSE` (+ `mermaid/THIRD_PARTY_NOTICES`), `chartjs/LICENSE.md`, `highlightjs/LICENSE`.

## Uwagi

- **Bez modułów ES.** Mermaid i Chart.js są w wersjach IIFE/UMD, bo `import` z `file://` blokuje polityka CORS przeglądarek. Wszystko ładuje się zwykłym `<script src="…">` na końcu `<body>`.
- **KaTeX:** czcionki tylko w formatach `woff2` i `woff` (obsługują je wszystkie aktualne przeglądarki). Pliki `ttf` pominięto: przeglądarka bierze pierwszy obsługiwany format z `@font-face` (`woff2`), więc po `ttf` nie sięga. `mhchem` (wzory chemiczne) jest dołączony na zapas; trzeba go dodać osobnym `<script>` po `katex.min.js`.
- **highlight.js:** `highlight.min.js` to zestaw „common” z 36 językami, m.in. `c`, `cpp`, `python`, `javascript`, `typescript`, `kotlin`, `java`, `xml` (HTML), `php`, `bash`, `json`, `sql`. Dodatkowe języki w `highlightjs/languages/`: `avrasm`, `armasm`, `x86asm`, `arduino`, `verilog`, `vhdl`, `matlab`, `http`, `dockerfile`. Dołącza się je osobnym `<script>` po `highlight.min.js`. Kolory składni definiuje `assets/css/style.css` (zależnie od motywu), więc arkusze `styles/github*.min.css` są tylko zapasowe.

## Aktualizacja

1. W pustym katalogu tymczasowym: `npm pack katex@X mermaid@Y chart.js@Z @highlightjs/cdn-assets@W --json`.
2. Rozpakować tarballe (`tar -xzf`) i skopiować te same pliki z `package/dist/` (dla highlight.js: z `package/`).
3. Zaktualizować tabelę wersji i sumy powyżej, otworzyć `pytania/_demo.html` z dysku i sprawdzić, czy wzór, diagramy, wykres i kod się wyświetlają.
