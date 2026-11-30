# Akasha

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.3 · **Son güncelleme:** 22 Kasım 2026

**Durum:** kararlı · **Çevrimdışı:** tam

> **Veri koruma:** Düzenlemeler yedek olarak ayrıca `localStorage` içine (anahtar `akasha:autosave:v1`) otomatik kaydedilir; bir sonraki ziyarette geri yükleme şeridi görüntülenir. Henüz bir dosyaya yazılmamış değişiklikler varsa "kaydedilmemiş değişiklikler" göstergesi görünür kalır ve sekme kapatılırken tarayıcı onay ister. Tarayıcı yedeği dosyanın yerini tutmaz: "Reincarnate" düğmesine (Ctrl/Cmd+S) basın ve `akasha.html` dosyasını saklayın, ayrıca arada bir JSON dışa aktarın. Site verilerinin temizlenmesi tarayıcı yedeğini siler.

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Çevrimdışı akaşik kayıt: tüm kayıtlar gömülü olarak kendini yeniden vücuda getiren tek dosyalık bir HTML quine'i.

**Canlı:** https://chiuta.github.io/Akasha/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Akasha, tek bir `index.html` dosyası içinde kayıtların (düşünceler, olaylar, bilgiler, anılar, görüler, sorular) kişisel bir defteridir. Bir *quine*'dir: "Reincarnate" düğmesine bastığınızda uygulama, mevcut tüm kayıtlar dosyaya gömülü olarak kendisinin yeni bir kopyasını (`akasha.html`) yazar. Yeni dosya, uygulama artı verilerinizdir.

## Özellikler

- Başlık, kategori (Düşünce, Olay, Bilgi, Anı, Görü, Soru), "rezonans", etiketler ve basit biçimlendirmeli içerik (`**kalın**`, `*italik*`, `` `kod` ``, listeler, başlıklar) içeren kayıtlar.
- Arama, kategorilere ve etiketlere göre süzme, sıralama (Son değiştirilen, Son oluşturulan, Rezonans, Alfabetik).
- Kayıtları düzenleme, çoğaltma ve silme; "Arşiv" ve "İstatistikler" içeren bir menü (kayıtlar, sözcükler, benzersiz etiketler, kapsanan günler, kategorilere göre dağılım).
- "Kendi kodunu göster": uygulamanın yeniden vücut bulurken yazdığı kaynağın tamamını gösterir (kopyalama veya indirme).
- "Bütünlüğü denetle": sabit nokta özelliğini (baytı baytına aynı çıktıyla yeniden dışa aktarma), veri bloğunun tek olarak bulunmasını ve tüm kayıtların yeniden yüklenmesini doğrular.
- "JSON dışa aktar", "Markdown dışa aktar" (başlıkları alfabetik sırada tek bir `akasha-records.md` dosyası) ve "İçe aktar (JSON / .html)".
- Kayıtlar arası bağlantılar: içerikteki `[[Başlık]]`, bu başlığı taşıyan kayda bir bağlantıya dönüşür (büyük/küçük harf duyarsız; hedefi olmayan bağlantılar soluk gösterilir) ve ayrıntı görünümü bir "Şurada anıldı" listesi (geri bağlantılar) gösterir.
- Yazdırma: bir kaydın ayrıntı görünümündeki "Yazdır" düğmesi; siyah-beyaz yazdırma stili (menüsüz ve arka plansız).
- Açılıp kapatılabilen yıldızlı arka plan (koyu temada); açık tema sistem tercihini izler.
- Tarayıcıda kaydedilen otomatik yedek; dosyadan daha yeni değişiklikler için "Geri yükle / Yoksay" şeridi; kaydedilmemiş değişiklikler varsa kapatırken uyarı.
- Sağdan sola yazımı (ar, he, fa, ur) destekleyen, Romence dahil 58 dilde arayüz.

## Yeni özellikler (v1.1.0)

