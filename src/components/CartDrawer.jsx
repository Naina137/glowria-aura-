import { useState } from 'react';
import { CheckCircle2, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { formatINR } from '../data/glowriaData';

const FREE_SHIPPING_LIMIT = 1999;

export default function CartDrawer({
  items,
  onUpdateQty,
  onRemove,
  onPlaceOrder,
  onClose,
}) {
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoMsg, setPromoMsg] = useState('');
  const [checkingOut, setCheckingOut] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerCity, setCustomerCity] = useState('Bengaluru');
  const [customerAddress, setCustomerAddress] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_LIMIT ? 0 : 99;
  const total = subtotal - discount + shipping;
  const remaining = Math.max(0, FREE_SHIPPING_LIMIT - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_LIMIT) * 100);

  const applyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'GLOW10') {
      setPromoApplied(true);
      setPromoMsg('GLOW10 applied — 10% instant savings unlocked!');
    } else {
      setPromoApplied(false);
      setPromoMsg('Try code GLOW10 for 10% off your beauty bag.');
    }
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    const order = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: customerName.trim() || 'Guest',
      city: customerCity,
      address: customerAddress.trim() || 'Standard Delivery',
      itemCount: items.reduce((s, i) => s + i.qty, 0),
      items: items.map((i) => ({ name: i.name, qty: i.qty, price: i.price })),
      total,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    onPlaceOrder(order);
    setConfirmedOrder(order);
  };

  return (
    <div className="backdrop backdrop-drawer" onClick={onClose}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header">
          <h2 className="panel-title">Your Beauty Bag</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close bag">
            <X size={22} />
          </button>
        </div>

        <div className="panel-body">
          {confirmedOrder ? (
            <div className="confirm-box">
              <div className="confirm-icon">
                <CheckCircle2 size={32} />
              </div>
              <p className="eyebrow" style={{ justifyContent: 'center', marginBottom: 6 }}>
                Order Placed
              </p>
              <h3 className="panel-title">{confirmedOrder.id}</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--muted)', margin: '0.7rem 0 1.4rem' }}>
                Thank you, <strong>{confirmedOrder.customerName}</strong>! Your{' '}
                {confirmedOrder.itemCount} curated beauty item(s) totaling{' '}
                <strong>{formatINR(confirmedOrder.total)}</strong> will ship to{' '}
                <strong>{confirmedOrder.city}</strong>.
              </p>
              <button className="btn btn-primary" onClick={onClose}>
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="empty-state">
              <ShoppingBag size={42} style={{ margin: '0 auto 0.9rem', opacity: 0.35 }} />
              <p style={{ fontWeight: 600, color: 'var(--espresso)' }}>Your bag is currently empty</p>
              <p style={{ fontSize: '0.84rem', marginTop: 4 }}>
                Explore best-selling skincare, makeup, haircare &amp; Ayurvedic body care.
              </p>
            </div>
          ) : checkingOut ? (
            <form onSubmit={handleCheckout} className="form-grid">
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem' }}>
                Express Delivery Details
              </h3>
              <div className="form-field">
                <label htmlFor="cName">Full Name *</label>
                <input
                  id="cName"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g., Ananya Rao"
                />
              </div>
              <div className="form-field">
                <label htmlFor="cCity">City *</label>
                <select
                  id="cCity"
                  value={customerCity}
                  onChange={(e) => setCustomerCity(e.target.value)}
                >
                  <option>Bengaluru</option>
                  <option>Mumbai</option>
                  <option>New Delhi</option>
                  <option>Hyderabad</option>
                  <option>Chennai</option>
                  <option>Pune</option>
                  <option>Jaipur</option>
                  <option>Kolkata</option>
                  <option>Ahmedabad</option>
                  <option>Kochi</option>
                  <option>Goa</option>
                  <option>Chandigarh</option>
                  <option>Lucknow</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="cAddr">Delivery Address *</label>
                <textarea
                  id="cAddr"
                  rows={3}
                  required
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="Apartment, Street, Landmark, Pincode"
                />
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setCheckingOut(false)}
                >
                  Back
                </button>
                <button type="submit" className="btn btn-rose" style={{ flex: 1 }}>
                  Place Order · {formatINR(total)}
                </button>
              </div>
              <p style={{ fontSize: '0.72rem', color: 'var(--muted)', textAlign: 'center' }}>
                Demo checkout — order saved locally in My Orders.
              </p>
            </form>
          ) : (
            <>
              <div className="shipping-bar">
                {remaining > 0 ? (
                  <span>
                    Add <strong>{formatINR(remaining)}</strong> more for complimentary express
                    delivery &amp; luxury gift wrap.
                  </span>
                ) : (
                  <span style={{ color: 'var(--sage)', fontWeight: 700 }}>
                    You’ve unlocked free express delivery &amp; luxury gift wrap!
                  </span>
                )}
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${progressPct}%` }} />
                </div>
              </div>

              {items.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-thumb" />
                  <div style={{ flex: 1 }}>
                    <div className="product-brand">{item.brand}</div>
                    <div style={{ fontWeight: 600, fontSize: '0.86rem', lineHeight: 1.25 }}>
                      {item.name}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                      <div className="qty-stepper">
                        <button type="button" onClick={() => onUpdateQty(item.id, -1)}>
                          −
                        </button>
                        <span>{item.qty}</span>
                        <button type="button" onClick={() => onUpdateQty(item.id, 1)}>
                          +
                        </button>
                      </div>
                      <strong style={{ fontSize: '0.9rem' }}>
                        {formatINR(item.price * item.qty)}
                      </strong>
                    </div>
                  </div>
                  <button
                    className="icon-btn"
                    style={{ width: 32, height: 32, color: 'var(--muted)' }}
                    onClick={() => onRemove(item.id)}
                    aria-label="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}

              <div style={{ marginTop: '1.1rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    className="search-input"
                    style={{ paddingLeft: '1rem' }}
                    placeholder="Promo code (try GLOW10)"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                  />
                  <button type="button" className="btn btn-outline btn-sm" onClick={applyPromo}>
                    <Tag size={14} /> Apply
                  </button>
                </div>
                {promoMsg && (
                  <p style={{ fontSize: '0.75rem', marginTop: 6, color: promoApplied ? 'var(--sage)' : 'var(--rosewood)', fontWeight: 600 }}>
                    {promoMsg}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        {!confirmedOrder && !checkingOut && items.length > 0 && (
          <div className="panel-footer">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatINR(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="summary-row" style={{ color: 'var(--sage)', fontWeight: 600 }}>
                <span>GLOW10 Discount (10%)</span>
                <span>−{formatINR(discount)}</span>
              </div>
            )}
            <div className="summary-row">
              <span>Express Delivery</span>
              <span>{shipping === 0 ? 'Complimentary' : formatINR(shipping)}</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>{formatINR(total)}</span>
            </div>
            <button
              className="btn btn-primary btn-full"
              onClick={() => setCheckingOut(true)}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
