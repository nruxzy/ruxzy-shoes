const orderSuccessCardEl = document.getElementById("order-success-card");
const noOrderStateEl = document.getElementById("no-order-state");

function renderOrderSuccess() {
  updateHeaderBadges();

  let latestOrder = null;
  try {
    latestOrder = JSON.parse(localStorage.getItem("ruxzy_latest_order") || "null");
    if (!latestOrder) {
      const allOrders = JSON.parse(localStorage.getItem("ruxzy_orders") || "[]");
      if (allOrders.length > 0) latestOrder = allOrders[allOrders.length - 1];
    }
  } catch {}

  if (!latestOrder) {
    orderSuccessCardEl.hidden = true;
    noOrderStateEl.hidden = false;
    return;
  }

  orderSuccessCardEl.hidden = false;
  noOrderStateEl.hidden = true;

  document.getElementById("receipt-order-id").textContent = `ORDER #${latestOrder.orderId}`;
  document.getElementById("receipt-recipient").textContent = `${latestOrder.recipient.name} (${latestOrder.recipient.phone})`;
  document.getElementById("receipt-address").textContent = `${latestOrder.recipient.address}, ${latestOrder.recipient.city} ${latestOrder.recipient.postal}`;
  document.getElementById("receipt-courier").textContent = latestOrder.recipient.courier;
  document.getElementById("receipt-pay-title").textContent = latestOrder.payment.title;
  document.getElementById("receipt-pay-info").textContent = latestOrder.payment.info;
  document.getElementById("receipt-total").textContent = latestOrder.total;
}

renderOrderSuccess();