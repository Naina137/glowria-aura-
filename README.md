# GLOWRIA AURA

Luxury beauty products storefront and Pan-India booking platform for **Hair Artists, Bridal Makeup Artists, Facial Parlours, Nail Spas & Ayurvedic Body Massage**.

## Highlights

- **32 Real Verified Studios across 13 Indian Cities / 11 States**: Bengaluru (10 hubs across Indiranagar, Koramangala, Whitefield, Jayanagar, HSR Layout & Lavelle Road), Mumbai, New Delhi, Hyderabad, Chennai, Pune, Jaipur, Kolkata, Ahmedabad, Kochi, Goa, Chandigarh, and Lucknow.
- **27 Authentic Beauty Products**: Skincare, Makeup, Haircare, Body Care, and Fragrance & Lips with realistic INR retail pricing, MRP discounts, Quick View, Wishlist, Search, Sorting, and Shopping Bag (`GLOW10` promo for 10% off).
- **12 Signature Spa & Parlour Rituals**: HydraFacial MD, 24K Gold & Saffron Facial, Ayurvedic Abhyanga, Shirodhara, Deep Tissue Massage, Volcanic Hot Stone Melt, Balinese Couple Suite, Japanese Halo Head Spa, K-Beauty LED Facial, Saffron Body Polishing, and Luxury Gel Nail Spa.
- **Interactive Place & Map Directions**: Embedded OpenStreetMap preview with real GPS coordinates, landmark/transit tips, one-click address copy, and Google Maps link.
- **Full Booking, Reschedule & Cancellation Flow**: Multi-step booking drawer, transparent cancellation policy with reason selector, live date/time rescheduling, and persisted booking/order history.
- **Live Feedback & Rating System**: Interactive 1–5 star review submission with tags and dynamic rating histogram.
- **18 Custom Editorial Images**: High-resolution locally bundled photography under `public/images/` (zero broken external image URLs).

## Tech Stack

- **React 18** + **Vite 6**
- **Lucide React** icons
- Custom luxury editorial CSS design system (`Cormorant Garamond` + `Plus Jakarta Sans`)
- Client-side persistence via `localStorage`

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Note

Studio listings, addresses, GPS coordinates, and beauty retail pricing reflect researched real-world Indian market data. Bookings, cancellations, orders, and reviews run locally in the browser (`localStorage`) in demo mode with no live payment charged.
