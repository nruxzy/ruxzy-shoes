let activeIndex = 0;
let isDetailOpen = false;
let currentAngle = 0;
let selectedSize = 42;
let pointerStartX = 0;
let isDragging = false;
let wheelLock = false;

const selectedColorByShoe = {
  puma: 0,
  adidas: 0,
  nike: 0,
};

const appShellEl = document.getElementById("app-shell");
const stageEl = document.getElementById("hero-stage");
const trackEl = document.getElementById("carousel-track");
const sideKeywordsEl = document.getElementById("side-keywords");
const auraEl = document.getElementById("color-aura");
const titleEl = document.getElementById("product-title");
const subtitleEl = document.getElementById("product-subtitle");
const metaEl = document.getElementById("product-meta");
const dockButtons = document.querySelectorAll(".dock-item");
const wishlistBtn = document.getElementById("toggle-wishlist");
const addToCartBtn = document.getElementById("add-to-cart-btn");

const closeDetailBtn = document.getElementById("close-detail-btn");
const detailPriceEl = document.getElementById("detail-price");
const detailColorNameEl = document.getElementById("detail-color-name");
const detailSwatchListEl = document.getElementById("detail-swatch-list");
const detailSizeListEl = document.getElementById("detail-size-list");
const detailAddCartBtn = document.getElementById("detail-add-cart-btn");
const detailWishlistBtn = document.getElementById("detail-wishlist-btn");
const detailDescEl = document.getElementById("detail-desc");
const anglePills = document.querySelectorAll(".angle-pill");

const params = new URLSearchParams(window.location.search);
const requestedShoeId = params.get("shoe");
const requestedColorId = params.get("color");
if (requestedShoeId) {
  const foundIdx = SHOES_DATA.findIndex((s) => s.id === requestedShoeId);
  if (foundIdx !== -1) {
    activeIndex = foundIdx;
    if (requestedColorId) {
      const foundColorIdx = SHOES_DATA[foundIdx].colors.findIndex(
        (c) => c.id === requestedColorId
      );
      if (foundColorIdx !== -1) {
        selectedColorByShoe[requestedShoeId] = foundColorIdx;
      }
    }
  }
}

function preloadAllColorImages() {
  SHOES_DATA.forEach((shoe) => {
    shoe.colors.forEach((col) => {
      if (col.image) {
        const img = new Image();
        img.src = col.image;
      }
    });
  });
}

function isColorMirrored(shoe, colorObj) {
  if (colorObj && colorObj.isMirrored !== undefined) {
    return Boolean(colorObj.isMirrored);
  }
  return Boolean(shoe.isMirrored);
}

function createVisualMarkup(shoe, colorIdx = 0) {
  const chosenColor = shoe.colors[colorIdx] || shoe.colors[0];
  const initialImage = chosenColor?.image || shoe.localAsset;
  const shouldMirror = isColorMirrored(shoe, chosenColor);

  if (shouldMirror) {
    return `
      <div class="shoe-visual-wrap" data-mirrored="true">
        <div class="mirror-pair ${shoe.layout}">
          <div class="shoe-left">${renderImageOrFallback(initialImage, shoe)}</div>
          <div class="shoe-right">${renderImageOrFallback(initialImage, shoe)}</div>
        </div>
      </div>
    `;
  }

  return `
    <div class="shoe-visual-wrap" data-mirrored="false">
      <div class="single-pair">
        ${renderImageOrFallback(initialImage, shoe)}
      </div>
    </div>
  `;
}

function buildSlides() {
  trackEl.innerHTML = "";

  SHOES_DATA.forEach((shoe, index) => {
    const slide = document.createElement("div");
    slide.className = "shoe-slide";
    slide.dataset.index = index;
    slide.innerHTML = createVisualMarkup(shoe, selectedColorByShoe[shoe.id] || 0);

    slide.addEventListener("click", (e) => {
      e.stopPropagation();
      if (isDragging) return;

      if (index !== activeIndex) {
        if (isDetailOpen) closeDetailMode();
        goToSlide(index);
      } else if (!isDetailOpen) {
        openDetailMode();
      }
    });

    trackEl.appendChild(slide);
  });

  updateCarouselState(false);
}

function openDetailMode() {
  isDetailOpen = true;
  currentAngle = 0;
  appShellEl.classList.add("is-detail-open");
  stageEl.classList.add("is-detail-mode");
  populateDetailPanel(SHOES_DATA[activeIndex], false);
  setShoeAngle(0);
}

function closeDetailMode() {
  isDetailOpen = false;
  currentAngle = 0;
  appShellEl.classList.remove("is-detail-open");
  stageEl.classList.remove("is-detail-mode");
  setShoeAngle(0);
}

