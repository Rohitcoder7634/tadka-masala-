/* =========================================================
   TADKA MASALA – Express Backend Server
   Features: REST API, Orders, Razorpay Payments, Email
   ========================================================= */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 3000;

// ──────────────────────────────────────────────────────────
// MIDDLEWARE
// ──────────────────────────────────────────────────────────
app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files
app.use(express.static(path.join(__dirname, '..')));

// ──────────────────────────────────────────────────────────
// IN-MEMORY DATA STORE (Replace with MongoDB in production)
// ──────────────────────────────────────────────────────────
let orders = [];
let contacts = [];
let subscribers = [];

// ──────────────────────────────────────────────────────────
// PRODUCT DATA
// ──────────────────────────────────────────────────────────
const products = [
  { id: 1, name: 'Red Chili Powder',  category: 'ground', price: 149, originalPrice: 199, emoji: '🌶️', badge: 'Best Seller', inStock: true },
  { id: 2, name: 'Pure Turmeric',     category: 'ground', price: 119, originalPrice: 159, emoji: '🟡', badge: 'Organic',     inStock: true },
  { id: 3, name: 'Coriander Powder',  category: 'ground', price:  99, originalPrice: 129, emoji: '🌿', badge: null,          inStock: true },
  { id: 4, name: 'Cumin Powder',      category: 'ground', price: 129, originalPrice: 169, emoji: '🫙', badge: null,          inStock: true },
  { id: 5, name: 'Black Cardamom',    category: 'whole',  price: 249, originalPrice: 329, emoji: '🖤', badge: 'Premium',    inStock: true },
  { id: 6, name: 'Cumin Seeds',       category: 'whole',  price: 109, originalPrice: 149, emoji: '🌾', badge: null,          inStock: true },
  { id: 7, name: 'Black Pepper',      category: 'whole',  price: 199, originalPrice: 259, emoji: '🖤', badge: null,          inStock: true },
  { id: 8, name: 'Green Cardamom',    category: 'whole',  price: 299, originalPrice: 399, emoji: '💚', badge: 'Premium',    inStock: true },
  { id: 9, name: 'Garam Masala',      category: 'blends', price: 179, originalPrice: 229, emoji: '🫕', badge: 'Fan Favorite', inStock: true },
  { id: 10, name: 'Chaat Masala',     category: 'blends', price: 139, originalPrice: 179, emoji: '🍋', badge: null,          inStock: true },
  { id: 11, name: 'Biryani Masala',   category: 'blends', price: 199, originalPrice: 259, emoji: '🍛', badge: 'New',         inStock: true },
  { id: 12, name: 'Starter Pack',     category: 'blends', price: 499, originalPrice: 799, emoji: '📦', badge: 'Save ₹300',  inStock: true },
];

// ──────────────────────────────────────────────────────────
// EMAIL TRANSPORTER (Nodemailer)
// ──────────────────────────────────────────────────────────
const createTransporter = () => {
  return nodemailer.createTransporter({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER || 'rohitsarrs7634@gmail.com',
      pass: process.env.EMAIL_PASS || 'YOUR_APP_PASSWORD', // Use Gmail App Password
    },
  });
};

