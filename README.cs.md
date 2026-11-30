# Akasha

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.2.3 · **Poslední aktualizace:** 22. 11. 2026

**Stav:** stabilní · **Offline:** úplný

> **Ochrana dat:** úpravy se rovněž automaticky ukládají do `localStorage` (klíč `akasha:autosave:v1`) jako záloha, s lištou pro obnovení při další návštěvě. Pokud existují změny, které dosud nebyly zapsány do souboru, zůstává viditelný indikátor „neuložené změny“ a prohlížeč při zavírání karty žádá o potvrzení. Záloha v prohlížeči soubor nenahrazuje: stiskněte „Reincarnate“ (Ctrl/Cmd+S) a uchovejte `akasha.html` a čas od času exportujte JSON. Vymazání dat webu zálohu v prohlížeči smaže.

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Offline akašický záznam: jednosouborový HTML quine, který se reinkarnuje se všemi vloženými záznamy.

**Online:** https://chiuta.github.io/Akasha/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Akasha je osobní rejstřík záznamů (myšlenky, události, vědění, vzpomínky, vize, otázky) v jediném souboru `index.html`. Je to *quine*: když stisknete „Reincarnate“, aplikace zapíše novou kopii sebe sama (`akasha.html`) se všemi aktuálními záznamy vloženými do souboru. Nový soubor je aplikace plus vaše data.

## Funkce

- Záznamy s názvem, kategorií (Myšlenka, Událost, Vědění, Vzpomínka, Vize, Otázka), „rezonancí“, štítky a obsahem s jednoduchým formátováním (`**bold**`, `*italic*`, `` `code` ``, seznamy, nadpisy).
- Vyhledávání, filtrování podle kategorií a štítků, řazení (Naposledy upravené, Naposledy vytvořené, Rezonance, Abecedně).
- Úpravy, duplikování a mazání záznamů; nabídka „Archiv“ a „Statistiky“ (záznamy, slova, jedinečné štítky, pokryté dny, rozdělení podle kategorií).
- „Zobrazit vlastní kód“: ukáže kompletní zdrojový kód, který aplikace zapisuje při reinkarnaci (kopírování nebo stažení).
- „Zkontrolovat integritu“: ověří vlastnost pevného bodu (opětovný export s bajt po bajtu shodným výstupem), jedinečnou přítomnost datového bloku a opětovné načtení všech záznamů.
- „Exportovat JSON“, „Exportovat Markdown“ (jediný soubor `akasha-records.md`, s nadpisy v abecedním pořadí) a „Importovat (JSON / .html)“.
- Odkazy mezi záznamy: `[[Title]]` v obsahu se změní na odkaz na záznam s tímto názvem (bez rozlišení velkých a malých písmen; odkazy bez cíle jsou ztlumeny) a detailní zobrazení ukazuje seznam „Zmíněno v“ (zpětné odkazy).
- Tisk: tlačítko „Tisk“ v detailním zobrazení záznamu; černobílý styl tisku (bez nabídek a pozadí).
- Hvězdné pozadí, které lze zapnout/vypnout (v tmavém motivu); světlý motiv se řídí předvolbou systému.
- Automatická záloha uložená v prohlížeči, s lištou „Obnovit / Ignorovat“ pro změny novější než soubor; upozornění při zavírání, pokud existují neuložené změny.
- Rozhraní v 58 jazycích (včetně rumunštiny), s podporou psaní zprava doleva (ar, he, fa, ur).

## Nové funkce (v1.1.0)

