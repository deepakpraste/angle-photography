# 📸 ANGLE Photography - Commercial Web Product & Studio Management System

> **Turn-Key Commercial Web Application** built specifically for photography studios, freelance photographers, and event agencies. Designed for high conversions, instant WhatsApp lead generation, online package bookings, and studio lead management.

---

## 🌟 Key Features

### 1. 🎨 Luxury Premium Aesthetics
- **Dark Gold Theme**: Tailored dark luxury color palette (`#0b0d12` deep slate background with `#d4af37` gold gradient accents).
- **Typography System**: Google Fonts `Cinzel` & `Playfair Display` for serif titles + `Great Vibes` for script accents + `Outfit` for body readability.
- **Micro-Interactions**: Glassmorphism cards, glowing borders, smooth hover scales, animated stats counters, and slide fade transitions.

### 2. ⚡ Core Sections & Functionality
1. **Interactive Hero Slider**: Auto-playing background image slideshow with manual arrows, dot indicators, and keyboard controls.
2. **Services Grid**: 6 dedicated photography service cards (Wedding, Pre-Wedding, Birthday, Baby Shoot, Event, Product).
3. **About & Animated Stats**: Photographer bio, script signature, and animated scroll counter (500+ Shoots, 300+ Clients, 5+ Years, 1000+ Photos).
4. **Portfolio Gallery & Lightbox**: 8 category filter tabs (All, Wedding, Pre-Wedding, Baby, Events, Fashion, Nature, Product) with a full-screen image Lightbox modal featuring prev/next controls.
5. **Pricing Packages**: 3 pricing cards with "Most Popular" highlight badge and "Choose Package" buttons that auto-scroll and pre-fill the booking form.
6. **Booking System**: Interactive booking form with date pickers, required input validation, local storage persistence, and an instant WhatsApp lead link creator (`wa.me`).
7. **Client Testimonials**: Review cards with star ratings and client avatars.
8. **Multi-Column Footer**: Social links, quick links, contact info, and 6-photo Instagram feed grid.
9. **Admin Login & Auth Guard (`login.html`)**: Protected login page for studio owners with session authentication guard, password show/hide, and logout control.
10. **Studio Admin Portal (`admin.html`)**: Built-in booking management dashboard to track incoming leads, search/filter by status, update shoot status, and export leads to CSV spreadsheets.

---

## 📂 Project Structure

```
deepak-photography-app/
├── index.html                  # Main Customer-Facing Website
├── login.html                  # Studio Admin Portal Login Page
├── admin.html                  # Built-in Studio Booking Management Dashboard
├── css/
│   ├── main.css                # Color variables, typography, grid system & base resets
│   ├── components.css          # Header, hero, cards, forms, pricing, lightbox, toasts, footer
│   └── admin.css               # Admin dashboard table, badges, filters & cards
├── js/
│   ├── main.js                 # Header scroll glass, mobile nav drawer, back-to-top, toast system
│   ├── auth.js                 # Admin login authentication, session protection & logout
│   ├── hero-slider.js          # Hero slideshow auto-play & navigation controls
│   ├── stats-counter.js        # IntersectionObserver stat number counters
│   ├── portfolio.js            # Category filter & Lightbox modal viewer
│   ├── booking.js              # Booking form validation, package sync, WhatsApp URL & localStorage
│   └── admin.js                # Booking dashboard management & CSV exporter
├── assets/
│   └── images/                 # Optimized photography assets for hero, services, about & portfolio
└── README.md                   # Commercial Seller & Setup Guide
```

---

## 🔑 Admin Login Credentials

- **Login Page**: `login.html`
- **Default Username**: `admin` (or `deepak@photography.com`)
- **Default Password**: `admin123`
- **How to Change Password**: Open `js/auth.js` and modify `passwordInput === 'admin123'` to your desired secret password.

---

## 🛠️ How to Customize for Clients

### 1. Change Studio Name & Logo
- Open `index.html` and `admin.html`.
- Replace `DEEPAK PHOTOGRAPHY` with your client's studio name.

### 2. Update Contact & WhatsApp Phone Number
- In `js/booking.js`, locate `const whatsappPhone = '919329377424';` and update it with the client's WhatsApp number (including country code without `+`).
- In `index.html`, update the phone number `+91 93293 77424` and email `deepakphotography@gmail.com`.

### 3. Update Pricing & Packages
- Edit the prices and package feature lists inside `index.html` under `<section id="pricing">`.

### 4. Replace Portfolio Images
- Add the client's high-res shoot photos inside `assets/images/` or update the `src` attributes in `index.html` inside `<div class="portfolio-grid">`.

---

## 🚀 How to Host & Deploy

Because this application is built with standard high-performance Vanilla HTML5, CSS3, and ES6 JavaScript, **no server setup or Node.js runtime is required**.

### Option A: Free Hosting on GitHub Pages
1. Push the `deepak-photography-app` folder to a GitHub repository.
2. Go to **Settings > Pages** and select `main` branch.
3. Your website will be live in 1 minute at `https://username.github.io/repository-name`.

### Option B: Vercel / Netlify
1. Drag and drop the `deepak-photography-app` folder into [Vercel](https://vercel.com) or [Netlify](https://netlify.com).
2. Connect a custom domain (e.g., `www.clientstudio.com`).

### Option C: Shared Hosting (cPanel / Hostinger)
1. Upload all files into `public_html` via FTP or File Manager.

---

## 💼 Commercial Selling & Monetization Guide

You can sell this complete product to local photographers, wedding studios, or event agencies using the following pricing tier model:

| Package Tier | Deliverables | Target Price |
| :--- | :--- | :--- |
| **Basic Setup** | Customized template with client's photos & logo | ₹9,999 - ₹14,999 ($120 - $180) |
| **Standard Package** | Custom domain setup, WhatsApp integration & admin dashboard | ₹19,999 - ₹29,999 ($250 - $350) |
| **Premium Agency** | Complete SEO setup, custom branding, photo album gallery & ongoing hosting maintenance | ₹39,999 - ₹59,999 ($500 - $750) |

---

&copy; 2026 Deepak Photography Product. Ready for deployment and commercial sale.