async function sendOrderConfirmationEmail(order) {
  try {
    const transporter = createTransporter();
    const itemsHtml = order.items.map(item =>
      `<tr>
        <td style="padding:12px;border-bottom:1px solid #eee;">${item.emoji} ${item.name}</td>
        <td style="padding:12px;border-bottom:1px solid #eee;text-align:center;">${item.qty}</td>
        <td style="padding:12px;border-bottom:1px solid #eee;text-align:right;">₹${item.price * item.qty}</td>
      </tr>`
    ).join('');

    const mailOptions = {
      from: `"Tadka Masala" <rohitsarrs7634@gmail.com>`,
      to: [order.customer.email, 'rohitsarrs7634@gmail.com'],
      subject: `🌶️ Order Confirmed! #${order.orderId} – Tadka Masala`,
      html: `
        <!DOCTYPE html>
        <html>
        <head><style>
          body { font-family: 'Helvetica', Arial, sans-serif; background: #fff9f0; margin: 0; padding: 20px; }
          .email-wrapper { max-width: 600px; margin: 0 auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
          .header { background: linear-gradient(135deg, #e8521a, #c04010); padding: 40px; text-align: center; }
          .header h1 { color: white; margin: 0; font-size: 28px; }
          .header p { color: rgba(255,255,255,0.85); margin: 8px 0 0; font-size: 14px; }
          .body { padding: 40px; }
          .order-id { background: #fff3e0; border: 2px dashed #f5a623; border-radius: 12px; padding: 16px 24px; text-align: center; margin-bottom: 28px; }
          .order-id span { font-size: 24px; font-weight: 800; color: #e8521a; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
          thead { background: #1a0d05; color: white; }
          thead th { padding: 14px; text-align: left; }
          .total-row { background: #fff3e0; font-weight: bold; font-size: 18px; }
          .total-row td { padding: 16px; }
          .delivery-box { background: #f0fff4; border: 1px solid #27ae60; border-radius: 12px; padding: 20px; margin-bottom: 24px; }
          .footer { background: #1a0d05; color: #c8a882; text-align: center; padding: 24px; font-size: 13px; }
          .footer a { color: #f5a623; text-decoration: none; }
        </style></head>
        <body>
          <div class="email-wrapper">
            <div class="header">
              <h1>🌶️ Tadka Masala</h1>
              <p>Thank you for your order! Your spices are being prepared with love.</p>
            </div>
            <div class="body">
              <p>Dear <strong>${order.customer.name}</strong>,</p>
              <p>Your order has been <strong>successfully placed</strong>! Here are your order details:</p>
              <div class="order-id">
                Order ID: <span>#${order.orderId}</span>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>Product</th><th style="text-align:center;">Qty</th><th style="text-align:right;">Amount</th>
                  </tr>
                </thead>
                <tbody>${itemsHtml}</tbody>
                <tfoot>
                  <tr class="total-row">
                    <td colspan="2">Total Amount</td>
                    <td style="text-align:right;color:#e8521a;">₹${order.total}</td>
                  </tr>
                </tfoot>
              </table>
              <div class="delivery-box">
                <strong>📦 Delivery Address:</strong><br/>
                ${order.customer.name}<br/>
                ${order.customer.address}, ${order.customer.city} - ${order.customer.pin}<br/>
                ${order.customer.state}<br/>
                📱 ${order.customer.phone}
              </div>
              <p><strong>Expected Delivery:</strong> 3–5 Business Days</p>
              <p style="color:#888;">Payment Method: ${order.paymentMethod}</p>
              ${order.paymentId ? `<p style="color:#888;">Payment ID: ${order.paymentId}</p>` : ''}
              <hr style="border:none;border-top:1px solid #eee;margin:24px 0;"/>
              <p style="color:#888;font-size:14px;">For any queries, contact us at <a href="mailto:rohitsarrs7634@gmail.com" style="color:#e8521a;">rohitsarrs7634@gmail.com</a> or call +91 98765 43210.</p>
            </div>
            <div class="footer">
              <p>© 2026 Tadka Masala Pvt. Ltd. | 100% Natural Spices</p>
              <p><a href="#">Privacy Policy</a> · <a href="#">Terms of Service</a></p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Order confirmation email sent to ${order.customer.email}`);
  } catch (err) {
    console.error('❌ Email error:', err.message);
  }
}

// ──────────────────────────────────────────────────────────
// API ROUTES
// ──────────────────────────────────────────────────────────

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: '🌶️ Tadka Masala API is running!', timestamp: new Date().toISOString() });
});

// Get all products
app.get('/api/products', (req, res) => {
  const { category } = req.query;
  const filtered = category && category !== 'all'
    ? products.filter(p => p.category === category)
    : products;
  res.json({ success: true, count: filtered.length, products: filtered });
});

// Get product by ID
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
  res.json({ success: true, product });
});

// Create Razorpay order
app.post('/api/payment/create-order', async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt } = req.body;
    if (!amount) return res.status(400).json({ success: false, message: 'Amount is required' });

    // Initialize Razorpay
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      // Demo mode response
      return res.json({
        success: true,
        demo: true,
        order: {
          id: 'order_demo_' + Date.now(),
          amount: amount * 100,
          currency,
          receipt: receipt || uuidv4().slice(0, 8),
        }
      });
    }

    const Razorpay = require('razorpay');
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const order = await razorpay.orders.create({
      amount: amount * 100, // Convert to paise
      currency,
      receipt: receipt || uuidv4().slice(0, 8),
      notes: { company: 'Tadka Masala' },
    });

    res.json({ success: true, order });
  } catch (err) {
    console.error('Razorpay error:', err);
    res.status(500).json({ success: false, message: 'Payment initialization failed' });
  }
});

