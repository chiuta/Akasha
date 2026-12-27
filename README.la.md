# Akasha

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.2.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine rete:** omnino

> **Tutela datorum:** mutationes etiam in `localStorage` (clavis `akasha:autosave:v1`) sponte servantur ut exemplar subsidiarium, cum vexillo restitutionis in visitatione proxima. Si mutationes sunt nondum in tabellam scriptae, index „mutationes non servatae“ conspicuus manet, et navigatrum confirmationem poscit cum tabella clauditur. Exemplar subsidiarium in navigatro tabellam non substituit: preme „Reincarnare“ (Ctrl/Cmd+S) et `akasha.html` serva, ac interdum JSON exporta. Deletio datorum situs exemplar subsidiarium in navigatro delet.

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tabularium akashicum sine rete: quine HTML in una tabella, quod se ipsum reincarnat cum omnibus commentariis inclusis.

**In vivo:** https://chiuta.github.io/Akasha/

![Imago screni](screenshot.en.png)

## Quid sit

Akasha est index personalis commentariorum (cogitationum, eventuum, scientiae, memoriarum, visionum, quaestionum) in una tabella `index.html`. Est *quine*: cum „Reincarnare“ premis, applicatio novum sui exemplar (`akasha.html`) scribit cum omnibus commentariis praesentibus in tabella inclusis. Nova tabella est applicatio cum datis tuis.

## Facultates

- Commentarii cum titulo, categoria (Cogitatio, Eventus, Scientia, Memoria, Visio, Quaestio), „resonantia“, etiquettis et contentu cum forma simplici (`**bold**`, `*italic*`, `` `code` ``, indices, tituli).
- Quaestio, selectio per categorias et etiquettas, ordinatio (Nuper mutata, Nuper creata, Resonantia, Ordine alphabetico).
- Recensio, duplicatio et deletio commentariorum; tabula optionum cum „Archivo“ et „Statisticis“ (commentarii, verba, etiquettae singulares, dies comprehensi, distributio per categorias).
- „Codicem proprium vide“: fontem integrum ostendit quem applicatio in reincarnatione scribit (exscribere vel deponere).
- „Integritatem proba“: proprietatem puncti fixi verificat (nova exportatio cum exitu byte ad byte identico), singularem praesentiam moduli datorum et omnium commentariorum recreationem.
- „Exporta JSON“, „Exporta Markdown“ (una tabella `akasha-records.md`, cum titulis ordine alphabetico) et „Importa (JSON / .html)“.
- Nexus inter commentarios: `[[Titulus]]` in contentu fit nexus ad commentarium eius tituli (sine discrimine litterarum maiorum et minorum; nexus sine fine obscurantur), et conspectus singularis indicem „Commemoratus in“ (nexus reversi) ostendit.
- Impressio: bottonus „Imprime“ in conspectu singulari commentarii; stilus impressionis albus et niger (sine tabulis optionum et sine fundo).
- Fundus stellatus qui accendi/exstingui potest (in themate obscuro); thema clarum praeferentiam systematis sequitur.
- Exemplar subsidiarium sponte in navigatro servatum, cum vexillo „Restitue / Praetermitte“ pro mutationibus recentioribus quam tabella; monitio in clausura si mutationes non servatae sunt.
- Interfacies in 58 linguis (inclusa Romanica), cum auxilio scripturae a dextra ad sinistram (ar, he, fa, ur).

## Facultates novae (v1.1.0)

