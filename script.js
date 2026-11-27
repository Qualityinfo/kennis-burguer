const MENU_ITEMS = [
  {
    id: 1,
    name: "Kennis Clássico",
    category: "burgers",
    price: 22.9,
    emoji: "🍔",
    tag: "Clássico",
    desc: "Pão brioche selado, blend bovino 160g, queijo prato, alface, tomate e molho especial."
  },
  {
    id: 2,
    name: "Kennis Duplo Cheddar",
    category: "burgers",
    price: 34.9,
    emoji: "🧀",
    tag: "Mais Pedido",
    desc: "2x blends 160g na chapa, cheddar cremoso derretido, bacon crocante e cebola caramelizada."
  },
  {
    id: 3,
    name: "Kennis Bacon Supreme",
    category: "burgers",
    price: 29.9,
    emoji: "🥓",
    tag: "Artesanal",
    desc: "Blend 160g, fatias generosas de bacon, queijo muçarela e maionese defumada da casa."
  },
  {
    id: 4,
    name: "Combo Kennis Individual",
    category: "combos",
    price: 36.9,
    emoji: "🍟",
    tag: "Combo",
    desc: "Kennis Clássico + porção de batata frita crocante + refrigerante lata 350ml."
  },
  {
    id: 5,
    name: "Combo Duplo Bacon",
    category: "combos",
    price: 39.9,
    emoji: "🔥",
    tag: "Custo-Benefício",
    desc: "Kennis Bacon Supreme + batata frita temperada + refrigerante lata 350ml."
  },
  {
    id: 6,
    name: "Batata Frita com Cheddar & Bacon",
    category: "porcoes",
    price: 24.0,
    emoji: "🍟",
    tag: "Porção",
    desc: "Porção generosa de batatas crocantes cobertas com cheddar cremoso e cubos de bacon."
  },
  {
    id: 7,
    name: "Anéis de Cebola (12 un.)",
    category: "porcoes",
    price: 20.0,
    emoji: "🧅",
    tag: "Crocante",
    desc: "Anéis de cebola empanados e dourados na hora, acompanhados de molho barbecue."
  },
  {
    id: 8,
    name: "Refrigerante Lata 350ml",
    category: "bebidas",
    price: 6.5,
    emoji: "🥤",
    tag: "Gelada",
    desc: "Coca-Cola, Guaraná Antarctica, Sprite ou Fanta Laranja."
  },
  {
    id: 9,
    name: "Suco Natural 500ml",
    category: "bebidas",
    price: 10.0,
    emoji: "🍊",
    tag: "Natural",
    desc: "Laranja, abacaxi com hortelã ou maracujá preparado na hora."
  }
];

const WHATSAPP_NUMBER = "5562992537012";

let cart = [];
let activeCategory = "todos";

const menuGrid = document.getElementById("menu-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const cartCountEl = document.getElementById("cart-count");
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");

function formatBRL(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function updateStoreStatus() {
  const pill = document.getElementById("status-pill");
  const text = document.getElementById("status-text");
  const hour = new Date().getHours();

  if (hour >= 18 && hour <= 23) {
    pill.classList.add("is-open");
    text.textContent = "Aberto agora";
  } else {
    pill.classList.remove("is-open");
    text.textContent = "Abre às 18:00";
  }
}

function renderMenu() {
  const filtered =
    activeCategory === "todos"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  menuGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="menu-card">
        <div>
          <div class="menu-card-top">
            <span class="menu-emoji" aria-hidden="true">${item.emoji}</span>
            <span class="menu-tag">${item.tag}</span>
          </div>
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
        </div>
        <div class="menu-card-bottom">
          <span class="menu-price">${formatBRL(item.price)}</span>
          <button class="add-btn" onclick="addToCart(${item.id})">+ Adicionar</button>
        </div>
      </article>
    `
    )
    .join("");
}

function renderCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = totalQty;
  cartTotalEl.textContent = formatBRL(totalPrice);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="cart-empty">Sua sacola está vazia. Adicione itens do cardápio!</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <span>${formatBRL(item.price * item.qty)}</span>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)" aria-label="Diminuir quantidade">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)" aria-label="Aumentar quantidade">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

window.addToCart = function (id) {
  const product = MENU_ITEMS.find((item) => item.id === id);
  if (!product) return;

  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
  openCart();
};

window.changeQty = function (id, delta) {
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((entry) => entry.id !== id);
  }
  renderCart();
};

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartOverlay.hidden = false;
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartOverlay.hidden = true;
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    activeCategory = btn.dataset.category;
    renderMenu();
  });
});

document.getElementById("open-cart-btn").addEventListener("click", openCart);
document.getElementById("close-cart-btn").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

document.getElementById("send-whatsapp-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Adicione pelo menos um item à sacola antes de enviar o pedido.");
    return;
  }

  const orderType = document.querySelector('input[name="orderType"]:checked').value;
  const customerName = document.getElementById("customer-name").value.trim() || "Cliente";
  const customerAddress = document.getElementById("customer-address").value.trim();

  const lines = cart.map(
    (item) => `• ${item.qty}x ${item.name} (${formatBRL(item.price * item.qty)})`
  );
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  let message = `Olá, *Kennis Burguer*! Gostaria de fazer um pedido:\n\n`;
  message += lines.join("\n");
  message += `\n\n*Total:* ${formatBRL(total)}`;
  message += `\n*Tipo:* ${orderType}`;
  message += `\n*Nome:* ${customerName}`;
  if (orderType === "Delivery" && customerAddress) {
    message += `\n*Endereço:* ${customerAddress}`;
  }

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

updateStoreStatus();
renderMenu();
renderCart();
