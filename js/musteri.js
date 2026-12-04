/**
 * ============================================================================
 * FRW MÜŞTERİ MEMNUNİYETİ VE REFERANSLAR (musteri.js)
 * Dinamik Yorum Filtreleme, Puana Göre Sıralama, localStorage Kaydı,
 * Form Doğrulama & KVKK Uyumlu Müşteri Bilgisi Maskeleme
 * ============================================================================
 */

const REVIEWS_STORAGE_KEY = "frw_customer_reviews_v1";

document.addEventListener("DOMContentLoaded", () => {
  initMaskExistingNames();
  initOrderIndices();
  loadSavedReviews();
  initTestimonialControls();
  initFeedbackForm();
  updateTotalFilterCount();
});

/**
 * Müşteri İsmi Maskeleme Fonksiyonu
 * Örn: "Kemal Özdemir" -> "K*** Ö***"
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
 * Varsayılan sıralama düzenini korumak için başlangıç indekslerini atar
 */
function initOrderIndices() {
  const cards = document.querySelectorAll("#testimonials-grid-container .review-card");
  cards.forEach((card, index) => {
    card.setAttribute("data-order", String(index + 1));
  });
}

/**
 * localStorage üzerinden kayıtlı kullanıcı yorumlarını yükler
 */
function loadSavedReviews() {
  const container = document.getElementById("testimonials-grid-container");
  if (!container) return;

  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return;

    const savedList = JSON.parse(raw);
    if (!Array.isArray(savedList)) return;

    savedList.forEach((item) => {
      const card = createReviewCardElement(item);
      container.prepend(card);
    });
  } catch (err) {
    console.warn("[FRW Müşteri]: Kayıtlı yorumlar okunamadı.", err);
  }
}

/**
 * Tek bir yorum kartı DOM elemanı oluşturur
 */
function createReviewCardElement(item) {
  const starsCount = parseInt(item.rating, 10) || 5;
  const starsStr = "★".repeat(starsCount) + "☆".repeat(5 - starsCount);

  const card = document.createElement("article");
  card.className = "review-card";
  card.setAttribute("data-sector", item.sector || "uretim");
  card.setAttribute("data-rating", String(starsCount));
  card.setAttribute("data-order", String(item.order || 0));

  card.innerHTML = `
    <div>
      <div class="review-stars">${starsStr}</div>
      <p class="review-text">"${escapeHtml(item.comment)}"</p>
    </div>
    <div class="review-author">
      <div class="author-avatar">${escapeHtml(item.initial)}</div>
      <div class="author-info">
        <h5>${escapeHtml(item.maskedName)}</h5>
        <p>${escapeHtml(item.company)} • ${escapeHtml(item.sectorLabel)}</p>
      </div>
    </div>
  `;

  return card;
}

/**
 * "Tümü (N)" butonundaki toplam yorum sayısını günceller
 */
function updateTotalFilterCount() {
  const allBtn = document.querySelector('.filter-btn[data-sector="all"]');
  const totalCards = document.querySelectorAll("#testimonials-grid-container .review-card").length;
  if (allBtn) {
    allBtn.textContent = `Tümü (${totalCards})`;
  }
}

/**
 * Sektöre göre filtreleme ve puana göre sıralamayı birlikte uygular
 */
function applyFilterAndSort() {
  const container = document.getElementById("testimonials-grid-container");
  if (!container) return;

  const activeBtn = document.querySelector(".filter-btn.active");
  const selectedSector = activeBtn ? activeBtn.getAttribute("data-sector") : "all";
  const sortSelect = document.getElementById("review-sort-select");
  const sortMode = sortSelect ? sortSelect.value : "default";

  const cards = Array.from(container.querySelectorAll(".review-card"));

  cards.sort((a, b) => {
    const ratingA = parseInt(a.getAttribute("data-rating"), 10) || 5;
    const ratingB = parseInt(b.getAttribute("data-rating"), 10) || 5;
    const orderA = parseInt(a.getAttribute("data-order"), 10) || 0;
    const orderB = parseInt(b.getAttribute("data-order"), 10) || 0;

    if (sortMode === "highest") {
      return ratingB - ratingA || orderA - orderB;
    }
    if (sortMode === "lowest") {
      return ratingA - ratingB || orderA - orderB;
    }
    return orderA - orderB;
  });

  let visibleCount = 0;
  cards.forEach((card) => {
    container.appendChild(card);
    const cardSector = card.getAttribute("data-sector");
    if (selectedSector === "all" || cardSector === selectedSector) {
      card.style.display = "flex";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  console.log(
    `%c[FRW Müşteri Filtresi]: %cSektör="${selectedSector}", Sıralama="${sortMode}", Görüntülenen=${visibleCount}`,
    "color: #0284c7; font-weight: bold;",
    "color: #10b981; font-weight: bold;"
  );
}

/**
 * Filtre butonları ve sıralama seçicisi olay dinleyicileri
 */
function initTestimonialControls() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const sortSelect = document.getElementById("review-sort-select");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyFilterAndSort();
    });
  });

  if (sortSelect) {
    sortSelect.addEventListener("change", applyFilterAndSort);
  }
}

