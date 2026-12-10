// Skincare Product Catalog Data
// Skincare Product Catalog Data (with MFD, EXP, Batch Info & Customer Reviews)
const products = [
  {
    id: 1,
    name: "Rosehip & Peptide Dew Drops",
    category: "serum",
    skinType: "All Skin Types",
    price: 899,
    mfd: "15 Oct 2026",
    exp: "14 Oct 2028",
    batchNo: "ADR-RS26A",
    pao: "12M after opening",
    rating: "4.9 ★ (420)",
    subtitle: "Plumping barrier serum with 5% Niacinamide & Bio-Peptides",
    ingredients: "Rosa Damascena Flower Water, Niacinamide (5%), Palmitoyl Tripeptide-1, Sodium Hyaluronate, Panthenol.",
    howToUse: "Press 2–3 drops onto damp skin morning and night before moisturizer.",
    image: "images/rose_hip.png",
    reviews: [
      { user: "Sneha M.", skin: "Combination Skin", stars: "★★★★★", comment: "Absorbs in seconds with zero stickiness and leaves an instant glass-skin sheen!" },
      { user: "Riya K.", skin: "Sensitive Skin", stars: "★★★★★", comment: "Calmed my cheek redness within 4 days. Love that the bottle feels so luxe." },
      { user: "Pooja D.", skin: "Dry Skin", stars: "★★★★☆", comment: "Super hydrating under sunscreen and makeup. Will definitely reorder the 50ml size." }
    ]
  },
  {
    id: 2,
    name: "Cloud Whip Ceramide Cream",
    category: "moisturizer",
    skinType: "Dry & Sensitive",
    price: 1049,
    mfd: "02 Nov 2026",
    exp: "01 Nov 2028",
    batchNo: "ADR-CW26B",
    pao: "12M after opening",
    rating: "4.8 ★ (315)",
    subtitle: "Cushiony barrier-repair moisturizer with Plant Squalane",
    ingredients: "Ceramide NP, Olive Squalane, Shea Butter, Centella Asiatica Extract, Allantoin.",
    howToUse: "Warm a pea-sized amount between fingertips and massage gently onto face and neck.",
    image: "images/cloud_whip.png",
    reviews: [
      { user: "Ananya R.", skin: "Dry Skin", stars: "★★★★★", comment: "Fixed my flaky winter patches overnight without clogging pores." },
      { user: "Megha S.", skin: "Sensitive Skin", stars: "★★★★★", comment: "Fragrance-free and feels like whipped silk on irritated skin." },
      { user: "Tanvi G.", skin: "Normal Skin", stars: "★★★★☆", comment: "A tiny pea-sized amount covers my entire face—lasts really long!" }
    ]
  },
  {
    id: 3,
    name: "Hibiscus Amino Jelly Cleanser",
    category: "cleanser",
    skinType: "Oily & Combo",
    price: 649,
    mfd: "20 Sep 2026",
    exp: "19 Sep 2028",
    batchNo: "ADR-HB26C",
    pao: "12M after opening",
    rating: "4.9 ★ (280)",
    subtitle: "pH-balanced low-foam gel cleanser that dissolves SPF cleanly",
    ingredients: "Hibiscus Sabdariffa Extract, Coco-Glucoside, Glycerin, Green Tea Leaf Water.",
    howToUse: "Massage onto wet skin for 45 seconds, then rinse with lukewarm water.",
    image: "images/hibiscus.png",
    reviews: [
      { user: "Kavya P.", skin: "Oily Skin", stars: "★★★★★", comment: "Removes waterproof sunscreen in one wash without making my face feel tight." },
      { user: "Nandini B.", skin: "Combination Skin", stars: "★★★★★", comment: "The jelly texture is so refreshing in humid weather!" },
      { user: "Shreya V.", skin: "Acne-Prone Skin", stars: "★★★★☆", comment: "Very gentle pH-balanced wash—zero breakouts since switching to this." }
    ]
  },
  {
    id: 4,
    name: "Glow C + Ferulic Radiance Elixir",
    category: "serum",
    skinType: "Dull & Uneven Tone",
    price: 999,
    mfd: "10 Nov 2026",
    exp: "09 May 2028",
    batchNo: "ADR-GC26D",
    pao: "6M after opening",
    rating: "4.8 ★ (390)",
    subtitle: "10% Ethyl Ascorbic Acid brightening serum for dark spots",
    ingredients: "3-O-Ethyl Ascorbic Acid (10%), Ferulic Acid, Vitamin E, Licorice Root Extract.",
    howToUse: "Apply 3 drops every morning followed by broad-spectrum sunscreen.",
    image: "images/glowc.png",
    reviews: [
      { user: "Ishita C.", skin: "Dull Skin", stars: "★★★★★", comment: "Faded my post-acne marks noticeably in 3 weeks and didn't oxidize!" },
      { user: "Diya N.", skin: "Combination Skin", stars: "★★★★☆", comment: "No tingling or irritation unlike other Vitamin C serums I've tried." },
      { user: "Aarohi T.", skin: "Normal Skin", stars: "★★★★★", comment: "Gives a healthy lit-from-within glow right before applying SPF." }
    ]
  },
  {
    id: 5,
    name: "Matcha & Cica Water Gel",
    category: "moisturizer",
    skinType: "Acne-Prone",
    price: 799,
    mfd: "28 Oct 2026",
    exp: "27 Oct 2028",
    batchNo: "ADR-MC26E",
    pao: "12M after opening",
    rating: "4.9 ★ (510)",
    subtitle: "Oil-free cooling gel cream that calms redness instantly",
    ingredients: "Camellia Sinensis (Matcha) Water, Madecassoside, Hyaluronic Acid, Zinc PCA.",
    howToUse: "Smooth an even layer over cleansed skin day and night.",
    image: "images/matcha_&_cica.png",
    reviews: [
      { user: "Prerna J.", skin: "Oily & Acne-Prone", stars: "★★★★★", comment: "Feels like a splash of cold water on inflamed skin! Zero greasiness." },
      { user: "Ritika L.", skin: "Combination Skin", stars: "★★★★★", comment: "My holy grail summer moisturizer—sits beautifully under makeup." },
      { user: "Simran H.", skin: "Sensitive Skin", stars: "★★★★★", comment: "The cica and matcha combo soothes active bumps overnight." }
    ]
  },
  {
    id: 6,
    name: "Damask Rose Hydro-Mist Toner",
    category: "cleanser",
    skinType: "All Skin Types",
    price: 599,
    mfd: "05 Nov 2026",
    exp: "04 Nov 2028",
    batchNo: "ADR-DR26F",
    pao: "12M after opening",
    rating: "4.7 ★ (240)",
    subtitle: "Ultra-fine botanical essence mist for midday glass-skin refresh",
    ingredients: "100% Steam-Distilled Rose Hydrosol, Betaine, Aloe Barbadensis Juice.",
    howToUse: "Hold 8 inches away and mist generously over face after cleansing or over makeup.",
    image: "images/damask_rose.png",
    reviews: [
      { user: "Neha A.", skin: "All Skin Types", stars: "★★★★★", comment: "The finest nozzle mist ever—never ruins my concealer or mascara!" },
      { user: "Mitali R.", skin: "Dry Skin", stars: "★★★★★", comment: "Smells like real fresh damask roses, not synthetic perfume." },
      { user: "Sonia K.", skin: "Normal Skin", stars: "★★★★☆", comment: "Keep this on my desk all day for an instant hydration boost." }
    ]
  }
];

