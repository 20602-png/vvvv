/* =========================================================================
   RIDER BELT STORE — SCRIPT.JS
   จัดการ: ข้อมูลสินค้า (Mock Data), การนำทางแบบ SPA, ตะกร้าสินค้า (Local Storage),
   การค้นหา/กรองสินค้า, Modal รายละเอียดสินค้า, และฟอร์มสั่งซื้อ
   ========================================================================= */

/* ---------- 1. MOCK DATA: รายการสินค้า ---------- */
// หมวดหมู่: belt = เข็มขัดมาร์ไรเดอร์, driver = Driver, transform = Transformation Item, accessory = อุปกรณ์เสริม
const PRODUCTS = [
  {
    id: "P001",
    name: "Kamen Rider Decade Driver",
    category: "driver",
    categoryLabel: "Driver",
    price: 3990,
    image: "https://placehold.co/500x400/1b1b28/e63946?text=Decade+Driver",
    description: "เข็มขัด Driver จำลองจากภาค Decade มาพร้อมช่องใส่การ์ดและเอฟเฟกต์เสียงประกาศการแปลงร่าง เหมาะสำหรับนักสะสมและผู้ที่ชื่นชอบการแสดงบทบาทสมมติ",
    featured: true
  },
  {
    id: "P002",
    name: "Kamen Rider Zero-One Driver",
    category: "driver",
    categoryLabel: "Driver",
    price: 4290,
    image: "https://placehold.co/500x400/1b1b28/39ff88?text=Zero-One+Driver",
    description: "ไดรเวอร์สไตล์ AI สุดล้ำ จำลองจากภาค Zero-One มาพร้อมไฟ LED และเสียงเอฟเฟกต์ครบชุด รองรับการใส่ Progrise Key แยกจำหน่าย",
    featured: true
  },
  {
    id: "P003",
    name: "Kamen Rider Geats Driver",
    category: "driver",
    categoryLabel: "Driver",
    price: 4590,
    image: "https://placehold.co/500x400/1b1b28/8b5cf6?text=Geats+Driver",
    description: "ไดรเวอร์รุ่นล่าสุดสไตล์เกมสุดมันส์ ดีไซน์โฉบเฉี่ยว พร้อมช่องใส่ Raise Buckle และเอฟเฟกต์แสงสีสันจัดจ้าน",
    featured: false
  },
  {
    id: "P004",
    name: "Kamen Rider Build Driver",
    category: "driver",
    categoryLabel: "Driver",
    price: 3790,
    image: "https://placehold.co/500x400/1b1b28/e63946?text=Build+Driver",
    description: "เข็มขัด Driver สไตล์นักวิทยาศาสตร์ มาพร้อมช่องผสม Fullbottle สองช่อง สร้างสรรค์ฟอร์มแปลงร่างได้หลากหลายรูปแบบ",
    featured: true
  },
  {
    id: "P005",
    name: "Kamen Rider W Driver",
    category: "driver",
    categoryLabel: "Driver",
    price: 3590,
    image: "https://placehold.co/500x400/1b1b28/39ff88?text=W+Driver",
    description: "ไดรเวอร์คลาสสิกสไตล์นักสืบ มาพร้อมช่องใส่ Gaia Memory สองช่อง เอฟเฟกต์เสียงคมชัดสมจริง เหมาะกับแฟนคลับรุ่นเก๋า",
    featured: false
  },
  {
    id: "P006",
    name: "Kamen Rider Kuuga Belt",
    category: "belt",
    categoryLabel: "เข็มขัดมาร์ไรเดอร์",
    price: 3290,
    image: "https://placehold.co/500x400/1b1b28/8b5cf6?text=Kuuga+Belt",
    description: "เข็มขัดรุ่นตำนานจุดเริ่มต้นยุคเฮเซ พื้นผิวจำลองหินอาร์คสีทองสมจริง เหมาะสำหรับการจัดแสดงในตู้สะสม",
    featured: true
  },
  {
    id: "P007",
    name: "Rider Card Set",
    category: "transform",
    categoryLabel: "Transformation Item",
    price: 990,
    image: "https://placehold.co/500x400/1b1b28/e63946?text=Rider+Card+Set",
    description: "ชุดการ์ดไรเดอร์สำหรับใช้งานร่วมกับ Decade Driver จำนวน 10 ใบ พิมพ์ลายคมชัด ผิวมันวาว พร้อมกล่องเก็บ",
    featured: false
  },
  {
    id: "P008",
    name: "Raise Buckle Set",
    category: "transform",
    categoryLabel: "Transformation Item",
    price: 1290,
    image: "https://placehold.co/500x400/1b1b28/39ff88?text=Raise+Buckle+Set",
    description: "ชุด Raise Buckle สำหรับใช้งานร่วมกับ Geats Driver จำนวน 3 ชิ้น มาพร้อมเอฟเฟกต์แสงเมื่อใส่เข้ากับไดรเวอร์",
    featured: false
  },
  {
    id: "P009",
    name: "กล่องเก็บเข็มขัดพรีเมียม",
    category: "accessory",
    categoryLabel: "อุปกรณ์เสริม",
    price: 1590,
    image: "https://placehold.co/500x400/1b1b28/8b5cf6?text=Belt+Case",
    description: "กล่องอะคริลิกใสสำหรับจัดเก็บและโชว์เข็มขัด Driver ป้องกันฝุ่นและรอยขีดข่วน มาพร้อมไฟ LED ฐานกล่อง",
    featured: false
  },
  {
    id: "P010",
    name: "สายเข็มขัดเสริมปรับได้",
    category: "accessory",
    categoryLabel: "อุปกรณ์เสริม",
    price: 490,
    image: "https://placehold.co/500x400/1b1b28/e63946?text=Adjustable+Strap",
    description: "สายเข็มขัดเสริมความยาวปรับได้ ใช้งานร่วมกับ Driver ได้แทบทุกรุ่น วัสดุหนังสังเคราะห์คงทน สวมใส่สบาย",
    featured: false
  }
];

