# Akasha

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.2.3 · **Ultimo drom neves kerdo:** 2026-11-22

**Statuso:** stabilo · **Offline:** sasto

> **Arakhipen le datengo:** e butyarimata si ive autosalvime ando `localStorage` (cheia `akasha:autosave:v1`) sar rezerva, thaj ando aver avipen ikljol o banero vash o boldipen palpale. Te si schimbimata so nai ko hordo ande fisia, ačhol dikhlo o semno "schimbimata nasalvime", thaj o browseri puchel te kamen te phanden e kartica. E rezerva andar o browseri na ladzol e fisia: dap pe "Reinkarnosar" (Ctrl/Cmd+S) thaj ar ačhav e `akasha.html`, thaj ek data-duj eksportin JSON. Te šute o datuma le sajtosko, našol e rezerva andar o browseri.

Čhiba le interfaceskere: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Akashikones registro offline: ekh quine ando ekh fisia HTML so reinkarnosarel pes korkori, le sa le zapisencar andre.

**Direkt:** https://chiuta.github.io/Akasha/

![Screenshot](screenshot.en.png)

## So si

Akasha si ekh personalo registro le zapisengero (gindura, intamplarimata, džanipe, yadura, dikhimata, puchipe) ando ekh fisia `index.html`. Si *quine*: kana ma dan pe "Reinkarnosar", e aplikacia ramol ekh nevi kopia pesti (`akasha.html`) le sa le zapisencar so si akana ande fisia. E nevi fisia si e aplikacia thaj tumare datuma.

## Funkcie

- Zapisa le titlosa, kategoria (Gindo, Intamplarimos, Džanipe, Yado, Dikhipe, Puchipe), "rezonanca", etichete thaj kontinut le simplo formatinosa (`**gruvno**`, `*kursivo*`, `` `kodo` ``, liste, titluri).
- Rodipe, filtrisaripe pal kategoria thaj etichete, rendeduipe (Nevo barjardo, Nevo kerdo, Rezonanca, Alfabetico).
- Editisaripe, dublisaripe thaj čhinipe le zapisengo; ekh meniu le "Arhiva" thaj "Statistika" (zapisa, lava, unikale etichete, divesa so si len, ladipe pal kategoria).
- "Dikh o korkoro kodo": sikavel o sasto source so e aplikacia ramol kana reinkarnosarel pes (kopiisaripe vaj ladipe).
- "Dikh e integritate": dikhel e proprietate le punctosko fiksno (nevo eksporto le byte-pal-byte jekhe rezultatosa), le jekhe sajeli le blokosko le datengo thaj o nevo ladipe le sa le zapisengo.
- "Eksporto JSON", "Eksporto Markdown" (ekh fisia `akasha-records.md`, le titlurencar ando alfabetiko rendo) thaj "Importo (JSON / .html)".
- Linkuri maškar o zapisa: `[[Titlo]]` ando kontinut ovel link ko zapiso kodo titlosa (bi te dikhel o bare/cikne lavengo; le linkuri bi ciljo si tunde), thaj o detalio sikavel ekh lista "Phendo ande" (backlinkuri).
- Printisaripe: o buton "Printisar" ando detalio le zapisoskero; stilo vash o printisaripe kalo-parno (bi meniuri thaj bi fondo).
- Fondo le čerhenjenca so šaj te vazdes/te mudares (ando kalo tema); e parni tema džal pala e sistemoski preferinca.
- Automatiko rezerva ašardi ando browseri, le banerosa "Boldipe palpale / Ignorisar" vash o schimbimata maj nevo sar e fisia; avertizmos kana phandes o pejdž te si schimbimata nasalvime.
- Interfaceso ande 58 čhiba (e rumunikane ando lende), le sprijinosa vash o rodipe dži-ko-čherno-dži-ko-čačo (ar, he, fa, ur).

## Neve funkcie (v1.1.0)

