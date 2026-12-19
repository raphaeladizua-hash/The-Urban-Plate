
const menuItems = [
  {
    id: 1,
    name: "Urban Classic Burger",
    category: "burgers",
    price: 8500,
    description: "Juicy beef, fresh lettuce, cheese and our signature sauce.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700"
  },
  {
    id: 2,
    name: "Double Cheese Burger",
    category: "burgers",
    price: 11000,
    description: "Double beef, melted cheese and a delicious toasted bun.",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=700"
  },
  {
    id: 3,
    name: "Crispy Chicken Burger",
    category: "burgers",
    price: 9000,
    description: "Golden crispy chicken with fresh vegetables and sauce.",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=700"
  },
  {
    id: 4,
    name: "Golden French Fries",
    category: "sides",
    price: 3500,
    description: "Crispy golden fries seasoned to perfection.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700"
  },
  {
    id: 5,
    name: "Chicken Wings",
    category: "sides",
    price: 6500,
    description: "Tender wings coated in our special flavourful sauce.",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=700"
  },
  {
    id: 6,
    name: "Fresh Orange Juice",
    category: "drinks",
    price: 2500,
    description: "Refreshing orange juice served chilled.",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700"
  },
  {
    id: 7,
    name: "Chocolate Milkshake",
    category: "drinks",
    price: 4000,
    description: "Creamy chocolate milkshake for a sweet treat.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=700"
  },
  {
    id: 8,
    name: "Cold Lemonade",
    category: "drinks",
    price: 2000,
    description: "A refreshing blend of lemon and sweetness.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=700"
  }
];

let cart = [];

const menuGrid = document.getElementById("menuGrid");
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");

function formatPrice(amount) {
  return "₦" + amount.toLocaleString("en-NG");
}

function renderMenu(category = "all") {
  const filteredItems = category === "all"
    ? menuItems
    : menuItems.filter(item => item.category === category);

  menuGrid.innerHTML = filteredItems.map(item => `
    <article class="food-card">
      <img src="${item.image}" alt="${item.name}" loading="lazy">
      <div class="food-info">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="food-bottom">
          <span class="food-price">${formatPrice(item.price)}</span>
          <button class="add-button" onclick="addToCart(${item.id})">
            Add to cart +
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const item = menuItems.find(product => product.id === id);
  const existing = cart.find(product => product.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  renderCart();
}

function changeQuantity(id, change) {
  const item = cart.find(product => product.id === id);
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  renderCart();
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartCount.textContent = count;
  cartTotal.textContent = formatPrice(total);

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong><br>
        <small>${formatPrice(item.price)} each</small>
      </div>
      <div class="quantity-controls">
        <button onclick="changeQuantity(${item.id}, -1)">−</button>
        <span>${item.quantity}</span>
        <button onclick="changeQuantity(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

function openCart() {
  cartPanel.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCart() {
  cartPanel.classList.remove("open");
  cartOverlay.classList.remove("open");
}

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");
    renderMenu(button.dataset.category);
  });
});

document.getElementById("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();

  if (cart.length === 0) {
    alert("Please add an item to your cart first.");
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();

  if (!name || !phone || !address) {
    alert("Please complete all your details.");
    return;
  }

  const orderLines = cart.map(item =>
    `${item.name} x ${item.quantity} = ${formatPrice(item.price * item.quantity)}`
  );

  const total = cart.reduce((sum, item) =>
    sum + item.price * item.quantity, 0
  );

  const message = [
    "Hello The Urban Plate! I'd like to place an order.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Delivery address: ${address}`,
    "",
    "ORDER DETAILS:",
    ...orderLines,
    "",
    `TOTAL: ${formatPrice(total)}`
  ].join("\n");

  // Replace this demo number with the restaurant's WhatsApp number.
  const restaurantNumber = "2348000000000";
  const whatsappURL = `https://wa.me/${restaurantNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");
});

renderMenu();
renderCart();