/* ---------- 2. STATE ---------- */
const STORAGE_KEY = "riderBeltStoreCart";
let cart = loadCartFromStorage();
let currentFilter = "all";
let currentSearch = "";

/* ---------- 3. DOM REFERENCES ---------- */
const featuredGrid = document.getElementById("featuredGrid");
const productsGrid = document.getElementById("productsGrid");
const productsEmpty = document.getElementById("productsEmpty");
const cartBadge = document.getElementById("cartBadge");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartEmpty = document.getElementById("cartEmpty");
const cartSummaryCount = document.getElementById("cartSummaryCount");
const cartSummaryTotal = document.getElementById("cartSummaryTotal");
const checkoutOrderList = document.getElementById("checkoutOrderList");
const checkoutTotal = document.getElementById("checkoutTotal");
const productModal = document.getElementById("productModal");
const modalContent = document.getElementById("modalContent");
const toast = document.getElementById("toast");
const navLinks = document.getElementById("navLinks");

/* ---------- 4. UTILITIES ---------- */
function formatPrice(amount) {
  return "฿" + amount.toLocaleString("th-TH");
}

function findProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ---------- 5. LOCAL STORAGE (ตะกร้าสินค้า) ---------- */
function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("ไม่สามารถอ่านข้อมูลตะกร้าจาก Local Storage ได้", e);
    return [];
  }
}

function saveCartToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch (e) {
    console.error("ไม่สามารถบันทึกข้อมูลตะกร้าลง Local Storage ได้", e);
  }
}

/* ---------- 6. ฟังก์ชันจัดการตะกร้าสินค้า ---------- */
function addToCart(productId, quantity = 1) {
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += quantity;
  } else {
    cart.push({ id: productId, qty: quantity });
  }
  saveCartToStorage();
  renderCartBadge();
  showToast("เพิ่มสินค้าลงตะกร้าเรียบร้อยแล้ว");
}

function increaseQty(productId) {
  const item = cart.find(i => i.id === productId);
  if (item) item.qty += 1;
  saveCartToStorage();
  renderCartPage();
  renderCartBadge();
}

function decreaseQty(productId) {
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.qty -= 1;
    if (item.qty <= 0) {
      removeFromCart(productId);
      return;
    }
  }
  saveCartToStorage();
  renderCartPage();
  renderCartBadge();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCartToStorage();
  renderCartPage();
  renderCartBadge();
  showToast("ลบสินค้าออกจากตะกร้าแล้ว");
}

function clearCart() {
  cart = [];
  saveCartToStorage();
  renderCartBadge();
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const product = findProductById(item.id);
    return product ? sum + product.price * item.qty : sum;
  }, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

/* ---------- 7. RENDER: การ์ดสินค้า ---------- */
function createProductCard(product) {
  const card = document.createElement("div");
  card.className = "product-card";
  card.innerHTML = `
    <div class="product-card-media">
      <span class="product-card-category">${product.categoryLabel}</span>
      <img src="${product.image}" alt="${product.name}" loading="lazy">
    </div>
    <div class="product-card-body">
      <h3 class="product-card-name">${product.name}</h3>
      <p class="product-card-price">${formatPrice(product.price)}</p>
      <div class="product-card-actions">
        <button class="btn btn-ghost" data-action="detail" data-id="${product.id}">ดูรายละเอียด</button>
        <button class="btn btn-primary" data-action="add" data-id="${product.id}">เพิ่มลงตะกร้า</button>
      </div>
    </div>
  `;
  return card;
}