- **Genav le zorales** (o browseroski sintezo le lavengi, `speechSynthesis`, prekal `FFF.tts`): o buton ando tele le detalio le zapisoskero phenel o titlo, pale o tekstos; o dujto klik ačhavel; te phandes o panelo, ačhol e glaso. E čhib le glasosko džal pala e čhib le interfaceske. Te nai o browseri glaso vash kodoja čhib (vaj bi sintezo le lavengi), ikljol ekh mesaj thaj ništo na phenel pes. E kvalitate thaj e disponibilitate le glasongi si pala e sistema.
- **QR kodo vash ekh zapiso**: andar o detalio kerel pes ekh QR (prefikso `akasha1:` + JSON le titlosa, kategoria, rezonanca, etichete thaj teksto) maksimum 1000 byte. O maj lungo teksto si **čhindo, le avertizmosa** ("X andar 6300 karaktere"); na kerel pes simulacia kapacitatesko so o kodo nai les. Andar o meniu, "Genav QR andar ekh imaginja" ačhavel **nevo zapiso** (na ramol opre pe ekh); o kontinut si validisardo (kategoria, rezonanca, lungimata), thaj o xoxano JSON vaj o aver QR si refuzisarde.
- **Accesibilitate**: ekh panelo le "Maj baro teksto" (zum 1,2) thaj "Kontrasto baro" (thaj ando parni tema); e preferinci ačhon lokal thaj na hordon pes ando reinkarnosarde kopii.
- **Kit**: dialogo "Transparenca" thaj rezerva `.fff.json` (modulura `core`, `label`, `bundle`, `qr`, `tts`). Sar e aplikacia si quine, o dialogo avertizirel kaj o datuma ando reinkarnosardi fisia na džan ando `localStorage` thaj anda kodoja nai ando rezerva `.fff.json`; o sursa le čačipnaske ačhol "Reinkarnosar".
- **Čhiba thaj prevodura**: o neve teksturi si ramome ando rumunikani thaj anglikani, le variantenca ungrika thaj nemcika; le avera čhiba keren xasnaripe le anglikane vash o neve funkcie. O prevodura (hu, de) si automatike thaj **na verifikuime katar e nativa vakeritorja**; o kit si les teksturi ande 8 čhiba, thaj len na verifikuime katar e nativa vakeritorja.

## Ghid le xasnaritoresko

1. Putar o `index.html` ando browseri.
2. Dap pe "Ramosar" (vaj e tasta `N`), pherav o titlo, kategoria, rezonanca, etichete thaj kontinut, pale "Salvuisar".
3. Rod le rodipeskere poleja (e tasta `/`) vaj filtrisar andar o panelo "Kategoria" / "Etichete"; ruz o rendo prekal "Rendeduipe".
4. Putar ekh zapiso te editisares, te dublisares vaj te čhines les.
5. **Te ikes o datuma:** dap pe "Reinkarnosar" (`Ctrl+S` / `Cmd+S`). O browseri ladel e `akasha.html`; putar kodoja fisia ko aver drom, ke si la sa le zapisa.
6. Vash o rezerve: o meniu "Eksporto JSON"; te lades datuma: "Importo (JSON / .html)".
7. Vash e čhib, xasnar o alegitori le čhibako ando interfaceso (o etiketa "Čhib").
8. Aver scurtaturi: `Esc` phandel o dialogo vaj o meniu; e scurtaturi le jekhe tastaske (`N`, `/`) si phandle kana ramos ando poleja.

## Privatnost thaj rjeta

- O kit "bi granici" (`fff-kit`, modulura `core, label, bundle, qr, tts`) si čhido ando `index.html`: na kerel ni jekh rjetako kamipe. O dialogo "Transparenca" (dap pe versia) sikavel e deklarimi rjeta (0 avrutne kamipa), e cheia `localStorage`, o SHA-256 le fisiako thaj del ekh rezerva `.fff.json` (opcional kriptuime le parolaja, AES-GCM). O QR kodura kerenpes thaj genenpes lokal; o genaripe kerelpes numa andar ekh imaginja alegarde katar o xasnaritori, bi kamera.
- O genaripe le zorales xasnarel o motoro le lavengo le sistemosko; varesave sistemi šaj te bičhalen les ko ekh rjetako servisi le kerdoresko — e aplikacia na kontrolirel kado.

- E aplikacia na hordel ni jekh rjetako akharipe (nai la `fetch`, CDN vaj avrutne resursi) thaj na kontaktirel ni jekh trito host.
- O datuma ačhon ando bloko le datengo andre ando fisia HTML (o sursa le čačipnaske). Ande kodoja, `localStorage` ikel ekh automatiko rezerva (cheia `akasha:autosave:v1`), mekli pala e reinkarnacia.
- Nai analitika; e aplikacia korkori sikavel "Telemetria: 0" thaj "Dependinci: 0".

## Lokal / offline xasnaripe

Lad o `index.html` thaj putar les direkt andar o sistema le fisiengi (`file://`), bi server. Na trubul internet.

## Licenca

Licenca MIT vash o kodo thaj e struktura le aplikaciako — dikh e fisia `LICENSE`. Sa le bibliotekura le tritenge so si hordine ando fisia ikeren pengi licenca.

## Audito

