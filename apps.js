/* ==========================================
   XRENON SHOP - MAIN APPLICATION
========================================== */

const productGrid = document.getElementById("productGrid");
const categoryList = document.getElementById("categoryList");
const categoryFilter = document.getElementById("categoryFilter");
const brandFilter = document.getElementById("brandFilter");
const sortFilter = document.getElementById("sortFilter");
const searchInput = document.getElementById("searchInput");
const searchForm = document.getElementById("searchForm");

let cart = JSON.parse(localStorage.getItem("xrenonCart") || "[]");

const money = amount =>
  new Intl.NumberFormat("en-KE").format(amount);

/* PRODUCT DISPLAY */

function displayProducts(list = products) {
  if (!productGrid) return;

  document.getElementById("productResults").textContent =
    `Showing ${list.length} of ${products.length} products`;

  if (list.length === 0) {
    productGrid.innerHTML =
      "<p>No products found. Try another search.</p>";
    return;
  }

  productGrid.innerHTML = list.map(product => `
    <article class="product-card">
      <img
        src="${product.image}"
        alt="${product.name}"
        loading="lazy"
        onerror="this.onerror=null;this.src='https://placehold.co/400x300?text=XRENON+SHOP'"
      >

      <div class="product-info">
        <span class="product-brand">${product.brand}</span>

        <h3>${product.name}</h3>

        <p class="product-rating">
          ⭐ ${product.rating} / 5
        </p>

        <p class="product-price">
          KSh ${money(product.price)}
        </p>

        ${product.discount ? `
          <p class="discount">
            ${product.discount}% OFF
          </p>
        ` : ""}

        <p class="stock">
          ${product.stock} available
        </p>

        <button
          class="add-cart"
          onclick="addToCart(${product.id})"
          ${product.stock < 1 ? "disabled" : ""}
        >
          Add to Cart 🛒
        </button>
      </div>
    </article>
  `).join("");
}

/* CATEGORY DISPLAY */

const categoryIcons = {
  Phones: "📱",
  Computers: "💻",
  Fashion: "👕",
  Shoes: "👟",
  Beauty: "💄",
  "Home Appliances": "🏠",
  Groceries: "🛒",
  "Sports & Fitness": "🏋️",
  Accessories: "⌚",
  "Toys & Kids": "🧸"
};

function displayCategories() {
  categoryList.innerHTML = shopCategories.map(category => `
    <div class="category-card"
         onclick="selectCategory('${category}')">
      <span class="category-icon">
        ${categoryIcons[category] || "🛍️"}
      </span>
      <h3>${category}</h3>
    </div>
  `).join("");

  categoryFilter.innerHTML =
    '<option value="all">All Categories</option>' +
    shopCategories.map(category => `
      <option value="${category}">${category}</option>
    `).join("");
}

/* BRAND FILTER */

function displayBrands() {
  const brands = shopBrands;

  brandFilter.innerHTML =
    '<option value="all">All Brands</option>' +
    brands.map(brand => `
      <option value="${brand}">${brand}</option>
    `).join("");

  document.getElementById("brandList").innerHTML =
    brands.map(brand => `
      <span class="brand-item">${brand}</span>
    `).join("");
}

/* SEARCH */

function filterProducts() {
  const search = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;
  const brand = brandFilter.value;
  const sort = sortFilter.value;

  let filtered = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.brand.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);

    const matchesCategory =
      category === "all" || product.category === category;

    const matchesBrand =
      brand === "all" || product.brand === brand;

    return matchesSearch && matchesCategory && matchesBrand;
  });

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  if (sort === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  displayProducts(filtered);
}

function selectCategory(category) {
  categoryFilter.value = category;
  filterProducts();

  document.getElementById("products").scrollIntoView({
    behavior: "smooth"
  });
}

searchForm.addEventListener("submit", event => {
  event.preventDefault();
  filterProducts();

  document.getElementById("products").scrollIntoView({
    behavior: "smooth"
  });
});

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
brandFilter.addEventListener("change", filterProducts);
sortFilter.addEventListener("change", filterProducts);

/* SHOPPING CART */

function saveCart() {
  localStorage.setItem("xrenonCart", JSON.stringify(cart));
}

function addToCart(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    if (existing.quantity >= product.stock) {
      alert("Maximum available stock reached.");
      return;
    }

    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      quantity: 1
    });
  }

  saveCart();
  updateCart();

  alert(product.name + " added to your cart!");
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCart();
}

function changeQuantity(id, amount) {
  const item = cart.find(item => item.id === id);
  const product = products.find(product => product.id === id);

  if (!item || !product) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeFromCart(id);
    return;
  }

  if (item.quantity > product.stock) {
    item.quantity = product.stock;
    alert("Maximum available stock reached.");
  }

  saveCart();
  updateCart();
}

/* CART DISPLAY */

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const cartCount = document.getElementById("cartCount");

  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cartItems.innerHTML = cart.map(item => {
      const product = products.find(p => p.id === item.id);

      if (!product) return "";

      const subtotal = product.price * item.quantity;

      total += subtotal;
      count += item.quantity;

      return `
        <div class="cart-item">
          <strong>${product.name}</strong>

          <p>KSh ${money(product.price)}</p>

          <button onclick="changeQuantity(${item.id}, -1)">−</button>

          <span>${item.quantity}</span>

          <button onclick="changeQuantity(${item.id}, 1)">+</button>

          <button onclick="removeFromCart(${item.id})">
            Remove
          </button>

          <p>Subtotal: KSh ${money(subtotal)}</p>
        </div>
        <hr>
      `;
    }).join("");
  }

  cartCount.textContent = count;
  cartTotal.textContent = money(total);
}

/* CHECKOUT */

document.getElementById("checkoutButton")
  .addEventListener("click", () => {

    if (cart.length === 0) {
      alert("Your shopping cart is empty!");
      return;
    }

    const total = cart.reduce((sum, item) => {
      const product = products.find(p => p.id === item.id);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);

    const summary = cart.map(item => {
      const product = products.find(p => p.id === item.id);

      return product
        ? `${product.name} x ${item.quantity}`
        : "";
    }).filter(Boolean).join("\n");

    alert(
      "XRENON SHOP ORDER SUMMARY\n\n" +
      summary +
      "\n\nTotal: KSh " + money(total) +
      "\n\nOnline payment integration will be added later."
    );
  });

/* NEWSLETTER */

document.getElementById("newsletterForm")
  .addEventListener("submit", event => {
    event.preventDefault();

    document.getElementById("newsletterMessage").textContent =
      "Thank you for joining XRENON SHOP!";

    event.target.reset();
  });

/* START WEBSITE */

displayCategories();
displayBrands();
displayProducts();
updateCart();

console.log("XRENON SHOP is running successfully!");
console.log("Products loaded:", products.length);