let cart = [];

// Mobile Menu Toggle
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));

// Render Product Cards
const productGrid = document.getElementById("product-grid");

function renderProducts(category = "all") {
  const filtered = category === "all"
    ? products
    : products.filter(p => p.category === category);

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-img-wrap" onclick="openProductDetail(${product.id})">
        <span class="skin-tag">${product.skinType}</span>
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
      </div>
      <div class="product-info">
        <h3 onclick="openProductDetail(${product.id})">${product.name}</h3>
        <p class="product-subtitle">${product.subtitle}</p>
        <div class="product-bottom">
          <span class="price">₹${product.price}</span>
          <button class="add-quick-btn" onclick="addToCart(${product.id}, '30ml')">+ Add to Bag</button>
        </div>
      </div>
    </article>
  `).join("");
}

renderProducts();

// Category Filter Buttons
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");
    renderProducts(btn.dataset.category);
  });
});

// Product Detail Modal (Product Detail Page Experience)
const modal = document.getElementById("product-modal");
const modalContent = document.getElementById("modal-content");
let selectedSize = "30ml";

function openProductDetail(id) {
  const p = products.find(item => item.id === id);
  selectedSize = "30ml";

  const reviewsHTML = p.reviews.map(r => `
    <div class="review-item-card">
      <div class="review-item-top">
        <span><strong>${r.user}</strong> • <small style="color: var(--text-muted);">${r.skin}</small></span>
        <span class="review-stars">${r.stars}</span>
      </div>
      <p class="review-text">“${r.comment}”</p>
    </div>
  `).join("");

  modalContent.innerHTML = `
    <img src="${p.image}" alt="${p.name}" />
    <div class="modal-details">
      <span class="eyebrow">${p.skinType.toUpperCase()} • ${p.rating}</span>
      <h2>${p.name}</h2>
      <p class="modal-price" id="modal-price">₹${p.price}</p>
      <p class="modal-desc">${p.subtitle}. ${p.howToUse}</p>

      <div class="batch-info-grid">
        <div><span>Mfg. Date (MFD)</span><strong>${p.mfd}</strong></div>
        <div><span>Expiry Date (EXP)</span><strong>${p.exp}</strong></div>
        <div><span>Batch Code</span><strong>${p.batchNo}</strong></div>
        <div><span>Period After Opening</span><strong>${p.pao}</strong></div>
      </div>

      <div class="ingredients-box">
        <strong>Key Actives:</strong> ${p.ingredients}
      </div>

      <div class="size-selector">
        <button class="size-pill selected" onclick="selectSize(this, '30ml', ${p.price})">30ml (Standard)</button>
        <button class="size-pill" onclick="selectSize(this, '50ml', ${p.price + 350})">50ml (Value +₹350)</button>
      </div>
      <button class="btn primary-btn full-width" onclick="addFromModal(${p.id})">Add to Skincare Bag</button>
    </div>

    <div class="modal-reviews-section">
      <div class="modal-reviews-header">
        <h3>Verified Customer Reviews</h3>
        <span style="font-size: 0.85rem; font-weight: 700; color: var(--accent-rose);">${p.rating}</span>
      </div>
      ${reviewsHTML}
    </div>
  `;
  modal.classList.add("open");
}
function selectSize(btn, size, newPrice) {
  document.querySelectorAll(".size-pill").forEach(el => el.classList.remove("selected"));
  btn.classList.add("selected");
  selectedSize = size;
  document.getElementById("modal-price").textContent = "₹" + newPrice;
}

function addFromModal(id) {
  const extra = selectedSize === "50ml" ? 350 : 0;
  addToCart(id, selectedSize, extra);
  modal.classList.remove("open");
}

document.getElementById("close-modal").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("open");
});

// Shopping Cart Logic
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}
function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

document.getElementById("cart-btn").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

function addToCart(id, size = "30ml", extraPrice = 0) {
  const product = products.find(p => p.id === id);
  const key = `${id}-${size}`;
  const existing = cart.find(item => item.key === key);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      name: product.name,
      size,
      price: product.price + extraPrice,
      image: product.image,
      qty: 1
    });
  }
  updateCartUI();
  openCart();
}

function changeQty(key, delta) {
  const item = cart.find(i => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.key !== key);
  }
  updateCartUI();
}

function updateCartUI() {
  const cartItemsEl = document.getElementById("cart-items");
  const countEl = document.getElementById("cart-count");
  const subtotalEl = document.getElementById("cart-subtotal");
  const shippingMsg = document.getElementById("shipping-msg");
  const shippingFill = document.getElementById("shipping-fill");

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  countEl.textContent = totalItems;
  subtotalEl.textContent = "₹" + subtotal;

  // Free Gift Progress Bar (₹1,499 goal)
  const goal = 1499;
  const pct = Math.min((subtotal / goal) * 100, 100);
  shippingFill.style.width = pct + "%";
  shippingMsg.textContent = subtotal >= goal
    ? "🎉 You unlocked a FREE Rose Quartz Gua Sha!"
    : `Add ₹${goal - subtotal} more for a FREE Rose Quartz Gua Sha!`;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p style="color: var(--text-muted); text-align:center; margin-top:2rem;">Your skincare bag is currently empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span>Size: ${item.size} • ₹${item.price}</span>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty('${item.key}', -1)">-</button>
          <strong>${item.qty}</strong>
          <button class="qty-btn" onclick="changeQty('${item.key}', 1)">+</button>
        </div>
      </div>
    </div>
  `).join("");
}

