# Akasha

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.2.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna · **Offline:** pełny

> **Ochrona danych:** zmiany są również automatycznie zapisywane w `localStorage` (klucz `akasha:autosave:v1`) jako kopia zapasowa, z paskiem przywracania przy następnej wizycie. Jeśli istnieją zmiany jeszcze niezapisane do pliku, wskaźnik „niezapisane zmiany” pozostaje widoczny, a przeglądarka prosi o potwierdzenie przy zamykaniu karty. Kopia w przeglądarce nie zastępuje pliku: naciśnij „Reincarnate” (Ctrl/Cmd+S) i zachowaj `akasha.html`, a od czasu do czasu eksportuj JSON. Wyczyszczenie danych witryny usuwa kopię w przeglądarce.

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Offline’owy rejestr akaszy: jednoplikowy quine HTML, który reinkarnuje się ze wszystkimi osadzonymi wpisami.

**Na żywo:** https://chiuta.github.io/Akasha/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

Akasha to osobisty rejestr wpisów (myśli, wydarzeń, wiedzy, wspomnień, wizji, pytań) w jednym pliku `index.html`. To *quine*: gdy naciśniesz „Reincarnate”, aplikacja zapisuje nową kopię samej siebie (`akasha.html`) ze wszystkimi bieżącymi wpisami osadzonymi w pliku. Nowy plik to aplikacja wraz z Twoimi danymi.

## Funkcje

- Wpisy z tytułem, kategorią (Myśl, Wydarzenie, Wiedza, Wspomnienie, Wizja, Pytanie), „rezonansem”, tagami i treścią z prostym formatowaniem (`**bold**`, `*italic*`, `` `code` ``, listy, nagłówki).
- Wyszukiwanie, filtrowanie według kategorii i tagów, sortowanie (Ostatnio zmodyfikowane, Ostatnio utworzone, Rezonans, Alfabetycznie).
- Edytowanie, duplikowanie i usuwanie wpisów; menu z „Archiwum” i „Statystykami” (wpisy, słowa, unikalne tagi, objęte dni, podział według kategorii).
- „Pokaż własny kod”: wyświetla kompletny kod źródłowy, który aplikacja zapisuje podczas reinkarnacji (kopiowanie lub pobieranie).
- „Sprawdź integralność”: weryfikuje własność punktu stałego (ponowny eksport z identycznym co do bajta wynikiem), jednokrotną obecność bloku danych oraz ponowne wczytanie wszystkich wpisów.
- „Eksportuj JSON”, „Eksportuj Markdown” (jeden plik `akasha-records.md`, z nagłówkami w kolejności alfabetycznej) oraz „Importuj (JSON / .html)”.
- Odnośniki między wpisami: `[[Title]]` w treści staje się odnośnikiem do wpisu o tym tytule (bez rozróżniania wielkości liter; odnośniki bez celu są przygaszone), a widok szczegółów pokazuje listę „Wspomniano w” (odnośniki zwrotne).
- Drukowanie: przycisk „Drukuj” w widoku szczegółów wpisu; czarno-biały styl wydruku (bez menu i tła).
- Gwiaździste tło, które można włączać/wyłączać (w ciemnym motywie); jasny motyw podąża za preferencją systemu.
- Automatyczna kopia zapasowa zapisana w przeglądarce, z paskiem „Przywróć / Ignoruj” dla zmian nowszych niż plik; ostrzeżenie przy zamykaniu, jeśli są niezapisane zmiany.
- Interfejs w 58 językach (w tym po rumuńsku), z obsługą pisma od prawej do lewej (ar, he, fa, ur).

## Nowe funkcje (v1.1.0)

