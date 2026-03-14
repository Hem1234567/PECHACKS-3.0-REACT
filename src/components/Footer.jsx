import React from 'react';

const Footer = () => {
  return (
    <>
      {/* footer section */}
    <footer className="footer-container">
      <div className="footer-overlay"></div>

      <div className="footer-content">
        <div className="footer-grid">
          {/*  Left Section  */}
          <div>
            <h2 className="footer-title">PEC Hacks</h2>
            <p className="footer-subtitle">International Hackathon</p>
            <div className="social-icons">
              <a href="https://github.com/thecoding-society" target="_blank" rel="noopener noreferrer"
                aria-label="GitHub" className="social-icon cursor-target">
                <i className="fab fa-github"></i>
              </a>
              <a href="https://x.com/PECHacks" target="_blank" rel="noopener noreferrer" aria-label="Twitter"
                className="social-icon cursor-target">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="https://www.instagram.com/pechacks/" target="_blank" rel="noopener noreferrer"
                aria-label="Instagram" className="social-icon cursor-target">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://www.linkedin.com/company/pec-hacks/" target="_blank" rel="noopener noreferrer"
                aria-label="LinkedIn" className="social-icon cursor-target">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="https://discord.gg/2w2FSTXehQ" target="_blank" rel="noopener noreferrer" aria-label="Discord"
                className="social-icon cursor-target">
                <i className="fab fa-discord"></i>
              </a>
            </div>
          </div>

          {/*  Middle Section  */}
          <div>
            <h3 className="footer-heading">Venue Address</h3>
            <p className="footer-text">
              Panimalar Engineering College,<br />
              Nazarathpettai, Poonamallee,<br />
              Chennai, Tamil Nadu - 600123
            </p>
            <h3 className="footer-heading" style={{ marginTop: "1.5rem" }}>
              Branding Guidelines
            </h3>
            <ul className="footer-list">
              <li>
                <a href="http://assets.pechacks.org/" target="_blank" rel="noopener noreferrer"
                  className="footer-link cursor-target">
                  › PEC Hacks Branding Assets
                </a>
              </li>
            </ul>
          </div>

          {/*  Right Section  */}
          <div>
            <h3 className="footer-heading">Additional Links</h3>
            <ul className="footer-list">
              <li>
                <a href="https://github.com/MLH/mlh-policies/blob/main/code-of-conduct.md" target="_blank"
                  rel="noopener noreferrer" className="footer-link cursor-target">
                  › MLH Code of Conduct
                </a>
              </li>
              <li>
                <a href="https://www.panimalar.ac.in" target="_blank" rel="noopener noreferrer"
                  className="footer-link cursor-target">
                  › College Website
                </a>
              </li>
              <li>
                <a href="https://coding.peccsbs.xyz/" target="_blank" rel="noopener noreferrer"
                  className="footer-link cursor-target">
                  › The Coding Society
                </a>
              </li>
            </ul>
            <h3 className="footer-heading" style={{ marginTop: "1.5rem" }}>
              Past Events
            </h3>
            <ul className="footer-list">
              <li>
                <a href="https://one.pechacks.org/" target="_blank" rel="noopener noreferrer"
                  className="footer-link cursor-target">
                  › Visit 1.0
                </a>
              </li>
              <li>
                <a href="https://two.pechacks.org/" target="_blank" rel="noopener noreferrer"
                  className="footer-link cursor-target">
                  › Visit 2.0
                </a>
              </li>
            </ul>
          </div>

          {/*  Map Section  */}
          <div>
            <h3 className="footer-heading">Location</h3>
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.7920451208224!2d80.07288927484274!3d13.048904887273663!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5261c68a9f3031%3A0xab41c8bdcf32ad47!2sPanimalar%20Engineering%20College!5e0!3m2!1sen!2sin!4v1756634251679!5m2!1sen!2sin"
                width="100%" height="100%" style={{ border: "0" }} allowfullscreen="" loading="lazy"
                referrerpolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
          </div>
        </div>
      </div>

      {/*  Copyright Section  */}
      <div className="copyright">
        <p style={{ fontFamily: "'Teko', sans-serif" }}>
          © <span id="current-year">2025</span> PEC Hacks. All rights reserved.
        </p>
      </div>
    </footer>
    </>
  );
};

export default Footer;
