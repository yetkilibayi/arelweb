/**
 * ============================================================================
 * FRW MÜŞTERİ MEMNUNİYETİ VE REFERANSLAR (musteri.js)
 * Dinamik Yorum Filtreleme, Canlı Değerlendirme Ekleme & Müşteri Bilgisi Maskeleme
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  initMaskExistingNames();
  initTestimonialFilter();
  initFeedbackForm();
});

/**
 * Müşteri İsmi Maskeleme Fonksiyonu
 * İsim baş harfi sonrası yıldız (*), soyisim baş harfi sonrası yıldız (*) olacak şekilde maskeler.
 * Örn: "Kemal Özdemir" -> "K*** Ö***"
 * Örn: "Ayşe Gül Yılmaz" -> "A*** G*** Y***"
 */
function maskCustomerName(fullName) {
  if (!fullName || typeof fullName !== "string") return "";
  return fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => {
      const firstChar = part.charAt(0).toLocaleUpperCase("tr-TR");
      return firstChar + "***";
    })
    .join(" ");
}

/**
 * Sayfadaki mevcut yorum kartlarındaki müşteri isimlerini kontrol eder ve maskeler
 */
function initMaskExistingNames() {
  const authorNames = document.querySelectorAll(".review-card .author-info h5");
  authorNames.forEach((h5) => {
    const rawText = h5.textContent.trim();
    if (!rawText.includes("*")) {
      h5.textContent = maskCustomerName(rawText);
    }
  });
}

/**
 * Sektöre Göre Yorum Filtreleme Motoru
 */
function initTestimonialFilter() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const reviewCards = document.querySelectorAll(".review-card");

  if (!filterBtns.length || !reviewCards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Aktif buton görünümü
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedSector = btn.getAttribute("data-sector");
      let visibleCount = 0;

      reviewCards.forEach((card) => {
        const cardSector = card.getAttribute("data-sector");
        if (selectedSector === "all" || cardSector === selectedSector) {
          card.style.display = "flex";
          visibleCount++;
        } else {
          card.style.display = "none";
        }
      });

      // DevTools Konsoluna filtreleme logu
      console.log(
        `%c[FRW Müşteri Filtresi]: %c"${selectedSector}" seçildi. Görüntülenen: ${visibleCount} adet yorum.`,
        "color: #0284c7; font-weight: bold;",
        "color: #10b981; font-weight: bold;"
      );
    });
  });
}

/**
 * Canlı Yorum ve Değerlendirme Simülasyon Formu
 */
function initFeedbackForm() {
  const form = document.getElementById("feedback-sim-form");
  const reviewsContainer = document.getElementById("testimonials-grid-container");
  const feedbackMsg = document.getElementById("feedback-success-msg");

  if (!form || !reviewsContainer) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("fb-name");
    const companyInput = document.getElementById("fb-company");
    const sectorInput = document.getElementById("fb-sector");
    const ratingInput = document.getElementById("fb-rating");
    const commentInput = document.getElementById("fb-comment");

    const rawName = nameInput.value.trim();
    const commentVal = commentInput.value.trim();

    if (!rawName || !commentVal) {
      alert("Lütfen adınızı ve değerlendirmenizi eksiksiz doldurunuz.");
      return;
    }

    // Müşteri bilgisi KVKK/gizlilik gereği maskelenir (İsim ve soyisim baş harfleri sonrası yıldız)
    const maskedName = maskCustomerName(rawName);
    const initialChar = rawName.charAt(0).toLocaleUpperCase("tr-TR");

    // Yıldızları oluştur
    const starsCount = parseInt(ratingInput.value, 10) || 5;
    const starsStr = "★".repeat(starsCount) + "☆".repeat(5 - starsCount);

    // Yeni yorum kartı elemanı oluştur
    const newCard = document.createElement("article");
    newCard.className = "review-card";
    newCard.setAttribute("data-sector", sectorInput.value);
    newCard.innerHTML = `
      <div>
        <div class="review-stars">${starsStr}</div>
        <p class="review-text">"${escapeHtml(commentVal)}"</p>
      </div>
      <div class="review-author">
        <div class="author-avatar">${initialChar}</div>
        <div class="author-info">
          <h5>${escapeHtml(maskedName)}</h5>
          <p>${escapeHtml(companyInput.value.trim() || "Bağımsız Kullanıcı")} • ${sectorInput.options[sectorInput.selectedIndex].text}</p>
        </div>
      </div>
    `;

    // Listenin en başına ekle
    reviewsContainer.prepend(newCard);

    // Formu temizle ve başarı mesajı göster
    form.reset();
    if (feedbackMsg) {
      feedbackMsg.style.display = "block";
      setTimeout(() => {
        feedbackMsg.style.display = "none";
      }, 5000);
    }

    // DevTools Konsoluna yeni değerlendirme log kaydı
    console.group("%c⭐ Yeni Müşteri Değerlendirmesi Eklendi (Gizlilik Korumalı)", "color: #10b981; font-weight: bold;");
    console.log("Maskelenmiş Müşteri:", maskedName);
    console.log("Şirket:", companyInput.value);
    console.log("Puan:", starsCount + " / 5");
    console.log("Yorum:", commentVal);
    console.groupEnd();
  });
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, function (m) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m];
  });
}