Audito: 2026-10-10 — verifikuime le Playwright thaj axe-core; verifikuime ando kodo: bi `fetch`/CDN. O importo le zapisengo bi pachiaripe (JSON le `</script>`, `<img onerror>`) sas testuime: o teksto si escapuime, thaj o bloko le datengo si serializuime le `<` → `<`. Thovdo: e rigake margini (20 px) naj sas ko cikno ekrano. Nota: o nav "Akasha/akashikono registro" si numa tematiko — e aplikacia si ekh utilitate vash o notiti, bi ezoterika tvrdimata.

## Istoria / Changelog

### 1.1.6 — 2026-10-22
- fff-kit 1.1.4: ciljuri vash o atingeripe thaj minimalo baripe le tekstosko; thovde ciljuri vash o atingeripe/teksto

### 1.1.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracii, arakhipe pale clickjacking

### 1.1.4 — 2026-10-22

čačuno service worker thaj manifesto (ačhol offline kana si servime prekal https; e ašardi fisia buti hem katar `file://`); ekh semno "schimbimata nasalvime" so ačhol, le butonosa "Reinkarnosar" (maj anglal sas numa avertizmos kana phandes e kartica); o čhinipe le zapisoskero puchel konfirmacia ande ekh dialogo andre, na le phandlo `confirm()`; o etiketa le versiako "Transparenca" si čačuno cilj vash o atingeripe. mobilo thaj accesibilitate lašarde: teksto bar 12 px thaj ciljuri vash o atingeripe bar 24 px.

### 1.1.3 — 2026-10-22
- O titlo le pejdžosko (document.title) akana džal pala e čhib le interfaceske (Akasha · tagline) thaj na ačhol rumunikano.

- 1.1.1 — 2026-10-18: o importo le registrengo na schimbil maj but e preferinca "čerhenja" (`meta.stars` andar e fisia si ignorisardo); testo korespondento.
- 1.1.0 — 2026-10-14: genaripe le zorales, QR kodo vash ekh zapiso (kerdipe + genaripe andar imaginja), panelo le accesibilitatesko (maj baro teksto, kontrasto baro; thovdo o kontrasto ando parni tema), kit "bi granici" (Transparenca + rezerva `.fff.json`). Testuri: `tests/fff-r8.test.mjs`.

- 1.0.4 — 2026-10-12: e versia thaj e data le ultimo neveripeskiri si sikade ande aplikacia (tele, le etiketasa prevodime).
- v1.0.3: automatiko **parni tema** (`prefers-color-scheme: light`; o kalo ačhol o implicito; nai manualo prekidatori, ke nai neve teksturi te prevodines); o čerhenjengo fondo si garado ando parni tema. E ranga le kategoriengere ando teksto si akana variabile CSS (`--cat`), kale kerde ando parni tema vash o kontrasto. Thovdo: e kutija le source-kodoski ("Dikh o korkoro kodo") našti sas te rulinel pes katar e tastiera (akana si la `tabindex="0"` thaj nav). Hash-i CSP kerdo palpale; "Dikh e integritate" ikljol sikavno ande duj temi; axe-core = 0 narušimata ko 1280 thaj 360 px ande duj temi, thaj ando dialogura.
- v1.0.2: o previzualo ando lista na lel maj o spojnici andar o lava (e.g. "re-export"), numa o markeri ando incipit le rindako; thodo "Eksporto Markdown", linkuri `[[Titlo]]` le "Phendo ande", o buton "Printisar" thaj ekh stilo vash o printisaripe (neve teksturi ande 7 čhiba; le avera xasnaren e anglikani). CSP: hash kerdo palpale.
- Accesibilitate: o titlo "Akasha" si h1, o rigake panelura si h2, o zapisa na xasnaren maj `role="button"` pe `<article>` (akana `<div>`), o canvas le čerhenjengo si garado katar o ekranosko genaritorja; axe-core = 0 narušimata ko 1280 thaj 360 px.
- Thodi ekh politika CSP (`<meta>`: skripturi numa le hash-osa, `connect-src 'none'`); o dikhipe "Integritate quine" (punctosko fiksno) ačhol sikavno.
- O previzualo le zapisoskero so ikel teksto `<script …` sikavel pes sar simplo teksto (escapuime), na interpretuime; o čhindipe lesko si numa kozmetiko.

## Autoro

Alexio — Alexandru-Ionuț Chiuță. Kontakto: alexio@trom.tf

## Rezumato

Akasha si ekh akashikono registro offline ando ekh fisia: ekh quine so, kana "Reinkarnosar" (Ctrl/Cmd+S), ramol ekh nevi kopia pesti le sa le zapisencar andre. Si les rodipe, etichete, kategoria, importo/eksporto JSON, dikhipe le integritatesko thaj interfaceso ande 58 čhiba. Na kerel ni jekh rjetako kamipe; ekh automatiko rezerva ačhol ando localStorage.
