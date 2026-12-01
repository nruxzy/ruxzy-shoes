const checkoutGridEl = document.getElementById("checkout-grid");
const checkoutEmptyEl = document.getElementById("checkout-empty-state");
const stepperBarEl = document.getElementById("stepper-bar");

const stepPill1El = document.getElementById("step-pill-1");
const stepPill2El = document.getElementById("step-pill-2");
const stepAddressCardEl = document.getElementById("step-address-card");
const stepPaymentCardEl = document.getElementById("step-payment-card");

const checkoutItemsListEl = document.getElementById("checkout-items-list");
const checkoutQtyEl = document.getElementById("checkout-qty");
const checkoutSubtotalEl = document.getElementById("checkout-subtotal");
const checkoutTotalEl = document.getElementById("checkout-total");
const qrisTotalDisplayEl = document.getElementById("qris-total-display");
const summaryAddressPreviewEl = document.getElementById("summary-address-preview");
const summaryPayMethodEl = document.getElementById("summary-pay-method");

let selectedCourier = "JNE Express (1–2 Days)";
let selectedPayCategory = "ewallet";
let selectedWalletName = "GoPay";
let selectedBankName = "BNI Virtual Account";
let selectedVaNumber = "988192837465102";

function renderCheckoutSummary() {
  const cartItems = getCart();
  updateHeaderBadges();

  if (cartItems.length === 0) {
    checkoutGridEl.hidden = true;
    stepperBarEl.hidden = true;
    checkoutEmptyEl.hidden = false;
    return;
  }

  checkoutGridEl.hidden = false;
  stepperBarEl.hidden = false;
  checkoutEmptyEl.hidden = true;
  checkoutItemsListEl.innerHTML = "";

  let totalQty = 0;
  let subtotal = 0;

  cartItems.forEach((item) => {
    const shoe = SHOES_DATA.find((s) => s.id === item.id) || SHOES_DATA[0];
    const colorObj = getShoeColorObj(shoe, item.colorId);
    const thumbSrc = colorObj.image || shoe.localAsset;
    const lineTotal = shoe.price * item.qty;

    totalQty += item.qty;
    subtotal += lineTotal;

    const row = document.createElement("div");
    row.className = "mini-item-row";
    row.innerHTML = `
      <div class="mini-thumb">${renderImageOrFallback(thumbSrc, shoe)}</div>
      <div class="mini-item-meta">
        <div class="mini-item-name">${shoe.name} ×${item.qty}</div>
        <div class="mini-item-sub">${colorObj.name} • EU ${item.size}</div>
      </div>
      <div class="mini-item-price">$${lineTotal}</div>
    `;
    checkoutItemsListEl.appendChild(row);
  });

  checkoutQtyEl.textContent = totalQty;
  checkoutSubtotalEl.textContent = `$${subtotal}`;
  checkoutTotalEl.textContent = `$${subtotal}`;
  if (qrisTotalDisplayEl) qrisTotalDisplayEl.textContent = `$${subtotal}`;
}

function updateSummaryPaymentLabel() {
  if (selectedPayCategory === "ewallet") summaryPayMethodEl.textContent = `E-Wallet (${selectedWalletName})`;
  else if (selectedPayCategory === "qris") summaryPayMethodEl.textContent = "Instant QRIS";
  else summaryPayMethodEl.textContent = selectedBankName;
}