- **Czytanie na głos** (synteza mowy przeglądarki, `speechSynthesis`, przez `FFF.tts`): przycisk w stopce widoku szczegółów wpisu odczytuje tytuł, a następnie tekst; drugie kliknięcie zatrzymuje; zamknięcie panelu zatrzymuje głos. Język głosu podąża za językiem interfejsu. Jeśli przeglądarka nie ma głosu dla danego języka (lub nie ma syntezy mowy), pojawia się komunikat i nic nie jest odczytywane. Jakość i dostępność głosów zależą od systemu.
- **Kod QR wpisu**: w widoku szczegółów generowany jest QR (prefiks `akasha1:` + JSON z tytułem, kategorią, rezonansem, tagami i tekstem) o wielkości najwyżej 1000 bajtów. Dłuższy tekst jest **obcinany, z ostrzeżeniem** („X z 6300 znaków”); nie jest symulowana żadna pojemność, której kod nie ma. W menu „Odczytaj QR z obrazu” dodaje **nowy wpis** (nie nadpisuje istniejącego); zawartość jest walidowana (kategoria, rezonans, długości), a uszkodzony JSON lub obcy QR jest odrzucany.
- **Dostępność**: panel z „Większy tekst” (powiększenie 1,2) i „Wysoki kontrast” (także w jasnym motywie); preferencje są przechowywane lokalnie i nie są osadzane w reinkarnowanych kopiach.
- **Kit**: okno „Przejrzystość” i kopia zapasowa `.fff.json` (moduły `core`, `label`, `bundle`, `qr`, `tts`). Ponieważ aplikacja jest quine’em, okno ostrzega, że dane w reinkarnowanym pliku nie trafiają do `localStorage`, a więc nie ma ich w kopii `.fff.json`; źródłem prawdy pozostaje „Reincarnate”.
- **Języki i tłumaczenia**: Nowe teksty napisano po rumuńsku i angielsku, z wariantami węgierskim i niemieckim; pozostałe języki używają angielskiego dla nowych funkcji. Tłumaczenia (hu, de) są automatyczne i **niezweryfikowane przez native speakerów**; kit ma teksty w 8 językach, również niezweryfikowane przez native speakerów.

## Instrukcja obsługi

1. Otwórz `index.html` w przeglądarce.
2. Naciśnij „Inscribe” (lub klawisz `N`), wypełnij tytuł, kategorię, rezonans, tagi i treść, a następnie „Zapisz”.
3. Wyszukuj w polu wyszukiwania (klawisz `/`) lub filtruj w panelu „Kategorie” / „Tagi”; zmień kolejność w menu „Sortuj”.
4. Otwórz wpis, aby go edytować, zduplikować lub usunąć.
5. **Aby zachować dane:** naciśnij „Reincarnate” (`Ctrl+S` / `Cmd+S`). Przeglądarka pobiera `akasha.html`; następnym razem otwórz ten plik, ponieważ zawiera wszystkie wpisy.
6. Kopie zapasowe: menu „Eksportuj JSON”; wczytywanie danych: „Importuj (JSON / .html)”.
7. Język zmienisz selektorem języka w interfejsie (etykieta „Język”).
8. Inne skróty: `Esc` zamyka okno dialogowe lub menu; skróty jednoklawiszowe (`N`, `/`) są wyłączone, gdy piszesz w polu.

## Prywatność i sieć

- Zestaw „bez granic” (`fff-kit`, moduły `core, label, bundle, qr, tts`) jest wklejony do `index.html`: nie wykonuje żadnych żądań sieciowych. Okno „Przejrzystość” (kliknięcie wersji) pokazuje zadeklarowaną sieć (0 żądań zewnętrznych), klucze `localStorage`, SHA-256 pliku i oferuje kopię `.fff.json` (opcjonalnie szyfrowaną hasłem, AES-GCM). Kody QR są generowane i odczytywane lokalnie; odczyt odbywa się wyłącznie z obrazu wybranego przez użytkownika, bez kamery.
- Czytanie na głos korzysta z silnika mowy systemu; niektóre systemy mogą przesyłać je do usługi sieciowej producenta — aplikacja tego nie kontroluje.

- Aplikacja nie zawiera żadnych wywołań sieciowych (nie ma `fetch`, CDN ani zasobów zewnętrznych) i nie łączy się z żadnym hostem zewnętrznym.
- Dane są przechowywane w bloku danych wewnątrz pliku HTML (źródło prawdy). Dodatkowo `localStorage` przechowuje automatyczną kopię zapasową (klucz `akasha:autosave:v1`), usuwaną po reinkarnacji.
- Brak analityki; sama aplikacja wyświetla „Telemetry: 0” i „Dependencies: 0”.

## Użycie lokalne / offline

Pobierz `index.html` i otwórz go bezpośrednio z systemu plików (`file://`), bez serwera. Internet nie jest potrzebny.

## Licencja

Licencja MIT dla kodu i struktury aplikacji — zob. plik `LICENSE`. Ewentualne biblioteki zewnętrzne dołączone do pliku zachowują własne licencje.

## Audyt

