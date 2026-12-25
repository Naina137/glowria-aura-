import { useMemo, useState } from 'react';
import { AlertCircle, Calendar, CheckCircle2, Clock, RefreshCw, X } from 'lucide-react';
import { CANCELLATION_REASONS, formatINR } from '../data/glowriaData';

const TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:30 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
  '07:30 PM',
];

function getNextDays(count = 10) {
  const days = [];
  const today = new Date();
  for (let i = 1; i <= count; i += 1) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push({
      iso: d.toISOString().split('T')[0],
      weekday: d.toLocaleDateString('en-IN', { weekday: 'short' }),
      day: d.getDate(),
      month: d.toLocaleDateString('en-IN', { month: 'short' }),
      label: `${d.toLocaleDateString('en-IN', { weekday: 'short' })}, ${d.getDate()} ${d.toLocaleDateString('en-IN', { month: 'short' })}`,
    });
  }
  return days;
}

export default function CancelRescheduleModal({
  booking,
  initialMode = 'cancel',
  onConfirmCancel,
  onConfirmReschedule,
  onClose,
}) {
  const days = useMemo(() => getNextDays(10), []);
  const [mode, setMode] = useState(initialMode);
  const [reason, setReason] = useState(CANCELLATION_REASONS[0]);
  const [note, setNote] = useState('');
  const [newDate, setNewDate] = useState(days[0].iso);
  const [newSlot, setNewSlot] = useState(TIME_SLOTS[3]);
  const [done, setDone] = useState(null);

  const handleCancelSubmit = (e) => {
    e.preventDefault();
    onConfirmCancel(booking.id, reason, note.trim());
    setDone('cancelled');
  };

  const handleRescheduleSubmit = () => {
    const dayObj = days.find((d) => d.iso === newDate) || days[0];
    onConfirmReschedule(booking.id, dayObj.label, newSlot);
    setDone('rescheduled');
  };

  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header">
          <div>
            <div className="studio-loc">{booking.id}</div>
            <h2 className="panel-title">Manage Appointment</h2>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={22} />
          </button>
        </div>

        <div className="panel-body">
          {done ? (
            <div className="confirm-box">
              <div
                className="confirm-icon"
                style={
                  done === 'cancelled'
                    ? { background: '#fbecee', color: 'var(--rosewood)' }
                    : undefined
                }
              >
                {done === 'cancelled' ? <AlertCircle size={30} /> : <CheckCircle2 size={30} />}
              </div>
              <h3 className="panel-title">
                {done === 'cancelled' ? 'Booking Cancelled' : 'Appointment Rescheduled'}
              </h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--muted)', maxWidth: 420, margin: '0.6rem auto 1.25rem' }}>
                {done === 'cancelled'
                  ? `Reservation ${booking.id} at ${booking.studioName} has been cancelled with zero fee. Status and refund confirmation are logged in your Bookings history.`
                  : `Your ${booking.serviceName} at ${booking.studioName} has been updated to the new date and time slot.`}
              </p>
              <button className="btn btn-primary" onClick={onClose}>
                Done
              </button>
            </div>
          ) : (
            <>
              <div className="booking-record" style={{ marginBottom: '1rem' }}>
                <div style={{ fontWeight: 700 }}>{booking.studioName}</div>
                <div style={{ fontSize: '0.84rem', marginTop: 2 }}>{booking.serviceName}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 2 }}>
                  Current slot: {booking.date} · {booking.time} · {formatINR(booking.total)}
                </div>
              </div>

              <div className="mode-toggle" style={{ marginBottom: '1.15rem' }}>
                <button
                  type="button"
                  className={`mode-card ${mode === 'reschedule' ? 'selected' : ''}`}
                  onClick={() => setMode('reschedule')}
                >
                  <strong style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.84rem' }}>
                    <RefreshCw size={14} /> Reschedule Slot
                  </strong>
                  <span style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>
                    Free date/time change
                  </span>
                </button>
                <button
                  type="button"
                  className={`mode-card ${mode === 'cancel' ? 'selected' : ''}`}
                  onClick={() => setMode('cancel')}
                >
                  <strong style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.84rem', color: 'var(--rosewood)' }}>
                    <AlertCircle size={14} /> Cancel Booking
                  </strong>
                  <span style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>
                    Instant cancellation policy
                  </span>
                </button>
              </div>

              {mode === 'reschedule' ? (
                <div>
                  <p style={{ fontWeight: 700, fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Calendar size={14} /> Pick New Date
                  </p>
                  <div className="date-strip">
                    {days.map((d) => (
                      <button
                        type="button"
                        key={d.iso}
                        className={`date-pill ${newDate === d.iso ? 'selected' : ''}`}
                        onClick={() => setNewDate(d.iso)}
                      >
                        <span>{d.weekday}</span>
                        <strong>{d.day}</strong>
                        <span>{d.month}</span>
                      </button>
                    ))}
                  </div>

                  <p style={{ fontWeight: 700, fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Clock size={14} /> Pick New Time
                  </p>
                  <div className="slot-grid">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        className={`slot-pill ${newSlot === slot ? 'selected' : ''}`}
                        onClick={() => setNewSlot(slot)}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="btn btn-sage btn-full"
                    style={{ marginTop: '1.25rem' }}
                    onClick={handleRescheduleSubmit}
                  >
                    Confirm New Slot
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCancelSubmit} className="form-grid">
                  <div className="policy-box">
                    <strong>Transparent Cancellation Policy</strong>
                    <ul>
                      <li>Free cancellation up to 24 hours before your slot — ₹0 fee.</li>
                      <li>Any pre-paid deposit is refunded in 3–5 business days (Demo mode).</li>
                      <li>Cancelled records remain visible inside My Concierge for reference.</li>
                    </ul>
                  </div>

                  <div className="form-field">
                    <label htmlFor="cancelReason">Reason for Cancellation</label>
                    <select
                      id="cancelReason"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                    >
                      {CANCELLATION_REASONS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="cancelNote">Additional Note (Optional)</label>
                    <textarea
                      id="cancelNote"
                      rows={2}
                      placeholder="Help our partner studio improve..."
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="btn btn-rose btn-full">
                    Confirm Cancellation · Zero Fee
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
