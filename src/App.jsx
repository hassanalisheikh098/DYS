import { useState, useEffect } from 'react';
import './index.css';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import EditorialSection from './components/EditorialSection';
import CraftsmanshipSection from './components/CraftsmanshipSection';
import Testimonials from './components/Testimonials';
import NewsletterSection from './components/NewsletterSection';
import Footer from './components/Footer';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="bg-white dark:bg-[#0a0a0a] min-h-screen font-display text-slate-900 dark:text-slate-100 antialiased overflow-x-hidden transition-colors duration-300">
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>
        <HeroSection darkMode={darkMode} />
        <EditorialSection />
        <CraftsmanshipSection />
        <Testimonials />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
