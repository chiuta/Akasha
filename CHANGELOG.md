# Changelog — Akasha

Format: SemVer MAJOR.MINOR.PATCH. Date: AAAA-LL-ZZ.

## 2.3.0 — 2026-11-29

- **Import Markdown** (meniu: „Importă Markdown”): citește fișierul scris de „Exportă Markdown” (titlu, categorie recunoscută după nume în orice limbă, rezonanță, etichete, dată, corp) sau orice `.md`/`.txt` ca o singură înregistrare; sare înregistrările identice (titlu + corp) deja existente; conținutul trece prin același `sanitizeRecord` ca importul JSON.
- **Export Markdown corectat:** titlurile din corp se coborau toate la nivelul 4 (se pierdea nivelul); acum se coboară cu 3 niveluri (maximum 6), ca importul să le poată reface.
- **Șabloane** pentru înregistrări noi: Jurnal, Lectură, Proiect (categorie, etichetă și schelet de secțiuni; nu suprascriu textul deja scris).
- **Notița zilei** (meniu): deschide nota de azi (titlu = data locală, etichetă `notita-zilei`) sau creează una nouă dintr-un schelet.
- Texte noi în ro, en, fr, it, es, pt, de, hu (cele neromâne, asistate de AI, nevalidate de vorbitori nativi); celelalte limbi folosesc engleza.
- Teste noi: `tests/markdown-sablon.test.mjs`.

## 2.2.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.2.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.2.1 — 2026-11-15

- New: social-sharing buttons (vertical, on the left edge; no external scripts, plain links opened only on click); the magnifier zoom and “fit screen” bar returns to the right edge, vertically centred; fixed overlapping layout at high zoom (panels sized in vh/vw no longer overflow the screen).

## 2.2.0 — 2026-11-15

- New: accessibility on every screen — the “Aa” button (text size, high contrast, no animations, readable text, underlined links, read aloud), a “Back to top” arrow and “Skip to content”; the window always fits the screen; the magnifier zoom and “fit screen” controls now sit on the left edge (fff-kit 1.6.0).

## 2.1.9 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.1.4 — 2026-11-08

- Data ultimei reîncarnări (`akasha:lastreinc:v1`) afișată lângă indicatorul „nesalvat” (en, ro, fr, it, es, pt, de, hu; restul limbilor cad pe engleză); test `lastreinc`.

## 2.1.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.1.0 — 2026-11-01

- Corectat: adaptorul «Trimite la…» nu mai aruncă eroare când kitul FFF lipsește (gardian pe fiecare bloc; găsit de testul «fără kit» din CI).

Nou: «Trimite la…» (fff-kit, modulul FFF.bridge) — după orice export de fișier (GPX, ICS, CSV, Markdown) apare butonul «Trimite la…» către aplicațiile compatibile, iar importul de fișiere al aplicației primește plicuri .fff.json trimise de ele, cu confirmare înainte de import. Fără rețea, fără telemetrie.

## 2.0.1 — 2026-10-27

Doar texte și documentație (fără modificări de logică sau de mecanism quine).

- README (toate cele 8 limbi): adăugate liniile „Stare: stabil” și „Offline: complet”.
- README (toate cele 8 limbi): paragraf „Protecția datelor” care explică ce există deja: salvare automată de rezervă în `localStorage` (cheia `akasha:autosave:v1`, în `try/catch`), banner „Restaurează / Ignoră”, indicator „modificări nesalvate” și confirmarea la închiderea filei (`beforeunload`) cât timp există modificări nescrise într-un fișier. Se precizează că rezerva din browser nu înlocuiește fișierul reîncarnat.
- Metadate: `app.json` și blocul `fff-info` (versiune, dată, SHA-256 canonic); hash-urile CSP ale scripturilor inline au fost recalculate (conținutul scripturilor nu s-a schimbat).

## 2.0.0 — 2026-10-26

Graf de legături și sugestii de conexiuni (vezi README).
