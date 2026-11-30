# Akasha

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.2.3 · **Përditësimi i fundit:** 22.11.2026

**Statusi:** i qëndrueshëm · **Jashtë linje:** i plotë

> **Mbrojtja e të dhënave:** ndryshimet ruhen automatikisht edhe në `localStorage` (çelësi `akasha:autosave:v1`) si kopje rezervë, me një banderolë rikthimi në vizitën e radhës. Nëse ka ndryshime që nuk janë shkruar ende në një skedar, treguesi “ndryshime të paruajtura” mbetet i dukshëm dhe shfletuesi kërkon konfirmim kur mbyllet skeda. Kopja rezervë e shfletuesit nuk e zëvendëson skedarin: shtypni “Reincarnate” (Ctrl/Cmd+S) dhe ruani `akasha.html`, dhe eksportoni JSON herë pas here. Pastrimi i të dhënave të sajtit fshin kopjen rezervë të shfletuesit.

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Regjistër akashik jashtë linje: një quine HTML me një skedar të vetëm që reinkarnohet me të gjitha regjistrimet e ngulitura.

**Drejtpërdrejt:** https://chiuta.github.io/Akasha/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Akasha është një regjistër personal regjistrimesh (mendime, ngjarje, dituri, kujtime, vizione, pyetje) në një skedar të vetëm `index.html`. Është një *quine*: kur shtypni “Reincarnate”, aplikacioni shkruan një kopje të re të vetvetes (`akasha.html`) me të gjitha regjistrimet aktuale të ngulitura në skedar. Skedari i ri është aplikacioni plus të dhënat tuaja.

## Veçoritë

- Regjistrime me titull, kategori (Mendim, Ngjarje, Dituri, Kujtim, Vizion, Pyetje), “rezonancë”, etiketa dhe përmbajtje me formatim të thjeshtë (`**bold**`, `*italic*`, `` `code` ``, lista, tituj).
- Kërkim, filtrim sipas kategorive dhe etiketave, renditje (Ndryshuar së fundmi, Krijuar së fundmi, Rezonanca, Alfabetike).
- Redaktim, dyfishim dhe fshirje regjistrimesh; një meny me “Arkiv” dhe “Statistika” (regjistrime, fjalë, etiketa unike, ditë të mbuluara, ndarje sipas kategorisë).
- “Shiko kodin tënd”: shfaq kodin e plotë burimor që aplikacioni shkruan gjatë reinkarnimit (kopjim ose shkarkim).
- “Kontrollo integritetin”: verifikon vetinë e pikës fikse (ri-eksportim me dalje identike bajt për bajt), praninë unike të bllokut të të dhënave dhe ringarkimin e të gjitha regjistrimeve.
- “Eksporto JSON”, “Eksporto Markdown” (një skedar i vetëm `akasha-records.md`, me tituj në rend alfabetik) dhe “Importo (JSON / .html)”.
- Lidhje mes regjistrimeve: `[[Title]]` në përmbajtje bëhet lidhje drejt regjistrimit me atë titull (pa dallim shkronjash të mëdha e të vogla; lidhjet pa objektiv shfaqen të zbehta), dhe pamja e detajeve tregon një listë “Përmendur në” (lidhje mbrapsht).
- Printim: butoni “Printo” në pamjen e detajeve të një regjistrimi; stil printimi bardhezi (pa menyra ose sfond).
- Sfond me yje që mund të ndizet/fiket (në temën e errët); tema e çelët ndjek preferencën e sistemit.
- Kopje rezervë automatike e ruajtur në shfletues, me një banderolë “Rikthe / Shpërfill” për ndryshimet më të reja se skedari; paralajmërim në mbyllje nëse ka ndryshime të paruajtura.
- Ndërfaqe në 58 gjuhë (përfshirë rumanishten), me mbështetje për shkrimin nga e djathta në të majtë (ar, he, fa, ur).

## Veçori të reja (v1.1.0)

