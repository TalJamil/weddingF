import '../styles/Footer.css';
import { useLanguage } from './LanguageContext';

function Footer({ config }) {
  const { t, lang } = useLanguage();
  const tr = (field) => {
    if (lang !== 'he') return config?.translations?.[lang]?.[field] || null;
    return config?.[field];
  };

  return (
    <footer className="wedding-footer">
      <div className="footer-ornament">✦ ✦ ✦</div>
      <p className="footer-text">{tr('footerText') || t.footer.text}</p>
      <p className="footer-names">
        {`${tr('groomName') || t.hero.name1}  &  ${tr('brideName') || t.hero.name2}`}
      </p>
      <div className="footer-parents">
        <div className="footer-parents-side">
          <span className="footer-parents-label">{t.footer.groomParentsLabel}</span>
          <span className="footer-parents-names">{tr('groomParents') || t.footer.groomParents}</span>
        </div>
        <div className="footer-parents-side">
          <span className="footer-parents-label">{t.footer.brideParentsLabel}</span>
          <span className="footer-parents-names">{tr('brideParents') || t.footer.brideParents}</span>
        </div>
      </div>
      <p className="footer-hashtag">{config?.hashtag || t.footer.hashtag}</p>
      <div className="footer-ornament">✦ ✦ ✦</div>
    </footer>
  );
}

export default Footer;
