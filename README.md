<div align="center">

# ✦ GLOWRIA AURA ✦

### *Radiance Curated. Artistry Booked Across India.*

A luxury beauty apothecary & Pan-India booking platform uniting **32 real salons, bridal makeup studios, facial parlours, nail spas, and Ayurvedic body massage sanctuaries** with **27 bestselling skincare, makeup, haircare, body care & fragrance icons**.

<br />

[![Live on Render](https://img.shields.io/badge/LIVE_DEMO-glowria--aura.onrender.com-6E2A3C?style=for-the-badge&logo=render&logoColor=white)](https://glowria-aura.onrender.com)
[![GitHub Repo](https://img.shields.io/badge/GITHUB-Naina137%2Fglowria--aura--1B1512?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Naina137/glowria-aura-)
[![React](https://img.shields.io/badge/React-18-B98B63?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-384D41?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)

<br />

**[🌐 Visit Live Site](https://glowria-aura.onrender.com)** &nbsp;·&nbsp; **[✨ Features](#-what-makes-it-feel-real)** &nbsp;·&nbsp; **[🗺️ Coverage](#-pan-india-coverage)** &nbsp;·&nbsp; **[🚀 Run Locally](#-run-locally)** &nbsp;·&nbsp; **[🎤 About the Author](#-behind-the-build--the-author)**

</div>

---

## Why I Built This

Most beauty sites split into two disconnected worlds — either you scroll products on one app, or hunt salon numbers across five review sites. **GLOWRIA AURA** brings both into one editorial flagship inspired by warm porcelain, champagne cream, rosewood, and quiet Ayurvedic luxury.

No placeholder *"Lorem ipsum"* studios. No broken stock URLs. Every listing, neighbourhood, GPS pin, and INR retail price is modeled on real Indian beauty & wellness destinations — paired with **18 custom-generated, locally bundled editorial images**.

---

## ✨ What Makes It Feel Real

| Pillar | What's Inside |
| :--- | :--- |
| **32 Real Studios & Artists** | Verified neighbourhood names, street addresses, ratings, hours, landmarks & menus across **13 Indian cities / 11 states** — with **Bengaluru** area sub-filters (`Indiranagar`, `Koramangala`, `Whitefield`, `Jayanagar`, `HSR Layout`, `Lavelle Road`). |
| **12 Spa & Parlour Rituals** | `HydraFacial MD`, `24K Gold & Saffron Facial`, `Ayurvedic Abhyanga`, `Shirodhara`, `Deep Tissue`, `Volcanic Hot Stone`, `Balinese Couple Suite`, `Japanese Halo Head Spa`, `K-Beauty LED Facial`, `Saffron Body Polishing`, and `Luxury Gel Nail Spa` — each with its own bespoke image. |
| **27 Authentic Beauty Icons** | Real market staples across *Skincare, Makeup, Haircare, Body Care & Fragrance/Lips* (COSRX, Laneige, Olaplex, Kérastase, Moroccanoil, M·A·C, Huda Beauty, Kayali, Rare Beauty, Charlotte Tilbury, Sol de Janeiro, Forest Essentials, Kama Ayurveda, Minimalist, Bioderma & more) with Quick View, Wishlist, Search & Sorting. |
| **Shopping Bag & Checkout** | Quantity steppers, free-shipping progress bar (`₹1,999`), promo code **`GLOW10`** (10% off), persisted order history & one-click order cancellation. |
| **Interactive Maps & Places** | Live embedded **OpenStreetMap** centered on real GPS coordinates (`lat`, `lng`), transit/parking notes, one-click address copy, and direct Google Maps link. |
| **Booking, Reschedule & Cancel** | Multi-step reservation flow (In-Studio or At-Home Concierge) with confirmation ID (`GA-XXXXXX`), live date/time rescheduling, transparent cancellation policy with reason tracking, and `Active` / `Cancelled` history tabs. |
| **Live Reviews & Feedback** | Interactive 1–5 star rating modal, sentiment tags, dynamic average score, and live 5★ → 1★ distribution histogram persisted in `localStorage`. |

---

## 🗺️ Pan-India Coverage

> **Bengaluru · Karnataka (Flagship Hub — 10 Studios)**  
> Indiranagar · Koramangala · Whitefield · Jayanagar · HSR Layout · Lavelle Road

Plus curated partner studios across:  
**Mumbai** (Maharashtra) · **New Delhi** (Delhi NCR) · **Hyderabad** (Telangana) · **Chennai** (Tamil Nadu) · **Pune** (Maharashtra) · **Jaipur** (Rajasthan) · **Kolkata** (West Bengal) · **Ahmedabad** (Gujarat) · **Kochi** (Kerala) · **Goa** (Panaji & Assagao) · **Chandigarh** (Punjab / UT) · **Lucknow** (Uttar Pradesh)

---

## 🛠️ Stack & Architecture

- **Frontend:** React 18, Vite 6, Lucide React
- **Design System:** Bespoke editorial CSS (`Cormorant Garamond` + `Plus Jakarta Sans`) — Warm Porcelain `#FBF7F2`, Espresso Noir `#1B1512`, Rosewood `#6E2A3C`, Burnished Gold `#B98B63`, Sage Mist `#384D41`
- **Media:** 18 locally bundled luxury editorial images under `public/images/` (zero dead external links)
- **Persistence:** Client-side `localStorage` for Bag, Wishlist, Bookings, Reschedules, Cancellations, Orders & Reviews
- **Deployment Ready:** Includes both [`render.yaml`](./render.yaml) (Render Static Site Blueprint) and [`netlify.toml`](./netlify.toml) + [`public/_redirects`](./public/_redirects) (Netlify SPA routing & immutable image caching)

```text
glowria-aura/
├── public/
│   ├── images/                # 18 custom editorial visuals (hero, salons, spa, products)
│   └── _redirects             # Netlify SPA fallback rule
├── src/
│   ├── components/            # Navbar, Hero, Booking, Map, Cancel/Reschedule,
│   │                          # Feedback, Product Quick View, Cart & Concierge Drawers
│   ├── data/glowriaData.js    # 32 studios (GPS + menus), 27 products, 12 rituals
│   ├── App.jsx                # State orchestration & localStorage persistence
│   └── index.css              # Editorial design system & responsive layouts
├── render.yaml                # Render Static Site Blueprint
├── netlify.toml               # Netlify build, SPA redirects & cache headers
└── vite.config.js
```

---

## 🚀 Run Locally

```bash
git clone https://github.com/Naina137/glowria-aura-.git
cd glowria-aura-
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

> **Note:** Partner studio addresses, GPS coordinates, and retail INR prices reflect researched real-world Indian market data. Bookings, cancellations, checkout orders, and reviews run locally in your browser (`localStorage`) in demo mode with no live payment charged.

---

## 🎤 Behind the Build — The Author

<div align="center">

### **Naina Gupta (`@Naina137`)**
**Full-Stack Developer &nbsp;·&nbsp; CTF Solver &nbsp;·&nbsp; Writer &nbsp;·&nbsp; Rapper**

</div>

I don't live inside a single box — and neither does the work I ship.

- **💻 Full-Stack Developer** — I build things from raw wireframe to deployed URL, sweating the quiet details: typography, state flow, clean data models, and how an interface actually *feels* at 2 AM on a phone.
- **🏴 CTF Solver** — Breaking puzzles teaches you how systems really behave. That adversarial curiosity helps me catch missing edge cases, question fragile assumptions, and build cleaner, more resilient apps.
- **✍️ Writer** — Code isn't just syntax; it's communication. Storytelling shapes how I write microcopy, structure user journeys, and give a digital product a genuine human voice.
- **🎧 Rapper** — Rhythm, cadence, wordplay, and presence. Good UI moves like a good verse: tight pacing, zero filler, and a hook that lands on the first scroll.

> *"Stacking full-stack layers like I'm stacking every bar,*  
> *Capturing the flags while I'm aiming for the stars,*  
> *Writing lines in ink and lines in clean JSX,*  
> *Turning quiet midnight drafts into live URLs — what's next?"*

<div align="center">

[![GitHub Profile](https://img.shields.io/badge/GitHub-@Naina137-1B1512?style=flat-square&logo=github&logoColor=white)](https://github.com/Naina137)
[![Live App](https://img.shields.io/badge/Live-glowria--aura.onrender.com-6E2A3C?style=flat-square&logo=render&logoColor=white)](https://glowria-aura.onrender.com)

<br />

*If this project sparked an idea, leave a ⭐ on the repo — it genuinely means a lot.*

**Built with rhythm, logic, and late-night coffee by Naina Gupta.**

</div>