- **Leximi me zë** (sinteza e të folurit e shfletuesit, `speechSynthesis`, përmes `FFF.tts`): butoni në fund të pamjes së detajeve të një regjistrimi lexon titullin, pastaj tekstin; një klikim i dytë e ndalon; mbyllja e panelit e ndalon zërin. Gjuha e zërit ndjek gjuhën e ndërfaqes. Nëse shfletuesi nuk ka zë për atë gjuhë (ose nuk ka sintezë të të folurit), shfaqet një mesazh dhe nuk lexohet asgjë. Cilësia dhe disponueshmëria e zërave varen nga sistemi.
- **Kodi QR për një regjistrim**: nga pamja e detajeve gjenerohet një QR (parashtesa `akasha1:` + JSON me titullin, kategorinë, rezonancën, etiketat dhe tekstin) me më së shumti 1000 bajt. Teksti më i gjatë **shkurtohet, me paralajmërim** (“X nga 6300 shkronja”); nuk simulohet asnjë kapacitet që kodi nuk e ka. Nga menyja, “Lexo QR nga një imazh” shton një **regjistrim të ri** (nuk mbishkruan një ekzistues); përmbajtja validohet (kategoria, rezonanca, gjatësitë), dhe JSON i dëmtuar ose një QR i huaj refuzohet.
- **Qasshmëria**: një panel me “Tekst më i madh” (zmadhim 1,2) dhe “Kontrast i lartë” (edhe në temën e çelët); preferencat ruhen lokalisht dhe nuk ngulitet në kopjet e reinkarnuara.
- **Kit**: dialogu “Transparenca” dhe kopja rezervë `.fff.json` (modulet `core`, `label`, `bundle`, `qr`, `tts`). Meqenëse aplikacioni është një quine, dialogu paralajmëron se të dhënat në skedarin e reinkarnuar nuk shkojnë në `localStorage` dhe për rrjedhojë nuk janë në kopjen rezervë `.fff.json`; burimi i së vërtetës mbetet “Reincarnate”.
- **Gjuhët dhe përkthimet**: Tekstet e reja janë shkruar në rumanisht dhe anglisht, me variante në hungarisht dhe gjermanisht; gjuhët e tjera përdorin anglishten për veçoritë e reja. Përkthimet (hu, de) janë automatike dhe **nuk janë verifikuar nga folës amtarë**; kit-i ka tekste në 8 gjuhë, gjithashtu të paverifikuara nga folës amtarë.

## Udhëzues përdorimi

1. Hapni `index.html` në një shfletues.
2. Shtypni “Inscribe” (ose tastin `N`), plotësoni titullin, kategorinë, rezonancën, etiketat dhe përmbajtjen, pastaj “Ruaj”.
3. Kërkoni me fushën e kërkimit (tasti `/`) ose filtroni nga paneli “Kategoritë” / “Etiketat”; ndryshoni radhën nga “Rendit”.
4. Hapni një regjistrim për ta redaktuar, dyfishuar ose fshirë.
5. **Për të ruajtur të dhënat tuaja:** shtypni “Reincarnate” (`Ctrl+S` / `Cmd+S`). Shfletuesi shkarkon `akasha.html`; hapni atë skedar herën tjetër, sepse përmban të gjitha regjistrimet.
6. Për kopje rezervë: menyja “Eksporto JSON”; për të ngarkuar të dhëna: “Importo (JSON / .html)”.
7. Për gjuhën, përdorni zgjedhësin e gjuhës në ndërfaqe (etiketa “Gjuha”).
8. Shkurtore të tjera: `Esc` mbyll dialogun ose menynë; shkurtoret me një tast (`N`, `/`) çaktivizohen ndërsa shkruani në një fushë.

## Privatësia dhe rrjeti

- Kit-i “pa kufij” (`fff-kit`, modulet `core, label, bundle, qr, tts`) është ngjitur në `index.html`: nuk bën asnjë kërkesë rrjeti. Dialogu “Transparenca” (klikim mbi versionin) tregon rrjetin e deklaruar (0 kërkesa të jashtme), çelësat e `localStorage`, SHA-256 e skedarit dhe ofron një kopje rezervë `.fff.json` (opsionalisht e enkriptuar me fjalëkalim, AES-GCM). Kodet QR gjenerohen dhe lexohen lokalisht; leximi bëhet vetëm nga një imazh i zgjedhur nga përdoruesi, pa kamerë.
- Leximi me zë përdor motorin e të folurit të sistemit; disa sisteme mund ta dërgojnë te një shërbim rrjeti i prodhuesit — aplikacioni nuk e kontrollon këtë.

- Aplikacioni nuk përmban asnjë thirrje rrjeti (nuk ka `fetch`, CDN ose burime të jashtme) dhe nuk kontakton asnjë host të palës së tretë.
- Të dhënat ruhen në bllokun e të dhënave brenda skedarit HTML (burimi i së vërtetës). Përveç kësaj, `localStorage` mban një kopje rezervë automatike (çelësi `akasha:autosave:v1`), e fshirë pas reinkarnimit.
- Nuk ka analitikë; vetë aplikacioni shfaq “Telemetry: 0” dhe “Dependencies: 0”.

## Përdorim lokal / jashtë linje

Shkarkoni `index.html` dhe hapeni drejtpërdrejt nga sistemi i skedarëve (`file://`), pa server. Nuk nevojitet internet.

## Licenca

Licencë MIT për kodin dhe strukturën e aplikacionit — shihni skedarin `LICENSE`. Çdo bibliotekë e palëve të treta e përfshirë në skedar mban licencat e veta.

## Auditimi