Audyt: 2026-10-10 — zweryfikowano za pomocą Playwright i axe-core; zweryfikowano w kodzie: brak `fetch`/CDN. Przetestowano import niezaufanych wpisów (JSON z `</script>`, `<img onerror>`): tekst jest escapowany, a blok danych jest serializowany z `<` → `<`. Naprawiono: brakowało marginesów bocznych (20 px) na wąskim ekranie. Uwaga: nazwa „Akasha/rejestr akaszy” ma charakter wyłącznie tematyczny — aplikacja jest narzędziem do notatek, bez jakichkolwiek twierdzeń ezoterycznych.

## Historia / Changelog

### 1.1.6 — 2026-10-22
- fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu; poprawiono cele dotykowe/tekst

### 1.1.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem

### 1.1.4 — 2026-10-22

prawdziwy service worker i manifest (uruchamia się offline, gdy jest serwowany przez https; zapisany plik nadal działa z `file://`); trwały wskaźnik „niezapisane zmiany” z przyciskiem „Reincarnate” (wcześniej tylko ostrzeżenie przy zamykaniu karty); usunięcie wpisu prosi o potwierdzenie we wbudowanym oknie zamiast blokującego `confirm()`; etykieta wersji „Przejrzystość” jest właściwym celem dotykowym. dopracowanie mobilne i dostępności: tekst co najmniej 12 px i cele dotykowe co najmniej 24 px.

### 1.1.3 — 2026-10-22
- Tytuł strony (document.title) podąża teraz za językiem interfejsu (Akasha · slogan), zamiast pozostawać rumuński.

- 1.1.1 — 2026-10-18: import rejestrów nie zmienia już preferencji „gwiazdy” (`meta.stars` z pliku jest ignorowane); odpowiedni test.
- 1.1.0 — 2026-10-14: czytanie na głos, kod QR wpisu (generowanie + odczyt z obrazu), panel dostępności (większy tekst, wysoki kontrast; poprawiono kontrast jasnego motywu), zestaw „bez granic” (Przejrzystość + kopia `.fff.json`). Testy: `tests/fff-r8.test.mjs`.

- 1.0.4 — 2026-10-12: wersja i data ostatniej aktualizacji są pokazywane w aplikacji (stopka, z przetłumaczoną etykietą).
- v1.0.3: automatyczny **jasny motyw** (`prefers-color-scheme: light`; ciemny pozostaje domyślny; brak ręcznego przełącznika, więc brak nowych tekstów do tłumaczenia); gwiaździste tło jest ukryte w jasnym motywie. Kolory kategorii w tekście to teraz zmienne CSS (`--cat`), przyciemnione w jasnym motywie dla kontrastu. Naprawiono: pola z kodem źródłowym („Pokaż własny kod”) nie dało się przewijać z klawiatury (ma teraz `tabindex="0"` i nazwę). Hash CSP przeliczony ponownie; „Sprawdź integralność” kończy się powodzeniem w obu motywach; axe-core = 0 naruszeń przy 1280 i 360 px w obu motywach, także w oknach dialogowych.
- v1.0.2: podgląd na liście nie usuwa już łączników ze słów (np. „re-export”), tylko znaczniki na początku wiersza; dodano „Eksportuj Markdown”, odnośniki `[[Title]]` z „Wspomniano w”, przycisk „Drukuj” i styl wydruku (nowe teksty w 7 językach; pozostałe używają angielskiego). CSP: hash przeliczony ponownie.
- Dostępność: tytuł „Akasha” jest h1, panele boczne są h2, wpisy nie używają już `role="button"` na `<article>` (teraz `<div>`), płótno gwiazd jest ukryte przed czytnikami ekranu; axe-core = 0 naruszeń przy 1280 i 360 px.
- Dodano politykę CSP (`<meta>`: skrypty tylko po hashu, `connect-src 'none'`); sprawdzenie „Integralność quine’a” (punkt stały) nadal kończy się powodzeniem.
- Podgląd wpisu zawierającego tekst `<script …` jest wyświetlany jako zwykły tekst (escapowany), nie interpretowany; jego obcięcie jest wyłącznie kosmetyczne.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Podsumowanie po angielsku

Akasha to jednoplikowy offline’owy „rejestr akaszy”: quine, który przy „Reincarnate” (Ctrl/Cmd+S) zapisuje świeżą kopię samego siebie ze wszystkimi osadzonymi wpisami. Ma wyszukiwanie, tagi, kategorie, import/eksport JSON, sprawdzanie integralności i interfejs w 58 językach. Nie wykonuje żadnych żądań sieciowych; automatyczna kopia zapasowa jest przechowywana w localStorage.