updateCartUI();

// Simulated Checkout Flow
// Interactive Checkout Flow (Shows Order Summary & Delivery Form before clearing)
// Load Saved Orders from LocalStorage
// Load Saved Orders from LocalStorage
let orders = JSON.parse(localStorage.getItem("adrikae_orders")) || [];

function updateOrdersBadge() {
  const badge = document.getElementById("orders-count");
  if (badge) badge.textContent = orders.length;
}
updateOrdersBadge();

// Open & Render My Orders Tracking Modal (with Cancellation Support)
function openOrdersModal() {
  const ordersModal = document.getElementById("orders-modal");
  const ordersListEl = document.getElementById("orders-list");

  if (!ordersModal || !ordersListEl) return;

  if (orders.length === 0) {
    ordersListEl.innerHTML = `<p style="color: var(--text-muted); text-align: center; padding: 1.5rem 0;">No orders placed yet. Explore our skincare collection to place your first order!</p>`;
  } else {
    ordersListEl.innerHTML = orders.map((order, index) => {
      const isCancelled = order.status === "Cancelled";
      return `
        <div class="order-card" style="${isCancelled ? 'opacity: 0.8;' : ''}">
          <div class="order-top">
            <strong>Order ${order.id}</strong>
            <span class="status-pill ${isCancelled ? 'cancelled' : ''}">● ${order.status}</span>
          </div>
          <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.4rem;">Placed on ${order.date} • Payment: <strong>${order.payment}</strong></p>
          <p style="font-size: 0.86rem; margin-bottom: 0.4rem;">${order.itemsSummary}</p>
          <p style="font-size: 0.82rem; color: var(--text-muted);"><strong>Deliver to:</strong> ${order.customerName} (${order.phone}) — ${order.address}</p>
          <p style="font-size: 0.92rem; font-weight: 700; color: var(--accent-rose); margin-top: 0.4rem;">
            ${isCancelled ? `Refund / Voided Amount: ₹${order.total}` : `Total Paid: ₹${order.total}`}
          </p>

          ${isCancelled ? `
            <p style="font-size: 0.78rem; color: #c62828; margin-top: 0.5rem;">
              <strong>Cancelled Reason:</strong> ${order.cancelReason || "Cancelled by customer"}
            </p>
          ` : `
            <div class="track-steps">
              <span>✔ Order Placed</span>
              <span>✔ Quality Packed</span>
              <span>🚚 Dispatched Soon</span>
            </div>
            <button class="cancel-order-btn" onclick="showCancelBox(${index})">Cancel Order</button>
            <div id="cancel-box-${index}" class="cancel-reason-box" style="display: none;">
              <label style="font-size: 0.78rem; font-weight: 600;">Select Cancellation Reason:</label>
              <select id="cancel-reason-${index}" class="checkout-input" style="padding: 0.45rem; font-size: 0.8rem;">
                <option value="Ordered by mistake">Ordered by mistake</option>
                <option value="Want to change delivery address">Want to change delivery address</option>
                <option value="Want to modify skincare items/size">Want to modify skincare items/size</option>
                <option value="Found a better offer / Other">Found a better offer / Other</option>
              </select>
              <div style="display: flex; gap: 0.5rem;">
                <button class="btn primary-btn" style="padding: 0.4rem 0.9rem; font-size: 0.78rem; background: #c62828;" onclick="confirmCancelOrder(${index})">Confirm Cancel</button>
                <button class="btn outline-btn" style="padding: 0.4rem 0.9rem; font-size: 0.78rem;" onclick="hideCancelBox(${index})">Keep Order</button>
              </div>
            </div>
          `}
        </div>
      `;
    }).join("");
  }

  ordersModal.classList.add("open");
}

