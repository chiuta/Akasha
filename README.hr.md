# Akasha

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.2.3 · **Zadnje ažuriranje:** 22. studenoga 2026.

**Status:** stabilna · **Izvan mreže:** potpuno

> **Zaštita podataka:** izmjene se kao sigurnosna kopija automatski spremaju i u `localStorage` (ključ `akasha:autosave:v1`), a pri sljedećem posjetu prikazuje se traka za vraćanje. Ako postoje promjene koje još nisu zapisane u datoteku, indikator „nespremljene promjene“ ostaje vidljiv, a preglednik traži potvrdu pri zatvaranju kartice. Sigurnosna kopija u pregledniku ne zamjenjuje datoteku: pritisnite „Reincarnate“ (Ctrl/Cmd+S) i sačuvajte `akasha.html`, a povremeno izvezite i JSON. Brisanje podataka web-mjesta briše sigurnosnu kopiju u pregledniku.

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Akaša-zapis izvan mreže: jednodatotečni HTML quine koji sam sebe ponovno utjelovljuje sa svim ugrađenim zapisima.

**Uživo:** https://chiuta.github.io/Akasha/

![Snimka zaslona](screenshot.en.png)

## Što je to

Akasha je osobni registar zapisa (misli, događaji, znanje, sjećanja, vizije, pitanja) u jednoj datoteci `index.html`. To je *quine*: kad pritisnete „Reincarnate“, aplikacija zapisuje novu kopiju sebe (`akasha.html`) sa svim trenutačnim zapisima ugrađenima u datoteku. Nova datoteka je aplikacija plus vaši podaci.

## Značajke

- Zapisi s naslovom, kategorijom (Misao, Događaj, Znanje, Sjećanje, Vizija, Pitanje), „rezonancijom“, oznakama i sadržajem s jednostavnim oblikovanjem (`**podebljano**`, `*kurziv*`, `` `kod` ``, popisi, naslovi).
- Pretraživanje, filtriranje po kategorijama i oznakama, sortiranje (Nedavno izmijenjeni, Nedavno stvoreni, Rezonancija, Abecedno).
- Uređivanje, dupliciranje i brisanje zapisa; izbornik s „Arhivom“ i „Statistikom“ (zapisi, riječi, jedinstvene oznake, obuhvaćeni dani, raspodjela po kategorijama).
- „Prikaži vlastiti kod“: prikazuje potpuni izvorni kod koji aplikacija zapisuje pri ponovnom utjelovljenju (kopiranje ili preuzimanje).
- „Provjeri cjelovitost“: provjerava svojstvo nepomične točke (ponovni izvoz s bajt po bajt istim izlazom), jedinstvenu prisutnost bloka podataka i ponovno učitavanje svih zapisa.
- „Izvezi JSON“, „Izvezi Markdown“ (jedna datoteka `akasha-records.md`, s naslovima abecednim redom) i „Uvoz (JSON / .html)“.
- Veze među zapisima: `[[Naslov]]` u sadržaju postaje veza na zapis s tim naslovom (bez razlikovanja velikih i malih slova; veze bez cilja su prigušene), a detaljni prikaz prikazuje popis „Spominje se u“ (povratne veze).
- Ispis: gumb „Ispiši“ u detaljnom prikazu zapisa; crno-bijeli stil ispisa (bez izbornika i pozadine).
- Zvjezdana pozadina koja se može uključiti/isključiti (u tamnoj temi); svijetla tema prati postavke sustava.
- Automatska sigurnosna kopija spremljena u pregledniku, s trakom „Vrati / Zanemari“ za promjene novije od datoteke; upozorenje pri zatvaranju ako postoje nespremljene promjene.
- Sučelje na 58 jezika (uključujući rumunjski), s podrškom za pisanje zdesna nalijevo (ar, he, fa, ur).

## Nove značajke (v1.1.0)

