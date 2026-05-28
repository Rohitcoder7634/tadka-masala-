/* =====================================================
   TADKA MASALA – JavaScript Application Logic
   Features: Cart, Products, Checkout, Animations, etc.
   ===================================================== */

'use strict';

/* ============================================================
   PRODUCT DATA
   ============================================================ */
const PRODUCTS = [
  // Ground Spices
  {
    id: 1, name: 'Red Chili Powder', category: 'ground',
    emoji: '🌶️', price: 149, originalPrice: 199,
    desc: 'Sun-dried, stone-ground red chilies from Rajasthan. Bold heat with a brilliant red color.',
    badge: 'Best Seller', tag: 'Ground Spice',
  },
  {
    id: 2, name: 'Pure Turmeric', category: 'ground',
    emoji: '🟡', price: 119, originalPrice: 159,
    desc: 'High-curcumin Lakadong turmeric, freshly ground. Nature\'s golden superfood.',
    badge: 'Organic', tag: 'Ground Spice',
  },
  {
    id: 3, name: 'Coriander Powder', category: 'ground',
    emoji: '🌿', price: 99, originalPrice: 129,
    desc: 'Aromatic coriander seeds, carefully ground to a fine, fragrant powder.',
    badge: null, tag: 'Ground Spice',
  },
  {
    id: 4, name: 'Cumin Powder', category: 'ground',
    emoji: '🫙', price: 129, originalPrice: 169,
    desc: 'Smoky, earthy cumin powder essential for dal, curries, and chutneys.',
    badge: null, tag: 'Ground Spice',
  },
  // Whole Spices
  {
    id: 5, name: 'Black Cardamom', category: 'whole',
    emoji: '🖤', price: 249, originalPrice: 329,
    desc: 'Large, smoky black cardamom pods from Sikkim. Perfect for biryanis and rich gravies.',
    badge: 'Premium', tag: 'Whole Spice',
  },
  {
    id: 6, name: 'Cumin Seeds', category: 'whole',
    emoji: '🌾', price: 109, originalPrice: 149,
    desc: 'Plump, fragrant whole cumin seeds — the backbone of Indian tadka.',
    badge: null, tag: 'Whole Spice',
  },
  {
    id: 7, name: 'Black Pepper', category: 'whole',
    emoji: '🖤', price: 199, originalPrice: 259,
    desc: 'Malabar black pepper — intensely aromatic, perfectly dried whole peppercorns.',
    badge: null, tag: 'Whole Spice',
  },
  {
    id: 8, name: 'Green Cardamom', category: 'whole',
    emoji: '💚', price: 299, originalPrice: 399,
    desc: 'Fragrant, hand-picked green cardamom pods. Essential for chai and desserts.',
    badge: 'Premium', tag: 'Whole Spice',
  },
  // Spice Blends
  {
    id: 9, name: 'Garam Masala', category: 'blends',
    emoji: '🫕', price: 179, originalPrice: 229,
    desc: 'Our secret 18-spice blend perfected over decades. Adds magic to every dish.',
    badge: 'Fan Favorite', tag: 'Spice Blend',
  },
  {
    id: 10, name: 'Chaat Masala', category: 'blends',
    emoji: '🍋', price: 139, originalPrice: 179,
    desc: 'Tangy, zesty chaat masala with amchur and black salt. Elevates snacks instantly.',
    badge: null, tag: 'Spice Blend',
  },
  {
    id: 11, name: 'Biryani Masala', category: 'blends',
    emoji: '🍛', price: 199, originalPrice: 259,
    desc: 'Aromatic blend of 12 spices that transforms your biryani into a royal feast.',
    badge: 'New', tag: 'Spice Blend',
  },
  {
    id: 12, name: 'Starter Pack', category: 'blends',
    emoji: '📦', price: 499, originalPrice: 799,
    desc: 'The perfect starter kit: Red Chili, Turmeric, Coriander, Cumin, Garam Masala — all 5 for one great price!',
    badge: '🔥 Save ₹300', tag: 'Value Pack',
  },
];

/* ============================================================
   CART STATE
   ============================================================ */
let cart = [];

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}
function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

/* ============================================================
   LOADER
   ============================================================ */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hide');
    initCounters();
    initRevealAnimations();
  }, 2200);
});

/* ============================================================
   NAVBAR SCROLL BEHAVIOR & ACTIVE LINKS
   ============================================================ */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNavLink();
  const scrollTop = document.getElementById('scrollTop');
  if (window.scrollY > 400) scrollTop.classList.add('visible');
  else scrollTop.classList.remove('visible');
});

