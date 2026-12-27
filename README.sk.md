# Akasha

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.2.3 · **Posledná aktualizácia:** 22. novembra 2026

**Stav:** stabilná · **Offline:** úplne

> **Ochrana údajov:** úpravy sa ako záloha automaticky ukladajú aj do `localStorage` (kľúč `akasha:autosave:v1`) a pri ďalšej návšteve sa zobrazí pruh na obnovenie. Ak existujú zmeny, ktoré ešte nie sú zapísané do súboru, zostane viditeľný indikátor „neuložené zmeny“ a pri zatváraní karty si prehliadač vyžiada potvrdenie. Záloha v prehliadači nenahrádza súbor: stlačte „Reincarnate“ (Ctrl/Cmd+S) a uschovajte `akasha.html`, a z času na čas exportujte JSON. Vymazanie údajov stránky zmaže zálohu v prehliadači.

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Offline akášový záznam: jednosúborový HTML quine, ktorý sa znovu vtelí sám do seba so všetkými vloženými záznamami.

**Naživo:** https://chiuta.github.io/Akasha/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Akasha je osobný register záznamov (myšlienky, udalosti, vedomosti, spomienky, videnia, otázky) v jedinom súbore `index.html`. Je to *quine*: keď stlačíte „Reincarnate“, aplikácia zapíše novú kópiu samej seba (`akasha.html`) so všetkými aktuálnymi záznamami vloženými do súboru. Nový súbor je aplikácia plus vaše údaje.

## Funkcie

- Záznamy s názvom, kategóriou (Myšlienka, Udalosť, Vedomosť, Spomienka, Videnie, Otázka), „rezonanciou“, značkami a obsahom s jednoduchým formátovaním (`**tučné**`, `*kurzíva*`, `` `kód` ``, zoznamy, nadpisy).
- Vyhľadávanie, filtrovanie podľa kategórií a značiek, zoradenie (Naposledy zmenené, Naposledy vytvorené, Rezonancia, Abecedne).
- Úprava, duplikovanie a mazanie záznamov; ponuka s „Archívom“ a „Štatistikami“ (záznamy, slová, jedinečné značky, pokryté dni, rozdelenie podľa kategórií).
- „Zobraziť vlastný kód“: zobrazí úplný zdrojový kód, ktorý aplikácia zapisuje pri znovuvtelení (kopírovanie alebo stiahnutie).
- „Skontrolovať integritu“: overuje vlastnosť pevného bodu (opätovný export s bajt po bajte rovnakým výstupom), jedinečnú prítomnosť bloku údajov a opätovné načítanie všetkých záznamov.
- „Exportovať JSON“, „Exportovať Markdown“ (jediný súbor `akasha-records.md` s nadpismi v abecednom poradí) a „Import (JSON / .html)“.
- Odkazy medzi záznamami: `[[Názov]]` v obsahu sa stane odkazom na záznam s týmto názvom (bez ohľadu na veľkosť písmen; odkazy bez cieľa sú stlmené) a detail záznamu zobrazí zoznam „Spomenuté v“ (spätné odkazy).
- Tlač: tlačidlo „Tlačiť“ v detaile záznamu; čiernobiely štýl tlače (bez ponúk a pozadia).
- Hviezdne pozadie, ktoré možno zapnúť/vypnúť (v tmavej téme); svetlá téma sleduje systémové nastavenie.
- Automatická záloha uložená v prehliadači s pruhom „Obnoviť / Ignorovať“ pre zmeny novšie ako súbor; upozornenie pri zatváraní, ak existujú neuložené zmeny.
- Rozhranie v 58 jazykoch (vrátane rumunčiny) s podporou písma sprava doľava (ar, he, fa, ur).

## Nové funkcie (v1.1.0)