- **Čitanje naglas** (sinteza govora preglednika, `speechSynthesis`, preko `FFF.tts`): gumb u podnožju detaljnog prikaza zapisa izgovara naslov, zatim tekst; drugi klik zaustavlja; zatvaranje ploče zaustavlja glas. Jezik glasa prati jezik sučelja. Ako preglednik nema glas za taj jezik (ili nema sintezu govora), pojavljuje se poruka i ništa se ne izgovara. Kvaliteta i dostupnost glasova ovise o sustavu.
- **QR kod za zapis**: iz detaljnog prikaza generira se QR (prefiks `akasha1:` + JSON s naslovom, kategorijom, rezonancijom, oznakama i tekstom) od najviše 1000 bajtova. Dulji tekst se **skraćuje, uz upozorenje** („X od 6300 znakova“); ne simulira se kapacitet koji kod nema. Iz izbornika „Pročitaj QR sa slike“ dodaje **novi zapis** (ne prepisuje postojeći); sadržaj se provjerava (kategorija, rezonancija, duljine), a oštećeni JSON ili tuđi QR se odbacuju.
- **Pristupačnost**: ploča s „Veći tekst“ (zumiranje 1,2) i „Visoki kontrast“ (uključujući i u svijetloj temi); postavke se čuvaju lokalno i ne ugrađuju se u ponovno utjelovljene kopije.
- **Komplet (Kit)**: dijalog „Transparentnost“ i sigurnosna kopija `.fff.json` (moduli `core`, `label`, `bundle`, `qr`, `tts`). Budući da je aplikacija quine, dijalog upozorava da podaci u ponovno utjelovljenoj datoteci ne idu u `localStorage` i stoga nisu u sigurnosnoj kopiji `.fff.json`; izvor istine ostaje „Reincarnate“.
- **Jezici i prijevodi**: Novi tekstovi napisani su na rumunjskom i engleskom, s mađarskom i njemačkom inačicom; ostali jezici koriste engleski za nove značajke. Prijevodi (hu, de) su automatski i **nisu provjereni od izvornih govornika**; komplet ima tekstove na 8 jezika, također neprovjerene od izvornih govornika.

## Korisnički vodič

1. Otvorite `index.html` u pregledniku.
2. Pritisnite „Inscribe“ (ili tipku `N`), ispunite naslov, kategoriju, rezonanciju, oznake i sadržaj, zatim „Spremi“.
3. Pretražujte poljem za pretraživanje (tipka `/`) ili filtrirajte iz ploče „Kategorije“ / „Oznake“; redoslijed mijenjajte iz „Sortiraj“.
4. Otvorite zapis da biste ga uredili, duplicirali ili obrisali.
5. **Da biste sačuvali svoje podatke:** pritisnite „Reincarnate“ (`Ctrl+S` / `Cmd+S`). Preglednik preuzima `akasha.html`; sljedeći put otvorite tu datoteku jer sadrži sve zapise.
6. Za sigurnosne kopije: izbornik „Izvezi JSON“; za učitavanje podataka: „Uvoz (JSON / .html)“.
7. Za jezik koristite birač jezika u sučelju (oznaka „Jezik“).
8. Ostali prečaci: `Esc` zatvara dijalog ili izbornik; prečaci s jednom tipkom (`N`, `/`) isključeni su dok tipkate u polju.

## Privatnost i mreža

- Komplet „bez granica“ (`fff-kit`, moduli `core, label, bundle, qr, tts`) zalijepljen je u `index.html`: ne šalje nikakve mrežne zahtjeve. Dijalog „Transparentnost“ (klik na verziju) prikazuje deklariranu mrežu (0 vanjskih zahtjeva), ključeve `localStorage`, SHA-256 datoteke i nudi sigurnosnu kopiju `.fff.json` (po želji šifriranu lozinkom, AES-GCM). QR kodovi se generiraju i čitaju lokalno; čitanje se obavlja samo sa slike koju odabere korisnik, bez kamere.
- Čitanje naglas koristi govorni mehanizam sustava; neki sustavi mogu ga slati mrežnoj usluzi proizvođača — aplikacija to ne kontrolira.

- Aplikacija ne sadrži mrežne pozive (nema `fetch`, CDN-ova ni vanjskih resursa) i ne kontaktira nijednog stranog poslužitelja.
- Podaci se čuvaju u bloku podataka unutar HTML datoteke (izvor istine). Uz to, `localStorage` drži automatsku sigurnosnu kopiju (ključ `akasha:autosave:v1`), koja se briše nakon ponovnog utjelovljenja.
- Nema analitike; sama aplikacija prikazuje „Telemetrija: 0“ i „Ovisnosti: 0“.

## Lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga izravno iz datotečnog sustava (`file://`), bez poslužitelja. Internet nije potreban.

## Licencija

MIT licencija za kod i strukturu aplikacije — vidi datoteku `LICENSE`. Sve knjižnice trećih strana uključene u datoteku zadržavaju vlastite licencije.

## Audit