- **Lectio clara voce** (synthesis vocis navigatri, `speechSynthesis`, per `FFF.tts`): bottonus in pede conspectus singularis commentarii titulum, deinde textum pronuntiat; secunda pressio sistit; clausura tabulae vocem sistit. Lingua vocis linguam interfaciei sequitur. Si navigatrum vocem pro ea lingua non habet (vel synthesin vocis non habet), nuntius apparet et nihil pronuntiatur. Qualitas et copia vocum a systemate pendent.
- **Codex QR pro commentario**: ex conspectu singulari QR generatur (praefixum `akasha1:` + JSON cum titulo, categoria, resonantia, etiquettis et textu) non ultra 1000 byte. Textus longior **truncatur, cum monitione** („X ex 6300 characteribus“); nulla capacitas quam codex non habet simulatur. Ex tabula optionum „Lege QR ex imagine“ **novum commentarium** addit (non superscribit); contentum probatur (categoria, resonantia, longitudines), et JSON corruptum vel QR alienum reicitur.
- **Accessibilitas**: tabula cum „Textu maiore“ (zoom 1,2) et „Contrastu alto“ (etiam in themate claro); praeferentiae localiter servantur nec in exemplaribus reincarnatis includuntur.
- **Kit**: dialogus „Perspicuitas“ et exemplar subsidiarium `.fff.json` (moduli `core`, `label`, `bundle`, `qr`, `tts`). Quia applicatio est quine, dialogus monet data in tabella reincarnata in `localStorage` non ire et ideo in exemplari subsidiario `.fff.json` non esse; fons veritatis manet „Reincarnare“.
- **Linguae et translationes**: Textus novi Romanice et Anglice scripti sunt, cum variantibus Hungaricis et Germanicis; aliae linguae Anglica utuntur pro facultatibus novis. Translationes (hu, de) automaticae sunt et **a loquentibus nativis non verificatae**; kit textus in 8 linguis habet, item a nativis non verificatos.

## Manuale usoris

1. Aperi `index.html` in navigatro.
2. Preme „Inscribe“ (vel clavem `N`), imple titulum, categoriam, resonantiam, etiquettas et contentum, deinde „Serva“.
3. Quaere per campum quaestionis (clavis `/`) vel selige ex tabula „Categoriae“ / „Etiquettae“; ordinem muta ex „Ordina“.
4. Aperi commentarium ut eum recenseas, duplices vel deleas.
5. **Ut data tua serves:** preme „Reincarnare“ (`Ctrl+S` / `Cmd+S`). Navigatrum `akasha.html` deponit; proxima vice illam tabellam aperi, quia omnes commentarios continet.
6. Pro exemplaribus subsidiariis: tabula optionum „Exporta JSON“; ad data onerandum: „Importa (JSON / .html)“.
7. Pro lingua, selectore linguae in interfacie utere (titulus „Lingua“).
8. Aliae compendiariae: `Esc` dialogum vel tabulam optionum claudit; compendiariae unius clavis (`N`, `/`) exstinguuntur dum in campo scribis.

## Secretum et rete

- Kit „sine finibus“ (`fff-kit`, moduli `core, label, bundle, qr, tts`) in `index.html` insertum est: nullas petitiones retis facit. Dialogus „Perspicuitas“ (clic in versionem) declaratum rete (0 petitiones externae), claves `localStorage`, SHA-256 tabellae ostendit et exemplar subsidiarium `.fff.json` offert (optione cum signo arcano cryptatum, AES-GCM). Codices QR localiter generantur et leguntur; lectio fit tantum ex imagine ab usore electa, sine camera.
- Lectio clara voce machina vocali systematis utitur; quaedam systemata eam ad servitium retis venditoris mittere possunt — applicatio hoc non regit.

- Applicatio nullas vocationes retis continet (non habet `fetch`, CDN nec res externas) nec ullum hospitem tertium contingit.
- Data in modulo datorum intra tabellam HTML servantur (fons veritatis). Praeterea `localStorage` exemplar subsidiarium sponte factum tenet (clavis `akasha:autosave:v1`), post reincarnationem deletum.
- Nullae analyses sunt; applicatio ipsa „Telemetria: 0“ et „Dependentiae: 0“ ostendit.

## Usus localis / sine rete

Depone `index.html` et directe ex systemate tabellarum (`file://`) aperi, sine servitore. Nullum interretiale necesse est.

## Licentia

Licentia MIT pro codice et structura applicationis — vide tabellam `LICENSE`. Bibliothecae tertiae partis in tabella inclusae suas licentias servant.

## Recognitio