- **Čítanie nahlas** (syntéza reči prehliadača, `speechSynthesis`, cez `FFF.tts`): tlačidlo v pätičke detailu záznamu prečíta názov, potom text; druhé kliknutie zastaví čítanie; zatvorenie panela zastaví hlas. Jazyk hlasu sleduje jazyk rozhrania. Ak prehliadač nemá hlas pre daný jazyk (alebo nemá syntézu reči), zobrazí sa správa a nič sa neprečíta. Kvalita a dostupnosť hlasov závisia od systému.
- **QR kód pre záznam**: z detailu sa vygeneruje QR (predpona `akasha1:` + JSON s názvom, kategóriou, rezonanciou, značkami a textom) s najviac 1000 bajtmi. Dlhší text sa **skráti s upozornením** („X zo 6300 znakov“); nesimuluje sa kapacita, ktorú kód nemá. Z ponuky „Načítať QR z obrázka“ pridá **nový záznam** (neprepíše existujúci); obsah sa overí (kategória, rezonancia, dĺžky) a poškodený JSON alebo cudzí QR sa odmietne.
- **Prístupnosť**: panel s „Väčší text“ (zväčšenie 1,2) a „Vysoký kontrast“ (aj vo svetlej téme); predvoľby sa uchovávajú lokálne a nevkladajú sa do znovuvtelených kópií.
- **Súprava (Kit)**: dialóg „Transparentnosť“ a záloha `.fff.json` (moduly `core`, `label`, `bundle`, `qr`, `tts`). Keďže aplikácia je quine, dialóg upozorňuje, že údaje v znovuvtelenom súbore nejdú do `localStorage` a preto nie sú v zálohe `.fff.json`; zdrojom pravdy zostáva „Reincarnate“.
- **Jazyky a preklady**: Nové texty sú napísané po rumunsky a anglicky, s maďarským a nemeckým variantom; ostatné jazyky používajú pre nové funkcie angličtinu. Preklady (hu, de) sú automatické a **neoverené rodenými hovorcami**; súprava má texty v 8 jazykoch, tiež neoverené rodenými hovorcami.

## Používateľská príručka

1. Otvorte `index.html` v prehliadači.
2. Stlačte „Inscribe“ (alebo kláves `N`), vyplňte názov, kategóriu, rezonanciu, značky a obsah, potom „Uložiť“.
3. Vyhľadávajte v poli vyhľadávania (kláves `/`) alebo filtrujte z panela „Kategórie“ / „Značky“; poradie zmeníte v „Zoradiť“.
4. Otvorte záznam, aby ste ho upravili, duplikovali alebo zmazali.
5. **Ak chcete zachovať svoje údaje:** stlačte „Reincarnate“ (`Ctrl+S` / `Cmd+S`). Prehliadač stiahne `akasha.html`; nabudúce otvorte tento súbor, pretože obsahuje všetky záznamy.
6. Na zálohy: ponuka „Exportovať JSON“; na načítanie údajov: „Import (JSON / .html)“.
7. Jazyk zvolíte voličom jazyka v rozhraní (štítok „Jazyk“).
8. Ďalšie skratky: `Esc` zatvorí dialóg alebo ponuku; jednoklávesové skratky (`N`, `/`) sú vypnuté, kým píšete do poľa.

## Súkromie a sieť

- Súprava „bez hraníc“ (`fff-kit`, moduly `core, label, bundle, qr, tts`) je vložená do `index.html`: nevykonáva žiadne sieťové požiadavky. Dialóg „Transparentnosť“ (kliknutie na verziu) zobrazuje deklarovanú sieť (0 externých požiadaviek), kľúče `localStorage`, SHA-256 súboru a ponúka zálohu `.fff.json` (voliteľne šifrovanú heslom, AES-GCM). QR kódy sa generujú a čítajú lokálne; čítanie prebieha len z obrázka vybraného používateľom, bez kamery.
- Čítanie nahlas využíva rečový nástroj systému; niektoré systémy ho môžu posielať sieťovej službe výrobcu — aplikácia to nekontroluje.

- Aplikácia neobsahuje žiadne sieťové volania (nemá `fetch`, CDN ani externé zdroje) a nekontaktuje žiadneho cudzieho hostiteľa.
- Údaje sa uchovávajú v bloku údajov vnútri súboru HTML (zdroj pravdy). Okrem toho `localStorage` drží automatickú zálohu (kľúč `akasha:autosave:v1`), ktorá sa po znovuvtelení vymaže.
- Žiadna analytika; samotná aplikácia zobrazuje „Telemetria: 0“ a „Závislosti: 0“.

## Lokálne / offline použitie

Stiahnite `index.html` a otvorte ho priamo zo súborového systému (`file://`), bez servera. Internet nie je potrebný.

## Licencia

Licencia MIT pre kód a štruktúru aplikácie — pozri súbor `LICENSE`. Všetky knižnice tretích strán zahrnuté v súbore si zachovávajú vlastné licencie.

