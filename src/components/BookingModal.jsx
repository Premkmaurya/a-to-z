import { useEffect, useState } from 'react';
import { buildWhatsAppUrl } from './WhatsAppButton';

const SHOOT_TYPES = [
  'Wedding Film & Photo',
  'Pre-Wedding Story',
  'Drone & Cinematic Highlights',
  'Baby & Milestone',
  'Product & Editorial',
];

export function BookingModal({ open, presetType, presetNotes, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [shootType, setShootType] = useState(SHOOT_TYPES[0]);
  const [dateCity, setDateCity] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    setSubmitted(false);
    if (presetType) {
      const match = SHOOT_TYPES.find((t) =>
        t.toLowerCase().includes(presetType.toLowerCase().split(' ')[0])
      );
      if (match) setShootType(match);
    }
    if (presetNotes) setNotes(presetNotes);
  }, [open, presetType, presetNotes]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className={`modal-backdrop${open ? ' open' : ''}`}
      aria-hidden={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-head">
          <h2 className="modal-title">BOOK A SESSION</h2>
          <button type="button" className="drawer-close" aria-label="Close booking form" onClick={onClose}>
            ×
          </button>
        </div>

        {!submitted ? (
          <form className="form-grid" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="b-name">Your Name</label>
              <input
                id="b-name"
                type="text"
                required
                placeholder="e.g. Aarav & Meera"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label htmlFor="b-phone">Phone / WhatsApp</label>
              <input
                id="b-phone"
                type="tel"
                required
                placeholder="+91 98XXX XXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label htmlFor="b-type">Shoot Category</label>
              <select id="b-type" value={shootType} onChange={(e) => setShootType(e.target.value)}>
                {SHOOT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="b-date">Preferred Date &amp; City</label>
              <input
                id="b-date"
                type="text"
                placeholder="e.g. Dec 2026 · Moradabad"
                value={dateCity}
                onChange={(e) => setDateCity(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label htmlFor="b-notes">Tell Us About Your Vision</label>
              <textarea
                id="b-notes"
                rows={3}
                placeholder="Events, venues, or shortlisted inspirations..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
            <button type="submit" className="form-submit">
              SEND BOOKING REQUEST →
            </button>
          </form>
        ) : (
          <div className="booking-success">
            <strong>Thank you, {name.trim()}!</strong>
            <br />
            <br />
            Your inquiry for <em>{shootType}</em> has been prepared for{' '}
            <strong>A To Z Film &amp; Photography (Moradabad)</strong>.
            <br />
            <br />
            For immediate date confirmation,{' '}
            <a
              href={buildWhatsAppUrl(
                `Hi A To Z Film & Photography, I'm ${name.trim()}. I'd like to book ${shootType}${dateCity.trim() ? ` for ${dateCity.trim()}` : ''}.${phone.trim() ? ` Contact: ${phone.trim()}.` : ''}${notes.trim() ? ` Notes: ${notes.trim()}` : ''}`
              )}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'underline' }}
            >
              message us on WhatsApp
            </a>
            , call{' '}
            <a href="tel:+919639222441" style={{ textDecoration: 'underline' }}>
              +91 96392 22441
            </a>{' '}
            or DM{' '}
            <a
              href="https://www.instagram.com/atozfilmphotography/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'underline' }}
            >
              @atozfilmphotography
            </a>
            .
          </div>
        )}
      </div>
    </div>
  );
}
