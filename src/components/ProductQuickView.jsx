import { useState } from 'react';
import { Heart, ShieldCheck, ShoppingBag, Star, X } from 'lucide-react';
import { formatINR } from '../data/glowriaData';

export default function ProductQuickView({
  product,
  isSaved,
  onToggleWishlist,
  onAddToCart,
  onClose,
}) {
  const [qty, setQty] = useState(1);
  const discount =
    product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;

  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="qv-grid">
          <div style={{ position: 'relative', background: 'var(--cream)' }}>
            <img src={product.image} alt={product.name} className="qv-image" />
            <span className="product-badge">{product.badge}</span>
          </div>

          <div className="qv-info">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span className="product-brand">{product.brand}</span>
              <button className="icon-btn" onClick={onClose} aria-label="Close product view">
                <X size={20} />
              </button>
            </div>

            <h2 className="panel-title" style={{ marginTop: 4, lineHeight: 1.15 }}>
              {product.name}
            </h2>

            <div className="product-meta-row" style={{ marginTop: 10 }}>
              <span className="product-rating">
                <Star size={14} fill="currentColor" color="var(--gold)" /> {product.rating} (
                {product.reviews.toLocaleString('en-IN')} reviews)
              </span>
              <span>{product.size}</span>
            </div>

            <div className="product-price-row" style={{ margin: '1rem 0' }}>
              <span className="product-price" style={{ fontSize: '1.4rem' }}>
                {formatINR(product.price)}
              </span>
              {discount > 0 && (
                <>
                  <span className="product-mrp">{formatINR(product.mrp)}</span>
                  <span className="product-off">{discount}% OFF</span>
                </>
              )}
            </div>

            <p style={{ fontSize: '0.88rem', color: 'var(--espresso-soft)', marginBottom: '1rem' }}>
              {product.description}
            </p>

            <div style={{ marginBottom: '1.1rem' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--muted)', marginBottom: 6 }}>
                Key Actives &amp; Ingredients
              </div>
              <div className="tag-row" style={{ margin: 0 }}>
                {product.ingredients.map((ing) => (
                  <span key={ing} className="tag-chip">
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ fontSize: '0.76rem', color: 'var(--sage)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: '1.25rem', fontWeight: 600 }}>
              <ShieldCheck size={15} /> {product.sourceNote}
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginTop: 'auto' }}>
              <div className="qty-stepper">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                  −
                </button>
                <span>{qty}</span>
                <button type="button" onClick={() => setQty((q) => q + 1)}>
                  +
                </button>
              </div>

              <button
                className="btn btn-primary"
                style={{ flex: 1 }}
                onClick={() => {
                  onAddToCart(product, qty);
                  onClose();
                }}
              >
                <ShoppingBag size={16} /> Add to Bag · {formatINR(product.price * qty)}
              </button>

              <button
                className={`icon-btn`}
                style={{ border: '1px solid var(--border-strong)', color: isSaved ? 'var(--rosewood)' : 'inherit' }}
                onClick={() => onToggleWishlist(product.id)}
                aria-label="Toggle wishlist"
              >
                <Heart size={18} fill={isSaved ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
