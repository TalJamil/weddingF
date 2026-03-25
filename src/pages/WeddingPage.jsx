import { useState, useEffect } from 'react';
import axios from 'axios';
import HeroSection from '../components/HeroSection';
import CountdownTimer from '../components/CountdownTimer';
import EventDetails from '../components/EventDetails';
import RsvpForm from '../components/RsvpForm';
import Footer from '../components/Footer';
import LanguageSwitcher from '../components/LanguageSwitcher';
import SplashScreen from '../components/SplashScreen';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

function WeddingPage() {
  const [siteConfig, setSiteConfig] = useState(null);
  const [showSplash, setShowSplash] = useState(false);
  const [splashDone, setSplashDone] = useState(false);

  useEffect(() => {
    axios.get(`${API_URL}/site-config`)
      .then(res => {
        setSiteConfig(res.data);
        if (res.data.splashEnabled && res.data.splashImageUrl) {
          setShowSplash(true);
        } else {
          setSplashDone(true);
        }
      })
      .catch(() => { setSplashDone(true); });
  }, []);

  const handleSplashFinished = () => {
    setShowSplash(false);
    setSplashDone(true);
  };

  return (
    <div className="wedding-page">
      {showSplash && siteConfig && (
        <SplashScreen config={siteConfig} onFinished={handleSplashFinished} />
      )}
      {splashDone && (
        <>
          <LanguageSwitcher />
          <HeroSection config={siteConfig} />
          <CountdownTimer config={siteConfig} />
          <EventDetails config={siteConfig} />
          <RsvpForm />
          <Footer config={siteConfig} />
        </>
      )}
    </div>
  );
}

export default WeddingPage;
