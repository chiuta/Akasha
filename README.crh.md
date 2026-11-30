# Akasha

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.3 · **Soñki yañartma:** 2026 senesi noyabrniñ 22-si

**Vaziyet:** sabit · **Oflayn:** tam

> **Malümat qorçalavı:** Tüzetmeler ayrıca yedek olaraq `localStorage`ke (anahtar `akasha:autosave:v1`) özü-özünden saqlanır; kelesi kelgende keri yükleme şeriti körsetilir. Daa fayılğa yazılmağan deñişiklikler bar ise, "saqlanmağan deñişiklikler" körsetkiçi körünip qalır ve sekmeni qapatqanda brauzer tasdıq soray. Brauzer yedegi fayılnıñ yerini tutmay: "Reincarnate" töşmesine (Ctrl/Cmd+S) basıñız ve `akasha.html` fayılını saqlañız, ayrıca arada bir JSON ihraç etiñiz. Sayt malümatınıñ temizlenmesi brauzer yedegini sile.

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Oflayn akaşik yazma: bütün yazmalarnı içine alıp özünü yañıdan tuvdıra bilgen bir fayıllı HTML quine.

**Canlı:** https://chiuta.github.io/Akasha/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

Akasha, bir `index.html` fayılında yazmalarnıñ (fikirler, vaqialar, bilgiler, hatıralar, körünişler, suallar) şahsiy defteridir. Bu bir *quine*dir: "Reincarnate" töşmesine basqanıñızda, uygulama bütün cari yazmalar fayılğa kömülgen alda kendisiniñ yañı nusqasını (`akasha.html`) yaza. Yañı fayıl — uygulama ve sizniñ malümatıñızdır.

## İmkânlar

- Serlevha, kategoriya (Fikir, Vaqia, Bilgi, Hatıra, Körüniş, Sual), "rezonans", etiketler ve sade biçimlendirmeli mundericeli (`**qalın**`, `*italik*`, `` `kod` ``, cedveller, serlevhalar) yazmalar.
- Qıdırma, kategoriyalar ve etiketler boyunca süzgüç, tizme (Soñ deñiştirilgen, Soñ yaratılğan, Rezonans, Alfavit).
- Yazmalarnı tüzetüv, çoğaltuv ve silüv; "Arhiv" ve "İstatistika" bar menü (yazmalar, sözler, ayrıca etiketler, qaplanğan künler, kategoriyalar boyunca bölüş).
- "Öz kodunı köster": uygulamanıñ yañıdan tuvğanda yazğan tam menba kodunı köstere (nusqalamaq yaki endirmek).
- "Bütünlikni teşker": sabit noqta hasiyetini (baytı-baytına aynı çıqış ile keri ihraç), malümat blokınıñ yalñız bir olaraq bulunuvını ve bütün yazmalarnıñ keri yüklenüvini tasdıqlay.
- "JSON ihraç et", "Markdown ihraç et" (serlevhaları alfavit sırasında bir `akasha-records.md` fayılı) ve "İçeri aktar (JSON / .html)".
- Yazmalar arası bağlantılar: mundericedeki `[[Serlevha]]` şu serlevhalı yazmağa bağlantığa aylana (büyük/küçük arifke bağlı degil; maqsadı olmağan bağlantılar soluq körsetilir) ve tafsilat körünişi "Bunda añılğan" cedvelini (keri bağlantılar) köstere.
- Basma: yazmanıñ tafsilat körünişindeki "Bas" töşmesi; qara-aq basma üslübı (menüsiz ve arqa fonsız).
- Açıp-qapatılabilgen yıldızlı arqa fon (qaranğı temada); açıq tema sistema tercihini ardından kele.
- Brauzerde saqlanğan özü-özünden yedek; fayıldan yañı deñişiklikler içün "Keri yükle / Itibar etme" şeriti; saqlanmağan deñişiklikler bar ise qapatqanda ihtar.
- Romen tilini de qoşıp 58 tilde arayüz; sağdan-solğa yazuvnı (ar, he, fa, ur) destekley.

## Yañı imkânlar (v1.1.0)

