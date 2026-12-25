import { useState } from 'react';
import { CheckCircle2, Star, X } from 'lucide-react';
import { ARTISTS_AND_STUDIOS, CITIES, FEEDBACK_TAGS } from '../data/glowriaData';

export default function FeedbackModal({ prefill, onSubmitReview, onClose }) {
  const [name, setName] = useState(prefill?.name || '');
  const [city, setCity] = useState(prefill?.city || 'Bengaluru');
  const [service, setService] = useState(
    prefill?.service || `${ARTISTS_AND_STUDIOS[0].name} — Hair & Makeup`
  );
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState(['Worth the Price']);
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;
    onSubmitReview({
      id: `rev-${Date.now()}`,
      name: name.trim(),
      city: city.trim(),
      service: service.trim(),
      rating,
      tags: selectedTags,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      verified: Boolean(prefill?.verified),
      text: text.trim(),
    });
    setSubmitted(true);
  };

  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header">
          <div>
            <div className="studio-loc">Verified Client Voice</div>
            <h2 className="panel-title">Share Your Feedback</h2>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close feedback modal">
            <X size={22} />
          </button>
        </div>

        <div className="panel-body">
          {submitted ? (
            <div className="confirm-box">
              <div className="confirm-icon">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="panel-title">Thank You for Your Review!</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--muted)', maxWidth: 400, margin: '0.6rem auto 1.25rem' }}>
                Your {rating}-star feedback is now live in <strong>Client Stories</strong> and
                helps others across India book with confidence.
              </p>
              <button className="btn btn-primary" onClick={onClose}>
                View in Client Stories
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="form-grid">
              <div style={{ textAlign: 'center', marginBottom: '0.35rem' }}>
                <div style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--muted)', marginBottom: 8 }}>
                  Tap to Rate Experience
                </div>
                <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      style={{ transition: 'transform 0.15s ease', transform: (hoverRating || rating) >= star ? 'scale(1.12)' : 'scale(1)' }}
                    >
                      <Star
                        size={30}
                        color="var(--gold)"
                        fill={(hoverRating || rating) >= star ? 'var(--gold)' : 'none'}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div className="form-field">
                  <label htmlFor="fbName">Your Name *</label>
                  <input
                    id="fbName"
                    required
                    placeholder="e.g., Sneha Nair"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="fbCity">City *</label>
                  <select
                    id="fbCity"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  >
                    {CITIES.filter((c) => c.id !== 'all').map((c) => (
                      <option key={c.id} value={c.city}>
                        {c.city}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="fbService">Studio, Service, or Product</label>
                <input
                  id="fbService"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  placeholder="e.g., Vurve Indiranagar / HydraFacial / Laneige Lip Mask"
                />
              </div>

              <div>
                <div style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)', marginBottom: 6 }}>
                  What stood out?
                </div>
                <div className="pill-row">
                  {FEEDBACK_TAGS.map((tag) => (
                    <button
                      type="button"
                      key={tag}
                      className={`filter-pill ${selectedTags.includes(tag) ? 'active' : ''}`}
                      onClick={() => toggleTag(tag)}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="fbText">Your Honest Feedback *</label>
                <textarea
                  id="fbText"
                  rows={3}
                  required
                  placeholder="Tell others about hygiene, artist skill, ambience, pricing, or product results..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-rose btn-full">
                Publish Review
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
