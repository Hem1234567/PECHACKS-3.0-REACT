import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Add scrolled class when page is scrolled down
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Check initial position
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/*  NAVBAR  */}
      <div className="navbars-container">
        {/*  Mobile Navigation  */}
        <div className={`navbars-mobile ${isMobileMenuOpen ? 'active' : ''}`} id="navbarsMobile">
          <a href="#home" className="navbars-mobile-link cursor-target" onClick={toggleMobileMenu}>HOME</a>
          <a href="#about" className="navbars-mobile-link cursor-target" onClick={toggleMobileMenu}>ABOUT</a>
          <a href="#domain-section" className="navbars-mobile-link cursor-target" onClick={toggleMobileMenu}>DOMAINS</a>
          <a href="#prize-section" className="navbars-mobile-link cursor-target" onClick={toggleMobileMenu}>PRIZES</a>
          <a href="#partners" className="navbars-mobile-link cursor-target" onClick={toggleMobileMenu}>PARTNERS</a>
          <a href="#faq" className="navbars-mobile-link cursor-target" onClick={toggleMobileMenu}>FAQ'S</a>
        </div>

        <nav className={`navbars-main ${isScrolled ? 'scrolled' : ''}`} id="navbarsMain">
          <div className="navbars-logo">
            <img src="./assets/New folder/pechacks-01.png" alt="PEC Hacks Logo" className="navbars-logo-img" />
          </div>

          <div className="navbars-links">
            <a href="#home" className="navbars-link cursor-target">HOME</a>
            <a href="#about" className="navbars-link cursor-target">ABOUT</a>
            <a href="#domain-section" className="navbars-link cursor-target">DOMAINS</a>
            <a href="#prize-section" className="navbars-link cursor-target">PRIZES</a>
            <a href="#partners" className="navbars-link cursor-target">PARTNERS</a>
            <a href="#faq" className="navbars-link cursor-target">FAQ'S</a>
          </div>

          <button 
            className={`navbars-menu-btn ${isMobileMenuOpen ? 'is-open' : ''}`} 
            id="navbarsMenuBtn"
            onClick={toggleMobileMenu}
          >
            <i className="fas fa-bars"></i>
          </button>

          <button 
            className={`navbars-close-btn ${isMobileMenuOpen ? 'is-open' : ''}`} 
            id="navbarsCloseBtn"
            onClick={toggleMobileMenu}
          >
            <i className="fas fa-times"></i>
          </button>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
