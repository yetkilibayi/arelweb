# 🚀 FRW Teknoloji | Bütünleşik İş Akışı, Süreç Otomasyonu ve Finans Entegrasyon Platformu

> **T.C. İstanbul Arel Üniversitesi — Meslek Yüksekokulu**  
> **Bilgisayar Programcılığı Programı**  
> **Öğrenci Numarası:** 251030057
> **Öğrenci İsmi Soyismi:** Muhammed Mustafa ŞENSOY
> **Ders:** MBLP213 — Web Programlama (Dönem Sonu Final Projesi)  
> **Öğretim Elemanı:** Öğr. Gör. Betül IŞIK  
> **Akademik Yıl / Dönem:** 2026–2027 Güz  

---

## 🌐 Canlı Yayın ve Bağlantılar

- **🔗 Canlı Site (GitHub Pages):** [https://yetkilibayi.github.io/arelweb/](https://yetkilibayi.github.io/arelweb/)  
- **📁 GitHub Kaynak Kodu Deposu:** [https://github.com/yetkilibayi/arelweb](https://github.com/yetkilibayi/arelweb)  

---

## 📌 Proje Hakkında ve Problem Tanımı

**FRW Teknoloji**, kurumsal işletmelerin departmanlar arasındaki onay zincirlerini dijitalleştiren, GİB e-fatura/e-irsaliye akışlarını ERP sistemlerine (SAP, Logo, Netsis vb.) anlık aktaran ve finansal mutabakatları insan müdahalesine gerek kalmadan tamamlayan yeni nesil bir B2B süreç ve finans motoru web platformudur.

### 🎯 Çözülen Temel İhtiyaçlar:
1. **Zaman Kaybının Önlenmesi:** Manuel fatura onay süreçleri ortalama 3–7 iş günü sürerken, algoritmik iş akış motoruyla süre **15 dakikaya** indirilmektedir (%65 zaman tasarrufu).
2. **Hata Oranının Sıfırlanması:** Fatura, irsaliye ve sipariş fişleri arasında otomatik **3 yollu eşleşme (3-Way Matching)** yapılarak mükerrer ve hatalı ödemeler %100 engellenmektedir.
3. **Uçtan Uca Entegrasyon:** Onaylanan tüm belgeler tek tıkla veya API üzerinden ERP sistemlerine (yevmiye defterine) aktarılmakta, açık bankacılık protokolleriyle otomatik ödeme emrine dönüştürülmektedir.

---

## 📑 Sayfa Yapısı ve Site Haritası (6 Sayfa)

Proje, rubrikte talep edilen asgari 3 sayfa kuralını aşarak **6 tam teşekküllü, semantik sayfadan** oluşmaktadır:

1. **[Ana Sayfa (index.html)](https://yetkilibayi.github.io/arelweb/index.html):**  
   Platform vizyonu, canlı sayaçlar, özet özellik kartları, 4 adımlı süreç şeması, referanslar ve kurumsal çağrı (CTA) alanları.
2. **[Hakkımızda (hakkimizda.html)](https://yetkilibayi.github.io/arelweb/hakkimizda.html):**  
   Kurumsal tarihçe, misyon/vizyon, şirket değerleri, organizasyonel liderlik kadrosu ve teknik sertifikasyonlar (ISO 27001, GİB).
3. **[Çözümler & Modüller (cozumler.html)](https://yetkilibayi.github.io/arelweb/cozumler.html):**  
   Süreç orkestrasyonu, e-dönüşüm köprüsü, açık bankacılık modülü ve sektörel (üretim, perakende, lojistik, sağlık) kullanım senaryoları.
4. **[FRW Teknoloji & Simülatör (teknoloji.html)](https://yetkilibayi.github.io/arelweb/teknoloji.html):**  
   Mimari altyapı detayları, **İnteraktif 4 Adımlı Süreç Simülatörü (JSON Payload Önizleme)** ve geleneksel süreçle karşılaştırmalı teknik spesifikasyon tablosu.
5. **[Müşteri Memnuniyeti & Yorumlar (musteri-memnuniyeti.html)](https://yetkilibayi.github.io/arelweb/musteri-memnuniyeti.html):**  
   Canlı müşteri deneyimleri, **Sektör Bazlı Dinamik Filtreleme**, **Puana Göre Sıralama**, **Yeni Yorum Ekleme Formu**, gerçek zamanlı puan ortalaması hesabı ve KVKK uyumlu isim maskeleme (`K*** Ö***`).
6. **[İletişim & Demo Talebi (iletisim.html)](https://yetkilibayi.github.io/arelweb/iletisim.html):**  
   Regex doğrulamalı interaktif canlı demo talep formu, **Dinamik ROI Tasarruf Hesaplayıcı (Slider)**, interaktif SSS akordeonu ve ofis lokasyon bilgileri.

---

## 🛠️ Kullanılan Teknolojiler ve Standartlar

| Katman | Teknoloji / Kütüphane | Kullanım Amacı |
| :--- | :--- | :--- |
| **İskelet (Markup)** | **HTML5 (Pure Semantic)** | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<figure>`, `<blockquote>`, `<time>` etiketleriyle %100 standart uyumu. |
| **Stil & Tasarım** | **CSS3 (Custom Design System)** | `:root` CSS değişkenleri, **CSS Grid** ve **Flexbox** mimarisi. Sıfır harici CSS framework (Saf, performans odaklı el yazımı kod). |
| **Responsive (Mobil)** | **Media Queries** | Masaüstü, laptop, tablet ve akıllı telefonlar (`991px`, `768px`, `480px`, `360px`) için özel dokunmatik optimizasyonlar. |
| **Dinamizm & Mantık** | **JavaScript (Vanilla ES6+)** | Olay dinleyicileri (`click`, `input`, `change`, `submit`, `scroll`), modüler fonksiyonlar, dizi metotları (`filter`, `sort`, `forEach`), regex doğrulamaları. |
| **Kalıcı Bellek** | **Web Storage (localStorage)** | Kullanıcı çerez onayı ve oturum tercihlerinin sayfalar yenilense dahi tarayıcıda saklanması. |
| **Sürüm Kontrolü** | **Git & GitHub** | GitHub Pages barındırma ve commit geçmişi. |

---

## ⚡ Öne Çıkan İnteraktif Özellikler

- 🎮 **İnteraktif Akış Simülatörü (`teknoloji.js`):**  
  Faturanın sisteme girişinden banka ödemesine kadar olan 4 adımı (`Fatura Girişi`, `Akıllı Mutabakat`, `Onay Zinciri`, `ERP & Ödeme`) kullanıcı etkileşimiyle anlık simüle eder, ilgili JSON yükünü ekrana dinamik basar.
- 🧮 **Dinamik Tasarruf Hesaplayıcı / ROI (`iletisim.js`):**  
  Aylık fatura adedi slider ile değiştirildiğinde, personelin manuel operasyonuna kıyasla kazanılan **çalışma saati** ve **TL cinsinden tasarruf miktarını** canlı matematiksel formülle hesaplar.
- ⭐ **Müşteri Yorum Sistemi & KVKK Maskeleme (`musteri.js`):**  
  Yorumları finans, lojistik, üretim sektörlerine göre filtreler; puana göre sıralar; yeni form gönderildiğinde yıldız dağılımını canlı günceller. Müşteri adları gizlilik gereği otomatik olarak `A*** Y***` şeklinde maskelenir.
- 📋 **Kapsamlı Form Doğrulama (`iletisim.js`):**  
  Ad-soyad (min. 3 karakter), kurumsal e-posta (regex), telefon (min. 10 hane) ve şirket adı alanlarını gerçek zamanlı denetler; hatalı alanları kırmızı çerçeve ve açıklama mesajıyla belirtir.
- ❓ **Dinamik SSS Akordeonu:**  
  Kullanıcı sorulara tıkladığında cevap kartları yumuşak bir animasyonla açılıp kapanır.
- 🍪 **Çerez Tercihi & Canlı Ziyaretçi Sayacı (`main.js`):**  
  `localStorage` entegrasyonuyla çerez bildirimini bir kez onaylatan mekanizma ve gerçek zamanlı aktif kullanıcı simülasyonu.

---

## 💡 Vaka Çalışması: Karşılaşılan Zorluklar ve Çözümler (Case Study)

> *“Ne yapmak istedim, hangi zorlukla karşılaştım, nasıl çözdüm?”*

### 1. Zorluk: Mobilde CSS Grid ve Tablo Taşması (Horizontal Overflow)
- **Sorun:** Karşılaştırma tablosundaki hücrelerde (`white-space: nowrap`) geniş içerikler yer aldığından, CSS Grid'in varsayılan `min-width: auto` davranışı nedeniyle grid sütunu mobilde 650px genişliğe fırlıyor ve telefonlarda yatay taşmaya yol açıyordu.
- **Çözüm:** `.main-content-column` ve `.page-layout-with-aside` elemanlarına `min-width: 0; width: 100%;` kuralları tanımlandı. Tablo kapsayıcısına bağımsız `-webkit-overflow-scrolling: touch;` eklendi ve kullanıcıya dokunmatik kaydırma ipucu (`👈 Tabloyu yana kaydırarak inceleyebilirsiniz 👉`) sağlandı.

### 2. Zorluk: Metin Kutularının (Textarea) Kontrolsüz Büyümesi
- **Sorun:** İletişim sayfasındaki "Notunuz" alanı, masaüstünde ve mobilde fare/dokunmatik tutamaç çekildiğinde orantısız şekilde büyüyüp sayfa düzenini bozuyordu.
- **Çözüm:** `resize: none !important;` atanarak serbest boyutlandırma kilitlendi; masaüstünde `110px`, mobilde `90px` sabit yükseklik ve `overflow-y: auto` tanımlanarak uzun metinlerin kendi içinde kayması sağlandı.

### 3. Zorluk: Yan Panel Liste Elemanlarının Mobilde Sıkışması
- **Sorun:** `base.css` içindeki `.aside-list li { display: flex; }` kuralı nedeniyle etiket (`<strong>`) ile açıklama metni yan yana iki dar sütuna sıkışıyor ve kelimeler tek tek alt satıra kırılıyordu.
- **Çözüm:** Medya sorgularında liste elemanları `display: block;` ve kalın etiketler `display: inline;` yapılarak açıklamaların başlıkla birlikte akıcı bir paragraf olarak okunması sağlandı.

---

## 💻 Yerel Geliştirme ve Çalıştırma

Projeyi bilgisayarınızda çalıştırmak için:

1. Depoyu klonlayın veya indirin:
   ```bash
   git clone https://github.com/yetkilibayi/arelweb.git
   ```
2. Klasörü **VS Code** ile açın:
   ```bash
   cd arelweb
   code .
   ```
3. VS Code üzerinde `index.html` dosyasına sağ tıklayıp **"Open with Live Server"** seçeneğini kullanın.
4. Tarayıcınızda `http://127.0.0.1:5500/index.html` adresinden tüm sayfaları ve etkileşimleri test edebilirsiniz.

---

## 📂 Dosya ve Dizin Hiyerarşisi

```text
arelweb/
├── index.html                  # Ana Sayfa (Platform Özeti & Vizyon)
├── hakkimizda.html             # Hakkımızda (Tarihçe, Liderlik, Değerler)
├── cozumler.html               # Çözümler & Sektörel Modüller
├── teknoloji.html              # FRW Motoru, Simülatör & Teknik Tablo
├── musteri-memnuniyeti.html    # Yorumlar, Filtreleme & Yıldız Grafiği
├── iletisim.html               # Canlı Demo Talebi, Form & ROI Hesaplayıcı
├── README.md                   # Proje Tanıtımı, Rehber & Dokümantasyon
├── LICENSE                     # Açık Kaynak Lisans Dosyası
│
├── css/
│   ├── base.css                # Ortak Tasarım Sistemi, Tipografi, Header/Footer
│   ├── index.css               # Ana Sayfaya Özel Kart ve Grid Stilleri
│   ├── hakkimizda.css          # Zaman Çizelgesi ve Ekip Kartı Stilleri
│   ├── cozumler.css            # Modül Gridleri ve Mimari Şema Stilleri
│   ├── teknoloji.css           # Simülatör, Kod Bloğu ve Tablo Stilleri
│   ├── musteri-memnuniyeti.css # Yorum Listesi, Yıldız Grafiği ve Form Stilleri
│   └── iletisim.css            # Demo Formu, ROI Slider ve SSS Stilleri
│
├── js/
│   ├── main.js                 # Mobil Menü, Çerez İzni, Ziyaretçi Sayacı
│   ├── teknoloji.js            # 4 Adımlı İnteraktif Akış Simülatörü Mantığı
│   ├── musteri.js              # Yorum Filtreleme, Sıralama, Yeni Yorum ve Maskeleme
│   └── iletisim.js             # Form Doğrulama (Regex), ROI Hesaplayıcı, SSS Akordeon
│
└── assets/
    └── icons/
        └── frw.logo.jpg        # Kurumsal FRW Teknoloji Vektörel/Görsel Logosu
```

---

## 🎓 Akademik Beyan ve Değerlendirme Kriterleri

- **Özgünlük Beyanı:** Bu proje, İstanbul Arel Üniversitesi Web Programlama dersi final projesi gereksinimlerine tam uyumlu olarak özgün şekilde tasarlanmış ve kodlanmıştır.
- **Konsol Hata Denetimi:** Sayfaların hiçbirinde konsol (Console) hatası veya kırık kaynak bağlantısı bulunmamaktadır.
- **W3C Standartları:** HTML5 semantik etiketleme ve modern CSS3 değişken standartları gözetilmiştir.

---
*© 2026 FRW Teknoloji Bilişim A.Ş. — İstanbul Arel Üniversitesi Bilgisayar Programcılığı Final Projesi*
