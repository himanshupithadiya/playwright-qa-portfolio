// Product data used to create the medical store catalog.
const products = [
  {
    id: 1,
    name: "Paracetamol Tablets",
    category: "Medicines",
    price: 45,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 2,
    name: "Daily Vitamin C",
    category: "Nutrition",
    price: 299,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 3,
    name: "Digital Thermometer",
    category: "Devices",
    price: 249,
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 4,
    name: "Gentle Hand Wash",
    category: "Personal Care",
    price: 175,
    image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 5,
    name: "Antiseptic Cream",
    category: "Medicines",
    price: 89,
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 6,
    name: "Protein Nutrition Powder",
    category: "Nutrition",
    price: 699,
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 7,
    name: "Blood Pressure Monitor",
    category: "Devices",
    price: 1299,
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 8,
    name: "Moisturising Lotion",
    category: "Personal Care",
    price: 225,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=700&q=80",
  },
];

// Shopping cart stores product IDs and quantities.
let cart = {};
let activeCategory = "All";

// Select elements used repeatedly in the page.
const productGrid = document.getElementById("productGrid");
const resultCount = document.getElementById("resultCount");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".category");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");

// Show products that match the selected category and search text.
function renderProducts() {
  const searchText = searchInput.value.toLowerCase().trim();

  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchText);
    return matchesCategory && matchesSearch;
  });

  resultCount.textContent = `${filteredProducts.length} product${filteredProducts.length === 1 ? "" : "s"}`;

  productGrid.innerHTML = filteredProducts.map((product) => `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h3>${product.name}</h3>
        <div class="product-bottom">
          <strong class="product-price">₹${product.price}</strong>
          <button class="add-button" type="button" data-product-id="${product.id}">
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  `).join("");

  if (filteredProducts.length === 0) {
    productGrid.innerHTML = '<p class="empty-cart">No products match your search.</p>'; 
  }
}

// Update the cart drawer and header cart count.
function renderCart() {
  const cartEntries = Object.entries(cart);
  let itemCount = 0;
  let total = 0;

  if (cartEntries.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
  } else {
    cartItems.innerHTML = cartEntries.map(([id, quantity]) => {
      const product = products.find((item) => item.id === Number(id));
      itemCount += quantity;
      total += product.price * quantity;

      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${product.name}">
          <div class="cart-item-info">
            <strong>${product.name}</strong>
            <span>₹${product.price}</span>
          </div>
          <div class="quantity-control" aria-label="Quantity for ${product.name}">
            <button type="button" data-action="decrease" data-product-id="${product.id}" aria-label="Decrease quantity">−</button>
            <span>${quantity}</span>
            <button type="button" data-action="increase" data-product-id="${product.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
      `;
    }).join("");
  }

  cartCount.textContent = itemCount;
  cartTotal.textContent = `₹${total}`;
}

// Add one item to the shopping cart.
function addToCart(productId) {
  cart[productId] = (cart[productId] || 0) + 1;
  renderCart();
  showToast("Added to your cart");
}

// Change item quantity or remove an item from the cart.
function changeQuantity(productId, action) {
  if (action === "increase") {
    cart[productId] += 1;
  } else {
    cart[productId] -= 1;
    if (cart[productId] <= 0) {
      delete cart[productId];
    }
  }

  renderCart();
}

// Open or close the shopping cart drawer.
function setCartOpen(isOpen) {
  cartDrawer.classList.toggle("open", isOpen);
  cartDrawer.setAttribute("aria-hidden", String(!isOpen));
  cartOverlay.hidden = !isOpen;
}

// Show a short confirmation message.
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

// Filter products when a category button is selected.
categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    categoryButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderProducts();
  });
});

// Filter products while the user types.
searchInput.addEventListener("input", renderProducts);

// Add a product when its button is clicked.
productGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-button");
  if (button) {
    addToCart(Number(button.dataset.productId));
  }
});

// Open and close the cart drawer.
document.getElementById("cartButton").addEventListener("click", () => setCartOpen(true));
document.getElementById("closeCart").addEventListener("click", () => setCartOpen(false));
cartOverlay.addEventListener("click", () => setCartOpen(false));

// Change quantity from the cart drawer.
cartItems.addEventListener("click", (event) => {
  const button = event.target.closest(".quantity-control button");
  if (button) {
    changeQuantity(Number(button.dataset.productId), button.dataset.action);
  }
});

// Show a checkout confirmation for this simple demo.
document.getElementById("checkoutButton").addEventListener("click", () => {
  if (Object.keys(cart).length === 0) {
    showToast("Your cart is empty");
  } else {
    showToast("Checkout is ready");
  }
});

// Close the cart when the Escape key is pressed.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setCartOpen(false);
  }
});

// Initial page setup.
renderProducts();
renderCart();
