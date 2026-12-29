// 1. الثوابت والعناصر
const STORAGE_KEY = "nabta-cart";
const ORDERS_STORAGE_KEY = "nabta-orders";


const filterBtns = document.querySelectorAll(".filter-btn");
const productsGrid = document.querySelector(".products-grid");
const infoDialog = document.getElementById("my-dialog");
const cartDialog = document.getElementById("cart-dialog");
const cartBtn = document.querySelector(".cart-btn");
const closeBtn = document.getElementById("close-btn");
const closeBtnCart =  document.getElementById("cart-close");
const  cartList= document.getElementById('cart-list')
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const cartMessage = document.getElementById("cart-message");
const checkoutBtn = document.getElementById("checkout-btn");
const confirmBtn = document.getElementById("confirm-btn");
const btnNav = document.querySelector(".btn-mobile-nav");
const headerEl = document.querySelector(".section-header");
const navLinks = document.querySelectorAll(".nav-list .nav-link");


// 2. البيانات (products)
const products = [
  {
    id: 1,
    name: "صابون الزيتون",
    category: "soaps",
    categoryLabel: "صابون",
    price: 35,
    image: "images/olive-soap.webp",
  },
  {
    id: 2,
    name: "زيت جوز الهند",
    category: "oils",
    categoryLabel: "زيوت",
    price: 40,
    image: "images/coconut-oil.webp",
  },
  {
    id: 3,
    name: "زيت الأرغان",
    category: "oils",
    categoryLabel: "زيوت",
    price: 45,
    image: "images/argan-oil.webp",
  },
  {
    id: 4,
    name: "سيروم الألوفيرا",
    category: "serums",
    categoryLabel: "سيروم",
    price: 60,
    image: "images/aloe-serum.webp",
  },
  {
    id: 5,
    name: "كريم الصبار",
    category: "creams",
    categoryLabel: "كريم",
    price: 50,
    image: "images/cactus-cream.webp",
  },
  {
    id: 6,
    name: "صابون الفحم",
    category: "soaps",
    categoryLabel: "صابون",
    price: 35,
    image: "images/charcoal-soap.webp",
  },
];

let cart = loadStorageArray(STORAGE_KEY);
let orders = loadStorageArray(ORDERS_STORAGE_KEY);

// 3. الدوال (المنتجات، التصفية، السلة، التخزين)
function loadStorageArray(storageKey) {
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) return [];

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function createProductCard(product) {
  if (!product || typeof product.id === "undefined") return null;

  const card = document.createElement("article");
  card.classList.add("product-card", "shadow", "flex");
  card.dataset.category = String(product.category ?? "");

  const info = document.createElement("div");
  info.className = "product-info";

  const nameEl = document.createElement("p");
  nameEl.className = "product-name";
  nameEl.textContent = product.name ?? "منتج بدون اسم";

  const catEl = document.createElement("p");
  catEl.className = "product-category";
  catEl.textContent = product.categoryLabel ?? "";

  const priceEl = document.createElement("p");
  priceEl.className = "product-price";
  priceEl.textContent = `${Number(product.price) || 0} ر.س`;

  const btn = document.createElement("button");
  btn.className = "btn btn-add-to-cart";
  btn.type = "button";
  btn.dataset.id = String(product.id);

  const icon = document.createElement("ion-icon");
  icon.className = "icon";
  icon.setAttribute("name", "cart-outline");
  icon.setAttribute("aria-hidden", "true");

  const btnText = document.createElement("span");
  btnText.textContent = "اضف الى السلة";

  btn.append(icon, btnText);
  info.append(nameEl, catEl, priceEl, btn);

  const img = document.createElement("img");
  img.src = product.image || "images/logo.webp";
  img.alt = product.name || "صورة منتج";
  img.loading = "lazy";
  img.width = 150;
  img.height = 150;

  card.append(info, img);
  return card;
}


function getProductById(id) {
  return products.find((p) => p.id === id) ?? null;
}


