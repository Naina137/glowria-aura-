import { useEffect, useState } from 'react';
import {
  CalendarCheck,
  Heart,
  MapPin,
  Menu,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';

export default function Navbar({
  selectedCityLabel,
  onOpenCityJump,
  cartCount,
  wishlistCount,
  bookingCount,
  onOpenCart,
  onOpenConcierge,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="announcement-bar">
        <Sparkles size={13} />
        <span>
          Complimentary express delivery above <strong>₹1,999</strong> · Use{' '}
          <strong>GLOW10</strong> for 10% off beauty orders · Live studio bookings in{' '}
          <strong>Bengaluru &amp; 11 States</strong>
        </span>
      </div>

      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#top" className="brand-mark" aria-label="GLOWRIA AURA Home">
            <span className="brand-wordmark">GLOWRIA AURA</span>
            <span className="brand-sub">Beauty · Artistry · Spa</span>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            <a href="#artists">Artists &amp; Salons</a>
            <a href="#rituals">Facial &amp; Massage</a>
            <a href="#store">Beauty Store</a>
            <a href="#reviews">Client Stories</a>
          </nav>

          <div className="nav-actions">
            <button
              className="city-pill-btn"
              onClick={onOpenCityJump}
              title="Filter artists by city or state"
            >
              <MapPin size={14} />
              <span>{selectedCityLabel}</span>
            </button>

            <button
              className="icon-btn"
              onClick={() => onOpenConcierge('wishlist')}
              aria-label="Wishlist"
              title="Saved Wishlist"
            >
              <Heart size={20} />
              {wishlistCount > 0 && <span className="badge-count">{wishlistCount}</span>}
            </button>

            <button
              className="icon-btn"
              onClick={() => onOpenConcierge('bookings')}
              aria-label="My Bookings and Orders"
              title="My Bookings & Orders"
            >
              <CalendarCheck size={20} />
              {bookingCount > 0 && <span className="badge-count">{bookingCount}</span>}
            </button>

            <button
              className="icon-btn"
              onClick={onOpenCart}
              aria-label="Shopping Bag"
              title="Shopping Bag"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
            </button>

            <button
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <div className={`mobile-nav-panel ${mobileOpen ? 'open' : ''}`}>
          <a href="#artists" onClick={() => setMobileOpen(false)}>
            Hair &amp; Makeup Artists
          </a>
          <a href="#rituals" onClick={() => setMobileOpen(false)}>
            Facial Parlour &amp; Body Massage
          </a>
          <a href="#store" onClick={() => setMobileOpen(false)}>
            Luxury Beauty Store
          </a>
          <a href="#reviews" onClick={() => setMobileOpen(false)}>
            Client Stories
          </a>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => {
              setMobileOpen(false);
              onOpenConcierge('bookings');
            }}
          >
            My Bookings ({bookingCount})
          </button>
        </div>
      </header>
    </>
  );
}
