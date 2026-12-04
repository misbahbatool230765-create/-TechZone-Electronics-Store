// TechZone Main Script

document.addEventListener("DOMContentLoaded", () => {
  // Initialize counters and auth
  Cart.updateCartCount();
  Wishlist.updateWishlistCount();
  Auth.updateNavbar();

  // Mobile menu toggle
  const mobileToggle = document.querySelector(".mobile-menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      mobileToggle.classList.toggle("active");
    });
  }

  // Close mobile menu on link click
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      if (navLinks) navLinks.classList.remove("active");
      if (mobileToggle) mobileToggle.classList.remove("active");
    });
  });

  // Logout buttons
  document.querySelectorAll(".logout-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      Auth.logout();
      window.location.href = "index.html";
    });
  });

  // Newsletter form
  const newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("newsletter-email");
      const msgEl = document.getElementById("newsletter-msg");
      const email = emailInput.value.trim();

      if (!email) {
        msgEl.textContent = "Please enter your email.";
        msgEl.className = "form-msg error";
        return;
      }
      if (!isValidEmail(email)) {
        msgEl.textContent = "Please enter a valid email address (e.g. name@example.com).";
        msgEl.className = "form-msg error";
        return;
      }
      msgEl.textContent = "Thank you for subscribing!";
      msgEl.className = "form-msg success";
      emailInput.value = "";
    });
  }

  // Contact form
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const subject = document.getElementById("contact-subject").value.trim();
      const message = document.getElementById("contact-message").value.trim();
      const msgEl = document.getElementById("contact-msg");

      if (!name || name.length < 2) {
        msgEl.textContent = "Please enter a valid name (at least 2 characters).";
        msgEl.className = "form-msg error";
        return;
      }
      if (!/^[a-zA-Z\s.'-]+$/.test(name)) {
        msgEl.textContent = "Name can only contain letters and spaces.";
        msgEl.className = "form-msg error";
        return;
      }
      if (!email) {
        msgEl.textContent = "Please enter your email.";
        msgEl.className = "form-msg error";
        return;
      }
      if (!isValidEmail(email)) {
        msgEl.textContent = "Please enter a valid email address (e.g. name@example.com).";
        msgEl.className = "form-msg error";
        return;
      }
      if (!subject || subject.length < 3) {
        msgEl.textContent = "Please enter a subject (at least 3 characters).";
        msgEl.className = "form-msg error";
        return;
      }
      if (!message || message.length < 10) {
        msgEl.textContent = "Message must be at least 10 characters.";
        msgEl.className = "form-msg error";
        return;
      }

      msgEl.textContent = "Thank you! Your message has been received. (Demo only - no actual email sent)";
      msgEl.className = "form-msg success";
      contactForm.reset();
    });
  }

  // Signup form
  const signupForm = document.getElementById("signup-form");
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("signup-name").value.trim();
      const email = document.getElementById("signup-email").value.trim();
      const password = document.getElementById("signup-password").value;
      const confirm = document.getElementById("signup-confirm").value;
      const msgEl = document.getElementById("signup-msg");

      if (!name || name.length < 2) {
        msgEl.textContent = "Please enter your full name (at least 2 characters).";
        msgEl.className = "form-msg error";
        return;
      }
      if (!/^[a-zA-Z\s.'-]+$/.test(name)) {
        msgEl.textContent = "Name can only contain letters and spaces.";
        msgEl.className = "form-msg error";
        return;
      }
      if (!email) {
        msgEl.textContent = "Please enter your email.";
        msgEl.className = "form-msg error";
        return;
      }
      if (!isValidEmail(email)) {
        msgEl.textContent = "Please enter a valid email address (e.g. name@example.com).";
        msgEl.className = "form-msg error";
        return;
      }
      if (password.length < 6) {
        msgEl.textContent = "Password must be at least 6 characters.";
        msgEl.className = "form-msg error";
        return;
      }
      if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
        msgEl.textContent = "Password must contain at least one letter and one number.";
        msgEl.className = "form-msg error";
        return;
      }
      if (password !== confirm) {
        msgEl.textContent = "Passwords do not match.";
        msgEl.className = "form-msg error";
        return;
      }

      const result = Auth.signup(name, email, password);
      msgEl.textContent = result.message;
      msgEl.className = result.success ? "form-msg success" : "form-msg error";

      if (result.success) {
        signupForm.reset();
        setTimeout(() => {
          window.location.href = "login.html";
        }, 1500);
      }
    });
  }

  // Login form
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim();
      const password = document.getElementById("login-password").value;
      const msgEl = document.getElementById("login-msg");

      if (!email) {
        msgEl.textContent = "Please enter your email.";
        msgEl.className = "form-msg error";
        return;
      }
      if (!isValidEmail(email)) {
        msgEl.textContent = "Please enter a valid email address.";
        msgEl.className = "form-msg error";
        return;
      }
      if (!password) {
        msgEl.textContent = "Please enter your password.";
        msgEl.className = "form-msg error";
        return;
      }

      const result = Auth.login(email, password);
      msgEl.textContent = result.message;
      msgEl.className = result.success ? "form-msg success" : "form-msg error";

      if (result.success) {
        // Redirect back to cart if user was trying to checkout
        const redirect = sessionStorage.getItem("checkout_redirect");
        sessionStorage.removeItem("checkout_redirect");
        setTimeout(() => {
          window.location.href = redirect || "index.html";
        }, 1000);
      }
    });
  }

  // Render homepage featured products
  const featuredGrid = document.getElementById("featured-products");
  if (featuredGrid) {
    const featured = products.slice(0, 8);
    featuredGrid.innerHTML = featured.map(p => createProductCard(p)).join("");
    attachProductCardEvents(featuredGrid);
  }

  // Render categories on homepage
  const categoryCardMarkup = categories.map(cat => `
    <a href="shop.html?category=${encodeURIComponent(cat.id)}" class="category-card">
      <div class="category-img">
        <img src="${cat.image}" alt="${cat.name}" loading="lazy"
             onerror="this.onerror=null;this.src='https://placehold.co/400x300?text=${encodeURIComponent(cat.name)}'">
      </div>
      <div class="category-info">
        <h3>${cat.name}</h3>
        <span>${cat.count} Products</span>
        <span class="category-shop-link">Explore Category <i class="fas fa-arrow-right"></i></span>
      </div>
    </a>
  `).join("");

  const categoriesGrid = document.getElementById("categories-grid");
  if (categoriesGrid) categoriesGrid.innerHTML = categoryCardMarkup;

  const categoriesPageGrid = document.getElementById("categories-page-grid");
  if (categoriesPageGrid) categoriesPageGrid.innerHTML = categoryCardMarkup;

  // Shop page logic
  initShopPage();

  // Product details page
  initProductPage();

  // Cart page
  initCartPage();

  // Wishlist page
  initWishlistPage();
});

