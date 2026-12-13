const cart = [];
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartSubtotal = document.getElementById("cartSubtotal");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}
function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("show");
  cartPanel.setAttribute("aria-hidden", "false");
}
function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("show");
  cartPanel.setAttribute("aria-hidden", "true");
}
function renderCart() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  if (!cart.length) {
    cartItems.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
    return;
  }
  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <div><strong>${item.name}</strong><small>$${item.price.toFixed(2)} × ${item.quantity}</small></div>
      <button class="remove-item" data-index="${index}" aria-label="Remove ${item.name}">Remove</button>
    </div>`).join("");
}
document.querySelectorAll(".add-button").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);
    const existing = cart.find(item => item.name === name);
    if (existing) existing.quantity += 1;
    else cart.push({ name, price, quantity: 1 });
    renderCart();
    showToast('${name}', "added to your cart");
 
});
});
cartItems.addEventListener("click", event => {
  const removeButton = event.target.closest(".remove-item");
  if (!removeButton) return;
  cart.splice(Number(removeButton.dataset.index), 1);
  renderCart();
});
document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) showToast("Your cart is empty.");
  else showToast("Demo checkout: connect a payment service for real orders.");
});

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("selected"));
    button.classList.add("selected");
    filterProducts();
  });
});
const searchInput = document.getElementById("productSearch");
searchInput.addEventListener("input", filterProducts);
function filterProducts() {
  const category = document.querySelector(".filter-btn.selected").dataset.filter;
  const term = searchInput.value.trim().toLowerCase();
  let visible = 0;
  document.querySelectorAll(".product-card").forEach(card => {
    const matchesCategory = category === "all" || card.dataset.category === category;
    const matchesSearch = card.dataset.name.toLowerCase().includes(term);
    card.hidden = !(matchesCategory && matchesSearch);
    if (!card.hidden) visible++;
  });
  document.getElementById("emptyMessage").hidden = visible !== 0;
}

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => document.getElementById("navLinks").classList.remove("open"));
});
document.getElementById("searchToggle").addEventListener("click", () => {
  document.getElementById("productSearch").focus();
  document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  const email = document.getElementById("emailInput").value.trim();
  if (email) {
    document.getElementById("formMessage").textContent = "Thanks for joining the VELVANE community!";
    event.target.reset();
  }
});
document.querySelectorAll(".quick-view").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.closest(".product-card").dataset.name;
    showToast('${name} — select, Add,to ,Cart, to ,add ,this, item.');
  });
});
document.getElementById("backToTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
window.addEventListener("scroll", () => {
  document.getElementById("backToTop").classList.toggle("visible", window.scrollY > 450);
});
document.getElementById("year").textContent = new Date().getFullYear();
renderCart();