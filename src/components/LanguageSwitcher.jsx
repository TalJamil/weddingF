import { useLanguage } from './LanguageContext';
import '../styles/LanguageSwitcher.css';

const languages = [
  { code: 'he', label: 'עברית' },
  { code: 'en', label: 'English' },
  { code: 'it', label: 'Italiano' },
];

function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="language-switcher">
      {languages.map(({ code, label, flag }) => (
        <button
          key={code}
          className={`lang-btn ${lang === code ? 'active' : ''}`}
          onClick={() => setLang(code)}
        >
          <span className="lang-flag">{flag}</span>
          <span className="lang-label">{label}</span>
        </button>
      ))}
    </div>
  );
}

export default LanguageSwitcher;
