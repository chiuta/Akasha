# Akasha

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.2.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** tute

> **Protekto de datumoj:** ŝanĝoj estas aŭtomate konservataj ankaŭ en `localStorage` (ŝlosilo `akasha:autosave:v1`) kiel rezerva kopio, kun restaŭra rubando ĉe la sekva vizito. Se ekzistas ŝanĝoj ankoraŭ ne skribitaj en dosieron, indikilo „nekonservitaj ŝanĝoj“ restas videbla kaj la retumilo petas konfirmon ĉe la fermo de la langeto. La rezerva kopio en la retumilo ne anstataŭas la dosieron: premu „Reenkarniĝi“ (Ctrl/Cmd+S) kaj konservu `akasha.html`, kaj de tempo al tempo eksportu JSON. Forigo de la retejaj datumoj forigas la rezervan kopion en la retumilo.

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Senreta akaŝa registro: unudosiera HTML-kvino (quine), kiu reenkarniĝas mem kun ĉiuj enigitaj notoj.

**Vive:** https://chiuta.github.io/Akasha/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Akasha estas persona registro de notoj (pensoj, eventoj, scioj, memoroj, vizioj, demandoj) en unu dosiero `index.html`. Ĝi estas *kvino* (quine): kiam vi premas „Reenkarniĝi“, la aplikaĵo skribas novan kopion de si mem (`akasha.html`) kun ĉiuj aktualaj notoj enigitaj en la dosieron. La nova dosiero estas la aplikaĵo plus viaj datumoj.

## Funkcioj

- Notoj kun titolo, kategorio (Penso, Evento, Scio, Memoro, Vizio, Demando), „resonanco“, etikedoj kaj enhavo kun simpla formatado (`**bold**`, `*italic*`, `` `code` ``, listoj, titoloj).
- Serĉo, filtrado laŭ kategorioj kaj etikedoj, ordigo (Laste modifitaj, Laste kreitaj, Resonanco, Alfabete).
- Redaktado, duobligo kaj forigo de notoj; menuo kun „Arkivo“ kaj „Statistikoj“ (notoj, vortoj, unikaj etikedoj, kovritaj tagoj, disrompo laŭ kategorioj).
- „Vidi propran kodon“: montras la kompletan fontkodon, kiun la aplikaĵo skribas dum reenkarniĝo (kopii aŭ elŝuti).
- „Kontroli integrecon“: kontrolas la fikspunktan econ (re-eksporto kun bajte identa eligo), la unikan ĉeeston de la datumbloko kaj la reŝargon de ĉiuj notoj.
- „Eksporti JSON“, „Eksporti Markdown“ (unu dosiero `akasha-records.md`, kun titoloj en alfabeta ordo) kaj „Importi (JSON / .html)“.
- Ligoj inter notoj: `[[Titolo]]` en la enhavo fariĝas ligo al la noto kun tiu titolo (sen distingo de majuskloj; ligoj sen celo estas malbrilaj), kaj la detala vido montras liston „Menciita en“ (retroligoj).
- Presado: la butono „Presi“ en la detala vido de noto; nigrablanka presstilo (sen menuoj kaj fono).
- Stela fono ŝalteblas/malŝalteblas (en la malhela etoso); la hela etoso sekvas la sisteman preferon.
- Aŭtomata rezerva kopio konservita en la retumilo, kun rubando „Restaŭri / Ignori“ por ŝanĝoj pli novaj ol la dosiero; averto ĉe fermo se ekzistas nekonservitaj ŝanĝoj.
- Interfaco en 58 lingvoj (inkluzive de la rumana), kun subteno de skribo de dekstre maldekstren (ar, he, fa, ur).

## Novaj funkcioj (v1.1.0)

