import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Heart,
  MapPin,
  MessageSquarePlus,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  ARTISTS_AND_STUDIOS,
  BEAUTY_PRODUCTS,
  BENGALURU_AREAS,
  BRAND_MARQUEE,
  CATEGORY_CARDS,
  CITIES,
  FACIAL_MASSAGE_RITUALS,
  INITIAL_REVIEWS,
  PRODUCT_CATEGORIES,
  SPECIALTIES,
  formatINR,
} from './data/glowriaData';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BookingModal from './components/BookingModal';
import ProductQuickView from './components/ProductQuickView';
import CartDrawer from './components/CartDrawer';
import BookingsDrawer from './components/BookingsDrawer';
import LocationModal from './components/LocationModal';
import CancelRescheduleModal from './components/CancelRescheduleModal';
import FeedbackModal from './components/FeedbackModal';

function loadLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [selectedCity, setSelectedCity] = useState('bengaluru');
  const [bengaluruArea, setBengaluruArea] = useState('All Areas');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [artistSearch, setArtistSearch] = useState('');
  const [ritualFilter, setRitualFilter] = useState('all');
  const [productCat, setProductCat] = useState('all');
  const [productSearch, setProductSearch] = useState('');
  const [productSort, setProductSort] = useState('featured');

  const [cart, setCart] = useState(() => loadLS('ga_cart', []));
  const [wishlist, setWishlist] = useState(() => loadLS('ga_wishlist', []));
  const [bookings, setBookings] = useState(() => loadLS('ga_bookings', []));
  const [orders, setOrders] = useState(() => loadLS('ga_orders', []));
  const [reviews, setReviews] = useState(() => loadLS('ga_reviews', INITIAL_REVIEWS));

  const [bookingTarget, setBookingTarget] = useState(null);
  const [locationStudio, setLocationStudio] = useState(null);
  const [manageTarget, setManageTarget] = useState(null);
  const [feedbackOpen, setFeedbackOpen] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [conciergeTab, setConciergeTab] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [toasts, setToasts] = useState([]);

  useEffect(() => localStorage.setItem('ga_cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('ga_wishlist', JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem('ga_bookings', JSON.stringify(bookings)), [bookings]);
  useEffect(() => localStorage.setItem('ga_orders', JSON.stringify(orders)), [orders]);
  useEffect(() => localStorage.setItem('ga_reviews', JSON.stringify(reviews)), [reviews]);

  const showToast = (text) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const selectedCityObj = CITIES.find((c) => c.id === selectedCity) || CITIES[0];

  const handleCitySelect = (cityId) => {
    setSelectedCity(cityId);
    if (cityId !== 'bengaluru') setBengaluruArea('All Areas');
  };

  const filteredStudios = useMemo(() => {
    const q = artistSearch.trim().toLowerCase();
    return ARTISTS_AND_STUDIOS.filter((s) => {
      const cityOk = selectedCity === 'all' || s.cityId === selectedCity;
      const areaOk =
        selectedCity !== 'bengaluru' ||
        bengaluruArea === 'All Areas' ||
        s.neighborhood.toLowerCase().includes(bengaluruArea.toLowerCase());
      const specOk = selectedSpecialty === 'all' || s.specialties.includes(selectedSpecialty);
      const qOk =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.neighborhood.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        s.state.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q);
      return cityOk && areaOk && specOk && qOk;
    });
  }, [selectedCity, bengaluruArea, selectedSpecialty, artistSearch]);

  const filteredRituals = useMemo(
    () =>
      FACIAL_MASSAGE_RITUALS.filter((r) => ritualFilter === 'all' || r.kind === ritualFilter),
    [ritualFilter]
  );

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    const list = BEAUTY_PRODUCTS.filter((p) => {
      const catOk = productCat === 'all' || p.category === productCat;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
    if (productSort === 'price-low') return [...list].sort((a, b) => a.price - b.price);
    if (productSort === 'price-high') return [...list].sort((a, b) => b.price - a.price);
    if (productSort === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [productCat, productSearch, productSort]);

  const wishlistProducts = useMemo(
    () => BEAUTY_PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  const avgReviewRating = useMemo(() => {
    if (!reviews.length) return '4.8';
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const ratingCounts = useMemo(
    () =>
      [5, 4, 3, 2, 1].map((star) => ({
        star,
        count: reviews.filter((r) => r.rating === star).length,
      })),
    [reviews]
  );

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const activeBookingCount = bookings.filter((b) => b.status !== 'Cancelled').length;

  const handleAddToCart = (product, qty = 1) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...product, qty }];
    });
    showToast(`Added ${product.name} to your bag`);
  };

  const handleUpdateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveCartItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    showToast('Removed item from bag');
  };

  const handleToggleWishlist = (productId) => {
    setWishlist((prev) => {
      const has = prev.includes(productId);
      showToast(has ? 'Removed from wishlist' : 'Saved to your wishlist');
      return has ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const handleConfirmBooking = (record) => {
    setBookings((prev) => [record, ...prev]);
    showToast(`Confirmed booking ${record.id} at ${record.studioName}`);
  };

  const handleConfirmCancel = (id, reason, note) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              status: 'Cancelled',
              cancelReason: reason,
              cancelNote: note,
              cancelledAt: new Date().toISOString(),
            }
          : b
      )
    );
    showToast(`Booking ${id} cancelled — zero fee`);
  };

  const handleConfirmReschedule = (id, newDate, newSlot) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, date: newDate, time: newSlot, status: 'Rescheduled' } : b
      )
    );
    showToast(`Rescheduled ${id} to ${newDate} · ${newSlot}`);
  };

  const handlePlaceOrder = (order) => {
    setOrders((prev) => [{ ...order, status: 'Processing' }, ...prev]);
    setCart([]);
    showToast(`Order ${order.id} placed successfully!`);
  };

  const handleCancelOrder = (orderId) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'Cancelled' } : o))
    );
    showToast(`Order ${orderId} cancelled — refund initiated`);
  };

  const handlePublishReview = (review) => {
    setReviews((prev) => [review, ...prev]);
    showToast('Thank you! Your review is now live.');
  };

  const scrollToArtists = () => {
    document.getElementById('artists')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookRitual = (ritual) => {
    const cityPool = ARTISTS_AND_STUDIOS.filter(
      (s) =>
        (selectedCity === 'all' || s.cityId === selectedCity) &&
        s.specialties.includes(ritual.kind)
    );
    const fallbackStudio =
      cityPool[0] ||
      ARTISTS_AND_STUDIOS.find((s) => s.specialties.includes(ritual.kind)) ||
      ARTISTS_AND_STUDIOS[0];

    const customServices = [
      {
        name: ritual.name,
        duration: ritual.duration,
        price: ritual.price,
        type: ritual.kind,
      },
      ...fallbackStudio.services.filter((s) => s.name !== ritual.name),
    ];

    setBookingTarget({
      studio: { ...fallbackStudio, services: customServices },
      preselectedService: customServices[0],
    });
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.includes('@')) return;
    showToast('Welcome to the GLOWRIA AURA Inner Circle!');
    setNewsletterEmail('');
  };

  return (
    <div>
      <Navbar
        selectedCityLabel={selectedCityObj.city}
        onOpenCityJump={scrollToArtists}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        bookingCount={activeBookingCount + orders.filter((o) => o.status !== 'Cancelled').length}
        onOpenCart={() => setCartOpen(true)}
        onOpenConcierge={(tab) => setConciergeTab(tab)}
      />

      <main>
        <HeroSection
          selectedCity={selectedCity}
          selectedSpecialty={selectedSpecialty}
          onCityChange={handleCitySelect}
          onSpecialtyChange={setSelectedSpecialty}
          onQuickFind={scrollToArtists}
        />

        {/* Brand Marquee */}
        <div className="marquee-wrap" aria-label="Featured beauty brands">
          <div className="marquee-track">
            {[...BRAND_MARQUEE, ...BRAND_MARQUEE].map((brand, i) => (
              <span className="marquee-item" key={`${brand}-${i}`}>
                <span>{brand}</span>
                <span className="marquee-dot" />
              </span>
            ))}
          </div>
        </div>

        {/* Four Editorial Categories */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="eyebrow">
                  <Sparkles size={13} /> Curated Experiences
                </div>
                <h2 className="section-title">
                  Four Pillars of <em>GLOWRIA AURA</em>
                </h2>
              </div>
              <p className="section-desc">
                Explore 32 real salons &amp; spas across 11 Indian states, interactive maps,
                free rescheduling &amp; cancellation, and 27 authentic beauty icons.
              </p>
            </div>

            <div className="category-grid">
              {CATEGORY_CARDS.map((card) => (
                <button
                  key={card.id}
                  className="category-card"
                  onClick={() => {
                    if (card.specialty === 'facial' || card.specialty === 'massage') {
                      setRitualFilter(card.specialty);
                      document.getElementById('rituals')?.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      setSelectedSpecialty(card.specialty);
                      scrollToArtists();
                    }
                  }}
                >
                  <img src={card.image} alt={card.title} />
                  <div className="category-scrim">
                    <span className="category-meta">{card.meta}</span>
                    <h3 className="category-title">{card.title}</h3>
                    <p className="category-sub">{card.subtitle}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Verified Artists & Salons Directory */}
        <section id="artists" className="section section-cream">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="eyebrow">
                  <MapPin size={13} /> Pan-India Verified Directory
                </div>
                <h2 className="section-title">
                  Hair Artists, Makeup Studios &amp; <em>Spas</em>
                </h2>
                <p className="section-desc">
                  Real partner listings, real neighbourhood addresses, GPS map directions, and
                  flexible cancellation across Bengaluru and 12 more Indian cities.
                </p>
              </div>
              <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--rosewood)' }}>
                Showing {filteredStudios.length} verified studio(s)
              </span>
            </div>

            <div className="filter-toolbar">
              <div className="pill-row" role="group" aria-label="Filter by city and state">
                {CITIES.map((c) => (
                  <button
                    key={c.id}
                    className={`filter-pill ${selectedCity === c.id ? 'active' : ''}`}
                    onClick={() => handleCitySelect(c.id)}
                  >
                    <span>{c.city}</span>
                    <span className="pill-sub">{c.state}</span>
                  </button>
                ))}
              </div>

              {selectedCity === 'bengaluru' && (
                <div className="sub-area-bar" role="group" aria-label="Bengaluru neighborhoods">
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--rosewood)', marginRight: 4 }}>
                    Bengaluru Areas:
                  </span>
                  {BENGALURU_AREAS.map((area) => (
                    <button
                      key={area}
                      className={`filter-pill ${bengaluruArea === area ? 'active' : ''}`}
                      style={{
                        padding: '0.35rem 0.78rem',
                        fontSize: '0.74rem',
                        ...(bengaluruArea === area
                          ? { background: 'var(--rosewood)', borderColor: 'var(--rosewood)' }
                          : {}),
                      }}
                      onClick={() => setBengaluruArea(area)}
                    >
                      {area}
                    </button>
                  ))}
                </div>
              )}

              <div className="controls-split">
                <div className="pill-row" role="group" aria-label="Filter by service specialty">
                  {SPECIALTIES.map((sp) => (
                    <button
                      key={sp.id}
                      className={`filter-pill ${selectedSpecialty === sp.id ? 'active' : ''}`}
                      onClick={() => setSelectedSpecialty(sp.id)}
                    >
                      {sp.label}
                    </button>
                  ))}
                </div>

                <div className="search-input-wrap">
                  <Search size={16} />
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Search Indiranagar, Kochi, Goa, bridal..."
                    value={artistSearch}
                    onChange={(e) => setArtistSearch(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {filteredStudios.length === 0 ? (
              <div className="empty-state" style={{ background: 'var(--white)', borderRadius: 'var(--radius-md)' }}>
                <p style={{ fontWeight: 600, color: 'var(--espresso)' }}>
                  No studios match this exact filter combination.
                </p>
                <button
                  className="btn btn-outline btn-sm"
                  style={{ marginTop: 12 }}
                  onClick={() => {
                    setSelectedCity('all');
                    setBengaluruArea('All Areas');
                    setSelectedSpecialty('all');
                    setArtistSearch('');
                  }}
                >
                  Show All {ARTISTS_AND_STUDIOS.length} Pan-India Studios
                </button>
              </div>
            ) : (
              <div className="studios-grid">
                {filteredStudios.map((studio) => (
                  <article key={studio.id} className="studio-card">
                    <div className="studio-media">
                      <img src={studio.image} alt={studio.name} />
                      <span className="floating-badge">{studio.badge}</span>
                      <span className="rating-chip">
                        <Star size={12} fill="var(--gold)" color="var(--gold)" />
                        {studio.rating} ({studio.reviews.toLocaleString('en-IN')})
                      </span>
                    </div>

                    <div className="studio-body">
                      <div className="studio-loc">
                        <MapPin size={12} /> {studio.neighborhood}, {studio.city} · {studio.state}
                      </div>
                      <h3 className="studio-name">{studio.name}</h3>
                      <p className="studio-address">{studio.address}</p>

                      <button
                        type="button"
                        className="map-link-btn"
                        onClick={() => setLocationStudio(studio)}
                      >
                        <MapPin size={12} /> View Map &amp; Directions
                      </button>

                      <div className="tag-row">
                        {studio.specialties.map((sp) => (
                          <span key={sp} className="tag-chip">
                            {SPECIALTIES.find((x) => x.id === sp)?.label || sp}
                          </span>
                        ))}
                      </div>

                      <div className="studio-service-preview">
                        {studio.services.slice(0, 2).map((svc) => (
                          <div key={svc.name} className="svc-line">
                            <span>{svc.name}</span>
                            <span>{formatINR(svc.price)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="studio-footer">
                        <div className="price-block">
                          <small>Starts From</small>
                          <strong>{formatINR(studio.startingPrice)}</strong>
                        </div>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => setBookingTarget({ studio, preselectedService: null })}
                        >
                          Book Now <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Facial Parlour, Body Massage & Nail Spa Sanctuary */}
        <section id="rituals" className="section section-sage">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="eyebrow" style={{ color: 'var(--sage)' }}>
                  <Sparkles size={13} /> Facial Parlour, Body Massage &amp; Nail Spa
                </div>
                <h2 className="section-title">
                  Restore Skin &amp; <em>Still the Mind</em>
                </h2>
                <p className="section-desc">
                  Book HydraFacials, Shirodhara warm oil therapy, Japanese Halo Head Spas,
                  volcanic hot stone massages, body polishing &amp; luxury gel pedicures in{' '}
                  {selectedCity === 'all' ? 'your chosen city' : selectedCityObj.city}.
                </p>
              </div>

              <div className="pill-row">
                {[
                  { id: 'all', label: `All Rituals (${FACIAL_MASSAGE_RITUALS.length})` },
                  { id: 'facial', label: 'Facial Parlour & Head Spa' },
                  { id: 'massage', label: 'Body Massage & Polish' },
                  { id: 'nails', label: 'Nail Spa' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    className={`filter-pill ${ritualFilter === tab.id ? 'active' : ''}`}
                    style={
                      ritualFilter === tab.id
                        ? { background: 'var(--sage)', borderColor: 'var(--sage)' }
                        : undefined
                    }
                    onClick={() => setRitualFilter(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rituals-grid">
              {filteredRituals.map((ritual) => (
                <article key={ritual.id} className="ritual-card">
                  <div className="ritual-media">
                    <img src={ritual.image} alt={ritual.name} />
                    <span className="ritual-tag">{ritual.tag}</span>
                  </div>

                  <div className="ritual-body">
                    <div className="ritual-meta">
                      <Clock size={13} />
                      <span>
                        {ritual.duration} ·{' '}
                        {ritual.kind === 'facial'
                          ? 'Facial Parlour'
                          : ritual.kind === 'nails'
                            ? 'Nail Spa'
                            : 'Body Massage'}
                      </span>
                    </div>
                    <h3 className="ritual-name">{ritual.name}</h3>
                    <p className="ritual-desc">{ritual.description}</p>

                    <div className="ritual-list">
                      {ritual.highlights.map((h) => (
                        <span key={h} className="ritual-pill">
                          {h}
                        </span>
                      ))}
                    </div>

                    <div className="studio-footer">
                      <div className="price-block">
                        <small>Indicative Rate</small>
                        <strong>{formatINR(ritual.price)}</strong>
                      </div>
                      <button
                        className="btn btn-sage btn-sm"
                        onClick={() => handleBookRitual(ritual)}
                      >
                        Book Ritual
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Beauty Products Atelier */}
        <section id="store" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="eyebrow">
                  <ShoppingBag size={13} /> Authentic Indian &amp; Global Retail
                </div>
                <h2 className="section-title">
                  The Beauty <em>Apothecary</em>
                </h2>
                <p className="section-desc">
                  {BEAUTY_PRODUCTS.length} bestselling skincare, makeup, haircare, body care,
                  fragrance &amp; lip icons stocked on Nykaa &amp; Sephora India.
                </p>
              </div>
              <span style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                Use promo <strong style={{ color: 'var(--rosewood)' }}>GLOW10</strong> for 10% off
              </span>
            </div>

            <div className="filter-toolbar">
              <div className="controls-split">
                <div className="pill-row">
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      className={`filter-pill ${productCat === cat.id ? 'active' : ''}`}
                      onClick={() => setProductCat(cat.id)}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  <div className="search-input-wrap" style={{ minWidth: 220 }}>
                    <Search size={16} />
                    <input
                      type="text"
                      className="search-input"
                      placeholder="Search Olaplex, MAC, Kayali..."
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                    />
                  </div>
                  <select
                    className="sort-select"
                    value={productSort}
                    onChange={(e) => setProductSort(e.target.value)}
                    aria-label="Sort beauty products"
                  >
                    <option value="featured">Featured</option>
                    <option value="rating">Top Rated</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="products-grid">
              {filteredProducts.map((product) => {
                const isSaved = wishlist.includes(product.id);
                const off =
                  product.mrp > product.price
                    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
                    : 0;
                return (
                  <article key={product.id} className="product-card">
                    <div
                      className="product-media"
                      onClick={() => setQuickViewProduct(product)}
                    >
                      <img src={product.image} alt={product.name} />
                      <span className="product-badge">{product.badge}</span>
                      <button
                        className={`wishlist-btn ${isSaved ? 'saved' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleWishlist(product.id);
                        }}
                        aria-label="Save to wishlist"
                      >
                        <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    <div className="product-body">
                      <span className="product-brand">{product.brand}</span>
                      <h3
                        className="product-title"
                        onClick={() => setQuickViewProduct(product)}
                      >
                        {product.name}
                      </h3>

                      <div className="product-meta-row">
                        <span className="product-rating">
                          <Star size={12} fill="var(--gold)" color="var(--gold)" />
                          {product.rating}
                        </span>
                        <span>{product.size}</span>
                      </div>

                      <div className="product-price-row">
                        <span className="product-price">{formatINR(product.price)}</span>
                        {off > 0 && (
                          <>
                            <span className="product-mrp">{formatINR(product.mrp)}</span>
                            <span className="product-off">{off}% off</span>
                          </>
                        )}
                      </div>

                      <button
                        className="btn btn-primary btn-sm btn-full"
                        onClick={() => handleAddToCart(product, 1)}
                      >
                        Add to Bag
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Trust Metrics */}
        <section className="metrics-band">
          <div className="container metrics-grid">
            <div>
              <div className="metric-value">{ARTISTS_AND_STUDIOS.length}</div>
              <div className="metric-label">Real Verified Salons &amp; Spas</div>
            </div>
            <div>
              <div className="metric-value">11 States</div>
              <div className="metric-label">13 Cities · Bengaluru Flagship</div>
            </div>
            <div>
              <div className="metric-value">{BEAUTY_PRODUCTS.length}+</div>
              <div className="metric-label">Authentic Retail Products</div>
            </div>
            <div>
              <div className="metric-value">{avgReviewRating}★</div>
              <div className="metric-label">Live Client Feedback Rating</div>
            </div>
          </div>
        </section>

        {/* Interactive Client Stories & Feedback */}
        <section id="reviews" className="section section-cream">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="eyebrow">
                  <Star size={13} /> Loved Across India
                </div>
                <h2 className="section-title">
                  Client <em>Stories &amp; Feedback</em>
                </h2>
              </div>

              <button
                className="btn btn-rose"
                onClick={() => setFeedbackOpen({})}
              >
                <MessageSquarePlus size={16} /> Write a Review
              </button>
            </div>

            <div className="rating-summary-card">
              <div style={{ textAlign: 'center' }}>
                <div className="rating-big">{avgReviewRating}</div>
                <div className="review-stars" style={{ justifyContent: 'center', margin: '0.4rem 0' }}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={16}
                      fill={s <= Math.round(Number(avgReviewRating)) ? 'currentColor' : 'none'}
                    />
                  ))}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                  Based on {reviews.length} published review(s)
                </div>
              </div>

              <div className="rating-bars">
                {ratingCounts.map((row) => {
                  const pct = reviews.length ? (row.count / reviews.length) * 100 : 0;
                  return (
                    <div key={row.star} className="rating-bar-row">
                      <span>{row.star} ★</span>
                      <div className="rating-bar-track">
                        <div className="rating-bar-fill" style={{ width: `${pct}%` }} />
                      </div>
                      <span style={{ textAlign: 'right', fontWeight: 600 }}>{row.count}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="reviews-grid">
              {reviews.map((r) => (
                <article key={r.id} className="review-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
                    <div className="review-stars" style={{ marginBottom: 0 }}>
                      {Array.from({ length: r.rating }).map((_, idx) => (
                        <Star key={idx} size={15} fill="currentColor" />
                      ))}
                    </div>
                    {r.verified && <span className="ritual-pill">Verified</span>}
                  </div>
                  <p className="review-quote">“{r.text}”</p>
                  {r.tags?.length > 0 && (
                    <div className="review-tags">
                      {r.tags.map((t) => (
                        <span key={t} className="tag-chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="review-author">{r.name}</div>
                  <div className="review-meta">
                    {r.city} · {r.service} {r.date ? `· ${r.date}` : ''}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Luxury Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-wordmark">GLOWRIA AURA</div>
              <p className="footer-tagline">
                India’s elevated beauty house uniting authentic luxury products with effortless
                hair artist, bridal makeup, facial parlour, nail spa &amp; Ayurvedic massage
                bookings — backed by transparent cancellation and real reviews.
              </p>
            </div>

            <div>
              <h4>Studio Hubs</h4>
              <ul>
                {CITIES.filter((c) => c.id !== 'all')
                  .slice(0, 8)
                  .map((c) => (
                    <li key={c.id}>
                      <a
                        href="#artists"
                        onClick={() => handleCitySelect(c.id)}
                      >
                        {c.city}, {c.state}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>

            <div>
              <h4>Explore</h4>
              <ul>
                <li><a href="#artists">Hair &amp; Makeup Artists</a></li>
                <li><a href="#rituals">Facial Parlour &amp; Head Spa</a></li>
                <li><a href="#rituals">Ayurvedic Body Massage</a></li>
                <li><a href="#store">Beauty Apothecary</a></li>
                <li>
                  <button
                    style={{ color: 'inherit', textAlign: 'left' }}
                    onClick={() => setFeedbackOpen({})}
                  >
                    Share Feedback / Review
                  </button>
                </li>
                <li>
                  <button
                    style={{ color: 'inherit', textAlign: 'left' }}
                    onClick={() => setConciergeTab('bookings')}
                  >
                    Manage or Cancel Bookings
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4>The Aura Letter</h4>
              <p style={{ fontSize: '0.84rem', color: 'rgba(243,236,226,0.74)' }}>
                Receive early access to Bengaluru &amp; Pan-India bridal slots and limited beauty
                drops.
              </p>
              <form className="newsletter-form" onSubmit={handleNewsletter}>
                <input
                  type="email"
                  required
                  className="newsletter-input"
                  placeholder="Enter your email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                />
                <button type="submit" className="btn btn-rose btn-sm">
                  Join
                </button>
              </form>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 GLOWRIA AURA. All rights reserved.</span>
            <span>
              Listings reflect real Indian salons, spas, GPS coordinates &amp; popular beauty
              retail products with indicative INR pricing. Bookings, cancellations, orders &amp;
              reviews run locally in your browser.
            </span>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      {bookingTarget && (
        <BookingModal
          target={bookingTarget}
          onClose={() => setBookingTarget(null)}
          onConfirmBooking={handleConfirmBooking}
        />
      )}

      {locationStudio && (
        <LocationModal
          studio={locationStudio}
          onBook={(studio) => setBookingTarget({ studio, preselectedService: null })}
          onClose={() => setLocationStudio(null)}
        />
      )}

      {manageTarget && (
        <CancelRescheduleModal
          booking={manageTarget.booking}
          initialMode={manageTarget.mode}
          onConfirmCancel={handleConfirmCancel}
          onConfirmReschedule={handleConfirmReschedule}
          onClose={() => setManageTarget(null)}
        />
      )}

      {feedbackOpen && (
        <FeedbackModal
          prefill={feedbackOpen}
          onSubmitReview={handlePublishReview}
          onClose={() => setFeedbackOpen(null)}
        />
      )}

      {quickViewProduct && (
        <ProductQuickView
          product={quickViewProduct}
          isSaved={wishlist.includes(quickViewProduct.id)}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onClose={() => setQuickViewProduct(null)}
        />
      )}

      {cartOpen && (
        <CartDrawer
          items={cart}
          onUpdateQty={handleUpdateCartQty}
          onRemove={handleRemoveCartItem}
          onPlaceOrder={handlePlaceOrder}
          onClose={() => setCartOpen(false)}
        />
      )}

      {conciergeTab && (
        <BookingsDrawer
          activeTab={conciergeTab}
          onTabChange={setConciergeTab}
          bookings={bookings}
          orders={orders}
          wishlistProducts={wishlistProducts}
          onManageBooking={(booking, mode) => setManageTarget({ booking, mode })}
          onRateBooking={(booking) =>
            setFeedbackOpen({
              name: booking.guestName,
              city: booking.city.split(',').pop()?.trim() || 'Bengaluru',
              service: `${booking.serviceName} at ${booking.studioName}`,
              verified: true,
            })
          }
          onCancelOrder={handleCancelOrder}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onClose={() => setConciergeTab(null)}
        />
      )}

      {/* Toast Stack */}
      <div className="toast-container" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="toast">
            <Check size={14} color="#8ed1a8" />
            <span>{t.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