Auditim: 2026-10-10 — verifikuar me Playwright dhe axe-core; verifikuar në kod: pa `fetch`/CDN. Importi i regjistrimeve jo të besuara (JSON me `</script>`, `<img onerror>`) u testua: teksti shpëtohet (escape), dhe blloku i të dhënave serializohet me `<` → `<`. Rregulluar: mungonin skajet anësore (20 px) në ekran të ngushtë. Shënim: emri “Akasha/regjistër akashik” është vetëm tematik — aplikacioni është një mjet shënimesh, pa pretendime ezoterike.

## Historiku / Changelog

### 1.1.6 — 2026-10-22
- fff-kit 1.1.4: objektiva prekjeje dhe madhësi minimale teksti; objektivat e prekjes/teksti u rregulluan

### 1.1.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje nga clickjacking

### 1.1.4 — 2026-10-22

service worker dhe manifest i vërtetë (nis jashtë linje kur shërbehet përmes https; skedari i ruajtur funksionon ende nga `file://`); një tregues i përhershëm “ndryshime të paruajtura” me një buton “Reincarnate” (më parë vetëm një paralajmërim kur mbyllej skeda); fshirja e një regjistrimi kërkon konfirmim në një dialog të ngulitur në vend të `confirm()` bllokues; etiketa e versionit “Transparenca” është tani objektiv i drejtë prekjeje. përmirësime për celular dhe qasshmëri: tekst të paktën 12 px dhe objektiva prekjeje të paktën 24 px.

### 1.1.3 — 2026-10-22
- Titulli i faqes (document.title) tani ndjek gjuhën e ndërfaqes (Akasha · slogani) në vend që të mbetej rumanisht.

- 1.1.1 — 2026-10-18: importimi i regjistrave nuk e ndryshon më preferencën e “yjeve” (`meta.stars` nga skedari shpërfillet); test përkatës.
- 1.1.0 — 2026-10-14: leximi me zë, kodi QR për një regjistrim (gjenerim + lexim nga një imazh), paneli i qasshmërisë (tekst më i madh, kontrast i lartë; kontrasti i temës së çelët u rregullua), kit-i “pa kufij” (Transparenca + kopja rezervë `.fff.json`). Teste: `tests/fff-r8.test.mjs`.

- 1.0.4 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion (fundi i faqes, me etiketë të përkthyer).
- v1.0.3: **temë e çelët** automatike (`prefers-color-scheme: light`; e errëta mbetet parazgjedhja; pa çelës manual, pra pa tekste të reja për t’u përkthyer); sfondi me yje fshihet në temën e çelët. Ngjyrat e kategorive në tekst janë tani ndryshore CSS (`--cat`), të errësuara në temën e çelët për kontrast. Rregulluar: kutia e kodit burimor (“Shiko kodin tënd”) nuk mund të lëvizej me tastierë (tani ka `tabindex="0"` dhe një emër). Hash-i CSP u rillogarit; “Kontrollo integritetin” ia del në të dyja temat; axe-core = 0 shkelje në 1280 dhe 360 px në të dyja temat, përfshirë dialogët.
- v1.0.2: pamja paraprake në listë nuk heq më vizat ndarëse nga fjalët (p.sh. “re-export”), vetëm shenjat në fillim të rreshtit; u shtuan “Eksporto Markdown”, lidhjet `[[Title]]` me “Përmendur në”, butoni “Printo” dhe një stil printimi (tekste të reja në 7 gjuhë; të tjerat përdorin anglishten). CSP: hash-i u rillogarit.
- Qasshmëria: titulli “Akasha” është h1, panelet anësore janë h2, regjistrimet nuk përdorin më `role="button"` mbi `<article>` (tani `<div>`), kanavacja e yjeve është e fshehur nga lexuesit e ekranit; axe-core = 0 shkelje në 1280 dhe 360 px.
- U shtua një politikë CSP (`<meta>`: skriptet vetëm me hash, `connect-src 'none'`); kontrolli “Integriteti i quine-s” (pika fikse) vazhdon të ketë sukses.
- Pamja paraprake e një regjistrimi që përmban tekstin `<script …` shfaqet si tekst i thjeshtë (me escape), jo e interpretuar; shkurtimi i saj është vetëm kozmetik.

## Autori

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Përmbledhje në anglisht

Akasha është një “regjistër akashik” jashtë linje me një skedar të vetëm: një quine që, me “Reincarnate” (Ctrl/Cmd+S), shkruan një kopje të freskët të vetvetes me të gjitha regjistrimet e ngulitura. Ka kërkim, etiketa, kategori, importim/eksportim JSON, kontroll integriteti dhe një ndërfaqe në 58 gjuhë. Nuk bën asnjë kërkesë rrjeti; një kopje rezervë automatike mbahet në localStorage.
