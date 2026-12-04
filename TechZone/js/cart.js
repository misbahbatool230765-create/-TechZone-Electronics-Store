// Cart Management
const Cart = {
  getCart() {
    const cart = localStorage.getItem("techzone_cart");
    return cart ? JSON.parse(cart) : [];
  },

  saveCart(cart) {
    localStorage.setItem("techzone_cart", JSON.stringify(cart));
    this.updateCartCount();
  },

  addToCart(productId, quantity = 1) {
    const cart = this.getCart();
    const product = getProductById(productId);
    if (!product) return false;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity
      });
    }
    this.saveCart(cart);
    this.showNotification(`${product.name} added to cart!`);
    return true;
  },

  removeFromCart(productId) {
    let cart = this.getCart();
    cart = cart.filter(item => item.id !== productId);
    this.saveCart(cart);
  },

  updateQuantity(productId, quantity) {
    const cart = this.getCart();
    const item = cart.find(item => item.id === productId);
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.quantity = quantity;
        this.saveCart(cart);
      }
    }
  },

  getTotal() {
    const cart = this.getCart();
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  },

  getCount() {
    const cart = this.getCart();
    return cart.reduce((count, item) => count + item.quantity, 0);
  },

  clearCart() {
    localStorage.removeItem("techzone_cart");
    this.updateCartCount();
  },

  updateCartCount() {
    const count = this.getCount();
    document.querySelectorAll(".cart-count").forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? "flex" : "none";
    });
  },

  showNotification(message) {
    // Remove existing notification
    const existing = document.querySelector(".tz-notification");
    if (existing) existing.remove();

    const notification = document.createElement("div");
    notification.className = "tz-notification";
    notification.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    document.body.appendChild(notification);

    setTimeout(() => notification.classList.add("show"), 10);
    setTimeout(() => {
      notification.classList.remove("show");
      setTimeout(() => notification.remove(), 300);
    }, 2500);
  }
};