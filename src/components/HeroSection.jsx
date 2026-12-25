import { ArrowRight, MapPin, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { CITIES, SPECIALTIES } from '../data/glowriaData';

export default function HeroSection({
  selectedCity,
  selectedSpecialty,
  onCityChange,
  onSpecialtyChange,
  onQuickFind,
}) {
  return (
    <section id="top" className="hero">
      <img
        src="/images/hero-beauty.jpg"
        alt="GLOWRIA AURA luxury beauty editorial campaign"
        className="hero-bg"
      />
      <div className="hero-overlay" />

      <div className="container">
        <div className="hero-content">
          <div className="eyebrow">
            <Sparkles size={14} />
            <span>India’s Premier Beauty &amp; Wellness House</span>
          </div>

          <h1 className="hero-title">
            Radiance Curated. <em>Artistry</em> Booked Across India.
          </h1>

          <p className="hero-subtitle">
            Shop iconic skincare, makeup, haircare, fragrance &amp; Ayurvedic body rituals — and
            book verified hair artists, bridal makeup studios, facial parlours, nail spas &amp;
            massages across Bengaluru, Mumbai, Delhi, Hyderabad, Chennai, Pune, Jaipur, Kolkata,
            Ahmedabad, Kochi, Goa, Chandigarh &amp; Lucknow.
          </p>

          <div className="hero-cta-row">
            <a href="#artists" className="btn btn-primary">
              Book an Artist <ArrowRight size={16} />
            </a>
            <a href="#store" className="btn btn-outline">
              Shop Beauty Store
            </a>
          </div>

          <form
            className="quick-book-card"
            onSubmit={(e) => {
              e.preventDefault();
              onQuickFind();
            }}
          >
            <div className="qb-field">
              <span className="qb-label">
                <MapPin size={12} /> City / State
              </span>
              <select
                className="qb-select"
                value={selectedCity}
                onChange={(e) => onCityChange(e.target.value)}
                aria-label="Choose city or state"
              >
                {CITIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.city} — {c.state}
                  </option>
                ))}
              </select>
            </div>

            <div className="qb-field">
              <span className="qb-label">
                <Sparkles size={12} /> Experience
              </span>
              <select
                className="qb-select"
                value={selectedSpecialty}
                onChange={(e) => onSpecialtyChange(e.target.value)}
                aria-label="Choose beauty service"
              >
                {SPECIALTIES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn btn-rose">
              Find &amp; Book
            </button>
          </form>

          <div className="hero-trust-row">
            <span className="hero-trust-item">
              <ShieldCheck size={15} /> 32 Verified Real Studios
            </span>
            <span className="hero-trust-item">
              <Star size={15} /> Free Cancellation &amp; Reschedule
            </span>
            <span className="hero-trust-item">
              <MapPin size={15} /> Live Maps · 11 States
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