function updateActiveNavLink() {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============================================================
   MOBILE MENU
   ============================================================ */
function toggleMenu() {
  const navLinksEl = document.getElementById('navLinks');
  navLinksEl.classList.toggle('open');
}
// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

/* ============================================================
   PRODUCTS RENDERING
   ============================================================ */
function renderProducts(filter = 'all') {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = '';
  const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

  filtered.forEach((product, index) => {
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    const card = document.createElement('div');
    card.className = 'product-card reveal';
    card.style.animationDelay = `${index * 0.07}s`;
    card.innerHTML = `
      <div class="product-img-wrap">
        ${product.badge ? `<span class="product-badge-tag">${product.badge}</span>` : ''}
        <span class="product-emoji">${product.emoji}</span>
      </div>
      <div class="product-info">
        <div class="product-category">${product.tag}</div>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-meta">
          <div class="product-price">
            <span class="price-current">₹${product.price}</span>
            <span class="price-original">₹${product.originalPrice}</span>
            <span class="price-badge">Save ${discount}%</span>
          </div>
          <button class="add-to-cart-btn" id="addBtn${product.id}" onclick="addToCart(${product.id})">
            🛒 Add
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Re-init reveal for new cards
  initRevealAnimations();
}

function filterProducts(filter, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(filter);
}

/* ============================================================
   CART OPERATIONS
   ============================================================ */
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  showToast(`✅ ${product.name} added to cart!`);
  animateCartBadge();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(productId);
  else updateCartUI();
}

function updateCartUI() {
  const badge = document.getElementById('cartBadge');
  const count = getCartCount();
  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';
  renderCartItems();
}

function renderCartItems() {
  const cartItemsEl = document.getElementById('cartItems');
  const cartFooterEl = document.getElementById('cartFooter');
  const cartTotalEl = document.getElementById('cartTotal');

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <span>🌶️</span>
        <p>Your cart is empty</p>
        <a href="#products" onclick="toggleCart()">Browse Products</a>
      </div>
    `;
    cartFooterEl.style.display = 'none';
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item" id="cartItem${item.id}">
      <div class="cart-item-emoji">${item.emoji}</div>
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>₹${item.price} each</p>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
          <span class="item-price">₹${item.price * item.qty}</span>
          <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Remove">🗑</button>
        </div>
      </div>
    </div>
  `).join('');

  cartFooterEl.style.display = 'block';
  cartTotalEl.textContent = `₹${getCartTotal()}`;
}

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('open');
}

function animateCartBadge() {
  const badge = document.getElementById('cartBadge');
  badge.style.transform = 'scale(1.5)';
  setTimeout(() => { badge.style.transform = 'scale(1)'; badge.style.transition = 'transform 0.3s'; }, 300);
}

/* ============================================================
   CHECKOUT FLOW
   ============================================================ */
function proceedToCheckout() {
  if (cart.length === 0) return;
  toggleCart();
  renderOrderSummary();
  document.getElementById('checkoutModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function renderOrderSummary() {
  const container = document.getElementById('ckOrderItems');
  container.innerHTML = cart.map(item => `
    <div class="ck-order-item">
      <span>${item.emoji} ${item.name} × ${item.qty}</span>
      <span>₹${item.price * item.qty}</span>
    </div>
  `).join('');
  document.getElementById('ckTotalAmt').textContent = `₹${getCartTotal()}`;
}

function closeCheckout() {
  document.getElementById('checkoutModal').style.display = 'none';
  document.body.style.overflow = '';
  resetCheckoutSteps();
}

function resetCheckoutSteps() {
  document.getElementById('checkoutStep1').style.display = 'block';
  document.getElementById('checkoutStep2').style.display = 'none';
  document.getElementById('checkoutStep3').style.display = 'none';
  document.getElementById('step1Indicator').classList.add('active');
  document.getElementById('step2Indicator').classList.remove('active');
  document.getElementById('step3Indicator').classList.remove('active');
}

function goToPayment() {
  const name = document.getElementById('ckName').value.trim();
  const email = document.getElementById('ckEmail').value.trim();
  const phone = document.getElementById('ckPhone').value.trim();
  const address = document.getElementById('ckAddress').value.trim();

  if (!name || !email || !phone || !address) {
    showToast('⚠️ Please fill in all required fields!');
    return;
  }
  document.getElementById('checkoutStep1').style.display = 'none';
  document.getElementById('checkoutStep2').style.display = 'block';
  document.getElementById('step1Indicator').classList.remove('active');
  document.getElementById('step2Indicator').classList.add('active');

  // Watch payment option changes for UPI
  document.querySelectorAll('input[name="paymethod"]').forEach(radio => {
    radio.addEventListener('change', function () {
      document.getElementById('upiSection').style.display =
        this.value === 'upi' ? 'block' : 'none';
    });
  });
}

function goToStep1() {
  document.getElementById('checkoutStep2').style.display = 'none';
  document.getElementById('checkoutStep1').style.display = 'block';
  document.getElementById('step2Indicator').classList.remove('active');
  document.getElementById('step1Indicator').classList.add('active');
}

function processPayment() {
  const method = document.querySelector('input[name="paymethod"]:checked')?.value || 'razorpay';
  if (method === 'razorpay') {
    initiateRazorpay();
  } else {
    completeOrder();
  }
}

function initiateRazorpay() {
  // Razorpay integration (demo mode — replace key with your actual Razorpay key)
  const totalPaise = getCartTotal() * 100; // in paise

  // Check if Razorpay script is loaded
  if (typeof Razorpay === 'undefined') {
    showToast('⚠️ Payment gateway loading... Using demo mode');
    setTimeout(completeOrder, 1500);
    return;
  }

  const options = {
    key: 'rzp_test_Susul1RmDk7XTl',
    amount: totalPaise,
    currency: 'INR',
    name: 'Tadka Masala',
    description: 'Fresh Natural Indian Spices',
    image: 'https://via.placeholder.com/100x100/e8521a/ffffff?text=TM',
    prefill: {
      name: document.getElementById('ckName').value,
      email: document.getElementById('ckEmail').value,
      contact: document.getElementById('ckPhone').value,
    },
    theme: { color: '#e8521a' },
    handler: function (response) {
      completeOrder(response.razorpay_payment_id);
    },
    modal: {
      ondismiss: function () {
        showToast('❌ Payment cancelled.');
      }
    }
  };

  const rzp = new Razorpay(options);
  rzp.open();
}

function completeOrder(paymentId = null) {
  const orderId = 'TM-' + Date.now().toString().slice(-6);
  document.getElementById('orderIdDisplay').textContent = orderId;

  document.getElementById('checkoutStep2').style.display = 'none';
  document.getElementById('checkoutStep3').style.display = 'block';
  document.getElementById('step2Indicator').classList.remove('active');
  document.getElementById('step3Indicator').classList.add('active');

  // Clear cart
  cart = [];
  updateCartUI();

  showToast('🎉 Order placed successfully! Thank you for choosing Tadka Masala!');
}

/* ============================================================
   COUNTER ANIMATIONS
   ============================================================ */
function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        counter.textContent = target.toLocaleString('en-IN');
        clearInterval(timer);
      } else {
        counter.textContent = Math.floor(current).toLocaleString('en-IN');
      }
    }, 16);
  });
}

/* ============================================================
   SCROLL REVEAL ANIMATIONS
   ============================================================ */
function initRevealAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    observer.observe(el);
  });

  // Add reveal classes to elements
  document.querySelectorAll('.why-card, .testimonial-card, .about-feat').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.1}s`;
    observer.observe(el);
  });
}

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

/* ============================================================
   NEWSLETTER SUBSCRIPTION
   ============================================================ */
function subscribeNewsletter(e) {
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value;
  if (!email) return;
  showToast(`✅ Subscribed! Welcome to Tadka Masala, ${email.split('@')[0]}!`);
  document.getElementById('newsletterEmail').value = '';
}

/* ============================================================
   CONTACT FORM SUBMISSION
   ============================================================ */
function submitContactForm(e) {
  e.preventDefault();
  const name = document.getElementById('contactName').value;
  const email = document.getElementById('contactEmail').value;
  const msg = document.getElementById('contactMsg').value;
  if (!name || !email || !msg) {
    showToast('⚠️ Please fill in all required fields.');
    return;
  }
  showToast(`✅ Message sent, ${name}! We'll reply to ${email} within 24 hours.`);
  e.target.reset();
}

/* ============================================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ============================================================
   CLOSE MODAL ON OVERLAY CLICK
   ============================================================ */
document.getElementById('checkoutModal')?.addEventListener('click', function(e) {
  if (e.target === this) closeCheckout();
});

/* ============================================================
   LOAD RAZORPAY SCRIPT DYNAMICALLY
   ============================================================ */
function loadRazorpay() {
  const script = document.createElement('script');
  script.src = 'https://checkout.razorpay.com/v1/checkout.js';
  script.async = true;
  document.head.appendChild(script);
}
loadRazorpay();

/* ============================================================
   INITIALIZE ON DOM READY
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderProducts('all');
  updateCartUI();
});

/* ============================================================
   KEYBOARD ACCESSIBILITY
   ============================================================ */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCheckout();
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar.classList.contains('open')) toggleCart();
  }
});
