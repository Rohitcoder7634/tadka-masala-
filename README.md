# 🌶️ Tadka Masala — E-Commerce Website

## A premium spice e-commerce website built with HTML/CSS/JS + Node.js backend

---

## 📁 Project Structure

```
tadka-masala/
├── index.html           ← Main frontend page
├── style.css            ← Premium CSS styles
├── app.js               ← Frontend JavaScript (cart, checkout, etc.)
├── farmer-hero.png      ← Hero background image (farmer)
├── spices-collection.png← Spices product image
└── backend/
    ├── server.js        ← Express.js REST API server
    ├── package.json     ← Node.js dependencies
    ├── .env             ← Environment variables (edit this!)
    └── .env.example     ← Template for environment variables
```

---

## 🚀 Quick Start

### Option 1: Open Directly (No Server Needed)
Simply open `index.html` in your browser. The website works fully as a static site!

### Option 2: Run with Backend (Full Features + Email)

**Prerequisites:** Node.js must be installed.

```bash
# 1. Go to the backend folder
cd backend

# 2. Install dependencies
npm install

# 3. Copy and configure environment variables
copy .env.example .env
# Edit .env with your Razorpay keys and Gmail App Password

# 4. Start the server
npm run dev

# 5. Open in browser
# http://localhost:3000
```

---

## 🔑 Setting Up Payment Gateway (Razorpay)

1. Create a free account at [https://razorpay.com](https://razorpay.com)
2. Go to Dashboard → Settings → API Keys
3. Generate a Test API Key
4. Add the keys to `backend/.env`:
   ```
   RAZORPAY_KEY_ID=rzp_test_XXXXXXXXXXXXXXXXXX
   RAZORPAY_KEY_SECRET=XXXXXXXXXXXXXXXXXXXXXXXX
   ```
5. Also update the key in `app.js` (line ~160):
   ```js
   key: 'rzp_test_XXXXXXXXXXXXXXXXXX',
   ```

---

## 📧 Setting Up Email Notifications

Order confirmation emails are sent automatically to the customer AND to `rohitsarrs7634@gmail.com`.

**Setup Gmail App Password:**
1. Enable 2-Step Verification on your Google Account
2. Go to: Google Account → Security → 2-Step Verification → App Passwords
3. Create a new App Password for "Mail"
4. Copy the 16-character password to `backend/.env`:
   ```
   EMAIL_USER=rohitsarrs7634@gmail.com
   EMAIL_PASS=xxxx xxxx xxxx xxxx
   ```

---

## ✨ Features

| Feature | Status |
|---------|--------|
| 🎨 Beautiful responsive design | ✅ Complete |
| 🌶️ Product catalog (12 products) | ✅ Complete |
| 🛒 Shopping cart (add/remove/qty) | ✅ Complete |
| 💳 Razorpay payment gateway | ✅ Integrated |
| 💵 Cash on Delivery | ✅ Complete |
| 📱 UPI payment option | ✅ Complete |
| 📧 Email confirmation to customer | ✅ Complete |
| 📧 Email notification to admin | ✅ Complete |
| 📦 Order management API | ✅ Complete |
| 📱 Fully mobile responsive | ✅ Complete |
| ⚡ Smooth animations | ✅ Complete |
| 🔍 Product filtering | ✅ Complete |
| 📊 REST API backend | ✅ Complete |
| 🌿 Hero farmer image | ✅ Complete |
| 💬 Contact form | ✅ Complete |
| 📬 Newsletter subscription | ✅ Complete |

---

## 📡 API Endpoints

```
GET    /api/health              → Server health check
GET    /api/products            → List all products
GET    /api/products/:id        → Get single product
POST   /api/payment/create-order → Create Razorpay order
POST   /api/payment/verify      → Verify Razorpay payment
POST   /api/orders              → Place an order
GET    /api/orders              → Get all orders (admin)
GET    /api/orders/:id          → Get order by ID
POST   /api/contact             → Contact form submission
POST   /api/newsletter/subscribe → Subscribe to newsletter
```

---

## 🌐 Deployment

### Deploy to Vercel (Frontend)
```bash
npm install -g vercel
vercel
```

### Deploy Backend to Railway.app
1. Push code to GitHub
2. Connect Railway to your repo
3. Set environment variables in Railway dashboard
4. Deploy!

---

## 📞 Contact & Support

- **Owner Email:** rohitsarrs7634@gmail.com
- **Business:** Tadka Masala Pvt. Ltd., Jodhpur, Rajasthan

---

*Made with ❤️ for spice lovers across India* 🌶️
