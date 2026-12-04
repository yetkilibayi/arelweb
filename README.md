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

**FRW Teknoloji**, kurumsal işletmelerin departmanlar arasındaki onay zincirlerini dijitalleştiren, GİB e-fatura/e-irsaliye akışlarını ERP sistemlerine (SAP, Logo, Netsis, Mikro vb.) anlık aktaran ve finansal mutabakatları otomatikleştiren B2B süreç ve finans platformunu tanıtan çok sayfalı, mobil uyumlu bir web projesidir.

### 🎯 Çözülen Temel İhtiyaçlar
1. **Zaman Kaybının Önlenmesi:** Manuel fatura onay süreçleri ortalama 3–7 iş günü sürerken, algoritmik iş akışı yaklaşımıyla onay süresinin **15 dakikaya** indirilmesi hedeflenir (%65 operasyonel hız artışı).
2. **Hata Oranının Azaltılması:** Fatura, irsaliye ve satın alma siparişleri arasında **3 yollu eşleşme (3-Way Matching)** mantığıyla mükerrer ve hatalı ödemelerin önüne geçilmesi anlatılır.
3. **Uçtan Uca Entegrasyon:** Onaylanan belgelerin ERP yevmiye kayıtlarına aktarılması ve açık bankacılık üzerinden ödeme süreçlerinin modellenmesi sunulur.

---

## 📑 Sayfa Yapısı ve Site Haritası (6 Sayfa)

Proje, rubrikte talep edilen asgari 3 sayfa şartını aşarak **6 semantik HTML5 sayfasından** oluşmaktadır:

1. **[Ana Sayfa (index.html)](https://yetkilibayi.github.io/arelweb/index.html):**  
   Platform vizyonu, süreç monitörü görsel kartı, özet özellik kartları, 4 adımlı çalışma şeması, sistem durum yan paneli (`<aside>`) ve başarı metrikleri.
2. **[Hakkımızda (hakkimizda.html)](https://yetkilibayi.github.io/arelweb/hakkimizda.html):**  
   Kurumsal hikâye, misyon/vizyon, temel değerler, yönetim & mühendislik liderleri, kilometre taşları zaman çizelgesi ve akreditasyonlar (`#akreditasyonlar`).
3. **[FRW Teknoloji & Simülatör (teknoloji.html)](https://yetkilibayi.github.io/arelweb/teknoloji.html):**  
   BPMN 2.0, E-Fatura ve ERP modül kartları, **İnteraktif 4 Adımlı Akış Simülatörü** ve geleneksel süreçle karşılaştırmalı teknik tablo.
4. **[Çözümler & Sektörel Paketler (cozumler.html)](https://yetkilibayi.github.io/arelweb/cozumler.html):**  
   Üretim & Sanayi, Perakende & E-Ticaret, Lojistik & Tedarik Zinciri ve Grup Şirketleri/Finans paketleri ile Bulut/Hibrit/On-Premise dağıtım modelleri.
5. **[Müşteri Memnuniyeti & Yorumlar (musteri-memnuniyeti.html)](https://yetkilibayi.github.io/arelweb/musteri-memnuniyeti.html):**  
   Memnuniyet ve NPS metrikleri, **Sektöre Göre Dinamik Filtreleme**, **Puana Göre Sıralama**, doğrulamalı **Yeni Yorum Ekleme Formu**, `localStorage` kalıcı yorum saklama ve KVKK uyumlu isim maskeleme (`K*** Ö***`).
6. **[İletişim & Demo Talebi (iletisim.html)](https://yetkilibayi.github.io/arelweb/iletisim.html):**  
   Regex ve alan bazlı doğrulamaya sahip canlı demo talep formu, **Dinamik Tasarruf (ROI) Hesaplayıcı**, interaktif SSS akordeonu ve merkez ofis bilgileri.

---

## 🛠️ Kullanılan Teknolojiler ve Araçlar

| Katman | Teknoloji / Araç | Kullanım Amacı |
| :--- | :--- | :--- |
| **İskelet (Markup)** | **HTML5 (Semantik)** | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>` etiketleri ve erişilebilir form/ARIA nitelikleri. |
| **Stil & Tasarım** | **CSS3 (Özel Tasarım Sistemi)** | `:root` değişkenleri (`css/base.css`), **CSS Grid**, **Flexbox** ve sayfa bazlı harici CSS dosyaları (harici CSS framework kullanılmamıştır). |
| **Responsive (Mobil)** | **Media Queries** | Masaüstü, tablet ve mobil cihazlar (`992px`, `991px`, `768px`, `640px`, `480px`, `360px`) için uyarlanmış düzen ve dokunma hedefleri. |
| **Dinamizm & Mantık** | **JavaScript (Vanilla ES6+)** | Olay dinleyicileri (`click`, `input`, `change`, `blur`, `submit`), dizi metotları (`split`, `filter`, `map`, `sort`, `forEach`), Regex doğrulamaları ve `FRW_DEVTOOLS` konsol yardımcısı. |
| **Kalıcı Bellek** | **Web Storage (`localStorage`)** | Müşteri Memnuniyeti sayfasında eklenen yeni değerlendirmelerin sayfa yenilense dahi tarayıcıda saklanması (`musteri.js`). |
| **Geliştirme & Yayın** | **VS Code, Live Server, Git & GitHub Pages** | Yerel geliştirme, tarayıcı DevTools testleri, sürüm kontrolü ve canlı yayın. |

---

## ⚡ Öne Çıkan İnteraktif Özellikler

- 🎮 **İnteraktif Akış Simülatörü (`teknoloji.js`):**  
  Faturanın sisteme girişinden ERP & banka aktarımına kadar olan 4 adımı (`1. Fatura Girişi`, `2. Akıllı Mutabakat`, `3. Onay Zinciri`, `4. ERP & Ödeme`) kullanıcı tıklamasına göre anlık günceller.
- 🧮 **Dinamik Tasarruf Hesaplayıcı / ROI (`iletisim.js`):**  
  Aylık fatura adedi slider ile değiştirildiğinde kazanılan aylık çalışma saatini ve tahmini TL bazlı maliyet tasarrufunu anlık hesaplar.
- ⭐ **Müşteri Yorum Sistemi, Sıralama & `localStorage` (`musteri.js`):**  
  Yorumları sektörlere göre filtreler, puana göre sıralar, doğrulamalı formdan gelen yeni yorumları `localStorage` ile kalıcı olarak kaydeder ve isimleri otomatik olarak `A*** Y***` biçiminde maskeler.
- 📋 **Anlık Form Doğrulama (`iletisim.js` & `musteri.js`):**  
  Ad-soyad, kurumsal e-posta (Regex), telefon ve şirket/yorum alanlarını `blur`, `input` ve `submit` olaylarında denetleyerek hatalı alanları görsel olarak uyarır.
- ❓ **Dinamik SSS Akordeonu (`iletisim.js`) & Sayfa Geçiş Çubuğu (`main.js`):**  
  Sıkça sorulan soruları açıp kapatan akordeon ve sayfalar arası geçişlerde üst ilerleme çubuğu animasyonu sunar.

---

## 💡 Vaka Çalışması: Karşılaşılan Zorluklar ve Çözümler (Case Study)

> *“Ne yapmak istedim, hangi zorlukla karşılaştım, nasıl çözdüm?”*

### 1. Zorluk: Mobilde CSS Grid ve Tablo Taşması (Horizontal Overflow)
- **Sorun:** `teknoloji.html` sayfasındaki karşılaştırma tablosunda geniş hücreler (`white-space: nowrap`) yer aldığından, CSS Grid'in varsayılan `min-width: auto` davranışı nedeniyle grid sütunu dar ekranlarda genişleyip yatay taşmaya yol açıyordu.
- **Çözüm:** `.main-content-column` ve `.page-layout-with-aside` elemanlarına `min-width: 0; width: 100%;` kuralları tanımlandı. Tablo kapsayıcısına `overflow-x: auto; -webkit-overflow-scrolling: touch;` eklendi ve mobilde dokunmatik kaydırma ipucu gösterildi.

### 2. Zorluk: Sonradan Eklenen Yorumların Filtre Dışında Kalması
- **Sorun:** `musteri.js` ilk sürümünde `.review-card` listesi sayfa yüklendiğinde yalnızca bir kez seçildiği için formdan sonradan eklenen yeni yorumlar filtre butonlarına tıklandığında filtrelenmiyordu.
- **Çözüm:** Filtreleme ve puana göre sıralama işlemi `applyFilterAndSort()` fonksiyonunda birleştirildi; kartlar her işlemde DOM'dan güncel olarak okunarak hem filtreleme hem sıralama dinamik hâle getirildi ve yeni yorumlar `localStorage` ile kalıcı kılındı.

### 3. Zorluk: Metin Kutularının (Textarea) Kontrolsüz Büyümesi
- **Sorun:** İletişim sayfasındaki not alanı fare veya dokunmatik ile boyutlandırıldığında kart düzenini bozabiliyordu.
- **Çözüm:** `resize: none !important;`, sabit yükseklik ve `overflow-y: auto;` tanımlanarak taşma engellendi.

---

## 💻 Yerel Geliştirme ve Çalıştırma

```bash
git clone https://github.com/yetkilibayi/arelweb.git
cd arelweb
code .
```
VS Code üzerinde `index.html` dosyasına sağ tıklayıp **"Open with Live Server"** seçeneği ile tüm sayfaları test edebilirsiniz.

---

## 📂 Dosya ve Dizin Hiyerarşisi

```text
arelweb/
├── index.html                  # Ana Sayfa (Platform Özeti & Vizyon)
├── hakkimizda.html             # Hakkımızda (Tarihçe, Liderler, Değerler, Akreditasyonlar)
├── cozumler.html               # Çözümler & Sektörel Paketler
├── teknoloji.html              # FRW Motoru, Simülatör & Karşılaştırma Tablosu
├── musteri-memnuniyeti.html    # Yorumlar, Filtreleme, Sıralama & Değerlendirme Formu
├── iletisim.html               # Canlı Demo Talebi Formu, ROI Hesaplayıcı & SSS
├── README.md                   # Proje Dokümantasyonu
├── LICENSE                     # Lisans Dosyası
│
├── css/
│   ├── base.css                # Ortak Tasarım Sistemi, Tipografi, Bölüm Başlıkları, Header/Footer
│   ├── index.css               # Ana Sayfaya Özel Kart ve Grid Stilleri
│   ├── hakkimizda.css          # Zaman Çizelgesi ve Ekip Kartı Stilleri
│   ├── cozumler.css            # Sektörel Paketler ve Dağıtım Modelleri Stilleri
│   ├── teknoloji.css           # Simülatör ve Karşılaştırma Tablosu Stilleri
│   ├── musteri-memnuniyeti.css # Yorum Listesi, Araç Çubuğu ve Form Stilleri
│   └── iletisim.css            # Demo Formu, ROI Slider ve SSS Stilleri
│
├── js/
│   ├── main.js                 # Sayfa Geçiş Çubuğu, Mobil Menü, Aktif Link & DevTools Yardımcısı
│   ├── teknoloji.js            # 4 Adımlı İnteraktif Akış Simülatörü Mantığı
│   ├── musteri.js              # Yorum Filtreleme, Sıralama, localStorage, Doğrulama & Maskeleme
│   └── iletisim.js             # Form Doğrulama (Regex), ROI Hesaplayıcı & SSS Akordeonu
│
└── assets/
    └── icons/
        └── frw.logo.jpg        # Kurumsal FRW Teknoloji Logosu
```

---

## 🎓 Kaynakça, Akademik Beyan ve Değerlendirme Kriterleri

- **Özgünlük Beyanı:** Bu proje, İstanbul Arel Üniversitesi Web Programlama dersi final projesi gereksinimlerine uygun olarak harici CSS/JS şablonu veya framework (Bootstrap vb.) kullanılmadan özgün şekilde tasarlanmış ve kodlanmıştır.
- **Görsel ve İkon Kaynakları:** Marka logosu yerel `assets/icons/frw.logo.jpg` dosyasıdır; arayüz ikonları satır içi (inline) SVG ve standart sistem emojileri ile oluşturulmuştur.
- **Yapay Zekâ ve Araç Desteği:** Geliştirme sırasında kod inceleme, hata ayıklama ve dokümantasyon/rapor düzenleme aşamalarında yapay zekâ asistanından destek alınmıştır.
- **Konsol Hata Denetimi:** Tüm sayfalarda tarayıcı konsolu (F12 Console) hatasız çalışmaktadır.

---
*© 2026 FRW Teknoloji Bilişim A.Ş. — İstanbul Arel Üniversitesi Bilgisayar Programcılığı Final Projesi*
