// Wishlist Management
const Wishlist = {
  getWishlist() {
    const wishlist = localStorage.getItem("techzone_wishlist");
    return wishlist ? JSON.parse(wishlist) : [];
  },

  saveWishlist(wishlist) {
    localStorage.setItem("techzone_wishlist", JSON.stringify(wishlist));
    this.updateWishlistCount();
  },

  addToWishlist(productId) {
    const wishlist = this.getWishlist();
    const product = getProductById(productId);
    if (!product) return false;

    if (wishlist.find(item => item.id === productId)) {
      this.showNotification("Already in wishlist!", "info");
      return false;
    }

    wishlist.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      badge: product.badge,
      badgeColor: product.badgeColor,
      category: product.category
    });
    this.saveWishlist(wishlist);
    this.showNotification(`${product.name} added to wishlist!`);
    return true;
  },

  removeFromWishlist(productId) {
    let wishlist = this.getWishlist();
    wishlist = wishlist.filter(item => item.id !== productId);
    this.saveWishlist(wishlist);
  },

  isInWishlist(productId) {
    return this.getWishlist().some(item => item.id === productId);
  },

  getCount() {
    return this.getWishlist().length;
  },

  updateWishlistCount() {
    const count = this.getCount();
    document.querySelectorAll(".wishlist-count").forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? "flex" : "none";
    });
  },

  showNotification(message, type = "success") {
    const existing = document.querySelector(".tz-notification");
    if (existing) existing.remove();

    const notification = document.createElement("div");
    notification.className = `tz-notification ${type === "info" ? "info" : ""}`;
    notification.innerHTML = `<i class="fas fa-${type === "info" ? "info-circle" : "heart"}"></i> ${message}`;
    document.body.appendChild(notification);

    setTimeout(() => notification.classList.add("show"), 10);
    setTimeout(() => {
      notification.classList.remove("show");
      setTimeout(() => notification.remove(), 300);
    }, 2500);
  }
};