function renderProducts(list) {
  productsGrid.replaceChildren();

  if (!Array.isArray(list) || list.length === 0) {
    const empty = document.createElement("p");
    empty.className = "products-empty";
    empty.textContent = "لا توجد منتجات مطابقة لهذا التصنيف حالياً.";
    productsGrid.appendChild(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  list.forEach((product) => {
    const card = createProductCard(product);
    if (card) fragment.appendChild(card);
  });
  productsGrid.appendChild(fragment);
}

function setActiveButton(activeBtn) {
  filterBtns.forEach((btn) => btn.classList.remove("active"));
  activeBtn.classList.add("active");
}

function filterProducts(category) {
  const list =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);
  renderProducts(list);
}

function renderCart() {
  cartList.replaceChildren();

  const validCart = cart.filter((item) => item && getProductById(item.id));
  if (validCart.length !== cart.length) {
    cart = validCart;
  }

  if (cart.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "cart-empty";
    emptyLi.textContent = "السلة فارغة";
    cartList.appendChild(emptyLi);
    cartTotal.textContent = "0 ر.س";
    cartCount.textContent = "0";
    cartCount.classList.remove("has-items");
    saveCart();
    return;
  }

  let total = 0;
  let count = 0;

  cart.forEach((item) => {
    const product = getProductById(item.id);
    if (!product) return;

    const qty = Math.max(1, Number(item.quantity) || 1);
    total += (Number(product.price) || 0) * qty;
    count += qty;

    const li = document.createElement("li");
    li.classList.add("cart-item", "flex");

    const title = document.createElement("p");
    title.className = "product-name";
    title.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = `${product.price} ر.س`;

    const qtyText = document.createElement("p");
    qtyText.textContent = String(qty);

    const decBtn = document.createElement("button");
    decBtn.type = "button";
    decBtn.dataset.id = String(product.id);
    decBtn.dataset.action = "decrease";
    decBtn.setAttribute("aria-label", "إنقاص الكمية");
    decBtn.textContent = "−";

    const incBtn = document.createElement("button");
    incBtn.type = "button";
    incBtn.dataset.id = String(product.id);
    incBtn.dataset.action = "increase";
    incBtn.setAttribute("aria-label", "زيادة الكمية");
    incBtn.textContent = "+";

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className="delete-form-cart"
    deleteBtn.dataset.id = String(product.id);
    deleteBtn.dataset.action = "remove";
    deleteBtn.setAttribute("aria-label", "حذف المنتج");
    const trashIcon = document.createElement("ion-icon");
     trashIcon.setAttribute("name", "trash-outline");
     trashIcon.setAttribute("aria-hidden", "true");
     deleteBtn.appendChild(trashIcon);

    const controls = document.createElement("div");
    controls.className = "cart-item-controls flex";
    controls.append(decBtn, qtyText, incBtn ,deleteBtn);

  

    const infoCol = document.createElement("div");
    infoCol.append(title, price, controls);

    const img = document.createElement("img");
    img.src = product.image || "images/logo.webp";
    img.alt = product.name;
    img.width = 80;
    img.height = 80;

    li.append(infoCol, img);
    cartList.appendChild(li);
  });

  cartTotal.textContent = `${total} ر.س`;
  cartCount.textContent = String(count);
  cartCount.classList.toggle("has-items", count > 0);
  saveCart();
}

function addToCart(id) {
  const item = cart.find((item) => item.id === id);
  if (item) {
    item.quantity++;
  } else {
    cart.push({ id: id, quantity: 1 });
  }
renderCart();
}


function increaseQuantity(id) {
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;
  item.quantity += 1;
}

function decreaseQuantity(id) {
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;
  item.quantity -= 1;
  if (item.quantity <= 0) {
    removeFromCart(id);
  }
}

function removeFromCart(id)   { cart = cart.filter((item) => item.id !== id); }

function saveCart() {
  localStorage.setItem(STORAGE_KEY,JSON.stringify(cart));
}

function showCartMessage(text, isError = false) {
  cartMessage.textContent = text;
  cartMessage.classList.toggle("cart-message--error", isError);
  cartMessage.hidden = false;
}

function checkout() {
  if (cart.length === 0) {
     showCartMessage("السلة فارغة، أضيفي منتجاً أولاً", true);
    return;
  }
  cartDialog.close();
  infoDialog.showModal();
}

function resetDialog() {
  const old = infoDialog.querySelector(".confirm-text, .confirm-text--error");
  if (old) old.remove();
}


function showMessage(text, className, { withCheck = false } = {}) {
  resetDialog();
  const p = document.createElement("p");
  p.classList.add(className);
  if (withCheck) {
    const icon = document.createElement("ion-icon");
    icon.className = "icon-check";
    icon.setAttribute("name", "checkmark-circle");
    icon.setAttribute("aria-hidden", "true");
    p.append(icon);
  }
  p.append(document.createTextNode(text));
  infoDialog.appendChild(p);
}


function clearFields() {
  infoDialog.querySelectorAll("input").forEach(function (input) {
    input.value = "";
  });
}



function setMobileNavOpen(open, { restoreFocus = false } = {}) {
  headerEl?.classList.toggle("nav-open", open);
  btnNav?.setAttribute("aria-expanded", String(open));

  if (!open && restoreFocus) {
    btnNav?.focus();
  }
}

// 4. الأحداث
cartBtn.addEventListener("click", function () {
  cartDialog.showModal();
});

closeBtnCart.addEventListener("click", function () {
  cartDialog.close();
}); 


filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    setActiveButton(btn);
    filterProducts(btn.dataset.filter);
  });
});