function showCancelBox(index) {
  const box = document.getElementById(`cancel-box-${index}`);
  if (box) box.style.display = "flex";
}

function hideCancelBox(index) {
  const box = document.getElementById(`cancel-box-${index}`);
  if (box) box.style.display = "none";
}

function confirmCancelOrder(index) {
  const reasonSelect = document.getElementById(`cancel-reason-${index}`);
  orders[index].status = "Cancelled";
  orders[index].cancelReason = reasonSelect ? reasonSelect.value : "Cancelled by customer";

  localStorage.setItem("adrikae_orders", JSON.stringify(orders));
  openOrdersModal();
}

// Attach Orders Modal Click Listeners
const ordersBtn = document.getElementById("orders-btn");
if (ordersBtn) {
  ordersBtn.addEventListener("click", openOrdersModal);
}

const closeOrdersBtn = document.getElementById("close-orders-modal");
if (closeOrdersBtn) {
  closeOrdersBtn.addEventListener("click", () => {
    document.getElementById("orders-modal").classList.remove("open");
  });
}

const ordersModalEl = document.getElementById("orders-modal");
if (ordersModalEl) {
  ordersModalEl.addEventListener("click", (e) => {
    if (e.target === ordersModalEl) ordersModalEl.classList.remove("open");
  });
}

