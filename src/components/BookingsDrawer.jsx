import { useState } from 'react';
import {
  AlertCircle,
  CalendarCheck,
  Heart,
  MessageSquarePlus,
  Package,
  RefreshCw,
  ShoppingBag,
  X,
} from 'lucide-react';
import { formatINR } from '../data/glowriaData';

export default function BookingsDrawer({
  activeTab,
  onTabChange,
  bookings,
  orders,
  wishlistProducts,
  onManageBooking,
  onRateBooking,
  onCancelOrder,
  onToggleWishlist,
  onAddToCart,
  onClose,
}) {
  const [bookingFilter, setBookingFilter] = useState('all');

  const filteredBookings = bookings.filter((b) => {
    if (bookingFilter === 'active') return b.status !== 'Cancelled';
    if (bookingFilter === 'cancelled') return b.status === 'Cancelled';
    return true;
  });

  const activeCount = bookings.filter((b) => b.status !== 'Cancelled').length;
  const cancelledCount = bookings.filter((b) => b.status === 'Cancelled').length;

  return (
    <div className="backdrop backdrop-drawer" onClick={onClose}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header">
          <h2 className="panel-title">My Concierge</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close concierge drawer">
            <X size={22} />
          </button>
        </div>

        <div className="drawer-tabs">
          <button
            className={`drawer-tab ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => onTabChange('bookings')}
          >
            Bookings ({bookings.length})
          </button>
          <button
            className={`drawer-tab ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => onTabChange('orders')}
          >
            Orders ({orders.length})
          </button>
          <button
            className={`drawer-tab ${activeTab === 'wishlist' ? 'active' : ''}`}
            onClick={() => onTabChange('wishlist')}
          >
            Wishlist ({wishlistProducts.length})
          </button>
        </div>

        <div className="panel-body">
          {activeTab === 'bookings' && (
            <>
              {bookings.length > 0 && (
                <div className="pill-row" style={{ marginBottom: '0.9rem' }}>
                  <button
                    className={`filter-pill ${bookingFilter === 'all' ? 'active' : ''}`}
                    style={{ padding: '0.35rem 0.75rem', fontSize: '0.74rem' }}
                    onClick={() => setBookingFilter('all')}
                  >
                    All ({bookings.length})
                  </button>
                  <button
                    className={`filter-pill ${bookingFilter === 'active' ? 'active' : ''}`}
                    style={{ padding: '0.35rem 0.75rem', fontSize: '0.74rem' }}
                    onClick={() => setBookingFilter('active')}
                  >
                    Active ({activeCount})
                  </button>
                  <button
                    className={`filter-pill ${bookingFilter === 'cancelled' ? 'active' : ''}`}
                    style={{ padding: '0.35rem 0.75rem', fontSize: '0.74rem' }}
                    onClick={() => setBookingFilter('cancelled')}
                  >
                    Cancelled ({cancelledCount})
                  </button>
                </div>
              )}

              {filteredBookings.length === 0 ? (
                <div className="empty-state">
                  <CalendarCheck size={40} style={{ margin: '0 auto 0.85rem', opacity: 0.35 }} />
                  <p style={{ fontWeight: 600, color: 'var(--espresso)' }}>
                    {bookings.length === 0 ? 'No appointments yet' : 'No bookings in this view'}
                  </p>
                  <p style={{ fontSize: '0.84rem', marginTop: 4 }}>
                    Book a hair artist, bridal makeup session, facial parlour or body massage in
                    Bengaluru or across 11 Indian states.
                  </p>
                </div>
              ) : (
                filteredBookings.map((b) => {
                  const isCancelled = b.status === 'Cancelled';
                  return (
                    <div
                      key={b.id}
                      className="booking-record"
                      style={isCancelled ? { opacity: 0.82, background: '#faf6f4' } : undefined}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                        <span className="studio-loc">{b.id}</span>
                        <span
                          className={`status-pill ${
                            isCancelled
                              ? 'status-cancelled'
                              : b.status === 'Rescheduled'
                                ? 'status-rescheduled'
                                : 'status-confirmed'
                          }`}
                        >
                          {b.status}
                        </span>
                      </div>

                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 600 }}>
                        {b.studioName}
                      </div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 600, marginTop: 2 }}>
                        {b.serviceName} ({b.duration})
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 4 }}>
                        {b.date} · {b.time} · {b.visitMode}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{b.city}</div>

                      {isCancelled && b.cancelReason && (
                        <div className="cancel-meta">
                          <AlertCircle size={13} />
                          <span>
                            Reason: {b.cancelReason} · Zero fee refund initiated
                          </span>
                        </div>
                      )}

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, gap: 6, flexWrap: 'wrap' }}>
                        <strong>{formatINR(b.total)}</strong>

                        {!isCancelled && (
                          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                            <button
                              className="mini-action-btn"
                              onClick={() => onManageBooking(b, 'reschedule')}
                            >
                              <RefreshCw size={12} /> Reschedule
                            </button>
                            <button
                              className="mini-action-btn"
                              onClick={() => onRateBooking(b)}
                            >
                              <MessageSquarePlus size={12} /> Feedback
                            </button>
                            <button
                              className="mini-action-btn danger"
                              onClick={() => onManageBooking(b, 'cancel')}
                            >
                              Cancel
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </>
          )}

          {activeTab === 'orders' &&
            (orders.length === 0 ? (
              <div className="empty-state">
                <Package size={40} style={{ margin: '0 auto 0.85rem', opacity: 0.35 }} />
                <p style={{ fontWeight: 600, color: 'var(--espresso)' }}>No beauty orders yet</p>
                <p style={{ fontSize: '0.84rem', marginTop: 4 }}>
                  Place an order from our curated beauty store to track or cancel it right here.
                </p>
              </div>
            ) : (
              orders.map((o) => {
                const isCancelled = o.status === 'Cancelled';
                return (
                  <div
                    key={o.id}
                    className="booking-record"
                    style={isCancelled ? { opacity: 0.82, background: '#faf6f4' } : undefined}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                      <span className="studio-loc">{o.id}</span>
                      <span
                        className={`status-pill ${isCancelled ? 'status-cancelled' : 'status-confirmed'}`}
                      >
                        {o.status || 'Processing'}
                      </span>
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.86rem' }}>
                      {o.itemCount} item(s) shipping to {o.city} · {o.date}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 4 }}>
                      {o.items.map((it) => `${it.name} × ${it.qty}`).join(' · ')}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
                      <strong>{formatINR(o.total)}</strong>
                      {!isCancelled && (
                        <button
                          className="mini-action-btn danger"
                          onClick={() => onCancelOrder(o.id)}
                        >
                          Cancel Order
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            ))}

          {activeTab === 'wishlist' &&
            (wishlistProducts.length === 0 ? (
              <div className="empty-state">
                <Heart size={40} style={{ margin: '0 auto 0.85rem', opacity: 0.35 }} />
                <p style={{ fontWeight: 600, color: 'var(--espresso)' }}>No saved items yet</p>
                <p style={{ fontSize: '0.84rem', marginTop: 4 }}>
                  Tap the heart icon on any beauty product to build your personal ritual list.
                </p>
              </div>
            ) : (
              wishlistProducts.map((p) => (
                <div key={p.id} className="cart-item">
                  <img src={p.image} alt={p.name} className="cart-thumb" />
                  <div style={{ flex: 1 }}>
                    <div className="product-brand">{p.brand}</div>
                    <div style={{ fontWeight: 600, fontSize: '0.86rem' }}>{p.name}</div>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem', marginTop: 4 }}>
                      {formatINR(p.price)}
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => onAddToCart(p, 1)}
                      >
                        <ShoppingBag size={13} /> Add to Bag
                      </button>
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => onToggleWishlist(p.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ))}
        </div>
      </aside>
    </div>
  );
}
