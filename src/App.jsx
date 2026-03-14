import React, { useEffect } from 'react';
import './index.css';

import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Starfield from './components/Starfield';
import Home from './components/Home';
import About from './components/About';
import Gallery from './components/Gallery';
import Glimpse from './components/Glimpse';
import Domains from './components/Domains';
import Timeline from './components/Timeline';
import Prizes from './components/Prizes';
import Judges from './components/Judges';
import Workshops from './components/Workshops';
import Partners from './components/Partners';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ScrollToTop from './components/ScrollToTop';

function App() {
  useEffect(() => {
    // If the external script is loaded in public, we can just let it run.
    // Or we could dynamically inject it if needed.
  }, []);

  return (
    <>
      <CustomCursor />
      <Preloader />
      <Navbar />
      <Starfield />
      <Home />
      <About />
      <Gallery />
      <Glimpse />
      <Domains />
      <Timeline />
      <Prizes />
      <Judges />
      <Workshops />
      <Partners />
      <FAQ />
      <Footer />

      {/* MLH Badge and Scroll to top */}
      <a id="mlh-trust-badge"
        style={{ display: "block", maxWidth: "100px", minWidth: "60px", position: "fixed", right: "50px", top: "0", width: "10%", zIndex: "10000" }}
        href="https://mlh.io/apac?utm_source=apac-hackathon&utm_medium=TrustBadge&utm_campaign=2026-season&utm_content=white"
        target="_blank" rel="noopener noreferrer"><img src="https://s3.amazonaws.com/logged-assets/trust-badge/2026/mlh-trust-badge-2026-white.svg"
          alt="Major" /></a>
          
      <ScrollToTop />
    </>
  );
}

export default App;