- **Sesli okuma** (tarayıcının konuşma sentezi, `speechSynthesis`, `FFF.tts` aracılığıyla): bir kaydın ayrıntı görünümünün altbilgisindeki düğme önce başlığı, sonra metni okur; ikinci tıklama durdurur; paneli kapatmak sesi durdurur. Ses dili arayüz dilini izler. Tarayıcıda o dil için ses yoksa (veya konuşma sentezi yoksa) bir ileti görünür ve hiçbir şey okunmaz. Seslerin kalitesi ve bulunabilirliği sisteme bağlıdır.
- **Bir kayıt için QR kodu**: ayrıntı görünümünden, en çok 1000 bayt olan bir QR oluşturulur (önek `akasha1:` + başlık, kategori, rezonans, etiketler ve metni içeren JSON). Daha uzun metin **bir uyarıyla kısaltılır** ("6300 karakterden X"); kodun sahip olmadığı hiçbir kapasite taklit edilmez. Menüden "Görüntüden QR oku" **yeni bir kayıt** ekler (var olanın üzerine yazmaz); içerik doğrulanır (kategori, rezonans, uzunluklar), bozuk JSON veya yabancı bir QR reddedilir.
- **Erişilebilirlik**: "Daha büyük metin" (yakınlaştırma 1,2) ve "Yüksek karşıtlık" (açık tema dahil) içeren bir panel; tercihler yerel olarak saklanır ve yeniden vücut bulan kopyalara gömülmez.
- **Kit**: "Şeffaflık" iletişim kutusu ve `.fff.json` yedeği (modüller `core`, `label`, `bundle`, `qr`, `tts`). Uygulama bir quine olduğundan, iletişim kutusu yeniden vücut bulan dosyadaki verilerin `localStorage` içine girmediğini ve dolayısıyla `.fff.json` yedeğinde bulunmadığını belirtir; doğruluk kaynağı "Reincarnate" olarak kalır.
- **Diller ve çeviriler**: Yeni metinler Romence ve İngilizce yazılmıştır; Macarca ve Almanca varyantları vardır, diğer diller yeni özellikler için İngilizceyi kullanır. Çeviriler (hu, de) otomatiktir ve **ana dili konuşanlarca doğrulanmamıştır**; kit 8 dilde metin içerir ve bunlar da ana dili konuşanlarca doğrulanmamıştır.

## Kullanım kılavuzu

1. `index.html` dosyasını bir tarayıcıda açın.
2. "Inscribe" düğmesine (veya `N` tuşuna) basın, başlığı, kategoriyi, rezonansı, etiketleri ve içeriği doldurun, ardından "Kaydet".
3. Arama alanıyla (`/` tuşu) arayın veya "Kategoriler" / "Etiketler" panelinden süzün; sırayı "Sırala" ile değiştirin.
4. Düzenlemek, çoğaltmak veya silmek için bir kaydı açın.
5. **Verilerinizi saklamak için:** "Reincarnate" düğmesine (`Ctrl+S` / `Cmd+S`) basın. Tarayıcı `akasha.html` dosyasını indirir; bir sonraki sefer o dosyayı açın, çünkü tüm kayıtları içerir.
6. Yedekler için: "JSON dışa aktar" menüsü; veri yüklemek için: "İçe aktar (JSON / .html)".
7. Dil için arayüzdeki dil seçiciyi ("Dil" etiketi) kullanın.
8. Diğer kısayollar: `Esc` iletişim kutusunu veya menüyü kapatır; bir alana yazarken tek tuşlu kısayollar (`N`, `/`) devre dışıdır.

## Gizlilik ve ağ

- "Sınırsız" kit (`fff-kit`, modüller `core, label, bundle, qr, tts`) `index.html` içine yapıştırılmıştır: hiçbir ağ isteği yapmaz. "Şeffaflık" iletişim kutusu (sürüme tıklayın) bildirilen ağı (0 harici istek), `localStorage` anahtarlarını, dosyanın SHA-256 değerini gösterir ve bir `.fff.json` yedeği sunar (isteğe bağlı olarak parolayla şifrelenmiş, AES-GCM). QR kodları yerel olarak oluşturulur ve okunur; okuma yalnızca kullanıcının seçtiği bir görüntüden yapılır, kamera kullanılmaz.
- Sesli okuma sistemin konuşma motorunu kullanır; bazı sistemler bunu üreticinin bir ağ hizmetine gönderebilir — uygulama bunu denetlemez.

- Uygulama hiçbir ağ çağrısı içermez (`fetch`, CDN veya harici kaynak yoktur) ve hiçbir üçüncü taraf sunucuyla bağlantı kurmaz.
- Veriler HTML dosyasının içindeki veri bloğunda tutulur (doğruluk kaynağı). Ayrıca `localStorage` otomatik bir yedek tutar (anahtar `akasha:autosave:v1`); yeniden vücut bulduktan sonra silinir.
- Analitik yoktur; uygulamanın kendisi "Telemetri: 0" ve "Bağımlılıklar: 0" gösterir.

## Yerel / çevrimdışı kullanım

`index.html` dosyasını indirin ve sunucu olmadan doğrudan dosya sisteminden (`file://`) açın. İnternet gerekmez.

## Lisans

Uygulamanın kodu ve yapısı için MIT lisansı — bkz. `LICENSE` dosyası. Dosyaya dahil edilen üçüncü taraf kütüphaneler kendi lisanslarını korur.

## Denetim

