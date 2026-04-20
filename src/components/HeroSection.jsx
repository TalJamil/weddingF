import '../styles/HeroSection.css';
import { useLanguage } from './LanguageContext';

function HeroSection({ config }) {
  const { t, lang } = useLanguage();
  const tr = (field) => {
    if (lang !== 'he') return config?.translations?.[lang]?.[field] || null;
    return config?.[field];
  };

  return (
    <section className="hero-section">
      <div className="hero-overlay" />

      {/* Cherry blossom decorations */}
      <svg className="flower-decor flower-top-left" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
        <g>
          {/* Branch */}
          <path d="M0 0 Q60 80 120 140 Q150 170 180 210" stroke="#8B4553" strokeWidth="2.5" fill="none" opacity="0.6"/>
          <path d="M50 0 Q80 50 110 100" stroke="#8B4553" strokeWidth="2" fill="none" opacity="0.5"/>
          <path d="M120 140 Q160 130 200 120" stroke="#8B4553" strokeWidth="1.5" fill="none" opacity="0.4"/>
          {/* Large flower 1 */}
          <g transform="translate(60, 50)">
            <ellipse cx="0" cy="-18" rx="12" ry="18" fill="#F4B4C3" opacity="0.85" transform="rotate(0)"/>
            <ellipse cx="0" cy="-18" rx="12" ry="18" fill="#F7C5D0" opacity="0.8" transform="rotate(72)"/>
            <ellipse cx="0" cy="-18" rx="12" ry="18" fill="#F4B4C3" opacity="0.75" transform="rotate(144)"/>
            <ellipse cx="0" cy="-18" rx="12" ry="18" fill="#F9D4DC" opacity="0.8" transform="rotate(216)"/>
            <ellipse cx="0" cy="-18" rx="12" ry="18" fill="#F4B4C3" opacity="0.85" transform="rotate(288)"/>
            <circle cx="0" cy="0" r="6" fill="#E8909E" opacity="0.7"/>
          </g>
          {/* Large flower 2 */}
          <g transform="translate(20, 90)">
            <ellipse cx="0" cy="-16" rx="11" ry="16" fill="#F9D4DC" opacity="0.8" transform="rotate(15)"/>
            <ellipse cx="0" cy="-16" rx="11" ry="16" fill="#F4B4C3" opacity="0.75" transform="rotate(87)"/>
            <ellipse cx="0" cy="-16" rx="11" ry="16" fill="#F9D4DC" opacity="0.8" transform="rotate(159)"/>
            <ellipse cx="0" cy="-16" rx="11" ry="16" fill="#F4B4C3" opacity="0.85" transform="rotate(231)"/>
            <ellipse cx="0" cy="-16" rx="11" ry="16" fill="#F9D4DC" opacity="0.75" transform="rotate(303)"/>
            <circle cx="0" cy="0" r="5" fill="#D4707E" opacity="0.6"/>
          </g>
          {/* Medium flower 3 */}
          <g transform="translate(110, 110)">
            <ellipse cx="0" cy="-14" rx="9" ry="14" fill="#F7C5D0" opacity="0.8" transform="rotate(30)"/>
            <ellipse cx="0" cy="-14" rx="9" ry="14" fill="#F4B4C3" opacity="0.75" transform="rotate(102)"/>
            <ellipse cx="0" cy="-14" rx="9" ry="14" fill="#F9D4DC" opacity="0.8" transform="rotate(174)"/>
            <ellipse cx="0" cy="-14" rx="9" ry="14" fill="#F4B4C3" opacity="0.8" transform="rotate(246)"/>
            <ellipse cx="0" cy="-14" rx="9" ry="14" fill="#F7C5D0" opacity="0.75" transform="rotate(318)"/>
            <circle cx="0" cy="0" r="4.5" fill="#E8909E" opacity="0.6"/>
          </g>
          {/* Small flower 4 */}
          <g transform="translate(90, 30)">
            <ellipse cx="0" cy="-10" rx="7" ry="10" fill="#F9D4DC" opacity="0.7" transform="rotate(10)"/>
            <ellipse cx="0" cy="-10" rx="7" ry="10" fill="#F4B4C3" opacity="0.7" transform="rotate(82)"/>
            <ellipse cx="0" cy="-10" rx="7" ry="10" fill="#F9D4DC" opacity="0.65" transform="rotate(154)"/>
            <ellipse cx="0" cy="-10" rx="7" ry="10" fill="#F4B4C3" opacity="0.7" transform="rotate(226)"/>
            <ellipse cx="0" cy="-10" rx="7" ry="10" fill="#F9D4DC" opacity="0.7" transform="rotate(298)"/>
            <circle cx="0" cy="0" r="3.5" fill="#D4707E" opacity="0.5"/>
          </g>
          {/* Bud */}
          <g transform="translate(160, 170)">
            <ellipse cx="0" cy="-8" rx="5" ry="10" fill="#F4B4C3" opacity="0.7" transform="rotate(20)"/>
            <ellipse cx="0" cy="-8" rx="5" ry="10" fill="#F9D4DC" opacity="0.6" transform="rotate(140)"/>
            <ellipse cx="0" cy="-8" rx="5" ry="10" fill="#F4B4C3" opacity="0.65" transform="rotate(260)"/>
          </g>
          {/* Dots / pollen */}
          <circle cx="40" cy="60" r="2.5" fill="#F4B4C3" opacity="0.5"/>
          <circle cx="130" cy="80" r="2" fill="#E8909E" opacity="0.4"/>
          <circle cx="75" cy="130" r="3" fill="#F9D4DC" opacity="0.45"/>
          <circle cx="145" cy="145" r="2" fill="#F4B4C3" opacity="0.4"/>
          <circle cx="30" cy="40" r="1.5" fill="#E8909E" opacity="0.35"/>
          <circle cx="100" cy="70" r="2" fill="#F9D4DC" opacity="0.4"/>
        </g>
      </svg>

      <svg className="flower-decor flower-top-right" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
        <g transform="scale(-1,1) translate(-300,0)">
          <path d="M0 0 Q60 80 120 140 Q150 170 180 210" stroke="#8B4553" strokeWidth="2.5" fill="none" opacity="0.6"/>
          <path d="M50 0 Q80 50 110 100" stroke="#8B4553" strokeWidth="2" fill="none" opacity="0.5"/>
          <path d="M120 140 Q160 130 200 120" stroke="#8B4553" strokeWidth="1.5" fill="none" opacity="0.4"/>
          <g transform="translate(70, 55)">
            <ellipse cx="0" cy="-17" rx="11" ry="17" fill="#F4B4C3" opacity="0.85" transform="rotate(20)"/>
            <ellipse cx="0" cy="-17" rx="11" ry="17" fill="#F9D4DC" opacity="0.8" transform="rotate(92)"/>
            <ellipse cx="0" cy="-17" rx="11" ry="17" fill="#F4B4C3" opacity="0.75" transform="rotate(164)"/>
            <ellipse cx="0" cy="-17" rx="11" ry="17" fill="#F7C5D0" opacity="0.8" transform="rotate(236)"/>
            <ellipse cx="0" cy="-17" rx="11" ry="17" fill="#F4B4C3" opacity="0.85" transform="rotate(308)"/>
            <circle cx="0" cy="0" r="5.5" fill="#E8909E" opacity="0.7"/>
          </g>
          <g transform="translate(30, 70)">
            <ellipse cx="0" cy="-14" rx="10" ry="14" fill="#F9D4DC" opacity="0.8" transform="rotate(5)"/>
            <ellipse cx="0" cy="-14" rx="10" ry="14" fill="#F4B4C3" opacity="0.75" transform="rotate(77)"/>
            <ellipse cx="0" cy="-14" rx="10" ry="14" fill="#F9D4DC" opacity="0.8" transform="rotate(149)"/>
            <ellipse cx="0" cy="-14" rx="10" ry="14" fill="#F4B4C3" opacity="0.8" transform="rotate(221)"/>
            <ellipse cx="0" cy="-14" rx="10" ry="14" fill="#F9D4DC" opacity="0.75" transform="rotate(293)"/>
            <circle cx="0" cy="0" r="4.5" fill="#D4707E" opacity="0.6"/>
          </g>
          <g transform="translate(120, 120)">
            <ellipse cx="0" cy="-12" rx="8" ry="12" fill="#F7C5D0" opacity="0.75" transform="rotate(25)"/>
            <ellipse cx="0" cy="-12" rx="8" ry="12" fill="#F4B4C3" opacity="0.7" transform="rotate(97)"/>
            <ellipse cx="0" cy="-12" rx="8" ry="12" fill="#F9D4DC" opacity="0.75" transform="rotate(169)"/>
            <ellipse cx="0" cy="-12" rx="8" ry="12" fill="#F4B4C3" opacity="0.7" transform="rotate(241)"/>
            <ellipse cx="0" cy="-12" rx="8" ry="12" fill="#F7C5D0" opacity="0.75" transform="rotate(313)"/>
            <circle cx="0" cy="0" r="4" fill="#E8909E" opacity="0.55"/>
          </g>
          <circle cx="50" cy="45" r="2.5" fill="#F4B4C3" opacity="0.5"/>
          <circle cx="100" cy="90" r="2" fill="#E8909E" opacity="0.4"/>
          <circle cx="140" cy="100" r="2.5" fill="#F9D4DC" opacity="0.4"/>
          <circle cx="85" cy="30" r="2" fill="#F4B4C3" opacity="0.35"/>
        </g>
      </svg>

      <svg className="flower-decor flower-bottom-left" viewBox="0 0 250 250" xmlns="http://www.w3.org/2000/svg">
        <g transform="scale(1,-1) translate(0,-250)">
          <path d="M0 10 Q50 60 100 120" stroke="#8B4553" strokeWidth="2" fill="none" opacity="0.55"/>
          <path d="M30 0 Q60 40 90 80 Q110 110 130 150" stroke="#8B4553" strokeWidth="2.5" fill="none" opacity="0.5"/>
          <g transform="translate(60, 60)">
            <ellipse cx="0" cy="-14" rx="10" ry="14" fill="#F4B4C3" opacity="0.8" transform="rotate(10)"/>
            <ellipse cx="0" cy="-14" rx="10" ry="14" fill="#F9D4DC" opacity="0.75" transform="rotate(82)"/>
            <ellipse cx="0" cy="-14" rx="10" ry="14" fill="#F4B4C3" opacity="0.8" transform="rotate(154)"/>
            <ellipse cx="0" cy="-14" rx="10" ry="14" fill="#F7C5D0" opacity="0.75" transform="rotate(226)"/>
            <ellipse cx="0" cy="-14" rx="10" ry="14" fill="#F4B4C3" opacity="0.8" transform="rotate(298)"/>
            <circle cx="0" cy="0" r="5" fill="#E8909E" opacity="0.65"/>
          </g>
          <g transform="translate(100, 100)">
            <ellipse cx="0" cy="-10" rx="7" ry="10" fill="#F9D4DC" opacity="0.7" transform="rotate(25)"/>
            <ellipse cx="0" cy="-10" rx="7" ry="10" fill="#F4B4C3" opacity="0.65" transform="rotate(97)"/>
            <ellipse cx="0" cy="-10" rx="7" ry="10" fill="#F9D4DC" opacity="0.7" transform="rotate(169)"/>
            <ellipse cx="0" cy="-10" rx="7" ry="10" fill="#F4B4C3" opacity="0.7" transform="rotate(241)"/>
            <ellipse cx="0" cy="-10" rx="7" ry="10" fill="#F9D4DC" opacity="0.65" transform="rotate(313)"/>
            <circle cx="0" cy="0" r="3.5" fill="#D4707E" opacity="0.5"/>
          </g>
          <circle cx="40" cy="40" r="2.5" fill="#F4B4C3" opacity="0.45"/>
          <circle cx="80" cy="90" r="2" fill="#F9D4DC" opacity="0.4"/>
          <circle cx="120" cy="130" r="2" fill="#E8909E" opacity="0.35"/>
        </g>
      </svg>

      <svg className="flower-decor flower-bottom-right" viewBox="0 0 250 250" xmlns="http://www.w3.org/2000/svg">
        <g transform="scale(-1,-1) translate(-250,-250)">
          <path d="M0 10 Q50 60 100 120" stroke="#8B4553" strokeWidth="2" fill="none" opacity="0.55"/>
          <path d="M30 0 Q60 40 90 80 Q110 110 130 150" stroke="#8B4553" strokeWidth="2.5" fill="none" opacity="0.5"/>
          <g transform="translate(55, 55)">
            <ellipse cx="0" cy="-15" rx="10" ry="15" fill="#F4B4C3" opacity="0.8" transform="rotate(15)"/>
            <ellipse cx="0" cy="-15" rx="10" ry="15" fill="#F7C5D0" opacity="0.75" transform="rotate(87)"/>
            <ellipse cx="0" cy="-15" rx="10" ry="15" fill="#F4B4C3" opacity="0.8" transform="rotate(159)"/>
            <ellipse cx="0" cy="-15" rx="10" ry="15" fill="#F9D4DC" opacity="0.75" transform="rotate(231)"/>
            <ellipse cx="0" cy="-15" rx="10" ry="15" fill="#F4B4C3" opacity="0.8" transform="rotate(303)"/>
            <circle cx="0" cy="0" r="5" fill="#E8909E" opacity="0.6"/>
          </g>
          <g transform="translate(95, 95)">
            <ellipse cx="0" cy="-10" rx="7" ry="10" fill="#F9D4DC" opacity="0.7" transform="rotate(30)"/>
            <ellipse cx="0" cy="-10" rx="7" ry="10" fill="#F4B4C3" opacity="0.65" transform="rotate(102)"/>
            <ellipse cx="0" cy="-10" rx="7" ry="10" fill="#F9D4DC" opacity="0.7" transform="rotate(174)"/>
            <ellipse cx="0" cy="-10" rx="7" ry="10" fill="#F4B4C3" opacity="0.65" transform="rotate(246)"/>
            <ellipse cx="0" cy="-10" rx="7" ry="10" fill="#F9D4DC" opacity="0.7" transform="rotate(318)"/>
            <circle cx="0" cy="0" r="3.5" fill="#D4707E" opacity="0.5"/>
          </g>
          <circle cx="35" cy="35" r="2.5" fill="#F4B4C3" opacity="0.45"/>
          <circle cx="75" cy="75" r="2" fill="#F9D4DC" opacity="0.4"/>
          <circle cx="115" cy="125" r="2" fill="#E8909E" opacity="0.35"/>
        </g>
      </svg>

      {/* Side flowers */}
      <svg className="flower-decor flower-mid-left" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 60 Q30 50 60 55 Q80 58 100 70" stroke="#8B4553" strokeWidth="1.5" fill="none" opacity="0.4"/>
        <g transform="translate(50, 50)">
          <ellipse cx="0" cy="-11" rx="7" ry="11" fill="#F4B4C3" opacity="0.7" transform="rotate(0)"/>
          <ellipse cx="0" cy="-11" rx="7" ry="11" fill="#F9D4DC" opacity="0.65" transform="rotate(72)"/>
          <ellipse cx="0" cy="-11" rx="7" ry="11" fill="#F4B4C3" opacity="0.7" transform="rotate(144)"/>
          <ellipse cx="0" cy="-11" rx="7" ry="11" fill="#F9D4DC" opacity="0.65" transform="rotate(216)"/>
          <ellipse cx="0" cy="-11" rx="7" ry="11" fill="#F4B4C3" opacity="0.7" transform="rotate(288)"/>
          <circle cx="0" cy="0" r="4" fill="#E8909E" opacity="0.5"/>
        </g>
        <circle cx="30" cy="45" r="2" fill="#F4B4C3" opacity="0.4"/>
        <circle cx="80" cy="65" r="1.5" fill="#F9D4DC" opacity="0.35"/>
      </svg>

      <svg className="flower-decor flower-mid-right" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <g transform="scale(-1,1) translate(-120,0)">
          <path d="M0 60 Q30 50 60 55 Q80 58 100 70" stroke="#8B4553" strokeWidth="1.5" fill="none" opacity="0.4"/>
          <g transform="translate(50, 50)">
            <ellipse cx="0" cy="-11" rx="7" ry="11" fill="#F4B4C3" opacity="0.7" transform="rotate(0)"/>
            <ellipse cx="0" cy="-11" rx="7" ry="11" fill="#F9D4DC" opacity="0.65" transform="rotate(72)"/>
            <ellipse cx="0" cy="-11" rx="7" ry="11" fill="#F4B4C3" opacity="0.7" transform="rotate(144)"/>
            <ellipse cx="0" cy="-11" rx="7" ry="11" fill="#F9D4DC" opacity="0.65" transform="rotate(216)"/>
            <ellipse cx="0" cy="-11" rx="7" ry="11" fill="#F4B4C3" opacity="0.7" transform="rotate(288)"/>
            <circle cx="0" cy="0" r="4" fill="#E8909E" opacity="0.5"/>
          </g>
          <circle cx="30" cy="45" r="2" fill="#F4B4C3" opacity="0.4"/>
          <circle cx="80" cy="65" r="1.5" fill="#F9D4DC" opacity="0.35"/>
        </g>
      </svg>

      <div className="hero-content">
        {lang === 'he' && (
          <div className="bsd-mark" aria-hidden="true">בס"ד</div>
        )}
        <div className="ornament top-ornament">✦ ✦ ✦</div>
        <p className="hero-subtitle">{tr('heroSubtitle') || t.hero.subtitle}</p>
        <h1 className="couple-names">
          <span className="name">{tr('groomName') || t.hero.name1}</span>
          <span className="ampersand">&</span>
          <span className="name">{tr('brideName') || t.hero.name2}</span>
        </h1>
        <div className="divider">
          <span className="divider-line" />
          <span className="divider-icon">💍</span>
          <span className="divider-line" />
        </div>
        <p className="wedding-date">{config?.weddingDate || t.hero.date}</p>
        <p className="wedding-day">{tr('weddingDay') || t.hero.day}</p>
        <div className="ornament bottom-ornament">✦ ✦ ✦</div>
      </div>
    </section>
  );
}

export default HeroSection;
