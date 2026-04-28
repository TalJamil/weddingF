import { useState, useEffect } from 'react';
import '../styles/RsvpForm.css';
import { useLanguage } from './LanguageContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

function RsvpForm() {
  const { t } = useLanguage();
  const [guestToken, setGuestToken] = useState(null);
  const [guestName, setGuestName] = useState('');
  const [loading, setLoading] = useState(true);
  const [tokenInvalid, setTokenInvalid] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    guests: '1',
    attending: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  // קריאת token מה-URL ושליפת שם המוזמן מהשרת
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');

    if (token) {
      setGuestToken(token);
      fetch(`${API_URL}/guests/by-token/${encodeURIComponent(token)}`)
        .then((res) => {
          if (!res.ok) throw new Error('not found');
          return res.json();
        })
        .then((data) => {
          if (data.fullName) {
            setGuestName(data.fullName);
            setFormData((prev) => ({
              ...prev,
              name: data.fullName,
              guests: String(data.numberOfGuests || 1),
            }));
          }
        })
        .catch(() => setTokenInvalid(true))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!guestToken) return;
    if (!formData.attending) {
      setSubmitError(t.rsvp?.errorRequired || 'נא לבחור האם אתם מגיעים');
      return;
    }
    // מיפוי: yes -> מאושר | no -> לא מגיע | maybe -> ממתין
    const statusMap = { yes: 'מאושר', no: 'לא מגיע', maybe: 'ממתין' };
    const status = statusMap[formData.attending] || 'ממתין';
    const body = JSON.stringify({
      status,
      numberOfGuests: Number(formData.guests),
      blessing: formData.message || '',
    });
    const headers = { 'Content-Type': 'application/json' };

    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch(`${API_URL}/guests/by-token/${encodeURIComponent(guestToken)}/rsvp`, {
        method: 'PATCH', headers, body,
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `HTTP ${res.status}`);
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        (t.rsvp?.errorSave || 'שגיאה בשמירה — הנתונים לא נשמרו. נסה שוב.') +
        (err?.message ? ` (${err.message})` : '')
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section className="rsvp-section">
        <div className="rsvp-success">
          <div className="success-icon">💌</div>
          <h2>{t.rsvp.thankYou}</h2>
          <p>{t.rsvp.received}</p>
          <p>{t.rsvp.seeYou}</p>
        </div>
      </section>
    );
  }

  if (tokenInvalid) {
    return (
      <section className="rsvp-section">
        <div className="rsvp-success">
          <div className="success-icon">⚠️</div>
          <h2>{t.rsvp.linkInvalid || 'הקישור אינו תקף'}</h2>
          <p>{t.rsvp.linkInvalidDesc || 'נא לפנות למארגני האירוע'}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="rsvp-section">
      <h2 className="section-title">{t.rsvp.title}</h2>
      <p className="rsvp-subtitle">{t.rsvp.subtitle}</p>
      <form className="rsvp-form" onSubmit={handleSubmit}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-light)' }}>טוען...</div>
        ) : guestName ? (
          <div className="guest-welcome">
            <span className="guest-welcome-name">{guestName}</span>
          </div>
        ) : (
        <div className="form-group">
          <label htmlFor="name">{t.rsvp.name}</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder={t.rsvp.namePlaceholder}
            required
          />
        </div>
        )}
        <div className="form-group">
          <label htmlFor="guests">{t.rsvp.guests}</label>
          <select
            id="guests"
            name="guests"
            value={formData.guests}
            onChange={handleChange}
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
          </select>
        </div>
        <div className="form-group">
          <label>{t.rsvp.attending}</label>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                name="attending"
                value="yes"
                onChange={handleChange}
                required
              />
              {t.rsvp.yes}
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="attending"
                value="maybe"
                onChange={handleChange}
              />
              {t.rsvp.maybe}
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="attending"
                value="no"
                onChange={handleChange}
              />
              {t.rsvp.no}
            </label>
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="message">{t.rsvp.blessing}</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder={t.rsvp.blessingPlaceholder}
            rows="3"
            maxLength={1000}
          />
          {formData.message?.length > 0 && (
            <div style={{ fontSize: 11, color: '#888', textAlign: 'end', marginTop: 4 }}>
              {formData.message.length} / 1000
            </div>
          )}
        </div>
        {submitError && (
          <div style={{
            padding: '12px 16px',
            background: '#fee2e2',
            color: '#991b1b',
            borderRadius: 8,
            margin: '12px 0',
            border: '1px solid #fecaca',
            textAlign: 'center'
          }}>
            {submitError}
          </div>
        )}
        <button type="submit" className="submit-btn" disabled={submitting}>
          {submitting ? (t.rsvp?.sending || 'שולח...') : t.rsvp.submit}
        </button>
      </form>
    </section>
  );
}

export default RsvpForm;
