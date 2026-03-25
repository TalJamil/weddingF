import { LanguageProvider } from './components/LanguageContext';
import WeddingPage from './pages/WeddingPage';

function App() {
  return (
    <LanguageProvider>
      <WeddingPage />
    </LanguageProvider>
  );
}

export default App;
