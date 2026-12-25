import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Home,
  MapPin,
  Store,
  X,
} from 'lucide-react';
import { formatINR } from '../data/glowriaData';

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
  for (let i = 0; i < count; i += 1) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push({
      iso: d.toISOString().split('T')[0],
      weekday: i === 0 ? 'Today' : d.toLocaleDateString('en-IN', { weekday: 'short' }),
      day: d.getDate(),
      month: d.toLocaleDateString('en-IN', { month: 'short' }),
    });
  }
  return days;
}

export default function BookingModal({ target, onClose, onConfirmBooking }) {
  const days = useMemo(() => getNextDays(10), []);
  const { studio, preselectedService } = target;
  const serviceList = studio.services || [];

  const [step, setStep] = useState(1);
  const [selectedServiceIdx, setSelectedServiceIdx] = useState(() => {
    if (!preselectedService) return 0;
    const found = serviceList.findIndex((s) => s.name === preselectedService.name);
    return found >= 0 ? found : 0;
  });
  const [visitMode, setVisitMode] = useState('studio');
  const [selectedDate, setSelectedDate] = useState(days[0].iso);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[2]);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestNotes, setGuestNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState(null);

  const chosenService = serviceList[selectedServiceIdx] || serviceList[0];
  const homeFee = visitMode === 'home' ? 499 : 0;
  const totalAmount = (chosenService?.price || 0) + homeFee;

  const chosenDayObj = days.find((d) => d.iso === selectedDate) || days[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!guestName.trim() || guestPhone.replace(/\D/g, '').length < 10) {
      setError('Please enter your full name and a valid 10-digit mobile number.');
      return;
    }
    setError('');
    const refId = `GA-${Math.floor(100000 + Math.random() * 900000)}`;
    const record = {
      id: refId,
      studioName: studio.name,
      city: `${studio.neighborhood}, ${studio.city}`,
      state: studio.state,
      serviceName: chosenService.name,
      duration: chosenService.duration,
      visitMode: visitMode === 'home' ? 'At-Home Luxury Visit' : 'In-Studio Visit',
      date: `${chosenDayObj.weekday}, ${chosenDayObj.day} ${chosenDayObj.month}`,
      time: selectedSlot,
      guestName: guestName.trim(),
      guestPhone: guestPhone.trim(),
      notes: guestNotes.trim(),
      total: totalAmount,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };
    onConfirmBooking(record);
    setConfirmedRef(record);
  };

  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header">
          <div>
            <div className="studio-loc">
              <MapPin size={12} /> {studio.neighborhood}, {studio.city} · {studio.state}
            </div>
            <h2 className="panel-title">{studio.name}</h2>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close booking modal">
            <X size={22} />
          </button>
        </div>

        <div className="panel-body">
          {!confirmedRef ? (
            <>
              <div className="step-indicator" aria-label="Booking progress">
                <div className={`step-dot ${step >= 1 ? 'active' : ''}`} />
                <div className={`step-dot ${step >= 2 ? 'active' : ''}`} />
                <div className={`step-dot ${step >= 3 ? 'active' : ''}`} />
              </div>

              {step === 1 && (
                <div>
                  <p style={{ fontWeight: 700, marginBottom: '0.65rem', fontSize: '0.9rem' }}>
                    1. Choose Your Treatment or Artist Service
                  </p>
                  {serviceList.map((svc, idx) => (
                    <button
                      type="button"
                      key={svc.name}
                      className={`service-option ${idx === selectedServiceIdx ? 'selected' : ''}`}
                      onClick={() => setSelectedServiceIdx(idx)}
                    >
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{svc.name}</div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--muted)', marginTop: 2 }}>
                          <Clock size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                          {svc.duration}
                        </div>
                      </div>
                      <strong style={{ fontSize: '0.96rem' }}>{formatINR(svc.price)}</strong>
                    </button>
                  ))}

                  <p style={{ fontWeight: 700, marginTop: '1.1rem', fontSize: '0.9rem' }}>
                    Preferred Experience
                  </p>
                  <div className="mode-toggle">
                    <button
                      type="button"
                      className={`mode-card ${visitMode === 'studio' ? 'selected' : ''}`}
                      onClick={() => setVisitMode('studio')}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: '0.84rem' }}>
                        <Store size={15} /> In-Studio Visit
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--muted)', marginTop: 3 }}>
                        No extra fee · Complimentary beverage
                      </div>
                    </button>
                    <button
                      type="button"
                      className={`mode-card ${visitMode === 'home' ? 'selected' : ''}`}
                      onClick={() => setVisitMode('home')}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: '0.84rem' }}>
                        <Home size={15} /> At-Home Concierge
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--muted)', marginTop: 3 }}>
                        +{formatINR(499)} travel &amp; setup kit
                      </div>
                    </button>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary btn-full"
                    onClick={() => setStep(2)}
                  >
                    Continue to Date &amp; Time · {formatINR(totalAmount)}
                  </button>
                </div>
              )}

              {step === 2 && (
                <div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.8rem', fontWeight: 600, color: 'var(--muted)', marginBottom: '0.8rem' }}
                  >
                    <ArrowLeft size={14} /> Change Service
                  </button>

                  <p style={{ fontWeight: 700, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Calendar size={15} /> 2. Select Preferred Date
                  </p>
                  <div className="date-strip">
                    {days.map((d) => (
                      <button
                        type="button"
                        key={d.iso}
                        className={`date-pill ${selectedDate === d.iso ? 'selected' : ''}`}
                        onClick={() => setSelectedDate(d.iso)}
                      >
                        <span>{d.weekday}</span>
                        <strong>{d.day}</strong>
                        <span>{d.month}</span>
                      </button>
                    ))}
                  </div>

                  <p style={{ fontWeight: 700, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Clock size={15} /> Select Time Slot
                  </p>
                  <div className="slot-grid">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        className={`slot-pill ${selectedSlot === slot ? 'selected' : ''}`}
                        onClick={() => setSelectedSlot(slot)}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary btn-full"
                    style={{ marginTop: '1.4rem' }}
                    onClick={() => setStep(3)}
                  >
                    Continue to Guest Details
                  </button>
                </div>
              )}

              {step === 3 && (
                <form onSubmit={handleSubmit} className="form-grid">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.8rem', fontWeight: 600, color: 'var(--muted)', width: 'fit-content' }}
                  >
                    <ArrowLeft size={14} /> Change Date or Time
                  </button>

                  <div className="booking-record" style={{ marginBottom: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{chosenService.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 3 }}>
                      {chosenDayObj.weekday}, {chosenDayObj.day} {chosenDayObj.month} at{' '}
                      {selectedSlot} · {visitMode === 'home' ? 'At-Home Concierge' : 'In-Studio'}
                    </div>
                    <div style={{ fontWeight: 700, marginTop: 6, color: 'var(--rosewood)' }}>
                      Payable at Studio / After Service: {formatINR(totalAmount)}
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="guestName">Full Name *</label>
                    <input
                      id="guestName"
                      type="text"
                      placeholder="e.g., Priya Nair"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="guestPhone">Mobile Number *</label>
                    <input
                      id="guestPhone"
                      type="tel"
                      placeholder="e.g., 9876543210"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="guestNotes">Preferences / Skin or Hair Notes (Optional)</label>
                    <textarea
                      id="guestNotes"
                      rows={2}
                      placeholder="e.g., Sensitive skin, prefer warm aroma oil, bridal saree draping needed..."
                      value={guestNotes}
                      onChange={(e) => setGuestNotes(e.target.value)}
                    />
                  </div>

                  {error && (
                    <p style={{ color: 'var(--rosewood)', fontSize: '0.8rem', fontWeight: 600 }}>
                      {error}
                    </p>
                  )}

                  <button type="submit" className="btn btn-rose btn-full">
                    Confirm Reservation · {formatINR(totalAmount)}
                  </button>
                </form>
              )}
            </>
          ) : (
            <div className="confirm-box">
              <div className="confirm-icon">
                <CheckCircle2 size={32} />
              </div>
              <p className="eyebrow" style={{ justifyContent: 'center', marginBottom: 6 }}>
                Reservation Confirmed
              </p>
              <h3 className="panel-title" style={{ marginBottom: 8 }}>
                Ref: {confirmedRef.id}
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--muted)', maxWidth: 420, margin: '0 auto 1.25rem' }}>
                Thank you, <strong>{confirmedRef.guestName}</strong>! Your{' '}
                <strong>{confirmedRef.serviceName}</strong> at{' '}
                <strong>{confirmedRef.studioName}</strong> is booked for{' '}
                <strong>
                  {confirmedRef.date} · {confirmedRef.time}
                </strong>
                . Saved in your My Bookings concierge drawer.
              </p>
              <p style={{ fontSize: '0.76rem', color: 'var(--muted)', marginBottom: '1.25rem' }}>
                Estimated Total: <strong>{formatINR(confirmedRef.total)}</strong> · Demo instant
                booking confirmation (no live payment charged).
              </p>
              <button className="btn btn-primary" onClick={onClose}>
                Back to GLOWRIA AURA
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