- **Laŭtlegado** (parolsintezo de la retumilo, `speechSynthesis`, per `FFF.tts`): la butono en la piedo de la detala vido de noto parolas la titolon, poste la tekston; dua klako haltigas; fermo de la panelo haltigas la voĉon. La voĉa lingvo sekvas la lingvon de la interfaco. Se la retumilo ne havas voĉon por tiu lingvo (aŭ ne havas parolsintezon), aperas mesaĝo kaj nenio estas parolata. La kvalito kaj disponebleco de voĉoj dependas de la sistemo.
- **QR-kodo por noto**: el la detala vido estas generata QR (prefikso `akasha1:` + JSON kun la titolo, kategorio, resonanco, etikedoj kaj teksto) de maksimume 1000 bajtoj. Pli longa teksto estas **detranĉita, kun averto** („X el 6300 signoj“); neniu kapacito, kiun la kodo ne havas, estas imitata. El la menuo, „Legi QR el bildo“ aldonas **novan noton** (ĝi ne anstataŭas ekzistantan); la enhavo estas validigita (kategorio, resonanco, longoj), kaj difektita JSON aŭ fremda QR estas rifuzata.
- **Alirebleco**: panelo kun „Pli granda teksto“ (zomo 1,2) kaj „Alta kontrasto“ (ankaŭ en la hela etoso); la preferoj estas konservataj loke kaj ne estas enigitaj en la reenkarnigitaj kopioj.
- **Kit**: dialogo „Travidebleco“ kaj rezerva kopio `.fff.json` (moduloj `core`, `label`, `bundle`, `qr`, `tts`). Ĉar la aplikaĵo estas kvino, la dialogo avertas, ke la datumoj en la reenkarnigita dosiero ne iras en `localStorage` kaj do ne troviĝas en la rezerva kopio `.fff.json`; la fonto de vero restas „Reenkarniĝi“.
- **Lingvoj kaj tradukoj**: La novaj tekstoj estas skribitaj en la rumana kaj angla, kun hungaraj kaj germanaj variantoj; la aliaj lingvoj uzas la anglan por la novaj funkcioj. La tradukoj (hu, de) estas aŭtomataj kaj **ne kontrolitaj de denaskaj parolantoj**; la kit havas tekstojn en 8 lingvoj, same ne kontrolitajn de denaskaj parolantoj.

## Uzogvido

1. Malfermu `index.html` en retumilo.
2. Premu „Enskribi“ (aŭ la klavon `N`), plenigu la titolon, kategorion, resonancon, etikedojn kaj enhavon, poste „Konservi“.
3. Serĉu per la serĉkampo (la klavo `/`) aŭ filtru per la panelo „Kategorioj“ / „Etikedoj“; ŝanĝu la ordon per „Ordigi“.
4. Malfermu noton por redakti, duobligi aŭ forigi ĝin.
5. **Por konservi viajn datumojn:** premu „Reenkarniĝi“ (`Ctrl+S` / `Cmd+S`). La retumilo elŝutas `akasha.html`; malfermu tiun dosieron la venontan fojon, ĉar ĝi enhavas ĉiujn notojn.
6. Por rezervaj kopioj: la menuo „Eksporti JSON“; por ŝargi datumojn: „Importi (JSON / .html)“.
7. Por la lingvo, uzu la lingvoelektilon en la interfaco (la etikedo „Lingvo“).
8. Aliaj ŝparvojoj: `Esc` fermas la dialogon aŭ menuon; unuklavaj ŝparvojoj (`N`, `/`) estas malŝaltitaj dum vi tajpas en kampo.

## Privateco kaj reto

- La „senlima“ ilaro (`fff-kit`, moduloj `core, label, bundle, qr, tts`) estas algluita en `index.html`: ĝi faras neniujn retajn petojn. La dialogo „Travidebleco“ (klako sur la versio) montras la deklaritan reton (0 eksteraj petoj), la ŝlosilojn de `localStorage`, la SHA-256 de la dosiero kaj proponas rezervan kopion `.fff.json` (laŭvole ĉifritan per pasvorto, AES-GCM). QR-kodoj estas generataj kaj legataj loke; legado okazas nur el bildo elektita de la uzanto, sen fotilo.
- La laŭtlegado uzas la parolmotoron de la sistemo; iuj sistemoj povas sendi ĝin al reta servo de la provizanto — la aplikaĵo ne regas tion.

- La aplikaĵo enhavas neniujn retajn alvokojn (ĝi ne havas `fetch`, CDN-ojn aŭ eksterajn rimedojn) kaj kontaktas neniun triaparte gastiganton.
- La datumoj estas konservataj en la datumbloko ene de la HTML-dosiero (la fonto de vero). Aldone, `localStorage` tenas aŭtomatan rezervan kopion (ŝlosilo `akasha:autosave:v1`), forigitan post reenkarniĝo.
- Ne ekzistas analizado; la aplikaĵo mem montras „Telemetrio: 0“ kaj „Dependecoj: 0“.

## Loka / senreta uzo

Elŝutu `index.html` kaj malfermu ĝin rekte el la dosiersistemo (`file://`), sen servilo. Neniu interreto necesas.

## Licenco

Licenco MIT por la kodo kaj strukturo de la aplikaĵo — vidu la dosieron `LICENSE`. Ĉiuj triaj bibliotekoj inkluzivitaj en la dosiero konservas siajn proprajn licencojn.

## Revizio