// Create product card HTML
function createProductCard(product) {
  const oldPriceHtml = product.oldPrice
    ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>`
    : "";
  const badgeHtml = product.badge
    ? `<span class="product-badge ${product.badgeColor}">${product.badge}</span>`
    : "";

  return `
    <div class="product-card" data-id="${product.id}">
      <div class="product-img-wrap">
        ${badgeHtml}
        <a href="product.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" loading="lazy"
               onerror="this.src='https://via.placeholder.com/300x300?text=Product'">
        </a>
        <button class="wishlist-btn ${Wishlist.isInWishlist(product.id) ? "active" : ""}"
                data-id="${product.id}" title="Add to Wishlist">
          <i class="fas fa-heart"></i>
        </button>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-name">
          <a href="product.html?id=${product.id}">${product.name}</a>
        </h3>
        <div class="product-price">
          <span class="current-price">${formatPrice(product.price)}</span>
          ${oldPriceHtml}
        </div>
        <button class="btn btn-primary btn-sm add-to-cart-btn" data-id="${product.id}">
          <i class="fas fa-shopping-cart"></i> Add to Cart
        </button>
      </div>
    </div>
  `;
}

function attachProductCardEvents(container) {
  container.querySelectorAll(".add-to-cart-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const id = parseInt(btn.dataset.id);
      Cart.addToCart(id);
    });
  });

  container.querySelectorAll(".wishlist-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      if (Wishlist.isInWishlist(id)) {
        Wishlist.removeFromWishlist(id);
        btn.classList.remove("active");
        Wishlist.showNotification("Removed from wishlist");
      } else {
        Wishlist.addToWishlist(id);
        btn.classList.add("active");
      }
    });
  });
}

// Shop Page
function initShopPage() {
  const productsGrid = document.getElementById("shop-products");
  if (!productsGrid) return;

  const urlParams = new URLSearchParams(window.location.search);
  let currentCategory = urlParams.get("category") || "all";
  let currentSort = "default";
  let currentSearch = "";

  const searchInput = document.getElementById("shop-search");
  const categorySelect = document.getElementById("category-filter");
  const sortSelect = document.getElementById("sort-filter");
  const productCountEl = document.getElementById("product-count");
  const noResultsEl = document.getElementById("no-results");

  // Set initial category from URL
  if (categorySelect && currentCategory !== "all") {
    categorySelect.value = currentCategory;
  }

  function renderProducts() {
    let filtered = [...products];

    // Category filter
    if (currentCategory && currentCategory !== "all") {
      filtered = filtered.filter(p => p.category === currentCategory);
    }

    // Search filter
    if (currentSearch) {
      const term = currentSearch.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
      );
    }

    // Sort
    switch (currentSort) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    if (productCountEl) {
      productCountEl.textContent = `${filtered.length} Product${filtered.length !== 1 ? "s" : ""}`;
    }

    if (filtered.length === 0) {
      productsGrid.innerHTML = "";
      if (noResultsEl) noResultsEl.style.display = "block";
    } else {
      if (noResultsEl) noResultsEl.style.display = "none";
      productsGrid.innerHTML = filtered.map(p => createProductCard(p)).join("");
      attachProductCardEvents(productsGrid);
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      currentSearch = searchInput.value.trim();
      renderProducts();
    });
  }

  if (categorySelect) {
    categorySelect.addEventListener("change", () => {
      currentCategory = categorySelect.value;
      // Update URL without reload
      const url = new URL(window.location);
      if (currentCategory === "all") {
        url.searchParams.delete("category");
      } else {
        url.searchParams.set("category", currentCategory);
      }
      window.history.replaceState({}, "", url);
      renderProducts();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      currentSort = sortSelect.value;
      renderProducts();
    });
  }

  renderProducts();
}

// Product Details Page
function initProductPage() {
  const productDetail = document.getElementById("product-detail");
  if (!productDetail) return;

  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id");
  const product = getProductById(productId);

  if (!product) {
    productDetail.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-exclamation-circle"></i>
        <h2>Product Not Found</h2>
        <p>Sorry, the product you're looking for doesn't exist.</p>
        <a href="shop.html" class="btn btn-primary">Back to Shop</a>
      </div>
    `;
    return;
  }

  const oldPriceHtml = product.oldPrice
    ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>`
    : "";
  const badgeHtml = product.badge
    ? `<span class="product-badge ${product.badgeColor}">${product.badge}</span>`
    : "";

  const specsHtml = Object.entries(product.specs)
    .map(([key, val]) => `<tr><td>${key}</td><td>${val}</td></tr>`)
    .join("");

  const stars = "★".repeat(Math.floor(product.rating)) + "☆".repeat(5 - Math.floor(product.rating));

  productDetail.innerHTML = `
    <div class="product-detail-grid">
      <div class="product-detail-img">
        ${badgeHtml}
        <img src="${product.image}" alt="${product.name}"
             onerror="this.src='https://via.placeholder.com/500x500?text=Product'">
      </div>
      <div class="product-detail-info">
        <span class="product-category">${product.category}</span>
        <h1>${product.name}</h1>
        <div class="product-rating">
          <span class="stars">${stars}</span>
          <span class="rating-text">${product.rating} (${product.reviews} reviews)</span>
        </div>
        <div class="product-price large">
          <span class="current-price">${formatPrice(product.price)}</span>
          ${oldPriceHtml}
        </div>
        <p class="product-desc">${product.description}</p>
        <div class="stock-status ${product.stock > 0 ? "in-stock" : "out-of-stock"}">
          <i class="fas fa-${product.stock > 0 ? "check-circle" : "times-circle"}"></i>
          ${product.stock > 0 ? `In Stock (${product.stock} available)` : "Out of Stock"}
        </div>
        <div class="quantity-selector">
          <label>Quantity:</label>
          <div class="qty-controls">
            <button class="qty-btn" id="qty-minus">−</button>
            <input type="number" id="product-qty" value="1" min="1" max="${product.stock}">
            <button class="qty-btn" id="qty-plus">+</button>
          </div>
        </div>
        <div class="product-actions">
          <button class="btn btn-primary btn-lg" id="detail-add-cart" ${product.stock === 0 ? "disabled" : ""}>
            <i class="fas fa-shopping-cart"></i> Add to Cart
          </button>
          <button class="btn btn-outline btn-lg" id="detail-add-wishlist">
            <i class="fas fa-heart"></i> Wishlist
          </button>
        </div>
        <div class="product-specs">
          <h3>Specifications</h3>
          <table>
            ${specsHtml}
          </table>
        </div>
      </div>
    </div>
  `;

  // Quantity controls
  const qtyInput = document.getElementById("product-qty");
  document.getElementById("qty-minus").addEventListener("click", () => {
    let val = parseInt(qtyInput.value) || 1;
    if (val > 1) qtyInput.value = val - 1;
  });
  document.getElementById("qty-plus").addEventListener("click", () => {
    let val = parseInt(qtyInput.value) || 1;
    if (val < product.stock) qtyInput.value = val + 1;
  });

  document.getElementById("detail-add-cart").addEventListener("click", () => {
    const qty = parseInt(qtyInput.value) || 1;
    Cart.addToCart(product.id, qty);
  });

  document.getElementById("detail-add-wishlist").addEventListener("click", () => {
    Wishlist.addToWishlist(product.id);
  });

  // Related products
  const relatedGrid = document.getElementById("related-products");
  if (relatedGrid) {
    const related = products
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
    if (related.length > 0) {
      relatedGrid.innerHTML = related.map(p => createProductCard(p)).join("");
      attachProductCardEvents(relatedGrid);
    } else {
      relatedGrid.innerHTML = "<p>No related products found.</p>";
    }
  }
}

// Cart Page
function initCartPage() {
  const cartContainer = document.getElementById("cart-items");
  if (!cartContainer) return;

  function renderCart() {
    const cart = Cart.getCart();
    const emptyEl = document.getElementById("cart-empty");
    const summaryEl = document.getElementById("cart-summary");

    if (cart.length === 0) {
      cartContainer.innerHTML = "";
      if (emptyEl) emptyEl.style.display = "block";
      if (summaryEl) summaryEl.style.display = "none";
      return;
    }

    if (emptyEl) emptyEl.style.display = "none";
    if (summaryEl) summaryEl.style.display = "block";

    cartContainer.innerHTML = cart.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <div class="cart-item-img">
          <img src="${item.image}" alt="${item.name}"
               onerror="this.src='https://via.placeholder.com/100x100?text=Product'">
        </div>
        <div class="cart-item-info">
          <h3><a href="product.html?id=${item.id}">${item.name}</a></h3>
          <p class="cart-item-price">${formatPrice(item.price)}</p>
        </div>
        <div class="cart-item-qty">
          <button class="qty-btn cart-qty-minus" data-id="${item.id}">−</button>
          <span class="qty-value">${item.quantity}</span>
          <button class="qty-btn cart-qty-plus" data-id="${item.id}">+</button>
        </div>
        <div class="cart-item-total">
          ${formatPrice(item.price * item.quantity)}
        </div>
        <button class="cart-remove" data-id="${item.id}" title="Remove">
          <i class="fas fa-trash-alt"></i>
        </button>
      </div>
    `).join("");

    // Update summary
    const subtotal = Cart.getTotal();
    const delivery = subtotal >= 50000 ? 0 : 500;
    const total = subtotal + delivery;

    document.getElementById("cart-subtotal").textContent = formatPrice(subtotal);
    document.getElementById("cart-delivery").textContent = delivery === 0 ? "FREE" : formatPrice(delivery);
    document.getElementById("cart-total").textContent = formatPrice(total);

    // Attach events
    cartContainer.querySelectorAll(".cart-qty-minus").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        const item = Cart.getCart().find(i => i.id === id);
        if (item) Cart.updateQuantity(id, item.quantity - 1);
        renderCart();
      });
    });

    cartContainer.querySelectorAll(".cart-qty-plus").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        const item = Cart.getCart().find(i => i.id === id);
        if (item) Cart.updateQuantity(id, item.quantity + 1);
        renderCart();
      });
    });

    cartContainer.querySelectorAll(".cart-remove").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        Cart.removeFromCart(id);
        renderCart();
      });
    });
  }

  // Checkout requires login
  const checkoutBtn = document.getElementById("checkout-btn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      const msgEl = document.getElementById("checkout-msg");
      const cart = Cart.getCart();

      if (cart.length === 0) {
        if (msgEl) {
          msgEl.textContent = "Your cart is empty.";
          msgEl.className = "form-msg error";
        }
        return;
      }

      if (!Auth.isLoggedIn()) {
        sessionStorage.setItem("checkout_redirect", "cart.html");
        const hasRegisteredAccount = Auth.getUsers().length > 0;
        if (msgEl) {
          msgEl.textContent = hasRegisteredAccount
            ? "Please login with your registered account before placing an order."
            : "Please create an account and login before placing an order.";
          msgEl.className = "form-msg error";
        }
        setTimeout(() => {
          window.location.href = hasRegisteredAccount ? "login.html" : "signup.html";
        }, 900);
        return;
      }

      // Demo success — no real payment
      if (msgEl) {
        msgEl.textContent = "Order placed successfully! (Demo only — no real payment processed)";
        msgEl.className = "form-msg success";
      }
      Cart.clearCart();
      setTimeout(() => renderCart(), 1500);
    });
  }

  renderCart();
}