Audit: 2026-10-10 — provjereno pomoću Playwrighta i axe-corea; provjereno u kodu: nema `fetch`/CDN-a. Testiran je uvoz nepouzdanih zapisa (JSON s `</script>`, `<img onerror>`): tekst se escapea, a blok podataka serijalizira se s `<` → `<`. Ispravljeno: na uskom zaslonu nedostajale su bočne margine (20 px). Napomena: naziv „Akasha/akaša-zapis“ samo je tematski — aplikacija je alat za bilješke, bez ikakvih ezoterijskih tvrdnji.

## Povijest / Popis promjena

### 1.1.6 — 2026-10-22
- fff-kit 1.1.4: površine za dodir i minimalna veličina teksta; površine za dodir/tekst ispravljeni

### 1.1.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracija, zaštita od clickjackinga

### 1.1.4 — 2026-10-22

pravi service worker i manifest (pokreće se izvan mreže kad se poslužuje preko https-a; spremljena datoteka i dalje radi s `file://`); trajni indikator „nespremljene promjene“ s gumbom „Reincarnate“ (prije samo upozorenje pri zatvaranju kartice); brisanje zapisa traži potvrdu u ugrađenom dijalogu umjesto blokirajućeg `confirm()`; oznaka verzije „Transparentnost“ sada je prava površina za dodir. doradu za mobilne uređaje i pristupačnost: tekst najmanje 12 px i površine za dodir najmanje 24 px.

### 1.1.3 — 2026-10-22
- Naslov stranice (document.title) sada prati jezik sučelja (Akasha · slogan) umjesto da ostaje rumunjski.

- 1.1.1 — 2026-10-18: uvoz registara više ne mijenja postavku „zvijezde“ (`meta.stars` iz datoteke se ignorira); odgovarajući test.
- 1.1.0 — 2026-10-14: čitanje naglas, QR kod za zapis (generiranje + čitanje sa slike), ploča pristupačnosti (veći tekst, visoki kontrast; ispravljen kontrast svijetle teme), komplet „bez granica“ (Transparentnost + sigurnosna kopija `.fff.json`). Testovi: `tests/fff-r8.test.mjs`.

- 1.0.4 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji (podnožje, s prevedenom oznakom).
- v1.0.3: automatska **svijetla tema** (`prefers-color-scheme: light`; tamna ostaje zadana; nema ručnog prekidača, dakle nema novih tekstova za prijevod); zvjezdana pozadina skrivena je u svijetloj temi. Boje kategorija u tekstu sada su CSS varijable (`--cat`), potamnjene u svijetloj temi radi kontrasta. Ispravljeno: okvir izvornog koda („Prikaži vlastiti kod“) nije se mogao pomicati tipkovnicom (sada ima `tabindex="0"` i naziv). CSP hash je ponovno izračunat; „Provjeri cjelovitost“ uspijeva u obje teme; axe-core = 0 prekršaja pri 1280 i 360 px u obje teme, uključujući dijaloge.
- v1.0.2: pregled u popisu više ne briše spojnice iz riječi (npr. „re-export“), samo oznake na početku retka; dodani su „Izvezi Markdown“, veze `[[Naslov]]` sa „Spominje se u“, gumb „Ispiši“ i stil ispisa (novi tekstovi na 7 jezika; ostali koriste engleski). CSP: hash ponovno izračunat.
- Pristupačnost: naslov „Akasha“ je h1, bočne ploče su h2, zapisi više ne koriste `role="button"` na `<article>` (sada `<div>`), zvjezdani canvas skriven je od čitača zaslona; axe-core = 0 prekršaja pri 1280 i 360 px.
- Dodana je CSP politika (`<meta>`: skripte samo po hashu, `connect-src 'none'`); provjera „Cjelovitost quinea“ (nepomična točka) i dalje uspijeva.
- Pregled zapisa koji sadrži tekst `<script …` prikazuje se kao običan tekst (escapeano), a ne interpretira se; njegovo skraćivanje samo je kozmetičko.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Sažetak na engleskom

Akasha je jednodatotečni „akaša-zapis“ izvan mreže: quine koji pri „Reincarnate“ (Ctrl/Cmd+S) zapisuje svježu kopiju sebe sa svim ugrađenim zapisima. Ima pretraživanje, oznake, kategorije, uvoz/izvoz JSON-a, provjeru cjelovitosti i sučelje na 58 jezika. Ne šalje mrežne zahtjeve; sigurnosna kopija automatskog spremanja čuva se u localStorageu.
