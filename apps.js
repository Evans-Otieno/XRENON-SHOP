// ======================================
// XRENON SHOP - MAIN APPLICATION
// ======================================

const SHOP_CART = "xrenonCart";
const SHOP_WISHLIST = "xrenonWishlist";

const allProducts = window.products || [];

function getCart() {
  return JSON.parse(localStorage.getItem(SHOP_CART) || "[]");
}

function saveCart(cart) {
  localStorage.setItem(SHOP_CART, JSON.stringify(cart));
  updateCartCount();
}

function getWishlist() {
  return JSON.parse(localStorage.getItem(SHOP_WISHLIST) || "[]");
}

function saveWishlist(items) {
  localStorage.setItem(SHOP_WISHLIST, JSON.stringify(items));
}

// ======================================
// CART FUNCTIONS
// ======================================

function addToCart(id) {
  const product = allProducts.find(p => String(p.id) === String(id));
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(p => String(p.id) === String(id));

  if (existing) {
    existing.quantity = Number(existing.quantity || 1) + 1;
  } else {
    cart.push({...product, quantity: 1});
  }

  saveCart(cart);
  alert(product.name + " added to your cart!");
}

function removeFromCart(id) {
  saveCart(getCart().filter(p => String(p.id) !== String(id)));
  if (typeof renderCartPage === "function") renderCartPage();
}

function changeQuantity(id, amount) {
  const cart = getCart();
  const product = cart.find(p => String(p.id) === String(id));

  if (!product) return;

  product.quantity = Number(product.quantity || 1) + amount;

  if (product.quantity <= 0) {
    saveCart(cart.filter(p => String(p.id) !== String(id)));
  } else {
    saveCart(cart);
  }

  if (typeof renderCartPage === "function") renderCartPage();
}

function updateCartCount() {
  const count = getCart().reduce(
    (sum, item) => sum + Number(item.quantity || 1), 0
  );

  document.querySelectorAll("#cartCount, .cart-count")
    .forEach(element => element.textContent = count);
}

// ======================================
// WISHLIST FUNCTIONS
// ======================================

function toggleWishlist(id) {
  let wishlist = getWishlist();

  if (wishlist.some(item => String(item) === String(id))) {
    wishlist = wishlist.filter(item => String(item) !== String(id));
    alert("Removed from wishlist.");
  } else {
    wishlist.push(id);
    alert("Added to wishlist!");
  }

  saveWishlist(wishlist);
  renderProducts();
}

// ======================================
// PRODUCT DISPLAY
// ======================================

function renderProducts(list = allProducts) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  grid.innerHTML = "";

  if (!list.length) {
    grid.innerHTML = "<p>No products found.</p>";
    return;
  }

  const wishlist = getWishlist();

  list.forEach(product => {
    const saved = wishlist.some(
      id => String(id) === String(product.id)
    );

    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <a href="product.html?id=${encodeURIComponent(product.id)}">
        <img src="${product.image}" alt="${product.name}"
             loading="lazy"
             onerror="this.src='https://placehold.co/400x300?text=XRENON+SHOP'">
      </a>

      <div class="product-info">
        <span>${product.brand}</span>
        <h3>${product.name}</h3>
        <p>${product.description || ""}</p>

        <strong>KSh ${Number(product.price).toLocaleString()}</strong>

        <p>⭐ ${product.rating || 4.5}</p>

        <button onclick="addToCart('${product.id}')">
          Add to Cart
        </button>

        <button onclick="toggleWishlist('${product.id}')">
          ${saved ? "❤️ Saved" : "♡ Wishlist"}
        </button>

        <a href="product.html?id=${encodeURIComponent(product.id)}">
          View Details
        </a>
      </div>
    `;

    grid.appendChild(card);
  });
}

// ======================================
// CATEGORY DISPLAY
// ======================================

function renderCategories() {
  const container = document.getElementById("categoryList");
  if (!container) return;

  const categories = [
    ...new Set(allProducts.map(p => p.category))
  ];

  container.innerHTML = "";

  categories.forEach(category => {
    const button = document.createElement("button");
    button.textContent = category;

    button.onclick = () => {
      const filtered = allProducts.filter(
        p => p.category === category
      );
      renderProducts(filtered);
    };

    container.appendChild(button);
  });
}

// ======================================
// BRAND DISPLAY
// ======================================

function renderBrands() {
  const container = document.getElementById("brandList");
  if (!container) return;

  const brands = [
    ...new Set(allProducts.map(p => p.brand))
  ];

  container.innerHTML = "";

  brands.forEach(brand => {
    const button = document.createElement("button");
    button.textContent = brand;

    button.onclick = () => {
      renderProducts(
        allProducts.filter(p => p.brand === brand)
      );
    };

    container.appendChild(button);
  });
}

// ======================================
// SEARCH
// ======================================

function searchProducts() {
  const input = document.getElementById("searchInput");
  if (!input) return;

  const query = input.value.toLowerCase();

  const results = allProducts.filter(product =>
    product.name.toLowerCase().includes(query) ||
    product.brand.toLowerCase().includes(query) ||
    product.category.toLowerCase().includes(query)
  );

  renderProducts(results);
}

// ======================================
// FILTER AND SORT
// ======================================

function filterProducts() {
  const category = document.getElementById("categoryFilter");
  const sort = document.getElementById("sortFilter");
  const search = document.getElementById("searchInput");

  let results = [...allProducts];

  if (category && category.value) {
    results = results.filter(
      p => p.category === category.value
    );
  }

  if (search && search.value) {
    const query = search.value.toLowerCase();

    results = results.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    );
  }

  if (sort) {
    if (sort.value === "low") {
      results.sort((a, b) => a.price - b.price);
    }

    if (sort.value === "high") {
      results.sort((a, b) => b.price - a.price);
    }

    if (sort.value === "name") {
      results.sort((a, b) => a.name.localeCompare(b.name));
    }
  }

  renderProducts(results);
}

// ======================================
// NEWSLETTER
// ======================================

function setupNewsletter() {
  const form = document.getElementById("newsletterForm");
  if (!form) return;

  form.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Thank you for joining XRENON SHOP!");
    form.reset();
  });
}

// ======================================
// APPLICATION STARTUP
// ======================================

document.addEventListener("DOMContentLoaded", function() {
  renderProducts();
  renderCategories();
  renderBrands();
  updateCartCount();
  setupNewsletter();

  const search = document.getElementById("searchInput");
  if (search) {
    search.addEventListener("input", filterProducts);
  }

  const category = document.getElementById("categoryFilter");
  if (category) {
    category.addEventListener("change", filterProducts);
  }

  const sort = document.getElementById("sortFilter");
  if (sort) {
    sort.addEventListener("change", filterProducts);
  }
});

// Make functions available to HTML buttons
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.changeQuantity = changeQuantity;
window.toggleWishlist = toggleWishlist;
window.renderProducts = renderProducts;
