const cartGridEl = document.getElementById("cart-grid");
const cartItemsListEl = document.getElementById("cart-items-list");
const cartEmptyStateEl = document.getElementById("cart-empty-state");
const summaryQtyEl = document.getElementById("summary-qty");
const summarySubtotalEl = document.getElementById("summary-subtotal");
const summaryTotalEl = document.getElementById("summary-total");
const checkoutBtn = document.getElementById("checkout-btn");

function renderCart() {
  const cartItems = getCart();
  updateHeaderBadges();

  if (cartItems.length === 0) {
    cartGridEl.hidden = true;
    cartEmptyStateEl.hidden = false;
    return;
  }

  cartGridEl.hidden = false;
  cartEmptyStateEl.hidden = true;
  cartItemsListEl.innerHTML = "";

  let totalQty = 0;
  let subtotal = 0;

  cartItems.forEach((item, idx) => {
    const shoe = SHOES_DATA.find((s) => s.id === item.id) || SHOES_DATA[0];
    const colorObj = getShoeColorObj(shoe, item.colorId);
    const thumbSrc = colorObj.image || shoe.localAsset;
    const lineTotal = shoe.price * item.qty;
    totalQty += item.qty;
    subtotal += lineTotal;

    const card = document.createElement("article");
    card.className = "cart-item-card";
    card.innerHTML = `
      <div class="cart-thumb">${renderImageOrFallback(thumbSrc, shoe)}</div>
      <div class="cart-item-info">
        <div class="cart-item-header">
          <h2 class="cart-item-name">${shoe.name}</h2>
          <span class="cart-item-cat">Shoes</span>
        </div>
        <p class="cart-item-sub">${colorObj.name} • ${shoe.subtitle}</p>
        <div class="cart-size-row">
          <span class="size-label">Size</span>
          <select class="size-select" data-idx="${idx}" aria-label="Select shoe size">
            ${[40, 41, 42, 43, 44].map((sz) => `<option value="${sz}" ${item.size === sz ? "selected" : ""}>EU ${sz}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="cart-item-controls">
        <span class="cart-item-price">$${lineTotal}</span>
        <div class="qty-stepper">
          <button type="button" class="qty-btn" data-action="dec" data-idx="${idx}" aria-label="Decrease quantity">−</button>
          <span class="qty-val">${item.qty}</span>
          <button type="button" class="qty-btn" data-action="inc" data-idx="${idx}" aria-label="Increase quantity">+</button>
        </div>
        <button type="button" class="remove-item-btn" data-action="remove" data-idx="${idx}">remove</button>
      </div>
    `;
    cartItemsListEl.appendChild(card);
  });

  summaryQtyEl.textContent = totalQty;
  summarySubtotalEl.textContent = `$${subtotal}`;
  summaryTotalEl.textContent = `$${subtotal}`;
}

cartItemsListEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const cartItems = getCart();
  const idx = Number(btn.dataset.idx);
  const action = btn.dataset.action;

  if (action === "inc") cartItems[idx].qty += 1;
  else if (action === "dec") {
    if (cartItems[idx].qty > 1) cartItems[idx].qty -= 1;
    else cartItems.splice(idx, 1);
  } else if (action === "remove") cartItems.splice(idx, 1);

  saveCart(cartItems);
  renderCart();
});

cartItemsListEl.addEventListener("change", (e) => {
  if (!e.target.classList.contains("size-select")) return;
  const cartItems = getCart();
  cartItems[Number(e.target.dataset.idx)].size = Number(e.target.value);
  saveCart(cartItems);
});

checkoutBtn.addEventListener("click", () => {
  if (getCart().length === 0) return;
  window.location.href = "checkout.html";
});

renderCart();