function setShoeAngle(angleIndex) {
  currentAngle = angleIndex;
  const slides = document.querySelectorAll(".shoe-slide");

  slides.forEach((slide, idx) => {
    slide.classList.remove("angle-0", "angle-1", "angle-2");
    if (idx === activeIndex) {
      slide.classList.add(`angle-${angleIndex}`);
    }
  });

  anglePills.forEach((pill) => {
    pill.classList.toggle("active", Number(pill.dataset.angle) === angleIndex);
  });
}

function populateDetailPanel(shoe, triggerBounce = false) {
  const colorIdx = selectedColorByShoe[shoe.id] || 0;
  const activeColor = shoe.colors[colorIdx];

  detailPriceEl.textContent = `$${shoe.price}`;
  detailColorNameEl.textContent = activeColor.name;
  detailDescEl.textContent = shoe.description;

  detailSwatchListEl.innerHTML = shoe.colors
    .map(
      (col, idx) => `
      <button
        type="button"
        class="swatch-btn ${idx === colorIdx ? "active" : ""}"
        data-color-idx="${idx}"
        style="background-color: ${col.hex};"
        aria-label="Color ${col.name}"
        title="${col.name}"
      ></button>
    `
    )
    .join("");

  applyShoeImages(triggerBounce);
  syncWishlistButtons();
}

function applyShoeImages(triggerBounce = false) {
  const slides = document.querySelectorAll(".shoe-slide");

  slides.forEach((slide, sIdx) => {
    const shoeData = SHOES_DATA[sIdx];
    const cIdx = selectedColorByShoe[shoeData.id] || 0;
    const chosenColor = shoeData.colors[cIdx];
    const targetSrc = chosenColor.image || shoeData.localAsset;
    const shouldMirror = isColorMirrored(shoeData, chosenColor);

    const currentWrap = slide.querySelector(".shoe-visual-wrap");
    const isCurrentlyMirrored = currentWrap?.dataset.mirrored === "true";

    if (!currentWrap || isCurrentlyMirrored !== shouldMirror) {
      slide.innerHTML = createVisualMarkup(shoeData, cIdx);
    } else {
      const imgs = slide.querySelectorAll("img");
      imgs.forEach((img) => {
        if (img.getAttribute("src") !== targetSrc) {
          const fallback = img.nextElementSibling;
          img.style.display = "";
          if (fallback) fallback.style.display = "none";
          img.src = targetSrc;
          img.alt = `${shoeData.name} - ${chosenColor.name}`;
        }
      });
    }
  });

  const currentShoe = SHOES_DATA[activeIndex];
  const activeColor = currentShoe.colors[selectedColorByShoe[currentShoe.id] || 0];

  if (sideKeywordsEl) {
    sideKeywordsEl.style.color = activeColor.textColor || currentShoe.themeColor;
  }

  if (auraEl) {
    auraEl.style.background = `radial-gradient(circle, ${activeColor.aura} 0%, rgba(255, 255, 255, 0) 70%)`;
    if (triggerBounce) {
      auraEl.classList.remove("is-pulsing");
      void auraEl.offsetWidth;
      auraEl.classList.add("is-pulsing");
    }
  }

  if (triggerBounce) {
    const activeSlide = slides[activeIndex];
    if (activeSlide) {
      activeSlide.classList.remove("is-color-switching");
      void activeSlide.offsetWidth;
      activeSlide.classList.add("is-color-switching");
    }
  }
}

function syncWishlistButtons() {
  const currentShoe = SHOES_DATA[activeIndex];
  const colorIdx = selectedColorByShoe[currentShoe.id] || 0;
  const chosenColor = currentShoe.colors[colorIdx] || currentShoe.colors[0];
  const isSaved = isShoeColorWishlisted(currentShoe.id, chosenColor.id);
  wishlistBtn.classList.toggle("saved", isSaved);
  detailWishlistBtn.classList.toggle("saved", isSaved);
}

function renderSideKeywords(shoe) {
  if (!sideKeywordsEl) return;
  const colorIdx = selectedColorByShoe[shoe.id] || 0;
  const activeColor = shoe.colors[colorIdx];
  sideKeywordsEl.innerHTML = shoe.keywords.map((word) => `<span>${word}</span>`).join("");
  sideKeywordsEl.style.color = activeColor?.textColor || shoe.themeColor;
}

detailSwatchListEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".swatch-btn");
  if (!btn) return;

  const currentShoe = SHOES_DATA[activeIndex];
  const chosenIdx = Number(btn.dataset.colorIdx);
  if (selectedColorByShoe[currentShoe.id] === chosenIdx) return;

  selectedColorByShoe[currentShoe.id] = chosenIdx;
  populateDetailPanel(currentShoe, true);
});

