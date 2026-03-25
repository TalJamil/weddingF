import { useState, useEffect, useCallback } from 'react';
import '../styles/SplashScreen.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

function Confetti() {
  const colors = ['#c8a97e', '#F4B4C3', '#E8909E', '#fde68a', '#a78bba', '#6b9f78', '#f9d4dc', '#d4956a'];
  const pieces = Array.from({ length: 60 }, (_, i) => {
    const color = colors[i % colors.length];
    const left = Math.random() * 100;
    const delay = Math.random() * 0.5;
    const duration = 2 + Math.random() * 2;
    const size = 6 + Math.random() * 8;
    const rotation = Math.random() * 360;
    const shape = i % 3; // 0=square, 1=circle, 2=rectangle
    return { color, left, delay, duration, size, rotation, shape, id: i };
  });

  return (
    <div className="confetti-container">
      {pieces.map(p => (
        <div
          key={p.id}
          className={`confetti-piece shape-${p.shape}`}
          style={{
            backgroundColor: p.color,
            left: `${p.left}%`,
            width: p.shape === 2 ? p.size * 0.5 : p.size,
            height: p.shape === 2 ? p.size * 1.5 : p.size,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            transform: `rotate(${p.rotation}deg)`,
          }}
        />
      ))}
    </div>
  );
}

function Fireworks() {
  const colors = ['#c8a97e', '#fde68a', '#fff5cc', '#F4B4C3', '#ffe0a0', '#ffffff', '#f9d4dc', '#e8c87e'];
  const fountainCount = 6;
  const fountains = Array.from({ length: fountainCount }, (_, i) => {
    const x = 8 + (i * (84 / (fountainCount - 1)));
    return { x, id: i };
  });

  const sparks = Array.from({ length: 80 }, (_, i) => {
    const fountainIdx = i % fountainCount;
    const x = fountains[fountainIdx].x;
    const color = colors[i % colors.length];
    const spreadX = (Math.random() - 0.5) * 30;
    const height = 30 + Math.random() * 55;
    const delay = Math.random() * 2;
    const duration = 0.8 + Math.random() * 1;
    const size = 2 + Math.random() * 3;
    return { x, spreadX, height, delay, duration, size, color, id: i };
  });

  return (
    <div className="fireworks-container">
      {fountains.map(f => (
        <div
          key={f.id}
          className="fountain-base"
          style={{ left: `${f.x}%` }}
        />
      ))}
      {sparks.map(s => (
        <div
          key={s.id}
          className="fountain-spark"
          style={{
            left: `${s.x}%`,
            '--spread-x': `${s.spreadX}px`,
            '--height': `${s.height}vh`,
            backgroundColor: s.color,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

function SplashScreen({ config, onFinished }) {
  const [phase, setPhase] = useState('showing'); // showing | opening | confetti | done
  const duration = (config?.splashDuration || 3) * 1000;
  const animation = config?.splashAnimation || 'curtain';
  const showConfetti = config?.splashConfetti !== false;
  const showFireworks = config?.splashFireworks === true;
  const imageUrl = config?.splashImageUrl ? `${API_URL}${config.splashImageUrl}` : null;

  const startOpening = useCallback(() => {
    setPhase('opening');
    setTimeout(() => {
      if (showConfetti || showFireworks) {
        setPhase('confetti');
        setTimeout(() => {
          setPhase('done');
          onFinished();
        }, 2500);
      } else {
        setPhase('done');
        onFinished();
      }
    }, 1200);
  }, [showConfetti, onFinished]);

  useEffect(() => {
    const timer = setTimeout(startOpening, duration);
    return () => clearTimeout(timer);
  }, [duration, startOpening]);

  if (phase === 'done') return null;

  return (
    <div className={`splash-screen anim-${animation} phase-${phase}`}>
      {/* Splash Content */}
      {animation === 'curtain' ? (
        <>
          <div className="curtain curtain-left">
            {imageUrl && <div className="curtain-img" style={{ backgroundImage: `url(${imageUrl})` }} />}
            {!imageUrl && <div className="curtain-fallback" />}
          </div>
          <div className="curtain curtain-right">
            {imageUrl && <div className="curtain-img" style={{ backgroundImage: `url(${imageUrl})` }} />}
            {!imageUrl && <div className="curtain-fallback" />}
          </div>
        </>
      ) : animation === 'split' ? (
        <>
          {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map(pos => (
            <div key={pos} className={`split-piece split-${pos}`}>
              {imageUrl ? (
                <div className="split-img" style={{ backgroundImage: `url(${imageUrl})` }} />
              ) : (
                <div className="curtain-fallback" />
              )}
            </div>
          ))}
        </>
      ) : (
        <div className="splash-panel">
          {imageUrl ? (
            <img src={imageUrl} alt="splash" className="splash-full-img" />
          ) : (
            <div className="splash-fallback-content">
              <div className="splash-ornament">✦ ✦ ✦</div>
              <h2>{config?.groomName || 'טל'} & {config?.brideName || 'רבקה'}</h2>
              <div className="splash-ornament">✦ ✦ ✦</div>
            </div>
          )}
        </div>
      )}

      {/* Confetti overlay */}
      {phase === 'confetti' && showConfetti && <Confetti />}

      {/* Fireworks overlay */}
      {phase === 'confetti' && showFireworks && <Fireworks />}
    </div>
  );
}

export default SplashScreen;
