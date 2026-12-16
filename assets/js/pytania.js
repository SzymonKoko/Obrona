/* ==========================================================================
   Lista 30 pytań: JEDYNE miejsce, w którym zmienia się status opracowania.
   status: "w-przygotowaniu" | "szkic" | "opracowane"
   Treść pytań i podpunktów: docs/pytania-egzamin-dyplomowy-S1-T.pdf
   (lista obowiązująca od 1.10.2025). Obszar = etykieta „obszar: …” w issue.
   ========================================================================== */
window.PYTANIA = [
  {
    n: 1,
    status: "w-przygotowaniu",
    obszar: "programowanie",
    krotki: "Szablony oraz statyczne i dynamiczne struktury danych",
    tytul: "Szablony oraz statyczne i dynamiczne struktury danych.",
    podpunkty: [
      { l: "a", t: "Wyjaśnij różnicę pomiędzy strukturami danych statycznymi i dynamicznymi. Podaj przykłady." },
      { l: "b", t: "Jak działają szablony w C++ i do czego mogą być wykorzystane przy implementacji struktur danych?" },
      { l: "c", t: "Omów zasadę działania listy jednokierunkowej i porównaj ją z tablicą statyczną." },
      { l: "d", t: "Podaj przykład praktycznego zastosowania stosu i kolejki FIFO." }
    ]
  },
  {
    n: 2,
    status: "w-przygotowaniu",
    obszar: "programowanie",
    krotki: "Trzy filary programowania obiektowego z przykładami kodu",
    tytul: "Charakterystyka trzech filarów programowania obiektowego. Przykłady kodu wykorzystującego paradygmat obiektowości.",
    podpunkty: []
  },
  {
    n: 3,
    status: "w-przygotowaniu",
    obszar: "programowanie",
    krotki: "Języki programowania aplikacji internetowych – serwer i przeglądarka",
    tytul: "Języki programowania aplikacji internetowych oraz stosowane na stronach WWW – przetwarzanie danych na serwerze i po stronie przeglądarki.",
    podpunkty: [
      { l: "a", t: "Jakie języki programowania obsługiwane są przez przeglądarki internetowe?" },
      { l: "b", t: "Za pomocą jakich języków programowania można napisać część serwerową aplikacji internetowej?" },
      { l: "c", t: "Z jakich frameworków można skorzystać do zaprogramowania aplikacji internetowej?" }
    ]
  },
  {
    n: 4,
    status: "w-przygotowaniu",
    obszar: "systemy wbudowane",
    krotki: "Struktura wewnętrzna i zasada działania mikrokontrolera ATmega32",
    tytul: "Struktura wewnętrzna oraz zasada działania mikrokontrolera na przykładzie układu ATMega32.",
    podpunkty: [
      { l: "a", t: "Jakie są niezbędne elementy wewnętrzne mikrokontrolera jako kompletnego systemu komputerowego?" },
      { l: "b", t: "Jakie są dodatkowe wewnętrzne układy peryferyjne a ATMega32?" },
      { l: "c", t: "Co to jest cykl rozkazowy mikroprocesora i z jakich faz się składa?" },
      { l: "d", t: "Co to są przerwania?" }
    ]
  },
  {
    n: 5,
    status: "w-przygotowaniu",
    obszar: "radiokomunikacja",
    krotki: "Struktura i działanie systemów transmisji bezprzewodowej",
    tytul: "Struktura i działanie systemów transmisji bezprzewodowej.",
    podpunkty: [
      { l: "a", t: "Topologie sieci bezprzewodowych." },
      { l: "b", t: "Zakresy częstotliwości wykorzystywane do transmisji bezprzewodowej." },
      { l: "c", t: "Rodzaje modulacji analogowych i cyfrowych." },
      { l: "d", t: "Typy anten radiowych." }
    ]
  },
  {
    n: 6,
    status: "w-przygotowaniu",
    obszar: "światłowody",
    krotki: "Porównanie światłowodów jednomodowych – parametry geometryczne i transmisyjne",
    tytul: "Porównanie światłowodów jednomodowych pod kątem parametrów geometrycznych i transmisyjnych.",
    podpunkty: [
      { l: "a", t: "Budowa światłowodów jednomodowych." },
      { l: "b", t: "Pasma pracy i parametry transmisyjne." },
      { l: "c", t: "Standardy ITU-T G.652 i G.657." }
    ]
  },
  {
    n: 7,
    status: "w-przygotowaniu",
    obszar: "światłowody",
    krotki: "Reflektometr optyczny (OTDR) i rozpraszanie Rayleigha",
    tytul: "Monitorowanie linii światłowodowej za pomocą reflektometru optycznego. Zjawisko rozpraszania Rayleigha.",
    podpunkty: [
      { l: "a", t: "Zasada działania reflektometru. Efekt Rayleigha." },
      { l: "b", t: "Reflektogram." },
      { l: "c", t: "Co mierzymy za pomocą reflektometru?" }
    ]
  },
  {
    n: 8,
    status: "w-przygotowaniu",
    obszar: "światłowody",
    krotki: "Bilans mocy w sieciach światłowodowych",
    tytul: "Bilans mocy w sieciach światłowodowych.",
    podpunkty: [
      { l: "a", t: "Zasada obliczania bilansu mocy." },
      { l: "b", t: "Straty na złączach, spawach i spliterach." }
    ]
  },
  {
    n: 9,
    status: "w-przygotowaniu",
    obszar: "światłowody",
    krotki: "Zjawiska ograniczające transmisję w sieciach światłowodowych",
    tytul: "Zjawiska ograniczające transmisję w sieciach światłowodowych.",
    podpunkty: [
      { l: "a", t: "Ograniczenie związane ze stratami na poszczególnych długościach fal." },
      { l: "b", t: "Dyspersja chromatyczna i polaryzacyjna." },
      { l: "c", t: "Efekty nieliniowe." }
    ]
  },
  {
    n: 10,
    status: "w-przygotowaniu",
    obszar: "sieci",
    krotki: "Stos protokołów TCP/IP w odniesieniu do modelu ISO/OSI",
    tytul: "Stos protokołów TCP/IP w odniesieniu do modelu sieci ISO/OSI.",
    podpunkty: [
      { l: "a", t: "Jakie są podstawowe warstwy modelu ISO/OSI i stosu TCP/IP oraz różnice między tymi modelami?" },
      { l: "b", t: "Jakie funkcje pełni każda warstwa w obu modelach?" },
      { l: "c", t: "W jaki sposób mapują się warstwy modelu TCP/IP na warstwy modelu ISO/OSI?" },
      { l: "d", t: "Jakie są przykłady protokołów działających w poszczególnych warstwach TCP/IP?" }
    ]
  },
  {
    n: 11,
    status: "w-przygotowaniu",
    obszar: "sieci",
    krotki: "Rola gniazd (sockets) w transmisji danych w sieciach TCP/IP",
    tytul: "Rola gniazd w transmisji danych w sieciach TCP/IP.",
    podpunkty: [
      { l: "a", t: "Czym są gniazda (sockets) w kontekście sieci TCP/IP i jaką pełnią funkcję?" },
      { l: "b", t: "Jakie są różnice między gniazdami TCP a UDP?" },
      { l: "c", t: "Jakie informacje identyfikują gniazdo w komunikacji sieciowej?" },
      { l: "d", t: "W jaki sposób aplikacje sieciowe korzystają z gniazd do przesyłania danych?" }
    ]
  },
  {
    n: 12,
    status: "w-przygotowaniu",
    obszar: "programowanie",
    krotki: "Cykl życia aktywności w aplikacji Android",
    tytul: "Cykl życia aktywności w aplikacji w systemie operacyjnym Android.",
    podpunkty: [
      { l: "a", t: "Jak wygląda graf przejść dla cyklu życia aktywności?" },
      { l: "b", t: "Jakie można wymienić główne stany w cyklu życia aktywności?" },
      { l: "c", t: "Omów poszczególne stany w grafie i przejścia pomiędzy nimi." }
    ]
  },
  {
    n: 13,
    status: "w-przygotowaniu",
    obszar: "IoT i chmura",
    krotki: "Przepływy horyzontalne i wertykalne; przetwarzanie Fog, Edge i Cloud",
    tytul: "Horyzontalne i wertykalne przepływy informacji. Przetwarzanie typu Fog, Edge i Cloud.",
    podpunkty: [
      { l: "a", t: "Jak rozumieć przepływy horyzontalne (międzywęzłowe) i wertykalne (urządzenie→brzeg→chmura) w nowoczesnych systemach?" },
      { l: "b", t: "Czym jest edge computing i jakie problemy rozwiązuje (latencja, koszty transferu)?" },
      { l: "c", t: "Czym jest fog computing jako warstwa pośrednia między edge i cloud i kiedy go stosować?" },
      { l: "d", t: "Jakie są role przetwarzania w chmurze w tym łańcuchu?" }
    ]
  },
  {
    n: 14,
    status: "w-przygotowaniu",
    obszar: "przetwarzanie obrazów",
    krotki: "Detekcja krawędzi i binaryzacja obrazów",
    tytul: "Metody przetwarzania obrazów służące do detekcji krawędzi oraz binaryzacji.",
    podpunkty: [
      { l: "a", t: "Interpretacja krawędzi jako informacji wysokoczęstotliwościowej." },
      { l: "b", t: "Zasada splotowej filtracji górnoprzepustowej, filtry Sobela, Prewitt, Laplace'a." },
      { l: "c", t: "Metody binaryzacji globalnej i adaptacyjnej obrazu." },
      { l: "d", t: "Morfologiczna detekcja krawędzi w obrazach binarnych." }
    ]
  },
  {
    n: 15,
    status: "w-przygotowaniu",
    obszar: "przetwarzanie obrazów",
    krotki: "Filtracja liniowa i nieliniowa obrazów cyfrowych",
    tytul: "Metody filtracji liniowej i nieliniowej obrazów cyfrowych.",
    podpunkty: [
      { l: "a", t: "Zasada filtracji splotowej, różnica między filtracją dolno- i górnoprzepustową." },
      { l: "b", t: "Warunki brzegowe, potrzeba normalizacji obrazu." },
      { l: "c", t: "Filtracja nieliniowa – filtry medianowe i ważone filtry medianowe." },
      { l: "d", t: "Filtracja nieliniowa obrazów kolorowych – wektorowe filtry medianowe." },
      { l: "e", t: "Filtracja obrazu w dziedzinie częstotliwości." }
    ]
  },
  {
    n: 16,
    status: "w-przygotowaniu",
    obszar: "sygnały i multimedia",
    krotki: "Systemy dźwięku przestrzennego",
    tytul: "Systemy dźwięku przestrzennego.",
    podpunkty: [
      { l: "a", t: "Podstawy techniczne i zasada działania." },
      { l: "b", t: "Główne standardy i formaty – ewolucja i różnice." },
      { l: "c", t: "Wymagania sprzętowe i wyzwania implementacyjne." },
      { l: "d", t: "Zastosowania, korzyści i ograniczenia." }
    ]
  },
  {
    n: 17,
    status: "w-przygotowaniu",
    obszar: "systemy wbudowane",
    krotki: "Systemy operacyjne w zastosowaniach zagnieżdżonych (RTOS)",
    tytul: "Systemy operacyjne w zastosowaniach zagnieżdżonych.",
    podpunkty: [
      { l: "a", t: "Co to są systemy zagnieżdżone?" },
      { l: "b", t: "Specyfika systemów operacyjnych w systemach zagnieżdżonych." },
      { l: "c", t: "Cechy RTOS-ów." }
    ]
  },
  {
    n: 18,
    status: "w-przygotowaniu",
    obszar: "IoT i chmura",
    krotki: "IoT, Przemysłowy IoT i Przemysł 4.0 – podobieństwa, różnice, zastosowania",
    tytul: "Internet Rzeczy, Przemysłowy Internet Rzeczy i Przemysł 4.0 – podobieństwa i różnice, przykłady zastosowań.",
    podpunkty: [
      { l: "a", t: "Czym jest IoT i jakie technologie je tworzą (sensory, łączność, analityka)?" },
      { l: "b", t: "Czym różni się IIoT (wymogi niezawodności, bezpieczeństwa i integracja z OT) od konsumenckiego IoT?" },
      { l: "c", t: "Jak Przemysł 4.0 wykorzystuje IIoT, automatyzację i dane w produkcji?" },
      { l: "d", t: "Podaj przykłady zastosowań dla IoT i IIoT/Przemysł 4.0." }
    ]
  },
  {
    n: 19,
    status: "w-przygotowaniu",
    obszar: "bezpieczeństwo",
    krotki: "Techniki kryptograficzne zapewniające poufność, integralność i autentyczność",
    tytul: "Techniki kryptograficzne do zapewniania poufności, integralności i autentyczności danych.",
    podpunkty: [
      { l: "a", t: "Wytłumacz pojęcia poufności, autentyczności i integralności." },
      { l: "b", t: "Jakich technik kryptograficznych użyjesz, aby zapewnić poufność danych?" },
      { l: "c", t: "Jakich technik kryptograficznych użyjesz, aby zapewnić integralność danych?" },
      { l: "d", t: "Jakich technik kryptograficznych użyjesz, aby zapewnić autentyczność danych?" }
    ]
  },
  {
    n: 20,
    status: "w-przygotowaniu",
    obszar: "bezpieczeństwo",
    krotki: "Metody wymiany kluczy kryptograficznych – możliwości i ograniczenia",
    tytul: "Metody wymiany kluczy kryptograficznych – możliwości i ewentualne ograniczenia ich zastosowania.",
    podpunkty: []
  },
  {
    n: 21,
    status: "w-przygotowaniu",
    obszar: "druk 3D",
    krotki: "Metody produkcji przyrostowej i kinematyka drukarek FDM/FFF",
    tytul: "Najpopularniejsze metody produkcji przyrostowej (podaj 3) oraz rodzaje konstrukcji kinematyki dla drukarek osadzających topiony materiał.",
    podpunkty: []
  },
  {
    n: 22,
    status: "w-przygotowaniu",
    obszar: "sieci",
    krotki: "Przełączniki sieciowe – rodzaje, zasada działania, funkcjonalności",
    tytul: "Przełączniki sieciowe – rodzaje, zasada działania, najważniejsze funkcjonalności.",
    podpunkty: [
      { l: "a", t: "Jakie są główne rodzaje przełączników sieciowych i czym się różnią (np. zarządzalne vs. niezarządzalne, warstwa 2 vs. warstwa 3)?" },
      { l: "b", t: "Na jakiej zasadzie działa przełącznik sieciowy – w jaki sposób przetwarza i przekazuje dane między urządzeniami?" },
      { l: "c", t: "Jakie funkcjonalności oferują nowoczesne przełączniki zarządzalne i dlaczego są one istotne w sieciach firmowych?" },
      { l: "d", t: "W jakich scenariuszach stosuje się konkretne typy przełączników (np. SOHO, korporacje, centra danych)?" }
    ]
  },
  {
    n: 23,
    status: "w-przygotowaniu",
    obszar: "zarządzanie",
    krotki: "Zarządzanie projektami – podejście klasyczne a zwinne",
    tytul: "Zarządzanie projektami klasyczne a zwinne – podstawowe różnice.",
    podpunkty: [
      { l: "a", t: "Jak różni się podejście do planowania w metodykach klasycznych i zwinnych?" },
      { l: "b", t: "W jaki sposób przebiega dostarczanie produktu w obu podejściach?" },
      { l: "c", t: "Jakie są różnice w komunikacji i zaangażowaniu klienta w projektach klasycznych i zwinnych?" },
      { l: "d", t: "Jakie środowiska projektowe są najbardziej odpowiednie dla metodyk klasycznych, a jakie dla zwinnych?" }
    ]
  },
  {
    n: 24,
    status: "w-przygotowaniu",
    obszar: "elektronika",
    krotki: "Wzmacniacz operacyjny – właściwości, układy pracy, zastosowania",
    tytul: "Wzmacniacz operacyjny – właściwości, podstawowe układy pracy, zastosowania.",
    podpunkty: []
  },
  {
    n: 25,
    status: "w-przygotowaniu",
    obszar: "sygnały i multimedia",
    krotki: "Twierdzenie o próbkowaniu Shannona-Nyquista",
    tytul: "Twierdzenie o próbkowaniu Shannona-Nyquista.",
    podpunkty: [
      { l: "a", t: "Sformułowanie twierdzenia i jego znaczenie." },
      { l: "b", t: "Zjawisko aliasingu jako konsekwencja niespełnienia założeń twierdzenia." },
      { l: "c", t: "Proces rekonstrukcji sygnału analogowego z próbek." },
      { l: "d", t: "Rzeczywiste ograniczenia a idealny model." }
    ]
  },
  {
    n: 26,
    status: "w-przygotowaniu",
    obszar: "systemy wbudowane",
    krotki: "Specyfika rozwiązań ASIP",
    tytul: "Specyfika rozwiązań ASIP.",
    podpunkty: [
      { l: "a", t: "Czym się charakteryzują?" },
      { l: "b", t: "Gdzie się stosuje?" },
      { l: "c", t: "Etapy projektowania ASIP." }
    ]
  },
  {
    n: 27,
    status: "w-przygotowaniu",
    obszar: "sygnały i multimedia",
    krotki: "Etapy rozwoju projektów multimedialnych",
    tytul: "Etapy rozwoju projektów multimedialnych.",
    podpunkty: [
      { l: "a", t: "Cechy projektów multimedialnych." },
      { l: "b", t: "Rodzaje projektów multimedialnych." },
      { l: "c", t: "Typowe etapy rozwoju projektu multimedialnego." }
    ]
  },
  {
    n: 28,
    status: "w-przygotowaniu",
    obszar: "zarządzanie",
    krotki: "Metody szacowania kosztów oprogramowania",
    tytul: "Metody szacowania kosztów oprogramowania.",
    podpunkty: [
      { l: "a", t: "Potrzeba różnorodności metod szacowania kosztów w zależności od kontekstu projektu." },
      { l: "b", t: "Dlaczego szacowanie kosztów jest tak ważne: przygotowanie oferty, decyzja odnośnie produkcji, wyliczenia rentowności." }
    ]
  },
  {
    n: 29,
    status: "w-przygotowaniu",
    obszar: "elektronika",
    krotki: "Technologie tranzystorowe układów cyfrowych LSI/VLSI – TTL i CMOS",
    tytul: "Technologie tranzystorowe wykorzystywane do budowy układów cyfrowych LSI i VLSI.",
    podpunkty: [
      { l: "a", t: "Właściwości technologii TTL i jej odmian (H, S, LS)." },
      { l: "b", t: "Właściwości technologii CMOS. Odmiany niskonapięciowe." },
      { l: "c", t: "Co oznacza w opisie danej technologii jej skala podawana w nm?" }
    ]
  },
  {
    n: 30,
    status: "w-przygotowaniu",
    obszar: "sygnały i multimedia",
    krotki: "Reprezentacja sygnałów w dziedzinie czasu i częstotliwości",
    tytul: "Reprezentacja sygnałów w dziedzinie czasu i częstotliwości.",
    podpunkty: [
      { l: "a", t: "Transformata Fouriera (DFT, FFT)." },
      { l: "b", t: "Sygnał analityczny i transformata Hilberta." },
      { l: "c", t: "Pojęcie widma częstotliwościowego i rodzaje charakterystyk częstotliwościowych." }
    ]
  }
];