function goToStep(stepNumber) {
  const isStep1 = stepNumber === 1;
  stepAddressCardEl.hidden = !isStep1;
  stepPaymentCardEl.hidden = isStep1;

  stepPill1El.classList.toggle("active", isStep1);
  stepPill1El.classList.toggle("done", !isStep1);
  stepPill2El.classList.toggle("active", !isStep1);

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("courier-list").addEventListener("click", (e) => {
  const pill = e.target.closest(".courier-pill");
  if (!pill) return;
  document.querySelectorAll(".courier-pill").forEach((el) => el.classList.remove("active"));
  pill.classList.add("active");
  selectedCourier = pill.dataset.courier;
});

document.getElementById("to-payment-btn").addEventListener("click", () => {
  const nameInput = document.getElementById("ship-name");
  const phoneInput = document.getElementById("ship-phone");
  const cityInput = document.getElementById("ship-city");
  const postalInput = document.getElementById("ship-postal");
  const addressInput = document.getElementById("ship-address");

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const city = cityInput.value.trim();
  const postal = postalInput.value.trim();
  const address = addressInput.value.trim();

  if (!name) { nameInput.focus(); showToast("Please enter recipient name"); return; }
  if (!phone) { phoneInput.focus(); showToast("Please enter recipient phone number"); return; }
  if (!city) { cityInput.focus(); showToast("Please enter destination city & district"); return; }
  if (!postal) { postalInput.focus(); showToast("Please enter postal code"); return; }
  if (!address) { addressInput.focus(); showToast("Please enter full shipping address"); return; }

  document.getElementById("banner-recipient").textContent = `${name} • ${phone}`;
  document.getElementById("banner-address").textContent = `${address}, ${city} ${postal} (${selectedCourier})`;
  summaryAddressPreviewEl.textContent = city;

  const walletPhoneInput = document.getElementById("ewallet-phone");
  if (walletPhoneInput && !walletPhoneInput.value.trim()) walletPhoneInput.value = phone;

  goToStep(2);
});

document.getElementById("edit-address-btn").addEventListener("click", () => goToStep(1));
document.getElementById("back-to-address-btn").addEventListener("click", () => goToStep(1));

document.getElementById("payment-category-list").addEventListener("click", (e) => {
  const card = e.target.closest(".pay-option-card");
  if (!card) return;
  const method = card.dataset.method;
  selectedPayCategory = method;

  document.querySelectorAll(".pay-option-card").forEach((c) => {
    const isActive = c === card;
    c.classList.toggle("active", isActive);
    c.setAttribute("aria-checked", isActive ? "true" : "false");
  });

  document.getElementById("panel-ewallet").hidden = method !== "ewallet";
  document.getElementById("panel-qris").hidden = method !== "qris";
  document.getElementById("panel-bank").hidden = method !== "bank";
  updateSummaryPaymentLabel();
});

document.getElementById("ewallet-provider-list").addEventListener("click", (e) => {
  const card = e.target.closest(".provider-card");
  if (!card) return;
  document.querySelectorAll("#ewallet-provider-list .provider-card").forEach((c) => {
    const isActive = c === card;
    c.classList.toggle("active", isActive);
    c.setAttribute("aria-checked", isActive ? "true" : "false");
  });
  selectedWalletName = card.dataset.wallet;
  document.getElementById("selected-wallet-label").textContent = selectedWalletName;
  updateSummaryPaymentLabel();
});

document.getElementById("bank-provider-list").addEventListener("click", (e) => {
  const card = e.target.closest(".provider-card");
  if (!card) return;
  document.querySelectorAll("#bank-provider-list .provider-card").forEach((c) => {
    const isActive = c === card;
    c.classList.toggle("active", isActive);
    c.setAttribute("aria-checked", isActive ? "true" : "false");
  });
  selectedBankName = card.dataset.bank;
  selectedVaNumber = card.dataset.va;
  document.getElementById("selected-bank-label").textContent = selectedBankName;
  document.getElementById("selected-va-number").textContent = selectedVaNumber;
  updateSummaryPaymentLabel();
});

document.getElementById("copy-va-btn").addEventListener("click", () => {
  if (navigator.clipboard) navigator.clipboard.writeText(selectedVaNumber).catch(() => {});
  showToast(`VA Number ${selectedVaNumber} copied`);
});

document.getElementById("place-order-btn").addEventListener("click", () => {
  const cartItems = getCart();
  if (cartItems.length === 0) return;

  const name = document.getElementById("ship-name").value.trim();
  const phone = document.getElementById("ship-phone").value.trim();
  const city = document.getElementById("ship-city").value.trim();
  const postal = document.getElementById("ship-postal").value.trim();
  const address = document.getElementById("ship-address").value.trim();

  let payTitle = "";
  let payInfo = "";

  if (selectedPayCategory === "ewallet") {
    const walletPhoneInput = document.getElementById("ewallet-phone");
    const walletPhone = walletPhoneInput.value.trim();
    if (!walletPhone) {
      walletPhoneInput.focus();
      showToast(`Please enter your ${selectedWalletName} phone number`);
      return;
    }
    payTitle = `E-Wallet • ${selectedWalletName}`;
    payInfo = `Payment request sent to ${walletPhone}`;
  } else if (selectedPayCategory === "qris") {
    payTitle = "Instant QRIS";
    payInfo = "Scan the RUXZY SHOES OFFICIAL QRIS code within 24 hours";
  } else {
    payTitle = selectedBankName;
    payInfo = `Virtual Account No.: ${selectedVaNumber}`;
  }

  const totalAmount = checkoutTotalEl.textContent;
  const orderCode = `RXZ-${Date.now().toString().slice(-6)}`;

  const newOrder = {
    orderId: orderCode,
    date: new Date().toISOString(),
    recipient: { name, phone, city, postal, address, courier: selectedCourier },
    payment: { category: selectedPayCategory, title: payTitle, info: payInfo },
    items: cartItems,
    total: totalAmount,
  };

  try {
    const orders = JSON.parse(localStorage.getItem("ruxzy_orders") || "[]");
    orders.push(newOrder);
    localStorage.setItem("ruxzy_orders", JSON.stringify(orders));
    localStorage.setItem("ruxzy_latest_order", JSON.stringify(newOrder));
  } catch {}

  saveCart([]);
  window.location.href = "order-success.html";
});

renderCheckoutSummary();
updateSummaryPaymentLabel();