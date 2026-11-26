/**
 * ============================================================================
 * FRW TEKNOLOJİ - İNTERAKTİF SÜREÇ SİMÜLATÖRÜ (teknoloji.js)
 * Süreç otomasyonu ve fatura entegrasyon adımlarını interaktif canlandırır.
 * Kod yerine zengin, kullanıcı dostu operasyonel açıklamalar sunar.
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  initTechSimulator();
});

const simulatorStages = {
  step1: {
    title: "1. Adım: E-Belge Girişi & OCR Ön İşleme",
    desc: "GİB portalından veya e-posta servisinden gelen UBL 2.1 e-faturalar ve PDF irsaliyeler FRW kuyruğuna alınır. OCR motoru fatura numarasını, VKN ve satır kalemlerini 12 ms içinde hatasız ayrıştırır.",
    stats: "Ortalama İşlem Süresi: 14 ms | Doğruluk Oranı: %99.9",
    badge: "✓ Belge Ayrıştırma Başarılı",
    details: [
      { label: "Belge Türü", value: "UBL 2.1 E-Fatura / E-İrsaliye" },
      { label: "Fatura Referansı", value: "FRW202600004819" },
      { label: "Tedarikçi Doğrulaması", value: "VKN: 3849102847 (Onaylı Mükellef)" },
      { label: "Toplam Belge Tutarı", value: "148.250,00 TRY" },
      { label: "OCR Ayrıştırma Hızı", value: "12 ms (Karakter tanıma hatasız)" }
    ],
    note: "GİB mühür ve zaman damgası doğrulandı, belge kuyrukta beklemesiz olarak 3 yollu akıllı mutabakat motoruna iletildi."
  },
  step2: {
    title: "2. Adım: 3 Yollu Akıllı Mutabakat",
    desc: "FRW kural motoru; gelen faturadaki kalemleri sistemdeki Satın Alma Siparişi (PO) ve Depo Kabul İrsaliyesi ile eşleştirir. Miktar veya birim fiyat farkı %0.01 toleransı aşarsa otomatik uyarı bayrağı kaldırılır.",
    stats: "Eşleşme Durumu: %100 Uyumlu | Tolerans Farkı: 0,00 TRY",
    badge: "✓ 3 Yollu Eşleşme Onaylandı",
    details: [
      { label: "Satın Alma Siparişi (PO)", value: "PO-88412 (8 Kalem Tam Eşleşti)" },
      { label: "Depo Kabul İrsaliyesi", value: "IRS-99120 (Fiziki Teslimat Tam)" },
      { label: "Fiyat Farkı Toleransı", value: "%0.00 (Sözleşme fiyatıyla birebir)" },
      { label: "Mükerrer Kontrolü", value: "%100 Başarılı (Daha önce girilmedi)" },
      { label: "Algoritmik Kontrol", value: "Vergi Tevkifatı & KDV Otomatik Doğrulandı" }
    ],
    note: "Satın alma şartnamesine ve depo irsaliyesine tam uyum sağlandı. İnsan hatasına yer bırakmadan onay zincirine yönlendirildi."
  },
  step3: {
    title: "3. Adım: Dinamik Onay Zinciri & Delegasyon",
    desc: "Fatura tutarı şirket içi yetki matrisine göre ilgili departman müdürünün ve CFO'nun mobil onayına iletilir. İzinli olan yöneticiler için otomatik vekil atama mekanizması devreye girer.",
    stats: "Onaylayan: Finans Direktörü | Onay Süresi: 2 Dakika",
    badge: "✓ Yönetici Mobil Onayı Alındı",
    details: [
      { label: "Yetki Seviyesi", value: "Kategori 3 - Üst Düzey Yönetici Onayı" },
      { label: "Yetkili Onaylayan", value: "Finans Direktörü (CFO)" },
      { label: "Onay Kanalı", value: "FRW Mobil Uygulaması (Biyometrik Doğrulama)" },
      { label: "Onay Zaman Damgası", value: "Anlık Elektronik İmza (15:30:12)" },
      { label: "Süre Tasarrufu", value: "3 Günlük Manuel Döngü 2 Dakikaya İndi" }
    ],
    note: "Departman onay hiyerarşisi eksiksiz işletildi. İlgili yöneticinin onay vermesiyle birlikte muhasebeleşme fazına geçildi."
  },
  step4: {
    title: "4. Adım: ERP Aktarımı & Açık Bankacılık",
    desc: "Onaylanan belge otomatik olarak SAP veya Logo ERP sisteminde yevmiye kaydına dönüştürülür. Vade gününde ödenmek üzere açık bankacılık API'si üzerinden otomatik havale/EFT talimatı hazırlanır.",
    stats: "ERP Senkronizasyonu: Başarılı | Banka Talimatı: Hazırlandı",
    badge: "✓ ERP & Banka Senkronizasyonu Onaylandı",
    details: [
      { label: "Entegre ERP Sistemi", value: "SAP S/4HANA & Logo Tiger Çift Yönlü" },
      { label: "Yevmiye Fiş No", value: "YEV-2026-88194 (Otomatik Oluşturuldu)" },
      { label: "Ödeme Vade Tarihi", value: "01.11.2026 (Planlandı)" },
      { label: "Açık Bankacılık Köprüsü", value: "Anlık Transfer Protokolü (Aktif)" },
      { label: "Denetim İzi (Audit Log)", value: "Blokzincir Uyumlu Dijital İmza Kaydı" }
    ],
    note: "Belge muhasebe yevmiye defterine hatasız işlendi. Vade günü için banka transfer emri otomatik olarak kuyruğa alındı."
  }
};

function initTechSimulator() {
  const stepBtns = document.querySelectorAll(".sim-step-btn");
  const titleEl = document.getElementById("sim-stage-title");
  const descEl = document.getElementById("sim-stage-desc");
  const statsEl = document.getElementById("sim-stage-stats");
  const badgeEl = document.getElementById("sim-stage-badge");
  const detailsEl = document.getElementById("sim-stage-details");

  if (!stepBtns.length || !titleEl || !detailsEl) return;

  function renderStage(stepKey) {
    const data = simulatorStages[stepKey];
    if (!data) return;

    // Başlık ve açıklamaları güncelle
    titleEl.textContent = data.title;
    descEl.textContent = data.desc;
    statsEl.textContent = data.stats;

    // Rozet güncelle
    if (badgeEl) {
      badgeEl.textContent = data.badge;
    }

    // Açıklama listesini güncelle
    let listHTML = "";
    data.details.forEach((item) => {
      listHTML += `<li><span>${item.label}:</span> <strong>${item.value}</strong></li>`;
    });

    if (data.note) {
      listHTML += `<li class="sim-details-note"><span>Sistem Notu:</span> ${data.note}</li>`;
    }

    detailsEl.innerHTML = listHTML;
  }

  // İlk yüklemede Adım 1'i göster
  renderStage("step1");

  stepBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const stepKey = btn.getAttribute("data-step");

      // Buton aktiflik sınıfı
      stepBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Ekranı güncelle
      renderStage(stepKey);
    });
  });
}