Revizio: 2026-10-10 — kontrolita per Playwright kaj axe-core; kontrolita en la kodo: neniu `fetch`/CDN. La importo de nefidindaj notoj (JSON kun `</script>`, `<img onerror>`) estis testita: la teksto estas eskapita, kaj la datumbloko estas seriigita per `<` → `<`. Riparite: la flankaj marĝenoj (20 px) mankis sur mallarĝa ekrano. Noto: la nomo „Akasha/akaŝa registro“ estas nur tema — la aplikaĵo estas noto-ilo, sen ezoteraj asertoj.

## Historio / Ŝanĝoprotokolo

### 1.1.6 — 2026-10-22
- fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grandeco; riparitaj tuŝcelaj areoj/teksto

### 1.1.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking

### 1.1.4 — 2026-10-22

vera service worker kaj manifesto (startas senrete kiam servata per https; la konservita dosiero ankoraŭ funkcias el `file://`); konstanta indikilo „nekonservitaj ŝanĝoj“ kun butono „Reenkarniĝi“ (antaŭe nur averto ĉe fermo de la langeto); forigo de noto petas konfirmon en enlinia dialogo anstataŭ la blokanta `confirm()`; la versia etikedo de „Travidebleco“ estas ĝusta tuŝcela areo. poluro por poŝtelefonoj kaj alirebleco: teksto almenaŭ 12 px kaj tuŝcelaj areoj almenaŭ 24 px.

### 1.1.3 — 2026-10-22
- La paĝa titolo (document.title) nun sekvas la lingvon de la interfaco (Akasha · slogano) anstataŭ resti rumana.

- 1.1.1 — 2026-10-18: importo de registroj ne plu ŝanĝas la preferon pri „steloj“ (`meta.stars` el la dosiero estas ignorata); responda testo.
- 1.1.0 — 2026-10-14: laŭtlegado, QR-kodo por noto (generado + legado el bildo), alirebleca panelo (pli granda teksto, alta kontrasto; riparita kontrasto de la hela etoso), „senlima“ ilaro (Travidebleco + rezerva kopio `.fff.json`). Testoj: `tests/fff-r8.test.mjs`.

- 1.0.4 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (piedo, kun tradukita etikedo).
- v1.0.3: aŭtomata **hela etoso** (`prefers-color-scheme: light`; malhela restas la defaŭlto; neniu mana ŝaltilo, do neniuj novaj tekstoj por traduko); la stela fono estas kaŝita en la hela etoso. La koloroj de kategorioj en la teksto nun estas CSS-variabloj (`--cat`), malheligitaj en la hela etoso pro kontrasto. Riparite: la skatolo de fontkodo („Vidi propran kodon“) ne povis esti rulumata per klavaro (ĝi nun havas `tabindex="0"` kaj nomon). La haketo de CSP rekalkulita; „Kontroli integrecon“ sukcesas en ambaŭ etosoj; axe-core = 0 malrespektoj ĉe 1280 kaj 360 px en ambaŭ etosoj, inkluzive en dialogoj.
- v1.0.2: la antaŭvido en la listo ne plu forprenas streketojn el vortoj (ekz. „re-export“), nur la signojn ĉe la komenco de la linio; aldonitaj „Eksporti Markdown“, ligoj `[[Titolo]]` kun „Menciita en“, la butono „Presi“ kaj presstilo (novaj tekstoj en 7 lingvoj; la aliaj uzas la anglan). CSP: haketo rekalkulita.
- Alirebleco: la titolo „Akasha“ estas h1, la flankaj paneloj estas h2, notoj ne plu uzas `role="button"` sur `<article>` (nun `<div>`), la stela kanvaso estas kaŝita for de ekranlegiloj; axe-core = 0 malrespektoj ĉe 1280 kaj 360 px.
- Aldonita CSP-politiko (`<meta>`: skriptoj nur per haketo, `connect-src 'none'`); la kontrolo „Integreco de la kvino“ (fikspunkto) restas sukcesa.
- La antaŭvido de noto enhavanta tekston `<script …` estas montrata kiel simpla teksto (eskapita), ne interpretata; ĝia detranĉo estas nur kosmetika.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță. Kontakto: alexio@trom.tf

## Angla resumo

Akasha estas unudosiera senreta „akaŝa registro“: kvino, kiu je „Reenkarniĝi“ (Ctrl/Cmd+S) skribas freŝan kopion de si mem kun ĉiuj notoj enigitaj. Ĝi havas serĉon, etikedojn, kategoriojn, importon/eksporton de JSON, kontrolon de integreco kaj interfacon en 58 lingvoj. Ĝi faras neniujn retajn petojn; aŭtomata rezerva kopio estas konservata en localStorage.
