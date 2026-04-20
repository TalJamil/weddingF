import { useLanguage } from './LanguageContext';
import '../styles/LanguageSwitcher.css';

const languages = [
  { code: 'he', label: 'עברית', flag: '🇮🇱' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'it', label: 'Italiano', flag: '🇮🇹' },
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
          title={label}
          aria-label={label}
        >
          <span className="lang-flag">{flag}</span>
        </button>
      ))}
    </div>
  );
}

export default LanguageSwitcher;
