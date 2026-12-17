/* ==========================================================================
   Obrona: wspólny skrypt stron.
   Ładowany zwykłym <script> na końcu <body> (nie jako moduł, nie z defer),
   po bibliotekach z vendor/ i po assets/js/pytania.js. Działa z file://.

   Co robi (w kolejności):
     - motyw jasny/ciemny (przełącznik + prefers-color-scheme),
     - pasek górny ze stoperem 10 min,
     - odznaki w nagłówku pytania (obszar, status, czas wypowiedzi),
     - szacowanie czasu wypowiedzi z liczby słów (130 słów/min),
     - automatyczny spis treści z nagłówków h2/h3 + podświetlanie bieżącej sekcji,
     - numerowanie odwołań [n] do źródeł i kontrola spójności bibliografii,
     - KaTeX (auto-render), highlight.js, Mermaid, Chart.js,
     - animacje krokowe [data-kroki],
     - nawigacja poprzednie / spis / następne (również klawisze ← →),
     - strona główna: lista pytań z wyszukiwarką i filtrami.
   Publiczne API: window.Obrona (wykres, kolory, ograniczRuch, slowa…).
   ========================================================================== */
(function () {
  "use strict";

  var USTAWIENIA = {
    slowNaMinute: 130,
    minSlow: 1000,          // dolna granica tekstu głównego (≈ 8 min)
    maxSlow: 1400,          // górna granica tekstu głównego (≈ 10 min)
    stoperCelMin: 10,       // stoper: cel w minutach
    stoperStrefaOdMin: 8,   // stoper: od kiedy „jesteś w czasie”
    kluczMotywu: "obrona-motyw"
  };

  var STATUSY = {
    "w-przygotowaniu": "w przygotowaniu",
    "szkic": "szkic",
    "opracowane": "opracowane"
  };

  var PYTANIA = window.PYTANIA || [];
  var html = document.documentElement;
  var body = document.body;
  var strona = body.getAttribute("data-strona") || "pytanie";
  var nr = parseInt(body.getAttribute("data-nr"), 10) || null;
  var dlaPytania = strona === "pytanie" || strona === "demo";
  var sciezkaDoKorzenia = body.getAttribute("data-korzen") || (strona === "indeks" ? "" : "../");

  var Obrona = window.Obrona = window.Obrona || {};
  Obrona.ustawienia = USTAWIENIA;
  Obrona.pytania = PYTANIA;

  /* ---------- narzędzia ---------- */
  function el(tag, atrybuty, dzieci) {
    var e = document.createElement(tag);
    if (atrybuty) for (var k in atrybuty) {
      if (atrybuty[k] == null) continue;
      if (k === "text") e.textContent = atrybuty[k];
      else if (k === "html") e.innerHTML = atrybuty[k];
      else e.setAttribute(k, atrybuty[k]);
    }
    (dzieci || []).forEach(function (d) { if (d) e.appendChild(typeof d === "string" ? document.createTextNode(d) : d); });
    return e;
  }
  function $$(sel, kontekst) { return Array.prototype.slice.call((kontekst || document).querySelectorAll(sel)); }
  function bezOgonkow(s) {
    return (s || "").toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function slug(s) {
    return bezOgonkow(s).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "sekcja";
  }
  function plikPytania(n) { return (n < 10 ? "0" : "") + n + ".html"; }
  function hrefPytania(n) { return (strona === "indeks" ? "pytania/" : "") + plikPytania(n); }
  function znajdzPytanie(n) { for (var i = 0; i < PYTANIA.length; i++) if (PYTANIA[i].n === n) return PYTANIA[i]; return null; }
  function formatMin(min) { return (Math.round(min * 2) / 2).toLocaleString("pl-PL", { minimumFractionDigits: 1, maximumFractionDigits: 1 }); }
  function formatLiczba(x) { return x.toLocaleString("pl-PL"); }
  function css(nazwa) { return getComputedStyle(html).getPropertyValue(nazwa).trim(); }
  function barwaObszaru(obszar) {
    var lista = [];
    PYTANIA.forEach(function (p) { if (lista.indexOf(p.obszar) < 0) lista.push(p.obszar); });
    lista.sort();
    var i = lista.indexOf(obszar);
    return Math.round((i < 0 ? 0 : i) * 360 / Math.max(lista.length, 1) + 210) % 360;
  }
  function odznakaObszaru(obszar) {
    var o = el("span", { "class": "odznaka odznaka-obszar", text: obszar });
    o.style.setProperty("--h", barwaObszaru(obszar));
    return o;
  }
  function odznakaStatusu(status) {
    return el("span", { "class": "odznaka status", "data-status": status, text: STATUSY[status] || status });
  }
  Obrona.slug = slug;
  Obrona.bezOgonkow = bezOgonkow;

  /* ---------- ograniczenie ruchu ---------- */
  var mqRuch = window.matchMedia("(prefers-reduced-motion: reduce)");
  Obrona.ograniczRuch = mqRuch.matches;
  if (mqRuch.addEventListener) mqRuch.addEventListener("change", function (e) { Obrona.ograniczRuch = e.matches; ustawDomyslneWykresow(); });

  /* ---------- motyw ---------- */
  var mqCiemny = window.matchMedia("(prefers-color-scheme: dark)");
  function pobierzPreferencje() { try { return localStorage.getItem(USTAWIENIA.kluczMotywu); } catch (e) { return null; } }
  function zapiszPreferencje(v) { try { if (v) localStorage.setItem(USTAWIENIA.kluczMotywu, v); else localStorage.removeItem(USTAWIENIA.kluczMotywu); } catch (e) { /* file:// bez localStorage */ } }
  function motywEfektywny() {
    var p = html.getAttribute("data-motyw");
    if (p === "jasny" || p === "ciemny") return p;
    return mqCiemny.matches ? "ciemny" : "jasny";
  }
  Obrona.motyw = motywEfektywny;
  var ostatniMotyw = null;
  function poZmianieMotywu(wymus) {
    var m = motywEfektywny();
    html.classList.toggle("motyw-ciemny", m === "ciemny");
    if (m !== ostatniMotyw || wymus) {
      var poprzedni = ostatniMotyw;
      ostatniMotyw = m;
      if (poprzedni !== null) document.dispatchEvent(new CustomEvent("obrona:motyw", { detail: { motyw: m } }));
    }
    var p = html.getAttribute("data-motyw") || "auto";
    $$(".przelacz-motyw").forEach(function (b) {
      var opis = { auto: "Motyw: automatyczny (systemowy)", jasny: "Motyw: jasny", ciemny: "Motyw: ciemny" }[p];
      b.textContent = { auto: "◐", jasny: "☀", ciemny: "☾" }[p];
      b.setAttribute("title", opis + ". Kliknij, aby zmienić.");
      b.setAttribute("aria-label", opis);
    });
  }
  function przelaczMotyw() {
    var kolejny = { auto: "jasny", jasny: "ciemny", ciemny: "auto" }[html.getAttribute("data-motyw") || "auto"];
    if (kolejny === "auto") html.removeAttribute("data-motyw"); else html.setAttribute("data-motyw", kolejny);
    zapiszPreferencje(kolejny === "auto" ? null : kolejny);
    poZmianieMotywu();
  }
  (function () { var p = pobierzPreferencje(); if (p === "jasny" || p === "ciemny") html.setAttribute("data-motyw", p); })();
  if (mqCiemny.addEventListener) mqCiemny.addEventListener("change", function () { poZmianieMotywu(); });

  /* ---------- pasek górny ---------- */
  function zbudujPasek() {
    var p = nr ? znajdzPytanie(nr) : null;
    var tytul = p ? "Pytanie " + p.n + " · " + p.krotki : (strona === "demo" ? "Strona demonstracyjna szablonu" : (strona === "indeks" ? "" : document.title));
    var akcje = el("div", { "class": "pasek-akcje" });
    if (dlaPytania) akcje.appendChild(zbudujStoper());
    akcje.appendChild(el("button", { "class": "przycisk przycisk-ikona przelacz-motyw", type: "button" }));
    var pasek = el("header", { "class": "pasek" }, [
      el("a", { "class": "pasek-marka", href: sciezkaDoKorzenia + "index.html", title: "Spis pytań" }, ["Obrona"]),
      el("span", { "class": "pasek-tytul", text: tytul }),
      akcje,
      dlaPytania ? el("div", { "class": "postep-czytania", "aria-hidden": "true" }) : null
    ]);
    body.insertBefore(pasek, body.firstChild);
    body.insertBefore(el("a", { "class": "przejdz-do-tresci", href: "#tresc", text: "Przejdź do treści" }), body.firstChild);
    pasek.querySelector(".przelacz-motyw").addEventListener("click", przelaczMotyw);

    var postep = pasek.querySelector(".postep-czytania");
    if (postep) {
      var odswiez = function () {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        postep.style.width = (max > 0 ? Math.min(100, window.scrollY / max * 100) : 0) + "%";
      };
      window.addEventListener("scroll", odswiez, { passive: true });
      odswiez();
    }
  }

  /* ---------- stoper 10 min ---------- */
  function zbudujStoper() {
    var celMs = USTAWIENIA.stoperCelMin * 60000;
    var strefaMs = USTAWIENIA.stoperStrefaOdMin * 60000;
    var start = null, zgromadzone = 0, petla = null;

    var mini = el("span", { "class": "stoper-mini", text: "10:00" });
    var przelacz = el("button", { "class": "przycisk stoper-przelacz", type: "button", "aria-expanded": "false", title: "Stoper do ćwiczenia wypowiedzi (cel: 8–10 min)" }, ["⏱ ", mini]);
    var czas = el("div", { "class": "stoper-czas", "aria-live": "off", text: "00:00" });
    var opis = el("div", { "class": "stoper-opis", text: "Cel: 8–10 min wypowiedzi" });
    var wyp = el("div", { "class": "stoper-wypelnienie" });
    var pasekS = el("div", { "class": "stoper-pasek", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(USTAWIENIA.stoperCelMin * 60), "aria-label": "Postęp stopera" }, [wyp]);
    var bStart = el("button", { "class": "przycisk", type: "button", text: "Start" });
    var bReset = el("button", { "class": "przycisk", type: "button", text: "Od nowa" });
    var panel = el("div", { "class": "stoper-panel", hidden: "" }, [czas, opis, pasekS, el("div", { "class": "stoper-przyciski" }, [bStart, bReset])]);
    var kontener = el("div", { "class": "stoper", "data-faza": "start" }, [przelacz, panel]);

    function mmss(ms) { var s = Math.floor(ms / 1000); return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); }
    function uplynelo() { return zgromadzone + (start !== null ? performance.now() - start : 0); }
    function odswiez() {
      var t = uplynelo();
      czas.textContent = mmss(t);
      var pozostalo = celMs - t;
      mini.textContent = (pozostalo < 0 ? "+" : "") + mmss(Math.abs(pozostalo));
      wyp.style.width = Math.min(100, t / celMs * 100) + "%";
      pasekS.setAttribute("aria-valuenow", String(Math.floor(t / 1000)));
      var faza = t >= celMs ? "przekroczony" : t >= strefaMs ? "cel" : (start !== null || t > 0 ? "trwa" : "start");
      kontener.setAttribute("data-faza", faza);
      opis.textContent = faza === "przekroczony" ? "Przekroczono 10 min: skracaj!" : faza === "cel" ? "Jesteś w docelowym czasie (8–10 min)" : "Cel: 8–10 min wypowiedzi";
    }
    function startPauza() {
      if (start === null) { start = performance.now(); petla = setInterval(odswiez, 250); bStart.textContent = "Pauza"; }
      else { zgromadzone += performance.now() - start; start = null; clearInterval(petla); bStart.textContent = "Wznów"; }
      odswiez();
    }
    function reset() { start = null; zgromadzone = 0; clearInterval(petla); bStart.textContent = "Start"; odswiez(); }
    bStart.addEventListener("click", startPauza);
    bReset.addEventListener("click", reset);
    przelacz.addEventListener("click", function () {
      var otwarty = panel.hasAttribute("hidden");
      if (otwarty) panel.removeAttribute("hidden"); else panel.setAttribute("hidden", "");
      przelacz.setAttribute("aria-expanded", String(otwarty));
    });
    document.addEventListener("click", function (e) {
      if (!kontener.contains(e.target)) { panel.setAttribute("hidden", ""); przelacz.setAttribute("aria-expanded", "false"); }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { panel.setAttribute("hidden", ""); przelacz.setAttribute("aria-expanded", "false"); } });
    Obrona.stoper = { start: startPauza, reset: reset, czas: uplynelo };
    return kontener;
  }

  /* ---------- liczenie słów ---------- */
  var POMIN_W_LICZENIU = "header, h2, .pytanie-naglowek, .sciaga, .zrodla, nav, figure, pre, .katex, .mermaid, .zaslepka, [data-nie-licz], script, style, .kroki-sterowanie, .spis-kontener";
  function policzSlowa(korzen) {
    if (!korzen) return 0;
    var n = 0;
    var w = document.createTreeWalker(korzen, NodeFilter.SHOW_TEXT, {
      acceptNode: function (t) {
        var r = t.parentElement;
        if (!r || r.closest(POMIN_W_LICZENIU)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var t;
    while ((t = w.nextNode())) { var m = t.nodeValue.match(/[0-9A-Za-zÀ-ž]+(?:[-'’][0-9A-Za-zÀ-ž]+)*/g); if (m) n += m.length; }
    return n;
  }
  Obrona.slowa = policzSlowa;

  /* ---------- nagłówek pytania ---------- */
  function uzupelnijNaglowek(artykul) {
    var meta = artykul.querySelector(".pytanie-meta");
    var p = nr ? znajdzPytanie(nr) : null;
    var slowa = policzSlowa(artykul);
    var min = slowa / USTAWIENIA.slowNaMinute;
    var ocena = slowa === 0 ? "brak" : slowa < USTAWIENIA.minSlow ? "za-krotko" : slowa > USTAWIENIA.maxSlow ? "za-dlugo" : "ok";
    var opisOceny = { brak: "brak tekstu głównego", "za-krotko": "za krótko na 8–10 min", ok: "mieści się w 8–10 min", "za-dlugo": "za długo na 10 min" }[ocena];
    var odznakaCzasu = el("span", {
      "class": "odznaka czas-wypowiedzi", "data-ocena": ocena,
      title: "Tekst główny: " + formatLiczba(slowa) + " słów przy " + USTAWIENIA.slowNaMinute + " słowach/min (" + opisOceny + "). Liczone bez ściągi, źródeł, rysunków, kodu i wzorów.",
      text: "≈ " + formatMin(min) + " min · " + formatLiczba(slowa) + " słów"
    });
    if (meta) {
      meta.innerHTML = "";
      if (p) { meta.appendChild(odznakaObszaru(p.obszar)); meta.appendChild(odznakaStatusu(p.status)); }
      else if (meta.getAttribute("data-status")) meta.appendChild(odznakaStatusu(meta.getAttribute("data-status")));
      meta.appendChild(odznakaCzasu);
    }
    if (p) document.title = "Pytanie " + p.n + ": " + p.krotki + " · Obrona";
    return { slowa: slowa, min: min };
  }

  /* ---------- spis treści ---------- */
  function zbudujSpis(artykul, uklad, czas) {
    var naglowki = $$("h2, h3", artykul).filter(function (h) { return !h.closest(".pytanie-naglowek, figure, .ramka, [data-bez-spisu]"); });
    if (!naglowki.length) return;
    var uzyte = {};
    $$("[id]").forEach(function (e) { uzyte[e.id] = true; });
    var lista = el("ol", { "class": "spis-lista" });
    naglowki.forEach(function (h) {
      var cel = h.closest("section[id]") && h.closest("section[id]").querySelector("h2, h3") === h ? h.closest("section[id]") : h;
      if (!cel.id) {
        var baza = slug(h.textContent), id = baza, k = 2;
        while (uzyte[id]) id = baza + "-" + (k++);
        cel.id = id; uzyte[id] = true;
      }
      var a = el("a", { href: "#" + cel.id, text: h.getAttribute("data-krotko") || h.textContent.trim() });
      a.setAttribute("data-cel", cel.id);
      var li = el("li", { "class": "poziom-" + h.tagName.charAt(1) }, [a]);
      var sekcja = h.tagName === "H2" ? h.closest("section.podpunkt") : null;
      if (sekcja) {
        var s = policzSlowa(sekcja);
        if (s >= 20) a.insertBefore(el("span", { "class": "spis-min", title: formatLiczba(s) + " słów", text: formatMin(s / USTAWIENIA.slowNaMinute) + "′" }), a.firstChild);
      }
      lista.appendChild(li);
    });
    var szczegoly = el("details", { "class": "spis", open: "" }, [
      el("summary", { text: "Spis treści" }),
      el("nav", { "aria-label": "Spis treści" }, [lista])
    ]);
    if (czas) szczegoly.appendChild(el("div", { "class": "spis-czas", text: "Tekst główny: ≈ " + formatMin(czas.min) + " min (" + formatLiczba(czas.slowa) + " słów, " + USTAWIENIA.slowNaMinute + " słów/min)" }));
    var kontener = el("aside", { "class": "spis-kontener" }, [szczegoly]);
    uklad.insertBefore(kontener, uklad.firstChild);
    if (window.matchMedia("(max-width: 1199px)").matches) szczegoly.removeAttribute("open");

    // podświetlanie bieżącej sekcji
    if ("IntersectionObserver" in window) {
      var linki = $$("a[data-cel]", lista);
      var widoczne = {};
      var obs = new IntersectionObserver(function (wpisy) {
        wpisy.forEach(function (w) { widoczne[w.target.id] = w.isIntersecting; });
        var aktywny = null;
        for (var i = 0; i < linki.length; i++) { if (widoczne[linki[i].getAttribute("data-cel")]) { aktywny = linki[i]; break; } }
        if (aktywny) linki.forEach(function (l) { l.classList.toggle("aktywny", l === aktywny); });
      }, { rootMargin: "-" + (parseInt(css("--wys-paska"), 10) || 52) + "px 0px -55% 0px" });
      linki.forEach(function (l) { var t = document.getElementById(l.getAttribute("data-cel")); if (t) obs.observe(t); });
    }
  }

  /* ---------- źródła i odwołania [n] ---------- */
  function obsluzZrodla(artykul) {
    var pozycje = $$(".bibliografia > li", artykul);
    var numery = {};
    pozycje.forEach(function (li, i) { if (li.id) numery[li.id] = i + 1; });
    var problemy = [];
    var kolejnoscCytowan = [];
    var licznikPowrotow = {};
    $$("a.cyt", artykul).forEach(function (a, i) {
      var id = (a.getAttribute("href") || "").replace(/^#/, "");
      var n = numery[id];
      var str = a.getAttribute("data-str");
      if (!n) {
        a.classList.add("brak"); a.textContent = "[?]";
        problemy.push("odwołanie do nieistniejącej pozycji „" + id + "”");
        return;
      }
      if (kolejnoscCytowan.indexOf(id) < 0) kolejnoscCytowan.push(id);
      a.textContent = "[" + n + (str ? ", " + str : "") + "]";
      var li = document.getElementById(id);
      a.setAttribute("title", li.textContent.trim().replace(/\s+/g, " ").slice(0, 220));
      a.id = a.id || ("cyt-" + id + "-" + (licznikPowrotow[id] = (licznikPowrotow[id] || 0) + 1));
    });
    pozycje.forEach(function (li, i) {
      if (!li.id) { problemy.push("pozycja " + (i + 1) + " nie ma atrybutu id"); return; }
      var odwolania = $$('a.cyt[href="#' + li.id + '"]', artykul);
      if (!odwolania.length) { problemy.push("pozycja [" + (i + 1) + "] (" + li.id + ") nie jest nigdzie cytowana"); return; }
      var powroty = el("span", { "class": "powroty nie-drukuj" }, [odwolania.length > 1 ? "↩" : null]);
      odwolania.forEach(function (a, k) {
        powroty.appendChild(el("a", { href: "#" + a.id, title: "Wróć do odwołania w tekście" + (odwolania.length > 1 ? " (" + (k + 1) + ")" : ""), text: odwolania.length > 1 ? String.fromCharCode(97 + k) : "↩" }));
      });
      li.appendChild(powroty);
    });
    var wlasciwaKolejnosc = pozycje.filter(function (li) { return kolejnoscCytowan.indexOf(li.id) >= 0; }).map(function (li) { return li.id; });
    if (kolejnoscCytowan.join() !== wlasciwaKolejnosc.join()) problemy.push("w stylu IEEE pozycje numeruje się w kolejności pierwszego cytowania; proponowana kolejność: " + kolejnoscCytowan.join(", "));
    if (problemy.length) {
      problemy.forEach(function (p) { console.warn("[Źródła] " + p); });
      var sekcja = artykul.querySelector(".zrodla");
      if (sekcja && pozycje.length) {
        sekcja.appendChild(el("p", { "class": "zrodla-ostrzezenie nie-drukuj", text: "Do poprawy w źródłach: " + problemy.join("; ") + "." }));
      }
    }
    Obrona.problemyZrodel = problemy;
  }

  /* ---------- KaTeX ---------- */
  function renderujWzory(korzen) {
    if (typeof window.renderMathInElement !== "function") return;
    window.renderMathInElement(korzen, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false }
      ],
      throwOnError: false,
      strict: "ignore",
      ignoredClasses: ["mermaid", "nie-renderuj"]
    });
  }

  /* ---------- highlight.js + kopiowanie kodu ---------- */
  function podswietlKod() {
    if (window.hljs) $$("pre code").forEach(function (c) { if (!c.classList.contains("nohighlight")) window.hljs.highlightElement(c); });
    if (!navigator.clipboard) return;
    $$("pre").forEach(function (pre) {
      var kod = pre.querySelector("code");
      if (!kod || pre.closest(".mermaid")) return;
      var b = el("button", { "class": "przycisk kopiuj-kod", type: "button", text: "Kopiuj" });
      b.addEventListener("click", function () {
        navigator.clipboard.writeText(kod.innerText).then(function () { b.textContent = "Skopiowano"; setTimeout(function () { b.textContent = "Kopiuj"; }, 1500); },
          function () { b.textContent = "Brak dostępu"; });
      });
      pre.appendChild(b);
    });
  }

  /* ---------- Mermaid ---------- */
  var wDruku = false;
  var kolejkaMermaid = Promise.resolve();
  // Rendery idą jeden po drugim: dwa równoczesne mermaid.run() (szybkie klikanie motywu) psują się nawzajem.
  function renderujDiagramy() {
    kolejkaMermaid = kolejkaMermaid.then(renderujDiagramyTeraz, renderujDiagramyTeraz);
    return kolejkaMermaid;
  }
  function renderujDiagramyTeraz() {
    if (!window.mermaid) return;
    var wezly = $$(".mermaid");
    if (!wezly.length) return;
    var ciemny = motywEfektywny() === "ciemny";
    wezly.forEach(function (w) {
      if (w.getAttribute("data-zrodlo") === null) w.setAttribute("data-zrodlo", w.innerHTML);
      else { w.removeAttribute("data-processed"); w.innerHTML = w.getAttribute("data-zrodlo"); }
    });
    window.mermaid.initialize({
      startOnLoad: false,
      theme: ciemny ? "dark" : "default",
      securityLevel: "strict",
      fontFamily: css("--font-ui"),
      flowchart: { htmlLabels: true, curve: "basis" },
      sequence: { mirrorActors: false }
    });
    html.setAttribute("data-mermaid-motyw", ciemny ? "ciemny" : "jasny");
    return window.mermaid.run({ nodes: wezly }).catch(function (e) { console.error("[Mermaid]", e && e.message ? e.message : e); });
  }

  /* ---------- Chart.js ---------- */
  var wykresy = [];
  function kolory() {
    var seria = [];
    for (var i = 1; i <= 6; i++) seria.push(css("--wykres-" + i));
    return {
      seria: seria,
      tekst: css("--tekst"), tekst2: css("--tekst-2"), linia: css("--linia"), tlo: css("--powierzchnia"), akcent: css("--akcent"),
      przezroczysty: function (kolor, alfa) { return "color-mix(in srgb, " + kolor + " " + Math.round(alfa * 100) + "%, transparent)"; }
    };
  }
  Obrona.kolory = kolory;
  function ustawDomyslneWykresow() {
    if (!window.Chart) return;
    var k = kolory(), C = window.Chart;
    C.defaults.color = k.tekst2;
    C.defaults.borderColor = k.linia;
    C.defaults.font.family = css("--font-ui");
    C.defaults.font.size = 13;
    C.defaults.maintainAspectRatio = false;
    C.defaults.animation = Obrona.ograniczRuch ? false : { duration: 600 };
    C.defaults.plugins.legend.labels.usePointStyle = true;
    C.defaults.plugins.tooltip.backgroundColor = k.tekst;
    C.defaults.plugins.tooltip.titleColor = k.tlo;
    C.defaults.plugins.tooltip.bodyColor = k.tlo;
  }
  /**
   * Tworzy wykres Chart.js w <canvas> (element albo id).
   * konfiguracja: obiekt Chart.js albo funkcja (k) => obiekt, gdzie k = Obrona.kolory().
   * Z funkcją wykres przy zmianie motywu jest tworzony od nowa w nowych kolorach.
   */
  Obrona.wykres = function (cel, konfiguracja) {
    if (!window.Chart) { console.error("[Wykres] brak Chart.js: dołącz vendor/chartjs/chart.umd.min.js"); return null; }
    var canvas = typeof cel === "string" ? document.getElementById(cel) : cel;
    if (!canvas) { console.error("[Wykres] nie znaleziono elementu", cel); return null; }
    var wpis = { canvas: canvas, konfiguracja: konfiguracja, wykres: null };
    wpis.wykres = new window.Chart(canvas, typeof konfiguracja === "function" ? konfiguracja(kolory()) : konfiguracja);
    wykresy.push(wpis);
    return wpis.wykres;
  };
  function przemalujWykresy() {
    if (!window.Chart) return;
    ustawDomyslneWykresow();
    wykresy.forEach(function (w) {
      if (typeof w.konfiguracja === "function") {
        w.wykres.destroy();
        var cfg = w.konfiguracja(kolory());
        cfg.options = cfg.options || {};
        if (cfg.options.animation === undefined) cfg.options.animation = false;
        w.wykres = new window.Chart(w.canvas, cfg);
      } else {
        w.wykres.update("none");
      }
    });
  }

  /* ---------- animacje krokowe ---------- */
  /*
   * <figure class="rysunek" data-kroki [data-interwal="1800"]>
   *   <svg>… <g data-od="2">widoczne od kroku 2</g> <g data-tylko="3">tylko w kroku 3</g>
   *          <g data-do="2">widoczne do kroku 2</g> <rect data-podswietl="1 3">…</rect> </svg>
   *   <p class="krok-opis" data-krok="1">Opis kroku 1</p> …
   *   <figcaption>…</figcaption>
   * </figure>
   * Kontener dostaje atrybut data-krok="n" (do własnego CSS) i zdarzenie "krok" (detail.krok).
   */
  function zbudujKroki(fig) {
    var liczba = parseInt(fig.getAttribute("data-kroki"), 10) || 0;
    $$("[data-od], [data-do], [data-tylko], [data-podswietl], .krok-opis[data-krok]", fig).forEach(function (e) {
      ["data-od", "data-do", "data-tylko", "data-podswietl", "data-krok"].forEach(function (a) {
        (e.getAttribute(a) || "").split(/\s+/).forEach(function (v) { var x = parseInt(v, 10); if (x > liczba) liczba = x; });
      });
    });
    if (liczba < 2) return;
    var krok = 1, timer = null;
    var interwal = parseInt(fig.getAttribute("data-interwal"), 10) || 1800;
    var licznik = el("span", { "class": "kroki-licznik", "aria-live": "polite" });
    var bPocz = el("button", { "class": "przycisk przycisk-ikona", type: "button", title: "Na początek", "aria-label": "Na początek", text: "⏮" });
    var bWstecz = el("button", { "class": "przycisk przycisk-ikona", type: "button", title: "Poprzedni krok", "aria-label": "Poprzedni krok", text: "◀" });
    var bDalej = el("button", { "class": "przycisk przycisk-ikona", type: "button", title: "Następny krok", "aria-label": "Następny krok", text: "▶" });
    var bGraj = el("button", { "class": "przycisk", type: "button", "aria-pressed": "false", text: "Odtwarzaj" });
    var sterowanie = el("div", { "class": "kroki-sterowanie" }, [bPocz, bWstecz, licznik, bDalej, bGraj]);
    var podpis = fig.querySelector("figcaption");
    fig.insertBefore(sterowanie, podpis || null);
    if (!fig.hasAttribute("tabindex")) fig.setAttribute("tabindex", "0");

    function zawiera(e, atr) { return (e.getAttribute(atr) || "").split(/\s+/).map(Number).indexOf(krok) >= 0; }
    function pokaz(n) {
      krok = Math.max(1, Math.min(liczba, n));
      fig.setAttribute("data-krok", krok);
      $$("[data-od], [data-do], [data-tylko]", fig).forEach(function (e) {
        var widoczny = true;
        if (e.hasAttribute("data-od")) widoczny = widoczny && krok >= parseInt(e.getAttribute("data-od"), 10);
        if (e.hasAttribute("data-do")) widoczny = widoczny && krok <= parseInt(e.getAttribute("data-do"), 10);
        if (e.hasAttribute("data-tylko")) widoczny = widoczny && zawiera(e, "data-tylko");
        e.classList.toggle("ukryty-krok", !widoczny);
        e.setAttribute("aria-hidden", String(!widoczny));
      });
      $$("[data-podswietl]", fig).forEach(function (e) { e.classList.toggle("podswietlony", zawiera(e, "data-podswietl")); });
      $$(".krok-opis[data-krok]", fig).forEach(function (e) { e.classList.toggle("aktywny", parseInt(e.getAttribute("data-krok"), 10) === krok); });
      licznik.textContent = "krok " + krok + " / " + liczba;
      bPocz.disabled = bWstecz.disabled = krok === 1;
      bDalej.disabled = krok === liczba && !timer;
      fig.dispatchEvent(new CustomEvent("krok", { detail: { krok: krok, liczba: liczba } }));
    }
    function stop() { clearInterval(timer); timer = null; bGraj.textContent = "Odtwarzaj"; bGraj.setAttribute("aria-pressed", "false"); pokaz(krok); }
    function graj() {
      if (timer) return stop();
      if (krok === liczba) pokaz(1);
      bGraj.textContent = "Pauza"; bGraj.setAttribute("aria-pressed", "true");
      timer = setInterval(function () { if (krok >= liczba) stop(); else pokaz(krok + 1); }, interwal);
    }
    bPocz.addEventListener("click", function () { stop(); pokaz(1); });
    bWstecz.addEventListener("click", function () { stop(); pokaz(krok - 1); });
    bDalej.addEventListener("click", function () { stop(); pokaz(krok + 1); });
    bGraj.addEventListener("click", graj);
    fig.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); stop(); pokaz(krok + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); stop(); pokaz(krok - 1); }
      else if (e.key === "Home") { e.preventDefault(); stop(); pokaz(1); }
      else if (e.key === "End") { e.preventDefault(); stop(); pokaz(liczba); }
    });
    pokaz(1);
    fig.obronaKroki = { pokaz: pokaz, graj: graj, stop: stop, liczba: liczba };
  }

  /* ---------- nawigacja poprzednie / spis / następne ---------- */
  function zbudujNawigacje(kontener) {
    var numery = PYTANIA.map(function (p) { return p.n; }).sort(function (a, b) { return a - b; });
    var i = nr ? numery.indexOf(nr) : -1;
    var poprz = i > 0 ? znajdzPytanie(numery[i - 1]) : null;
    var nast = i >= 0 && i < numery.length - 1 ? znajdzPytanie(numery[i + 1]) : null;
    function link(p, klasa, kierunek) {
      if (!p) return el("span", { "class": "pusty " + klasa, "aria-hidden": "true" });
      return el("a", { "class": klasa, href: plikPytania(p.n), rel: klasa === "poprzednie" ? "prev" : "next" }, [
        el("span", { "class": "kierunek", text: kierunek + " · pytanie " + p.n }),
        el("span", { text: p.krotki })
      ]);
    }
    var nav = el("nav", { "class": "nawigacja", "aria-label": "Nawigacja między pytaniami" }, [
      link(poprz, "poprzednie", "← Poprzednie"),
      el("a", { "class": "indeks", href: sciezkaDoKorzenia + "index.html" }, [el("span", { "class": "kierunek", text: "Spis" }), el("span", { text: "Wszystkie pytania" })]),
      link(nast, "nastepne", "Następne →"),
      el("p", { "class": "nawigacja-podpowiedz", html: "Klawisze <kbd>←</kbd> <kbd>→</kbd> przechodzą do sąsiednich pytań." })
    ]);
    kontener.appendChild(nav);
    document.addEventListener("keydown", function (e) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      var t = e.target;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.closest("[data-kroki]"))) return;
      if (e.key === "ArrowLeft" && poprz) location.href = plikPytania(poprz.n);
      else if (e.key === "ArrowRight" && nast) location.href = plikPytania(nast.n);
    });
  }

  /* ---------- strona główna ---------- */
  function zbudujIndeks() {
    var lista = document.getElementById("lista-pytan");
    if (!lista) return;
    var pole = document.getElementById("szukaj");
    var wyborObszaru = document.getElementById("filtr-obszar");
    var wyborStatusu = document.getElementById("filtr-status");
    var licznik = document.getElementById("licznik-wynikow");

    var obszary = [];
    PYTANIA.forEach(function (p) { if (obszary.indexOf(p.obszar) < 0) obszary.push(p.obszar); });
    obszary.sort(function (a, b) { return a.localeCompare(b, "pl"); }).forEach(function (o) {
      var ile = PYTANIA.filter(function (p) { return p.obszar === o; }).length;
      wyborObszaru.appendChild(el("option", { value: o, text: o + " (" + ile + ")" }));
    });
    Object.keys(STATUSY).forEach(function (s) { wyborStatusu.appendChild(el("option", { value: s, text: STATUSY[s] })); });

    // statystyki
    var policz = function (s) { return PYTANIA.filter(function (p) { return p.status === s; }).length; };
    var opr = policz("opracowane"), szk = policz("szkic"), razem = PYTANIA.length;
    var stat = document.getElementById("statystyki");
    if (stat) {
      stat.innerHTML = "";
      stat.appendChild(el("span", { html: "<strong>" + opr + "</strong> / " + razem + " opracowanych" + (szk ? ", " + szk + " w szkicu" : "") }));
      var pp = el("div", { "class": "pasek-postepu", role: "img", "aria-label": opr + " z " + razem + " pytań opracowanych" });
      var a = el("span", { "class": "p-opracowane" }); a.style.width = (opr / razem * 100) + "%";
      var b = el("span", { "class": "p-szkic" }); b.style.width = (szk / razem * 100) + "%";
      pp.appendChild(a); pp.appendChild(b);
      stat.appendChild(pp);
    }

    var karty = PYTANIA.map(function (p) {
      var podp = el("ol", { type: "a" });
      (p.podpunkty || []).forEach(function (s) { podp.appendChild(el("li", { text: s.t })); });
      var szczegoly = el("details", null, [
        el("summary", { text: (p.podpunkty && p.podpunkty.length) ? "Pełna treść i podpunkty (" + p.podpunkty.length + ")" : "Pełna treść pytania" }),
        el("p", { text: p.tytul })
      ]);
      if (p.podpunkty && p.podpunkty.length) szczegoly.appendChild(podp);
      var karta = el("li", { "class": "karta", "data-obszar": p.obszar, "data-status": p.status }, [
        el("div", { "class": "karta-nr", "aria-hidden": "true", text: String(p.n) }),
        el("div", { "class": "karta-tytul" }, [el("a", { href: hrefPytania(p.n) }, [el("span", { "class": "sr-only", text: "Pytanie " + p.n + ": " }), p.krotki])]),
        el("div", { "class": "karta-meta" }, [odznakaObszaru(p.obszar), odznakaStatusu(p.status)]),
        szczegoly
      ]);
      karta.szukaj = bezOgonkow([p.n, p.krotki, p.tytul, p.obszar, (p.podpunkty || []).map(function (s) { return s.t; }).join(" ")].join(" "));
      karta.pytanie = p;
      lista.appendChild(karta);
      return karta;
    });
    var brak = el("p", { "class": "brak-wynikow", hidden: "", text: "Brak pytań pasujących do filtra." });
    lista.parentNode.insertBefore(brak, lista.nextSibling);

    function filtruj() {
      var slowa = bezOgonkow(pole.value).split(/\s+/).filter(Boolean);
      var o = wyborObszaru.value, s = wyborStatusu.value, widoczne = 0;
      karty.forEach(function (k) {
        var ok = (!o || k.pytanie.obszar === o) && (!s || k.pytanie.status === s) &&
          slowa.every(function (w) { return /^\d+$/.test(w) ? k.pytanie.n === parseInt(w, 10) || k.szukaj.indexOf(w) >= 0 && w.length > 2 : k.szukaj.indexOf(w) >= 0; });
        k.hidden = !ok;
        if (ok) widoczne++;
      });
      brak.hidden = widoczne > 0;
      if (licznik) licznik.textContent = widoczne === karty.length ? "Wszystkie pytania: " + widoczne : "Pasuje: " + widoczne + " z " + karty.length;
    }
    pole.addEventListener("input", filtruj);
    wyborObszaru.addEventListener("change", filtruj);
    wyborStatusu.addEventListener("change", filtruj);
    document.addEventListener("keydown", function (e) {
      if (e.key === "/" && document.activeElement !== pole) { e.preventDefault(); pole.focus(); }
      else if (e.key === "Escape" && document.activeElement === pole) { pole.value = ""; filtruj(); }
    });
    filtruj();
  }

  /* ---------- druk: zawsze jasne kolory wykresów ---------- */
  var motywPrzedDrukiem = null;
  window.addEventListener("beforeprint", function () {
    wDruku = true;
    if (motywEfektywny() === "ciemny") {
      motywPrzedDrukiem = html.getAttribute("data-motyw") || "";
      html.setAttribute("data-motyw", "jasny");
      przemalujWykresy();
    }
    wykresy.forEach(function (w) { w.wykres.resize(); });
  });
  window.addEventListener("afterprint", function () {
    if (motywPrzedDrukiem !== null) {
      if (motywPrzedDrukiem) html.setAttribute("data-motyw", motywPrzedDrukiem); else html.removeAttribute("data-motyw");
      motywPrzedDrukiem = null;
      przemalujWykresy();
    }
    wykresy.forEach(function (w) { w.wykres.resize(); });
    wDruku = false;
  });

  document.addEventListener("obrona:motyw", function () {
    przemalujWykresy();
    if (!wDruku) renderujDiagramy();
  });

  /* ---------- start ---------- */
  zbudujPasek();
  poZmianieMotywu();
  ustawDomyslneWykresow();

  if (strona === "indeks") {
    zbudujIndeks();
  } else {
    var artykul = document.querySelector("article.tresc");
    if (artykul) {
      if (!artykul.id) artykul.id = "tresc";
      obsluzZrodla(artykul);
      renderujWzory(artykul); // przed liczeniem słów: .katex jest pomijane, surowy TeX nie zawyża czasu
      var czas = uzupelnijNaglowek(artykul);
      var uklad = artykul.closest(".uklad") || artykul.parentNode;
      zbudujSpis(artykul, uklad, czas);
      podswietlKod();
      renderujDiagramy();
      $$("[data-kroki]", artykul).forEach(zbudujKroki);
      zbudujNawigacje(artykul);
    }
  }
  html.classList.add("js-gotowe");
})();