Denetim: 2026-10-10 — Playwright ve axe-core ile doğrulandı; kodda doğrulandı: `fetch`/CDN yok. Güvenilmeyen kayıtların içe aktarımı (`</script>`, `<img onerror>` içeren JSON) test edildi: metin kaçışlanır ve veri bloğu `<` → `<` ile serileştirilir. Düzeltildi: dar ekranda yan boşluklar (20 px) eksikti. Not: "Akasha/akaşik kayıt" adı yalnızca temaseldir — uygulama bir not alma aracıdır, ezoterik hiçbir iddiası yoktur.

## Geçmiş / Değişiklik günlüğü

### 1.1.6 — 2026-10-22
- fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu; dokunma hedefleri/metin düzeltildi

### 1.1.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama hırsızlığına (clickjacking) karşı koruma

### 1.1.4 — 2026-10-22

gerçek service worker ve manifest (https üzerinden sunulduğunda çevrimdışı başlar; kaydedilen dosya `file://` üzerinden yine çalışır); bir "Reincarnate" düğmesiyle kalıcı bir "kaydedilmemiş değişiklikler" göstergesi (daha önce yalnızca sekme kapatılırken uyarı vardı); bir kaydı silmek, engelleyici `confirm()` yerine satır içi bir iletişim kutusunda onay ister; "Şeffaflık" sürüm etiketi artık uygun bir dokunma hedefi. mobil ve erişilebilirlik iyileştirmeleri: metin en az 12 px ve dokunma hedefleri en az 24 px.

### 1.1.3 — 2026-10-22
- Sayfa başlığı (document.title) artık Romence kalmak yerine arayüz dilini izliyor (Akasha · slogan).

- 1.1.1 — 2026-10-18: kayıtları içe aktarmak artık "yıldızlar" tercihini değiştirmez (dosyadaki `meta.stars` yok sayılır); ilgili test.
- 1.1.0 — 2026-10-14: sesli okuma, bir kayıt için QR kodu (oluşturma + görüntüden okuma), erişilebilirlik paneli (daha büyük metin, yüksek karşıtlık; açık temada karşıtlık düzeltildi), "sınırsız" kit (Şeffaflık + `.fff.json` yedeği). Testler: `tests/fff-r8.test.mjs`.

- 1.0.4 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösteriliyor (altbilgi, çevrilmiş etiketle).
- v1.0.3: otomatik **açık tema** (`prefers-color-scheme: light`; koyu varsayılan olarak kalır; elle geçiş yok, dolayısıyla çevrilecek yeni metin yok); yıldızlı arka plan açık temada gizlenir. Metindeki kategori renkleri artık CSS değişkenleridir (`--cat`), karşıtlık için açık temada koyulaştırılır. Düzeltildi: kaynak kodu kutusu ("Kendi kodunu göster") klavyeyle kaydırılamıyordu (artık `tabindex="0"` ve bir adı var). CSP özeti yeniden hesaplandı; "Bütünlüğü denetle" her iki temada da başarılı; axe-core = iletişim kutuları dahil, her iki temada 1280 ve 360 px'te 0 ihlal.
- v1.0.2: listedeki önizleme artık sözcüklerdeki kısa çizgileri silmiyor (örn. "re-export"), yalnızca satır başındaki işaretleri siliyor; "Markdown dışa aktar", "Şurada anıldı" ile `[[Başlık]]` bağlantıları, "Yazdır" düğmesi ve bir yazdırma stili eklendi (yeni metinler 7 dilde; diğerleri İngilizceyi kullanır). CSP: özet yeniden hesaplandı.
- Erişilebilirlik: "Akasha" başlığı h1, yan paneller h2, kayıtlar artık `<article>` üzerinde `role="button"` kullanmıyor (artık `<div>`), yıldız canvas'ı ekran okuyuculardan gizlendi; axe-core = 1280 ve 360 px'te 0 ihlal.
- Bir CSP ilkesi eklendi (`<meta>`: betikler yalnızca özetle, `connect-src 'none'`); "Quine bütünlüğü" (sabit nokta) denetimi başarılı kalır.
- `<script …` metni içeren bir kaydın önizlemesi yorumlanmak yerine düz metin olarak (kaçışlanmış) gösterilir; kısaltılması yalnızca görseldir.

## Yazar

Alexio — Alexandru-Ionuț Chiuță. İletişim: alexio@trom.tf

## İngilizce özet

Akasha, tek dosyalık çevrimdışı bir "akaşik kayıt"tır: "Reincarnate" (Ctrl/Cmd+S) ile, tüm kayıtlar gömülü olarak kendisinin yeni bir kopyasını yazan bir quine. Arama, etiketler, kategoriler, JSON içe/dışa aktarma, bütünlük denetimi ve 58 dilde arayüz sunar. Hiçbir ağ isteği yapmaz; tarayıcıda localStorage içinde otomatik bir yedek tutulur.