// Verify Razorpay payment
app.post('/api/payment/verify', (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    if (!process.env.RAZORPAY_KEY_SECRET) {
      return res.json({ success: true, demo: true, message: 'Demo mode - payment verified' });
    }
    const crypto = require('crypto');
    const sign = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(sign)
      .digest('hex');
    if (razorpay_signature === expectedSign) {
      res.json({ success: true, message: 'Payment verified successfully' });
    } else {
      res.status(400).json({ success: false, message: 'Invalid payment signature' });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: 'Payment verification failed' });
  }
});

// Place order
app.post('/api/orders', async (req, res) => {
  try {
    const { customer, items, paymentMethod, paymentId, total } = req.body;
    if (!customer || !items || !total) {
      return res.status(400).json({ success: false, message: 'Missing order details' });
    }
    const order = {
      orderId: 'TM-' + Date.now().toString().slice(-6),
      customer,
      items,
      paymentMethod: paymentMethod || 'Online',
      paymentId: paymentId || null,
      total,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    orders.push(order);
    console.log(`\n✅ New Order: ${order.orderId} | ₹${total} | ${customer.name}`);
    // Send confirmation email
    await sendOrderConfirmationEmail(order);
    res.json({ success: true, orderId: order.orderId, message: 'Order placed successfully!' });
  } catch (err) {
    console.error('Order error:', err);
    res.status(500).json({ success: false, message: 'Failed to place order' });
  }
});

// Get all orders (admin)
app.get('/api/orders', (req, res) => {
  res.json({ success: true, count: orders.length, orders });
});

// Get order by ID
app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.orderId === req.params.id);
  if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
  res.json({ success: true, order });
});

// Contact form submission
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, and message are required' });
    }
    const contact = { id: uuidv4(), name, email, phone, subject, message, createdAt: new Date().toISOString() };
    contacts.push(contact);
    console.log(`\n📨 Contact from ${name} (${email}): ${subject}`);

    // Send notification to admin
    try {
      const transporter = createTransporter();
      await transporter.sendMail({
        from: `"Tadka Masala Website" <rohitsarrs7634@gmail.com>`,
        to: 'rohitsarrs7634@gmail.com',
        subject: `📨 New Contact: ${subject || 'General Inquiry'} – ${name}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
          <p><strong>Subject:</strong> ${subject || 'N/A'}</p>
          <p><strong>Message:</strong></p>
          <blockquote style="background:#f5f5f5;padding:16px;border-left:4px solid #e8521a;">${message}</blockquote>
          <p style="color:#888;font-size:12px;">Received: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</p>
        `,
      });
    } catch (emailErr) {
      console.warn('Email notification skipped:', emailErr.message);
    }

    res.json({ success: true, message: 'Your message has been received! We will reply within 24 hours.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to submit contact form' });
  }
});

// Newsletter subscription
app.post('/api/newsletter/subscribe', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ success: false, message: 'Email required' });
  if (subscribers.includes(email)) {
    return res.json({ success: true, message: 'You are already subscribed!' });
  }
  subscribers.push(email);
  console.log(`📧 New subscriber: ${email}`);
  res.json({ success: true, message: 'Successfully subscribed! Welcome to Tadka Masala!' });
});

// ──────────────────────────────────────────────────────────
// SERVE FRONTEND (SPA Fallback)
// ──────────────────────────────────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// ──────────────────────────────────────────────────────────
// START SERVER
// ──────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log('\n🌶️  ══════════════════════════════════════════════════');
  console.log('    TADKA MASALA – E-Commerce Server Started!');
  console.log('══════════════════════════════════════════════════════');
  console.log(`   🌐 Website:  http://localhost:${PORT}`);
  console.log(`   📡 API:      http://localhost:${PORT}/api`);
  console.log(`   ✅ Status:   http://localhost:${PORT}/api/health`);
  console.log('══════════════════════════════════════════════════════\n');
});