- **Ses ile oquv** (brauzerniñ nutuq sintezi, `speechSynthesis`, `FFF.tts` vastasınen): yazmanıñ tafsilat körünişiniñ altlığındaki töşme evel serlevhanı, soñra metinni oqup bere; ekinci basuv toqtata; panelni qapatuv sesni toqtata. Ses tili arayüz tilini ardından kele. Brauzerde şu til içün ses yoq ise (yaki nutuq sintezi yoq ise), bir haber çıqa ve hiçbir şey oqulmay. Seslerniñ keyfiyeti ve bulunuvı sistemağa bağlıdır.
- **Yazma içün QR kod**: tafsilat körünişinden eñ çoq 1000 bayt olğan bir QR yaratıla (ögönlik `akasha1:` + serlevha, kategoriya, rezonans, etiketler ve metinni ihtiva etken JSON). Daa uzun metin **ihtar ile qısqartıla** ("6300 işaretten X"); kodda olmağan hiçbir sığım taqlit etilmey. Menüden "Resimden QR oqu" **yañı yazma** ekley (bar olğannıñ üstüne yazmay); munderice tasdıqlana (kategoriya, rezonans, uzunlıqlar), bozuq JSON yaki yabancı QR reddetile.
- **Irişilebilirlik**: "Büyükçe metin" (yaqınlaştıruv 1,2) ve "Yüksek qarşılıq" (açıq temada da) bar panel; tercihler yerli saqlana ve yañıdan tuvğan nusqalarğa kömülmey.
- **Kit**: "Şeffaflıq" diyalog penceresi ve `.fff.json` yedegi (modullar `core`, `label`, `bundle`, `qr`, `tts`). Uygulama quine olğanı içün, diyalog yañıdan tuvğan fayıldaki malümatnıñ `localStorage`ke kirmegenini ve onıñ içün `.fff.json` yedeginde olmağanını ihtar ete; doğrulıq menbası "Reincarnate" olaraq qala.
- **Tiller ve tercimeler**: Yañı metinler Romen ve İngliz tillerinde yazılğan; Macar ve Alman variantları bar, qalğan tiller yañı imkânlar içün İngliz tilini qullana. Tercimeler (hu, de) özü-özünden yapılğan ve **ana tilini bilgenler tarafından tekşerilmegen**; kitte 8 tilde metin bar ve olar da ana tilini bilgenler tarafından tekşerilmegen.

## Qullanıcı rehberi

1. `index.html` fayılını brauzerde açıñız.
2. "Inscribe" töşmesine (yaki `N` tuşuna) basıñız, serlevhanı, kategoriyanı, rezonansnı, etiketlerni ve mundericeni toldurıñız, soñra "Saqla".
3. Qıdırma saasınen (`/` tuşu) qıdırıñız yaki "Kategoriyalar" / "Etiketler" panelinden süziñiz; sıranı "Tizme"den deñiştiriñiz.
4. Tüzetmek, çoğaltmaq yaki silmek içün yazmanı açıñız.
5. **Malümatıñıznı saqlamaq içün:** "Reincarnate" töşmesine (`Ctrl+S` / `Cmd+S`) basıñız. Brauzer `akasha.html` fayılını endire; kelesi sefer şu fayılnı açıñız, zira onda bütün yazmalar bar.
6. Yedekler içün: "JSON ihraç et" menüsi; malümat yüklemek içün: "İçeri aktar (JSON / .html)".
7. Til içün arayüzdeki til saylayıcısını ("Til" yazısı) qullanıñız.
8. Diger qısqa yollar: `Esc` diyalog penceresini yaki menüni qapata; saada yazğanda bir tuşlı qısqa yollar (`N`, `/`) işlemey.

## Mahremlik ve ağ

- "Serhadsız" kit (`fff-kit`, modullar `core, label, bundle, qr, tts`) `index.html`ke yapıştırılğan: hiçbir ağ talebi yapmay. "Şeffaflıq" diyalog penceresi (sürümge tıqlañız) beyan etilgen ağnı (0 haricî talep), `localStorage` anahtarlarını, fayılnıñ SHA-256 degerini köstere ve bir `.fff.json` yedegini teklif ete (istege köre parol ile şifrelengen, AES-GCM). QR kodlar yerli yaratıla ve oqula; oquv yalñız qullanıcınıñ saylağan resiminden yapıla, kamerasız.
- Ses ile oquv sistemanıñ nutuq motorını qullana; baziy sistemalar bunı istehsalcınıñ ağ hizmetine yibere bilir — uygulama bunı teşkermey.

- Uygulama hiçbir ağ çağırışı ihtiva etmey (`fetch`, CDN yaki haricî resurs yoq) ve hiçbir üçünci taraf serverine bağlanmay.
- Malümat HTML fayılınıñ içindeki malümat blokında saqlana (doğrulıq menbası). Bundan ğayrı, `localStorage` özü-özünden yedek tuta (anahtar `akasha:autosave:v1`); yañıdan tuvğandan soñ siline.
- Analitika yoq; uygulamanıñ özü "Telemetriya: 0" ve "Bağlılıqlar: 0" köstere.

## Yerli / oflayn qullanuv

`index.html` fayılını endiriñiz ve serversiz, doğrudan fayıl sistemasından (`file://`) açıñız. İnternet kerek degil.

## Lisenziya

Uygulamanıñ kodu ve strukturası içün MIT lisenziyası — `LICENSE` fayılına baqıñız. Fayılğa qoşılğan üçünci taraf kitaphaneler öz lisenziyalarını saqlay.

## Denetleme

