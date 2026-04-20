import { useState } from 'react';
import '../styles/EventDetails.css';
import { useLanguage } from './LanguageContext';

function EventDetails({ config }) {
  const { t, lang } = useLanguage();
  const [showNavOptions, setShowNavOptions] = useState(false);
  const tr = (field) => {
    if (lang !== 'he') return config?.translations?.[lang]?.[field] || null;
    return config?.[field];
  };

  return (
    <section className="event-details-section">
      <h2 className="section-title">{t.event.title}</h2>
      <div className="details-container">
        <div className="detail-card">
          <div className="detail-icon-wrap">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
          </div>
          <h3>{tr('receptionTitle') || t.event.reception}</h3>
          <div className="detail-divider" />
          <p className="detail-time">{config?.receptionTime || '18:00'}</p>
        </div>
        <div className="detail-card featured">
          <div className="detail-icon-wrap">
            <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="12,2 14.6,8.2 21,8.7 16,13 17.6,19.3 12,16 6.4,19.3 8,13 3,8.7 9.4,8.2" />
            </svg>
          </div>
          <h3>{tr('ceremonyTitle') || t.event.ceremony}</h3>
          <div className="detail-divider" />
          <p className="detail-time">{config?.ceremonyTime || '19:30'}</p>
        </div>
      </div>

      <div className="venue-info">
        <div className="venue-icon">📍</div>
        <h3>{t.event.venueTitle}</h3>
        <p className="venue-name">{tr('venueName') || t.event.venueName}</p>
        <p className="venue-address">{tr('venueAddress') || t.event.venueAddress}</p>
        <div className="nav-buttons-wrapper">
          <button
            className="venue-link"
            onClick={() => setShowNavOptions(!showNavOptions)}
          >
            {t.event.navigate}
          </button>
          {showNavOptions && (
            <div className="nav-options">
              <a
                className="nav-option waze"
                href={config?.venueWazeUrl || `https://waze.com/ul?ll=32.1882984,34.9553532&navigate=yes`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Waze 🚗
              </a>
              <a
                className="nav-option google"
                href={config?.venueMapUrl || `https://www.google.com/maps/dir/?api=1&destination=32.1882984,34.9553532`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Maps 🗺️
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default EventDetails;