/**
 * Form alanları için hata durumu yönetimi
 */
function setFeedbackFieldError(field, hasError) {
  if (!field) return;
  const group = field.closest(".fb-field-group");
  if (group) {
    group.classList.toggle("has-error", hasError);
  }
}

function validateFeedbackField(field, minLength) {
  if (!field) return true;
  const isValid = field.value.trim().length >= minLength;
  setFeedbackFieldError(field, !isValid);
  return isValid;
}

/**
 * Canlı Yorum ve Değerlendirme Formu (Doğrulama + localStorage Kaydı)
 */
function initFeedbackForm() {
  const form = document.getElementById("feedback-sim-form");
  const reviewsContainer = document.getElementById("testimonials-grid-container");
  const feedbackMsg = document.getElementById("feedback-success-msg");

  if (!form || !reviewsContainer) return;

  const nameInput = document.getElementById("fb-name");
  const companyInput = document.getElementById("fb-company");
  const sectorInput = document.getElementById("fb-sector");
  const ratingInput = document.getElementById("fb-rating");
  const commentInput = document.getElementById("fb-comment");

  [
    [nameInput, 3],
    [companyInput, 2],
    [commentInput, 10]
  ].forEach(([field, minLen]) => {
    if (!field) return;
    field.addEventListener("blur", () => validateFeedbackField(field, minLen));
    field.addEventListener("input", () => {
      if (field.closest(".fb-field-group")?.classList.contains("has-error")) {
        validateFeedbackField(field, minLen);
      }
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const isNameOk = validateFeedbackField(nameInput, 3);
    const isCompanyOk = validateFeedbackField(companyInput, 2);
    const isCommentOk = validateFeedbackField(commentInput, 10);

    if (!isNameOk || !isCompanyOk || !isCommentOk) {
      return;
    }

    const rawName = nameInput.value.trim();
    const reviewItem = {
      maskedName: maskCustomerName(rawName),
      initial: rawName.charAt(0).toLocaleUpperCase("tr-TR"),
      company: companyInput.value.trim(),
      sector: sectorInput.value,
      sectorLabel: sectorInput.options[sectorInput.selectedIndex].text,
      rating: parseInt(ratingInput.value, 10) || 5,
      comment: commentInput.value.trim(),
      order: -Date.now()
    };

    try {
      const existing = JSON.parse(localStorage.getItem(REVIEWS_STORAGE_KEY) || "[]");
      const updated = Array.isArray(existing) ? existing : [];
      updated.push(reviewItem);
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(updated));
    } catch (err) {
      console.warn("[FRW Müşteri]: Yorum localStorage'a kaydedilemedi.", err);
    }

    const newCard = createReviewCardElement(reviewItem);
    reviewsContainer.prepend(newCard);

    updateTotalFilterCount();
    applyFilterAndSort();

    form.reset();
    if (feedbackMsg) {
      feedbackMsg.style.display = "block";
      setTimeout(() => {
        feedbackMsg.style.display = "none";
      }, 5000);
    }

    console.group("%c⭐ Yeni Müşteri Değerlendirmesi Eklendi (Gizlilik Korumalı)", "color: #10b981; font-weight: bold;");
    console.log("Maskelenmiş Müşteri:", reviewItem.maskedName);
    console.log("Şirket:", reviewItem.company);
    console.log("Puan:", reviewItem.rating + " / 5");
    console.log("Yorum:", reviewItem.comment);
    console.groupEnd();
  });
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, function (m) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m];
  });
}