// Wishlist Page
function initWishlistPage() {
  const wishlistContainer = document.getElementById("wishlist-items");
  if (!wishlistContainer) return;

  function renderWishlist() {
    const wishlist = Wishlist.getWishlist();
    const emptyEl = document.getElementById("wishlist-empty");

    if (wishlist.length === 0) {
      wishlistContainer.innerHTML = "";
      if (emptyEl) emptyEl.style.display = "block";
      return;
    }

    if (emptyEl) emptyEl.style.display = "none";

    wishlistContainer.innerHTML = wishlist.map(item => {
      const badgeHtml = item.badge
        ? `<span class="product-badge ${item.badgeColor}">${item.badge}</span>`
        : "";
      return `
        <div class="wishlist-item" data-id="${item.id}">
          <div class="wishlist-item-img">
            ${badgeHtml}
            <a href="product.html?id=${item.id}">
              <img src="${item.image}" alt="${item.name}"
                   onerror="this.src='https://via.placeholder.com/200x200?text=Product'">
            </a>
          </div>
          <div class="wishlist-item-info">
            <span class="product-category">${item.category || ""}</span>
            <h3><a href="product.html?id=${item.id}">${item.name}</a></h3>
            <p class="current-price">${formatPrice(item.price)}</p>
            <div class="wishlist-actions">
              <button class="btn btn-primary btn-sm wishlist-add-cart" data-id="${item.id}">
                <i class="fas fa-shopping-cart"></i> Add to Cart
              </button>
              <button class="btn btn-outline btn-sm wishlist-remove" data-id="${item.id}">
                <i class="fas fa-trash-alt"></i> Remove
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    wishlistContainer.querySelectorAll(".wishlist-add-cart").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        Cart.addToCart(id);
      });
    });

    wishlistContainer.querySelectorAll(".wishlist-remove").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        Wishlist.removeFromWishlist(id);
        renderWishlist();
      });
    });
  }

  renderWishlist();
}