import { useLanguage } from './LanguageContext';
import '../styles/LanguageSwitcher.css';

const languages = [
  { code: 'he', label: 'עברית', flag: 'il' },
  { code: 'en', label: 'English', flag: 'gb' },
  { code: 'it', label: 'Italiano', flag: 'it' },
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
          <img
            className="lang-flag"
            src={`https://flagcdn.com/w40/${flag}.png`}
            srcSet={`https://flagcdn.com/w80/${flag}.png 2x`}
            alt=""
          />
          <span className="lang-label">{label}</span>
        </button>
      ))}
    </div>
  );
}

export default LanguageSwitcher;