Denetleme: 2026-10-10 — Playwright ve axe-core ile tasdıqlandı; kodda tasdıqlandı: `fetch`/CDN yoq. Işanmağan yazmalarnıñ içeri aktarılması (`</script>`, `<img onerror>` bar JSON) sınaldı: metin qaçışlana ve malümat bloku `<` → `<` ile serializasiya etile. Tüzetildi: dar ekranda yan boşluqlar (20 px) yoq edi. Qayd: "Akasha/akaşik yazma" ismi yalñız temaviydir — uygulama not tutuv vastasıdır, ezoterik hiçbir iddiası yoq.

## Tarih / Deñişiklikler jurnalı

### 1.1.6 — 2026-10-22
- fff-kit 1.1.4: tuqunuv maqsatları ve eñ az metin ölçüsü; tuqunuv maqsatları/metin tüzetildi

### 1.1.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 tekrar, clickjackingke qarşı qorçalav

### 1.1.4 — 2026-10-22

aqiqiy service worker ve manifest (https üzerinden berilgende oflayn başlana; saqlanğan fayıl `file://` üzerinden yine de işley); "Reincarnate" töşmeli daimiy "saqlanmağan deñişiklikler" körsetkiçi (evelce yalñız sekmeni qapatqanda ihtar bar edi); yazmanı silüv bloklağan `confirm()` yerine satır içi diyalogda tasdıq soray; "Şeffaflıq" sürüm yazısı endi toğru tuqunuv maqsadıdır. mobil ve irişilebilirlik cilası: metin eñ az 12 px ve tuqunuv maqsatları eñ az 24 px.

### 1.1.3 — 2026-10-22
- Sayfa serlevhası (document.title) endi Romen olaraq qalmay, arayüz tilini ardından kele (Akasha · şiar).

- 1.1.1 — 2026-10-18: yazmalarnı içeri aktarmaq endi "yıldızlar" tercihini deñiştirmey (fayıldaki `meta.stars` itibarğa alınmay); tiyişli sınav.
- 1.1.0 — 2026-10-14: ses ile oquv, yazma içün QR kod (yaratuv + resimden oquv), irişilebilirlik paneli (büyükçe metin, yüksek qarşılıq; açıq temada qarşılıq tüzetildi), "serhadsız" kit (Şeffaflıq + `.fff.json` yedegi). Sınavlar: `tests/fff-r8.test.mjs`.

- 1.0.4 — 2026-10-12: sürüm ve soñki yañartma tarihı uygulamada körsetile (altlıq, tercime etilgen yazı ile).
- v1.0.3: özü-özünden **açıq tema** (`prefers-color-scheme: light`; qaranğı ögden berilgen qala; qolnen almaştırıcı yoq, onıñ içün tercime etilecek yañı metin yoq); yıldızlı arqa fon açıq temada gizlene. Metindeki kategoriya renkleri endi CSS deñişkenleridir (`--cat`), qarşılıq içün açıq temada qaranğılaştırıla. Tüzetildi: menba kod qutusı ("Öz kodunı köster") klaviaturadan aylandırılamayıp edi (endi `tabindex="0"` ve ismi bar). CSP hash'ı yañıdan esaplandı; "Bütünlikni teşker" eki temada da muvaffaqiyetli; axe-core = diyalog pencerelerini qoşıp, eki temada 1280 ve 360 px'te 0 bozuluv.
- v1.0.2: tizmedeki ögdenköriniş endi sözlerdeki defisni silmey (meselâ "re-export"), yalñız satır başındaki işaretlerni sile; "Markdown ihraç et", "Bunda añılğan" bar `[[Serlevha]]` bağlantıları, "Bas" töşmesi ve basma üslübı eklendi (yañı metinler 7 tilde; qalğanları İngliz tilini qullana). CSP: hash yañıdan esaplandı.
- İrişilebilirlik: "Akasha" serlevhası h1, yan paneller h2, yazmalar endi `<article>` üzerinde `role="button"` qullanmay (endi `<div>`), yıldız canvas'ı ekran oquvcılarından gizlendi; axe-core = 1280 ve 360 px'te 0 bozuluv.
- CSP siyaseti eklendi (`<meta>`: skriptler yalñız hash ile, `connect-src 'none'`); "Quine bütünligi" (sabit noqta) teşkerüvi muvaffaqiyetli qala.
- `<script …` metni bar yazmanıñ ögdenkörinişi yorumlanmaq yerine sade metin olaraq (qaçışlanğan) körsetile; onıñ qısqartılması yalñız körünişke aittir.

## Müellif

Alexio — Alexandru-Ionuț Chiuță. Alâqa: alexio@trom.tf

## İngliz tilinde hulasa

Akasha, bir fayıllı oflayn "akaşik yazma"dır: "Reincarnate" (Ctrl/Cmd+S) ile bütün yazmalar kömülgen alda kendisiniñ yañı nusqasını yazğan quine. Onda qıdırma, etiketler, kategoriyalar, JSON içeri/haricge aktarma, bütünlik teşkerüvi ve 58 tilde arayüz bar. Hiçbir ağ talebi yapmay; brauzerde localStorage içinde özü-özünden yedek tutula.