- **Čtení nahlas** (řečová syntéza prohlížeče, `speechSynthesis`, přes `FFF.tts`): tlačítko v zápatí detailního zobrazení záznamu přečte název a poté text; druhé kliknutí čtení zastaví; zavření panelu hlas zastaví. Jazyk hlasu se řídí jazykem rozhraní. Pokud prohlížeč nemá pro daný jazyk hlas (nebo nemá řečovou syntézu), zobrazí se zpráva a nic se nepřečte. Kvalita a dostupnost hlasů závisí na systému.
- **QR kód záznamu**: z detailního zobrazení se vygeneruje QR (předpona `akasha1:` + JSON s názvem, kategorií, rezonancí, štítky a textem) o velikosti nejvýše 1000 bajtů. Delší text je **zkrácen, s upozorněním** („X z 6300 znaků“); nesimuluje se žádná kapacita, kterou kód nemá. V nabídce „Načíst QR z obrázku“ přidá **nový záznam** (žádný nepřepisuje); obsah se ověřuje (kategorie, rezonance, délky) a poškozený JSON nebo cizí QR se odmítne.
- **Přístupnost**: panel s „Větší text“ (zvětšení 1,2) a „Vysoký kontrast“ (i ve světlém motivu); předvolby se uchovávají lokálně a nejsou vloženy do reinkarnovaných kopií.
- **Kit**: dialog „Transparentnost“ a záloha `.fff.json` (moduly `core`, `label`, `bundle`, `qr`, `tts`). Protože je aplikace quine, dialog upozorňuje, že data v reinkarnovaném souboru nejdou do `localStorage` a nejsou tedy v záloze `.fff.json`; zdrojem pravdy zůstává „Reincarnate“.
- **Jazyky a překlady**: Nové texty jsou napsány v rumunštině a angličtině, s maďarskými a německými variantami; ostatní jazyky používají pro nové funkce angličtinu. Překlady (hu, de) jsou automatické a **neověřené rodilými mluvčími**; kit má texty v 8 jazycích, rovněž neověřené rodilými mluvčími.

## Uživatelská příručka

1. Otevřete `index.html` v prohlížeči.
2. Stiskněte „Inscribe“ (nebo klávesu `N`), vyplňte název, kategorii, rezonanci, štítky a obsah a poté „Uložit“.
3. Vyhledávejte v poli pro hledání (klávesa `/`) nebo filtrujte v panelu „Kategorie“ / „Štítky“; pořadí změníte v nabídce „Řazení“.
4. Otevřete záznam, abyste ho upravili, duplikovali nebo smazali.
5. **Chcete-li uchovat svá data:** stiskněte „Reincarnate“ (`Ctrl+S` / `Cmd+S`). Prohlížeč stáhne `akasha.html`; příště otevřete tento soubor, protože obsahuje všechny záznamy.
6. Pro zálohy: nabídka „Exportovat JSON“; pro načtení dat: „Importovat (JSON / .html)“.
7. Jazyk změníte voličem jazyka v rozhraní (popisek „Jazyk“).
8. Další zkratky: `Esc` zavře dialog nebo nabídku; jednoklávesové zkratky (`N`, `/`) jsou vypnuty, když píšete do pole.

## Soukromí a síť

- Kit „bez hranic“ (`fff-kit`, moduly `core, label, bundle, qr, tts`) je vložen do `index.html`: nevytváří žádné síťové požadavky. Dialog „Transparentnost“ (kliknutí na verzi) ukazuje deklarovanou síť (0 externích požadavků), klíče `localStorage`, SHA-256 souboru a nabízí zálohu `.fff.json` (volitelně šifrovanou heslem, AES-GCM). QR kódy se generují a čtou lokálně; čtení probíhá pouze z obrázku zvoleného uživatelem, bez kamery.
- Čtení nahlas používá řečový engine systému; některé systémy ho mohou odesílat síťové službě výrobce — aplikace to nekontroluje.

- Aplikace neobsahuje žádná síťová volání (nemá `fetch`, CDN ani externí zdroje) a nekontaktuje žádný hostitel třetí strany.
- Data jsou uchovávána v datovém bloku uvnitř souboru HTML (zdroj pravdy). Navíc `localStorage` drží automatickou zálohu (klíč `akasha:autosave:v1`), smazanou po reinkarnaci.
- Žádná analytika; aplikace sama zobrazuje „Telemetry: 0“ a „Dependencies: 0“.

## Lokální / offline použití

Stáhněte `index.html` a otevřete jej přímo ze souborového systému (`file://`), bez serveru. Internet není potřeba.

## Licence

Licence MIT pro kód a strukturu aplikace — viz soubor `LICENSE`. Případné knihovny třetích stran zahrnuté v souboru si ponechávají vlastní licence.

## Audit