productsGrid.addEventListener("click", (event) => {
  const btn = event.target.closest(".btn-add-to-cart");
  if (!btn) return;
  addToCart(Number(btn.dataset.id));
});

cartList.addEventListener("click", (event) => {
  const btn = event.target.closest("button");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const action = btn.dataset.action;

if (action === "increase") {
  increaseQuantity(id);
} else if (action === "decrease") {
  decreaseQuantity(id);
} else if (action === "remove") {
  removeFromCart(id);
}

renderCart(); 


});

checkoutBtn.addEventListener("click", checkout);

confirmBtn.addEventListener("click", () => {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!name || !phone) {
    showMessage("أملأ الخانات رجاءً", "confirm-text--error");
    return;
  }

  const orderItems = cart
    .map((item) => {
      const product = getProductById(item.id);
      if (!product) return null;
      return {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
      };
    })
    .filter(Boolean);

  const total = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const order = {
    id: crypto.randomUUID(),
    customer: { name, phone },
    items: orderItems,
    total,
    createdAt: new Date().toISOString(),
  };

  orders.push(order);
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    if (!saved) {
  showMessage(
    "تم تسجيل الطلب في الجلسة الحالية، لكن تعذّر حفظه في المتصفح (قد تكون المساحة ممتلئة أو التخزين محظوراً).",
    "confirm-text--error"
  );
  return;
}
  }

  cart = [];
  renderCart();

  showMessage("تم استلام طلبك، سنتواصل معك قريباً", "confirm-text", {
    withCheck: true,
  });
});



closeBtn.addEventListener("click", function () {
  infoDialog.close();
});

infoDialog.addEventListener("close", function () {
  resetDialog();
  clearFields();
});


cartDialog.addEventListener("close", () => {
  cartMessage.hidden = true;
});


btnNav?.addEventListener("click", () => {
  const nextState = !headerEl?.classList.contains("nav-open");
  setMobileNavOpen(nextState);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMobileNavOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (headerEl?.classList.contains("nav-open")) {
    setMobileNavOpen(false, { restoreFocus: true });
  }
});

// 5. الرسم الأول:
renderProducts(products); 
 renderCart(); 


 