function renderFeaturedProducts() {
  featuredGrid.innerHTML = "";
  PRODUCTS.filter(p => p.featured).slice(0, 4).forEach(product => {
    featuredGrid.appendChild(createProductCard(product));
  });
}

function renderProductsGrid() {
  const filtered = PRODUCTS.filter(product => {
    const matchesCategory = currentFilter === "all" || product.category === currentFilter;
    const matchesSearch = product.name.toLowerCase().includes(currentSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  productsGrid.innerHTML = "";
  filtered.forEach(product => productsGrid.appendChild(createProductCard(product)));

  productsEmpty.hidden = filtered.length !== 0;
  productsGrid.hidden = filtered.length === 0;
}

/* ---------- 8. RENDER: ตะกร้าสินค้า ---------- */
function renderCartBadge() {
  cartBadge.textContent = getCartCount();
}

function renderCartPage() {
  cartItemsContainer.innerHTML = "";

  const cartLayout = document.querySelector(".cart-layout");
  if (cart.length === 0) {
    cartEmpty.hidden = false;
    cartLayout.style.display = "none";
  } else {
    cartEmpty.hidden = true;
    cartLayout.style.display = "grid";
  }

  cart.forEach(item => {
    const product = findProductById(item.id);
    if (!product) return;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-media"><img src="${product.image}" alt="${product.name}"></div>
      <div class="cart-item-info">
        <p class="cart-item-name">${product.name}</p>
        <p class="cart-item-price">${formatPrice(product.price)}</p>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" data-action="decrease" data-id="${product.id}">−</button>
        <span class="qty-value">${item.qty}</span>
        <button class="qty-btn" data-action="increase" data-id="${product.id}">+</button>
      </div>
      <button class="cart-item-remove" data-action="remove" data-id="${product.id}" aria-label="ลบสินค้า">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14z"/></svg>
      </button>
    `;
    cartItemsContainer.appendChild(row);
  });

  const total = getCartTotal();
  cartSummaryCount.textContent = `${getCartCount()} ชิ้น`;
  cartSummaryTotal.textContent = formatPrice(total);
}

/* ---------- 9. RENDER: หน้าชำระเงิน ---------- */
function renderCheckoutSummary() {
  checkoutOrderList.innerHTML = "";
  cart.forEach(item => {
    const product = findProductById(item.id);
    if (!product) return;
    const row = document.createElement("div");
    row.className = "checkout-order-item";
    row.innerHTML = `<span>${product.name} × ${item.qty}</span><span>${formatPrice(product.price * item.qty)}</span>`;
    checkoutOrderList.appendChild(row);
  });
  checkoutTotal.textContent = formatPrice(getCartTotal());

  const confirmBtn = document.getElementById("confirmOrderBtn");
  confirmBtn.disabled = cart.length === 0;
}

/* ---------- 10. MODAL รายละเอียดสินค้า ---------- */
let modalQty = 1;
let modalProductId = null;

function openProductModal(productId) {
  const product = findProductById(productId);
  if (!product) return;

  modalProductId = productId;
  modalQty = 1;

  modalContent.innerHTML = `
    <div class="modal-media"><img src="${product.image}" alt="${product.name}"></div>
    <div class="modal-info">
      <span class="modal-category">${product.categoryLabel}</span>
      <h2 class="modal-name">${product.name}</h2>
      <p class="modal-price">${formatPrice(product.price)}</p>
      <p class="modal-desc">${product.description}</p>
      <div class="qty-selector">
        <button class="qty-btn" id="modalQtyMinus">−</button>
        <span class="qty-value" id="modalQtyValue">1</span>
        <button class="qty-btn" id="modalQtyPlus">+</button>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary btn-block" id="modalAddToCart">เพิ่มลงตะกร้า</button>
        <button class="btn btn-ghost" id="modalBackBtn">ย้อนกลับ</button>
      </div>
    </div>
  `;

  document.getElementById("modalQtyMinus").addEventListener("click", () => {
    if (modalQty > 1) modalQty--;
    document.getElementById("modalQtyValue").textContent = modalQty;
  });
  document.getElementById("modalQtyPlus").addEventListener("click", () => {
    modalQty++;
    document.getElementById("modalQtyValue").textContent = modalQty;
  });
  document.getElementById("modalAddToCart").addEventListener("click", () => {
    addToCart(modalProductId, modalQty);
    closeProductModal();
  });
  document.getElementById("modalBackBtn").addEventListener("click", closeProductModal);

  productModal.classList.add("open");
}

function closeProductModal() {
  productModal.classList.remove("open");
}

/* ---------- 11. การนำทางแบบ SPA (Routing) ---------- */
function goToPage(pageName) {
  document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
  const target = document.getElementById(`page-${pageName}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.page === pageName);
  });

  if (pageName === "cart") renderCartPage();
  if (pageName === "checkout") renderCheckoutSummary();

  navLinks.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- 12. ตรวจสอบฟอร์มก่อนยืนยันการสั่งซื้อ ---------- */
function validateCheckoutForm() {
  let isValid = true;
  const fields = [
    { id: "fullName", test: v => v.trim().length >= 2, message: "กรุณากรอกชื่อ-นามสกุลให้ถูกต้อง" },
    { id: "phone", test: v => /^0\d{8,9}$/.test(v.replace(/[-\s]/g, "")), message: "กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง (เริ่มด้วย 0 จำนวน 9-10 หลัก)" },
    { id: "email", test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), message: "กรุณากรอกอีเมลให้ถูกต้อง" },
    { id: "address", test: v => v.trim().length >= 10, message: "กรุณากรอกที่อยู่จัดส่งให้ครบถ้วน" }
  ];

  fields.forEach(field => {
    const input = document.getElementById(field.id);
    const errorEl = document.getElementById(`err-${field.id}`);
    const group = input.closest(".form-group");
    const ok = field.test(input.value);

    group.classList.toggle("has-error", !ok);
    errorEl.textContent = ok ? "" : field.message;
    if (!ok) isValid = false;
  });

  return isValid;
}

/* ---------- 13. การยืนยันคำสั่งซื้อ ---------- */
function handleConfirmOrder() {
  if (cart.length === 0) {
    showToast("ไม่มีสินค้าในตะกร้า");
    return;
  }
  if (!validateCheckoutForm()) {
    showToast("กรุณากรอกข้อมูลให้ครบถ้วนและถูกต้อง");
    return;
  }

  showToast("สั่งซื้อสำเร็จ! ขอบคุณที่ใช้บริการ RIDER BELT STORE");
  clearCart();
  document.getElementById("checkoutForm").reset();

  setTimeout(() => goToPage("home"), 1400);
}

/* ---------- 14. EVENT DELEGATION: คลิกภายในการ์ดสินค้า / ตะกร้า ---------- */
document.addEventListener("click", (e) => {
  const actionEl = e.target.closest("[data-action]");
  if (actionEl) {
    const { action, id } = actionEl.dataset;
    if (action === "detail") openProductModal(id);
    if (action === "add") addToCart(id);
    if (action === "increase") increaseQty(id);
    if (action === "decrease") decreaseQty(id);
    if (action === "remove") removeFromCart(id);
  }

  const pageLinkEl = e.target.closest("[data-page]");
  if (pageLinkEl) {
    e.preventDefault();
    goToPage(pageLinkEl.dataset.page);
  }
});

/* ---------- 15. EVENT: ค้นหาและกรองสินค้า ---------- */
document.getElementById("searchInput").addEventListener("input", (e) => {
  currentSearch = e.target.value;
  renderProductsGrid();
});

document.getElementById("filterChips").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  chip.classList.add("active");
  currentFilter = chip.dataset.category;
  renderProductsGrid();
});

/* ---------- 16. EVENT: Modal ปิด ---------- */
document.getElementById("modalCloseBtn").addEventListener("click", closeProductModal);
productModal.addEventListener("click", (e) => {
  if (e.target === productModal) closeProductModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeProductModal();
});

/* ---------- 17. EVENT: ปุ่มต่าง ๆ บน Navbar / Hero / Cart / Checkout ---------- */
document.getElementById("heroShopBtn").addEventListener("click", () => goToPage("products"));
document.getElementById("goCheckoutBtn").addEventListener("click", () => goToPage("checkout"));
document.getElementById("confirmOrderBtn").addEventListener("click", handleConfirmOrder);
document.getElementById("cartIconBtn").addEventListener("click", () => goToPage("cart"));
document.getElementById("hamburgerBtn").addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

/* ---------- 18. INITIALIZATION ---------- */
function init() {
  renderFeaturedProducts();
  renderProductsGrid();
  renderCartBadge();

  // ซ่อนหน้าจอ Loader หลังโหลดเสร็จ
  window.addEventListener("load", () => {
    setTimeout(() => {
      document.getElementById("loader").classList.add("hidden");
    }, 500);
  });
}

init();
