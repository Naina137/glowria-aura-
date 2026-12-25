import { Check, Clock, Copy, ExternalLink, MapPin, Navigation, X } from 'lucide-react';
import { useState } from 'react';

export default function LocationModal({ studio, onBook, onClose }) {
  const [copied, setCopied] = useState(false);

  const delta = 0.012;
  const bbox = `${studio.lng - delta},${studio.lat - delta},${studio.lng + delta},${studio.lat + delta}`;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(
    bbox
  )}&layer=mapnik&marker=${studio.lat},${studio.lng}`;
  const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${studio.name}, ${studio.address}`
  )}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(studio.address).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header">
          <div>
            <div className="studio-loc">
              <MapPin size={12} /> {studio.neighborhood}, {studio.city} · {studio.state}
            </div>
            <h2 className="panel-title">{studio.name}</h2>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close map modal">
            <X size={22} />
          </button>
        </div>

        <div className="panel-body">
          <div className="map-frame-wrap">
            <iframe
              title={`${studio.name} map location`}
              src={osmEmbedUrl}
              className="map-iframe"
              loading="lazy"
            />
          </div>

          <div className="location-info-grid">
            <div className="loc-detail-card">
              <span className="qb-label">
                <MapPin size={12} /> Full Street Address
              </span>
              <p style={{ fontSize: '0.88rem', fontWeight: 600, marginTop: 6 }}>
                {studio.address}
              </p>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                style={{ marginTop: 10 }}
                onClick={handleCopy}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Address Copied' : 'Copy Address'}
              </button>
            </div>

            <div className="loc-detail-card">
              <span className="qb-label">
                <Clock size={12} /> Opening Hours &amp; Access
              </span>
              <p style={{ fontSize: '0.88rem', fontWeight: 600, marginTop: 6 }}>
                Daily · {studio.hours}
              </p>
              <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: 4 }}>
                <Navigation size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                {studio.landmark}
              </p>
              <p style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: 6 }}>
                GPS: {studio.lat.toFixed(4)}° N, {studio.lng.toFixed(4)}° E
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.2rem' }}>
            <a
              href={gmapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
              style={{ flex: '1 1 200px' }}
            >
              Open in Google Maps <ExternalLink size={15} />
            </a>
            <button
              type="button"
              className="btn btn-primary"
              style={{ flex: '1 1 200px' }}
              onClick={() => {
                onClose();
                onBook(studio);
              }}
            >
              Book Appointment Here
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