// Interactive Checkout with Contact Details + Dynamic UPI QR Code
document.getElementById("checkout-btn").addEventListener("click", () => {
  const msg = document.getElementById("checkout-msg");
  const cartItemsEl = document.getElementById("cart-items");

  if (cart.length === 0) {
    msg.style.color = "#c9647b";
    msg.textContent = "Add a product to your bag first!";
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemSummary = cart.map(item => `${item.name} (${item.size}) × ${item.qty}`).join(", ");
  let selectedPayment = "UPI";

  const upiData = encodeURIComponent(`upi://pay?pa=adrikae@upi&pn=ADRIKAE%20Skincare&am=${subtotal}&cu=INR`);
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${upiData}`;

  cartItemsEl.innerHTML = `
    <div style="background: var(--bg-cream); padding: 0.9rem; border-radius: 12px; border: 1px solid var(--border-soft); margin-bottom: 0.9rem;">
      <h4 style="color: var(--accent-rose); margin-bottom: 0.3rem;">Order Summary</h4>
      <p style="font-size: 0.82rem; color: var(--text-muted);">${itemSummary}</p>
      <strong style="display:block; margin-top: 0.5rem; font-size: 0.95rem;">Total Payable: ₹${subtotal}</strong>
    </div>

    <div style="display: flex; flex-direction: column; gap: 0.55rem;">
      <input type="text" id="cust-name" class="checkout-input" placeholder="Full Name *" />
      <input type="tel" id="cust-phone" class="checkout-input" placeholder="10-Digit Mobile Number *" maxlength="10" />
      <input type="email" id="cust-email" class="checkout-input" placeholder="Email Address *" />
      <textarea id="cust-address" class="checkout-input" rows="2" placeholder="Complete Delivery Address & Pincode *"></textarea>

      <label style="font-size: 0.82rem; font-weight: 600; margin-top: 0.2rem;">Select Payment Method:</label>
      <div class="payment-toggle">
        <button type="button" class="pay-option active" id="pay-upi">📱 UPI / QR Scan</button>
        <button type="button" class="pay-option" id="pay-cod">💵 Cash on Delivery</button>
      </div>

      <div id="upi-section" class="upi-qr-box">
        <span style="font-size: 0.78rem; font-weight: 600; color: var(--accent-rose);">Scan with GPay / PhonePe / Paytm</span>
        <img src="${qrUrl}" alt="UPI Payment QR Code" />
        <small style="color: var(--text-muted); font-size: 0.75rem;">UPI ID: <strong>adrikae@upi</strong> • Amount: <strong>₹${subtotal}</strong></small>
      </div>

      <button id="confirm-order-btn" class="btn primary-btn full-width" style="margin-top: 0.4rem;">Confirm & Place Order</button>
      <button id="back-to-bag-btn" class="btn outline-btn full-width" style="padding: 0.5rem;">← Back to Bag</button>
    </div>
  `;

  document.getElementById("checkout-btn").style.display = "none";
  msg.textContent = "";

  const payUpiBtn = document.getElementById("pay-upi");
  const payCodBtn = document.getElementById("pay-cod");
  const upiSection = document.getElementById("upi-section");

  payUpiBtn.addEventListener("click", () => {
    selectedPayment = "UPI";
    payUpiBtn.classList.add("active");
    payCodBtn.classList.remove("active");
    upiSection.style.display = "block";
  });

  payCodBtn.addEventListener("click", () => {
    selectedPayment = "Cash on Delivery";
    payCodBtn.classList.add("active");
    payUpiBtn.classList.remove("active");
    upiSection.style.display = "none";
  });

  document.getElementById("back-to-bag-btn").addEventListener("click", () => {
    document.getElementById("checkout-btn").style.display = "block";
    updateCartUI();
  });

  document.getElementById("confirm-order-btn").addEventListener("click", () => {
    const custName = document.getElementById("cust-name").value.trim();
    const custPhone = document.getElementById("cust-phone").value.trim();
    const custEmail = document.getElementById("cust-email").value.trim();
    const custAddr = document.getElementById("cust-address").value.trim();

    if (custName.length < 2 || !/^\d{10}$/.test(custPhone) || !custEmail.includes("@") || custAddr.length < 6) {
      msg.style.color = "#c9647b";
      msg.textContent = "Please fill all contact details & a valid 10-digit mobile number.";
      return;
    }

    const newOrder = {
      id: "#ADR-" + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      customerName: custName,
      phone: custPhone,
      email: custEmail,
      address: custAddr,
      payment: selectedPayment,
      itemsSummary: itemSummary,
      total: subtotal,
      status: "Confirmed & Processing"
    };

    orders.unshift(newOrder);
    localStorage.setItem("adrikae_orders", JSON.stringify(orders));
    updateOrdersBadge();

    cartItemsEl.innerHTML = `
      <div style="text-align: center; padding: 1.5rem 0.5rem;">
        <h3 style="color: #2e7d32; margin-bottom: 0.4rem;">✨ Order ${newOrder.id} Placed!</h3>
        <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 1rem;">
          Thank you, <strong>${custName}</strong>! Confirmation sent to <strong>${custEmail}</strong>.
        </p>
        <button id="view-orders-now" class="btn primary-btn full-width">Track My Order 📦</button>
      </div>
    `;

    cart = [];
    document.getElementById("cart-count").textContent = "0";
    document.getElementById("cart-subtotal").textContent = "₹0";
    document.getElementById("checkout-btn").style.display = "block";
    msg.textContent = "";

    document.getElementById("view-orders-now").addEventListener("click", () => {
      closeCart();
      openOrdersModal();
    });
  });
});