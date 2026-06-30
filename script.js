// ===== Lounge Coffee — shared script =====

// Simple cart stored in localStorage: { "Espresso Blend": {qty, price, emoji}, ... }
function getCart() {
  return JSON.parse(localStorage.getItem("lounge_cart") || "{}");
}
function saveCart(cart) {
  localStorage.setItem("lounge_cart", JSON.stringify(cart));
  updateCartCount();
}
function addToCart(name, price, emoji) {
  const cart = getCart();
  if (cart[name]) {
    cart[name].qty += 1;
  } else {
    cart[name] = { qty: 1, price, emoji };
  }
  saveCart(cart);
  alert(name + " added to cart");
}
function changeQty(name, delta) {
  const cart = getCart();
  if (!cart[name]) return;
  cart[name].qty += delta;
  if (cart[name].qty <= 0) delete cart[name];
  saveCart(cart);
  renderCartPage();
}
function removeItem(name) {
  const cart = getCart();
  delete cart[name];
  saveCart(cart);
  renderCartPage();
}
function updateCartCount() {
  const cart = getCart();
  const count = Object.values(cart).reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = count);
}

function renderCartPage() {
  const container = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  if (!container) return;
  const cart = getCart();
  const names = Object.keys(cart);
  if (names.length === 0) {
    container.innerHTML = "<p>Your cart is empty. <a href='products.html' style='color:var(--terracotta)'>Browse flavours →</a></p>";
    if (totalEl) totalEl.textContent = "";
    return;
  }
  let total = 0;
  container.innerHTML = names.map(name => {
    const item = cart[name];
    total += item.qty * item.price;
    return `
      <div class="cart-row">
        <div class="cart-info">
          <span class="cart-emoji">${item.emoji}</span>
          <div>
            <div><strong>${name}</strong></div>
            <div class="remove-link" onclick="removeItem('${name}')">Remove</div>
          </div>
        </div>
        <div class="qty-controls">
          <button onclick="changeQty('${name}', -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty('${name}', 1)">+</button>
        </div>
        <div>₹${item.qty * item.price}</div>
      </div>
    `;
  }).join("");
  if (totalEl) totalEl.innerHTML = `<div class="cart-total"><span>Total</span><span>₹${total}</span></div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  renderCartPage();

  // highlight current nav link
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    if (a.getAttribute("href") === path) a.classList.add("active");
  });
});