## Audit

Audit: 2026-10-10 — overené pomocou Playwright a axe-core; overené v kóde: žiadny `fetch`/CDN. Import nedôveryhodných záznamov (JSON s `</script>`, `<img onerror>`) bol otestovaný: text je escapovaný a blok údajov sa serializuje s `<` → `<`. Opravené: na úzkej obrazovke chýbali bočné okraje (20 px). Poznámka: názov „Akasha/akášový záznam“ je len tematický — aplikácia je nástroj na poznámky, bez akýchkoľvek ezoterických tvrdení.

## História / Zoznam zmien

### 1.1.6 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; dotykové plochy/text opravené

### 1.1.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu

### 1.1.4 — 2026-10-22

skutočný service worker a manifest (štartuje offline pri sprístupnení cez https; uložený súbor stále funguje z `file://`); trvalý indikátor „neuložené zmeny“ s tlačidlom „Reincarnate“ (predtým len upozornenie pri zatváraní karty); zmazanie záznamu žiada o potvrdenie v zabudovanom dialógu namiesto blokujúceho `confirm()`; štítok verzie „Transparentnosť“ je teraz riadna dotyková plocha. vylepšenia pre mobil a prístupnosť: text aspoň 12 px a dotykové plochy aspoň 24 px.

### 1.1.3 — 2026-10-22
- Názov stránky (document.title) teraz sleduje jazyk rozhrania (Akasha · slogan) namiesto toho, aby zostal rumunský.

- 1.1.1 — 2026-10-18: import registrov už nemení predvoľbu „hviezdy“ (`meta.stars` zo súboru sa ignoruje); zodpovedajúci test.
- 1.1.0 — 2026-10-14: čítanie nahlas, QR kód pre záznam (generovanie + čítanie z obrázka), panel prístupnosti (väčší text, vysoký kontrast; opravený kontrast svetlej témy), súprava „bez hraníc“ (Transparentnosť + záloha `.fff.json`). Testy: `tests/fff-r8.test.mjs`.

- 1.0.4 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (pätička, s preloženým štítkom).
- v1.0.3: automatická **svetlá téma** (`prefers-color-scheme: light`; tmavá zostáva predvolená; žiadny ručný prepínač, teda žiadne nové texty na preklad); hviezdne pozadie je vo svetlej téme skryté. Farby kategórií v texte sú teraz premenné CSS (`--cat`), vo svetlej téme stmavené kvôli kontrastu. Opravené: pole zdrojového kódu („Zobraziť vlastný kód“) sa nedalo posúvať z klávesnice (teraz má `tabindex="0"` a názov). Hash CSP bol prepočítaný; „Skontrolovať integritu“ uspeje v oboch témach; axe-core = 0 porušení pri 1280 a 360 px v oboch témach, vrátane dialógov.
- v1.0.2: náhľad v zozname už neodstraňuje spojovníky zo slov (napr. „re-export“), iba značky na začiatku riadka; pridané „Exportovať Markdown“, odkazy `[[Názov]]` so „Spomenuté v“, tlačidlo „Tlačiť“ a štýl tlače (nové texty v 7 jazykoch; ostatné používajú angličtinu). CSP: hash prepočítaný.
- Prístupnosť: nadpis „Akasha“ je h1, bočné panely sú h2, záznamy už nepoužívajú `role="button"` na `<article>` (teraz `<div>`), hviezdne canvas je skryté pred čítačmi obrazovky; axe-core = 0 porušení pri 1280 a 360 px.
- Pridaná politika CSP (`<meta>`: skripty len podľa hashu, `connect-src 'none'`); kontrola „Integrita quine“ (pevný bod) naďalej uspeje.
- Náhľad záznamu obsahujúceho text `<script …` sa zobrazí ako obyčajný text (escapovaný), nie interpretovaný; jeho skrátenie je len kozmetické.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Zhrnutie v angličtine

Akasha je jednosúborový offline „akášový záznam“: quine, ktorý pri „Reincarnate“ (Ctrl/Cmd+S) zapíše novú kópiu samého seba so všetkými vloženými záznamami. Má vyhľadávanie, značky, kategórie, import/export JSON, kontrolu integrity a rozhranie v 58 jazykoch. Nevykonáva žiadne sieťové požiadavky; záloha automatického ukladania sa uchováva v localStorage.