Audit: 2026-10-10 — ověřeno pomocí Playwright a axe-core; ověřeno v kódu: žádný `fetch`/CDN. Import nedůvěryhodných záznamů (JSON s `</script>`, `<img onerror>`) byl otestován: text je escapován a datový blok je serializován s `<` → `<`. Opraveno: na úzké obrazovce chyběly boční okraje (20 px). Poznámka: název „Akasha/akašický záznam“ je pouze tematický — aplikace je nástroj pro poznámky, bez jakýchkoli ezoterických tvrzení.

## Historie / Changelog

### 1.1.6 — 2026-10-22
- fff-kit 1.1.4: dotykové cíle a minimální velikost textu; opraveny dotykové cíle/text

### 1.1.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu

### 1.1.4 — 2026-10-22

skutečný service worker a manifest (startuje offline, je-li servírován přes https; uložený soubor nadále funguje z `file://`); trvalý indikátor „neuložené změny“ s tlačítkem „Reincarnate“ (dříve pouze upozornění při zavírání karty); smazání záznamu žádá o potvrzení ve vloženém dialogu místo blokujícího `confirm()`; popisek verze „Transparentnost“ je řádný dotykový cíl. vylepšení pro mobily a přístupnost: text nejméně 12 px a dotykové cíle nejméně 24 px.

### 1.1.3 — 2026-10-22
- Název stránky (document.title) nyní sleduje jazyk rozhraní (Akasha · slogan) místo toho, aby zůstával rumunský.

- 1.1.1 — 2026-10-18: import rejstříků již nemění předvolbu „hvězdy“ (`meta.stars` ze souboru se ignoruje); odpovídající test.
- 1.1.0 — 2026-10-14: čtení nahlas, QR kód záznamu (generování + čtení z obrázku), panel přístupnosti (větší text, vysoký kontrast; opraven kontrast světlého motivu), kit „bez hranic“ (Transparentnost + záloha `.fff.json`). Testy: `tests/fff-r8.test.mjs`.

- 1.0.4 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci (zápatí, s přeloženým popiskem).
- v1.0.3: automatický **světlý motiv** (`prefers-color-scheme: light`; tmavý zůstává výchozí; žádný ruční přepínač, tedy žádné nové texty k překladu); hvězdné pozadí je ve světlém motivu skryto. Barvy kategorií v textu jsou nyní proměnné CSS (`--cat`), ve světlém motivu ztmavené kvůli kontrastu. Opraveno: pole se zdrojovým kódem („Zobrazit vlastní kód“) nešlo posouvat z klávesnice (nyní má `tabindex="0"` a název). Hash CSP přepočítán; „Zkontrolovat integritu“ uspěje v obou motivech; axe-core = 0 porušení při 1280 a 360 px v obou motivech, včetně dialogů.
- v1.0.2: náhled v seznamu již neodstraňuje pomlčky ze slov (např. „re-export“), pouze značky na začátku řádku; přidány „Exportovat Markdown“, odkazy `[[Title]]` se „Zmíněno v“, tlačítko „Tisk“ a styl tisku (nové texty v 7 jazycích; ostatní používají angličtinu). CSP: hash přepočítán.
- Přístupnost: nadpis „Akasha“ je h1, boční panely jsou h2, záznamy již nepoužívají `role="button"` na `<article>` (nyní `<div>`), hvězdné plátno je skryto před čtečkami obrazovky; axe-core = 0 porušení při 1280 a 360 px.
- Přidána politika CSP (`<meta>`: skripty pouze podle hashe, `connect-src 'none'`); kontrola „Integrita quine“ (pevný bod) nadále uspěje.
- Náhled záznamu obsahujícího text `<script …` se zobrazuje jako prostý text (escapovaný), nikoli interpretovaný; jeho zkrácení je pouze kosmetické.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Anglické shrnutí

Akasha je jednosouborový offline „akašický záznam“: quine, který při „Reincarnate“ (Ctrl/Cmd+S) zapíše novou kopii sebe sama se všemi vloženými záznamy. Má vyhledávání, štítky, kategorie, import/export JSON, kontrolu integrity a rozhraní v 58 jazycích. Nevytváří žádné síťové požadavky; automatická záloha se uchovává v localStorage.