Recognitio: 2026-10-10 — cum Playwright et axe-core verificata; in codice verificatum: nullum `fetch`/CDN. Importatio commentariorum non fidorum (JSON cum `</script>`, `<img onerror>`) probata est: textus effugium patitur, et modulus datorum serializatur cum `<` → `<`. Correctum: margines laterales (20 px) in screno angusto deerant. Nota: nomen „Akasha/tabularium akashicum“ tantum thematicum est — applicatio est instrumentum adnotationum, sine adfirmationibus esotericis.

## Historia / Index mutationum

### 1.1.6 — 2026-10-22
- fff-kit 1.1.4: areae tactus et magnitudo minima textus; areae tactus/textus correctae

### 1.1.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking

### 1.1.4 — 2026-10-22

verus service worker et manifestum (sine rete incipit cum per https praebetur; tabella servata adhuc ex `file://` operatur); index perpetuus „mutationes non servatae“ cum bottono „Reincarnare“ (antea tantum monitio in clausura tabulae); deletio commentarii confirmationem poscit in dialogo inserto pro `confirm()` impediente; titulus versionis in „Perspicuitate“ est recta area tactus. politura pro telephonis mobilibus et accessibilitate: textus saltem 12 px et areae tactus saltem 24 px.

### 1.1.3 — 2026-10-22
- Titulus paginae (document.title) nunc linguam interfaciei sequitur (Akasha · sententia) neque Romanice manet.

- 1.1.1 — 2026-10-18: importatio indicum non amplius praeferentiam „stellarum“ mutat (`meta.stars` ex tabella neglegitur); probatio respondens.
- 1.1.0 — 2026-10-14: lectio clara voce, codex QR pro commentario (generatio + lectio ex imagine), tabula accessibilitatis (textus maior, contrastus altus; contrastus thematis clari correctus), kit „sine finibus“ (Perspicuitas + exemplar subsidiarium `.fff.json`). Probationes: `tests/fff-r8.test.mjs`.

- 1.0.4 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur (pes, cum titulo translato).
- v1.0.3: **thema clarum** automaticum (`prefers-color-scheme: light`; obscurum manet praestitutum; nullus commutator manualis, ergo nulli textus novi ad transferendum); fundus stellatus in themate claro celatur. Colores categoriarum in textu nunc sunt variabiles CSS (`--cat`), in themate claro ad contrastum obscuriores facti. Correctum: capsa fontis („Codicem proprium vide“) ex claviatura volvi non poterat (nunc habet `tabindex="0"` et nomen). Hash CSP iterum computatus; „Integritatem proba“ in utroque themate succedit; axe-core = 0 violationes ad 1280 et 360 px in utroque themate, etiam in dialogis.
- v1.0.2: conspectus praevius in indice non amplius hyphenas e verbis eripit (e.g. „re-export“), sed tantum signa in initio lineae; additi „Exporta Markdown“, nexus `[[Titulus]]` cum „Commemoratus in“, bottonus „Imprime“ et stilus impressionis (textus novi in 7 linguis; aliae Anglica utuntur). CSP: hash iterum computatus.
- Accessibilitas: titulus „Akasha“ est h1, tabulae laterales sunt h2, commentarii `role="button"` in `<article>` non amplius habent (nunc `<div>`), tela stellarum a lectoribus screni celatur; axe-core = 0 violationes ad 1280 et 360 px.
- Additum est consilium CSP (`<meta>`: scripta tantum per hash, `connect-src 'none'`); probatio „Integritas quine“ (punctum fixum) succedere pergit.
- Conspectus praevius commentarii textum `<script …` continentis ut textus simplex (cum effugio) ostenditur, non interpretatur; eius truncatio tantum cosmetica est.

## Auctor

Alexio — Alexandru-Ionuț Chiuță. Contactus: alexio@trom.tf

## Summarium Anglicum

Akasha est „tabularium akashicum“ sine rete in una tabella: quine quod, ad „Reincarnare“ (Ctrl/Cmd+S), recens sui exemplar cum omnibus commentariis inclusis scribit. Quaestionem, etiquettas, categorias, importationem/exportationem JSON, probationem integritatis et interfaciem in 58 linguis habet. Nullas petitiones retis facit; exemplar subsidiarium sponte factum in localStorage servatur.
