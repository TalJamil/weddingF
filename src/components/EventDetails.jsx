import '../styles/EventDetails.css';
import { useLanguage } from './LanguageContext';

function EventDetails({ config }) {
  const { t, lang } = useLanguage();
  const tr = (field) => {
    if (lang !== 'he') return config?.translations?.[lang]?.[field] || null;
    return config?.[field];
  };

  return (
    <section className="event-details-section">
      <h2 className="section-title">{t.event.title}</h2>
      <div className="details-container">
        <div className="detail-card">
          <div className="detail-icon">🕐</div>
          <h3>{tr('receptionTitle') || t.event.reception}</h3>
          <p>{config?.receptionTime || '18:00'}</p>
          <p className="detail-desc">{tr('receptionDesc') || t.event.receptionDesc}</p>
        </div>
        <div className="detail-card">
          <div className="detail-icon">✡️</div>
          <h3>{tr('ceremonyTitle') || t.event.ceremony}</h3>
          <p>{config?.ceremonyTime || '19:30'}</p>
          <p className="detail-desc">{tr('ceremonyDesc') || t.event.ceremonyDesc}</p>
        </div>
        <div className="detail-card">
          <div className="detail-icon">🎉</div>
          <h3>{tr('partyTitle') || t.event.party}</h3>
          <p>{config?.partyTime || '20:00'}</p>
          <p className="detail-desc">{tr('partyDesc') || t.event.partyDesc}</p>
        </div>
      </div>

      <div className="venue-info">
        <div className="venue-icon">📍</div>
        <h3>{t.event.venueTitle}</h3>
        <p className="venue-name">{tr('venueName') || t.event.venueName}</p>
        <p className="venue-address">{tr('venueAddress') || t.event.venueAddress}</p>
        <a
          className="venue-link"
          href={config?.venueMapUrl || "https://www.google.com/maps/place/%D7%95%D7%95%D7%90%D7%9C%D7%99+-+%D7%90%D7%95%D7%9C%D7%9D+%D7%90%D7%99%D7%A8%D7%95%D7%A2%D7%99%D7%9D+%D7%95%D7%9B%D7%A0%D7%A1%D7%99%D7%9D+%D7%91%D7%A9%D7%A8%D7%95%D7%9F%E2%80%AD/@32.1882984,34.9553532,17z"}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.event.navigate}
        </a>
      </div>
    </section>
  );
}

export default EventDetails;