detailSizeListEl.addEventListener("click", (e) => {
  const pill = e.target.closest(".size-pill");
  if (!pill) return;

  selectedSize = Number(pill.dataset.size);
  detailSizeListEl.querySelectorAll(".size-pill").forEach((el) => {
    el.classList.toggle("active", el === pill);
  });
});

anglePills.forEach((pill) => {
  pill.addEventListener("click", (e) => {
    e.stopPropagation();
    setShoeAngle(Number(pill.dataset.angle));
  });
});

window.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();

    if (wheelLock || Math.abs(e.deltaY) < 4) return;

    wheelLock = true;
    setTimeout(() => {
      wheelLock = false;
    }, 450);

    if (e.deltaY > 0) {
      if (!isDetailOpen) {
        openDetailMode();
      } else if (currentAngle < 2) {
        setShoeAngle(currentAngle + 1);
      }
    } else if (isDetailOpen) {
      if (currentAngle > 0) {
        setShoeAngle(currentAngle - 1);
      } else {
        closeDetailMode();
      }
    }
  },
  { passive: false }
);

closeDetailBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  closeDetailMode();
});

function updateCarouselState(animateText = true) {
  const slides = document.querySelectorAll(".shoe-slide");

  slides.forEach((slide, index) => {
    slide.classList.remove(
      "is-active",
      "is-prev",
      "is-next",
      "is-hidden-left",
      "is-hidden-right"
    );

    if (index === activeIndex) {
      slide.classList.add("is-active");
    } else if (index === activeIndex - 1) {
      slide.classList.add("is-prev");
    } else if (index === activeIndex + 1) {
      slide.classList.add("is-next");
    } else if (index < activeIndex - 1) {
      slide.classList.add("is-hidden-left");
    } else {
      slide.classList.add("is-hidden-right");
    }
  });

  dockButtons.forEach((btn, index) => {
    btn.classList.toggle("active", index === activeIndex);
  });

  const currentShoe = SHOES_DATA[activeIndex];
  syncWishlistButtons();
  applyShoeImages(false);

  if (animateText) {
    metaEl.classList.add("is-updating");
    if (sideKeywordsEl) sideKeywordsEl.classList.add("is-updating");

    setTimeout(() => {
      titleEl.textContent = currentShoe.name;
      subtitleEl.textContent = currentShoe.subtitle;
      renderSideKeywords(currentShoe);
      metaEl.classList.remove("is-updating");
      if (sideKeywordsEl) sideKeywordsEl.classList.remove("is-updating");
    }, 180);
  } else {
    titleEl.textContent = currentShoe.name;
    subtitleEl.textContent = currentShoe.subtitle;
    renderSideKeywords(currentShoe);
  }
}

function goToSlide(targetIndex) {
  if (targetIndex < 0 || targetIndex >= SHOES_DATA.length) return;
  activeIndex = targetIndex;
  updateCarouselState(true);
}

dockButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.index);
    if (isDetailOpen) closeDetailMode();
    goToSlide(idx);
  });
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isDetailOpen) {
    closeDetailMode();
  } else if (!isDetailOpen && e.key === "ArrowRight") {
    goToSlide(activeIndex + 1);
  } else if (!isDetailOpen && e.key === "ArrowLeft") {
    goToSlide(activeIndex - 1);
  }
});

stageEl.addEventListener("pointerdown", (e) => {
  pointerStartX = e.clientX;
  isDragging = false;
});

stageEl.addEventListener("pointermove", (e) => {
  if (Math.abs(e.clientX - pointerStartX) > 8) {
    isDragging = true;
  }
});

stageEl.addEventListener("pointerup", (e) => {
  if (isDetailOpen) return;
  const deltaX = e.clientX - pointerStartX;
  if (deltaX < -45) {
    goToSlide(activeIndex + 1);
  } else if (deltaX > 45) {
    goToSlide(activeIndex - 1);
  }
});

function handleAddCurrentToCart() {
  const shoe = SHOES_DATA[activeIndex];
  const colorIdx = selectedColorByShoe[shoe.id] || 0;
  const chosenColor = shoe.colors[colorIdx];
  addShoeToCart(shoe.id, selectedSize, chosenColor.id);
}

function handleToggleCurrentWishlist() {
  const currentShoe = SHOES_DATA[activeIndex];
  const colorIdx = selectedColorByShoe[currentShoe.id] || 0;
  const chosenColor = currentShoe.colors[colorIdx] || currentShoe.colors[0];
  toggleWishlistId(currentShoe.id, chosenColor.id);
  syncWishlistButtons();
}

addToCartBtn.addEventListener("click", handleAddCurrentToCart);
detailAddCartBtn.addEventListener("click", handleAddCurrentToCart);
wishlistBtn.addEventListener("click", handleToggleCurrentWishlist);
detailWishlistBtn.addEventListener("click", handleToggleCurrentWishlist);

preloadAllColorImages();
buildSlides();