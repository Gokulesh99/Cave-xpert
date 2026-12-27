import './styles/global.css';
import { Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Story from './components/Story';
import Quote from './components/Quote';
import Philosophy from './components/Philosophy';
import Platforms from './components/Platforms';
import CTA from './components/CTA';
import Footer from './components/Footer';
import PrivacyPolicy from './components/PrivacyPolicy';
import AdPopup from './components/AdPopup';
import ComingSoonPopup from './components/ComingSoonPopup';

function Home() {
  return (
    <>
      <AdPopup />
      <Hero />
      <Stats />
      <Story />
      <Quote />
      <Philosophy />
      <Platforms />
      <CTA />
    </>
  );
}

export default function App() {
  const location = useLocation();

  const hideLayout = location.pathname === '/privacy-policy';

  return (
    <>
      {!hideLayout && <Navbar />}

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        </Routes>
      </main>

      {!hideLayout && <Footer />}

      <ComingSoonPopup />
    </>
  );
}
