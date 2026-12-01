const wishlistGridEl = document.getElementById("wishlist-grid");
const wishlistEmptyStateEl = document.getElementById("wishlist-empty-state");

function renderWishlist() {
  const wishlistItems = getWishlist();
  updateHeaderBadges();

  if (wishlistItems.length === 0) {
    wishlistGridEl.hidden = true;
    wishlistEmptyStateEl.hidden = false;
    return;
  }

  wishlistGridEl.hidden = false;
  wishlistEmptyStateEl.hidden = true;
  wishlistGridEl.innerHTML = "";

  wishlistItems.forEach((item) => {
    const shoe = SHOES_DATA.find((s) => s.id === item.id);
    if (!shoe) return;

    const colorObj = getShoeColorObj(shoe, item.colorId);
    const thumbSrc = colorObj.image || shoe.localAsset;
    const selectId = `wish-size-${shoe.id}-${colorObj.id}`;

    const card = document.createElement("article");
    card.className = "wishlist-card";

    card.innerHTML = `
      <button type="button" class="wishlist-unsave-btn" data-action="unsave" data-id="${shoe.id}" data-color="${colorObj.id}" aria-label="Remove from Wishlist" title="Remove from Wishlist">
        ♥
      </button>

      <div>
        <a href="index.html?shoe=${shoe.id}&color=${colorObj.id}" class="wishlist-thumb" title="View ${shoe.name} (${colorObj.name}) in Showcase">
          ${renderImageOrFallback(thumbSrc, shoe)}
        </a>

        <div class="wishlist-meta-top">
          <div class="wishlist-name-group">
            <h2 class="wishlist-shoe-name">${shoe.name}</h2>
            <span class="wishlist-shoe-tag">Shoes</span>
          </div>
          <span class="wishlist-shoe-price">$${shoe.price}</span>
        </div>

        <p class="wishlist-shoe-sub">${colorObj.name} • ${shoe.subtitle}</p>
      </div>

      <div class="wishlist-card-actions">
        <select class="size-select" id="${selectId}" aria-label="Select shoe size">
          ${[40, 41, 42, 43, 44]
            .map((sz) => `<option value="${sz}" ${sz === 42 ? "selected" : ""}>EU ${sz}</option>`)
            .join("")}
        </select>

        <button type="button" class="wishlist-move-btn" data-action="add-cart" data-id="${shoe.id}" data-color="${colorObj.id}">
          <span>add to cart</span>
          <svg width="18" height="16" viewBox="0 0 28 24" fill="none" stroke="#111111" stroke-width="1.8">
            <path d="M1.5 2h4.2l3.1 13.2h12.8l2.6-9.4H7.2" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="10.5" cy="19.5" r="1.8" fill="#111111" stroke="none" />
            <circle cx="20" cy="19.5" r="1.8" fill="#111111" stroke="none" />
          </svg>
        </button>
      </div>
    `;

    wishlistGridEl.appendChild(card);
  });
}

wishlistGridEl.addEventListener("click", (e) => {
  const unsaveBtn = e.target.closest("[data-action='unsave']");
  if (unsaveBtn) {
    toggleWishlistId(unsaveBtn.dataset.id, unsaveBtn.dataset.color);
    renderWishlist();
    return;
  }

  const addCartBtn = e.target.closest("[data-action='add-cart']");
  if (addCartBtn) {
    const id = addCartBtn.dataset.id;
    const colorId = addCartBtn.dataset.color;
    const sizeSelect = document.getElementById(`wish-size-${id}-${colorId}`);
    const selectedSize = sizeSelect ? Number(sizeSelect.value) : 42;
    addShoeToCart(id, selectedSize, colorId);
  }
});

renderWishlist();