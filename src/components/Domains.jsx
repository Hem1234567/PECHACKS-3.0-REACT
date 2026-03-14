import React from 'react';

const Domains = () => {
  return (
    <>
      {/* domain section starts */}
  <section id="domain-section" className="domains-section">
    <div className="domains-container">
      <div className="section-heading">
        <h1 className="heading-shadow">DOMAINS</h1>
        <h2 className="heading-small">
          <div>
            <div>D</div>
          </div>
          <div>
            <div>O</div>
          </div>
          <div>
            <div>M</div>
          </div>
          <div>
            <div>A</div>
          </div>
          <div>
            <div>I</div>
          </div>
          <div>
            <div>N</div>
          </div>
          <div>
            <div>S</div>
          </div>
        </h2>
      </div>

      <div className="pec-domain-cards-container">
        <div className="pec-domain-cards-wrapper">
          <article className="pec-domain-card">
            <img src="./assets/DOMAINS/006.jpg" alt="Digital Healthcare" className="pec-domain-card__img" />
            <div className="pec-domain-card__data">
              <h2 className="pec-domain-card__title">HEALTHCARE</h2>
            </div>
          </article>

          <article className="pec-domain-card">
            <img src="./assets/DOMAINS/005.jpg" alt="FinTech" className="pec-domain-card__img" />
            <div className="pec-domain-card__data">
              <h2 className="pec-domain-card__title">FINTECH</h2>
            </div>
          </article>

          <article className="pec-domain-card">
            <img src="./assets/DOMAINS/004.jpg" alt="Education Technology" className="pec-domain-card__img" />
            <div className="pec-domain-card__data">
              <h2 className="pec-domain-card__title">EDUTECH</h2>
            </div>
          </article>
          <article className="pec-domain-card">
            <img src="./assets/DOMAINS/003.jpg" alt="Digital Healthcare" className="pec-domain-card__img" />
            <div className="pec-domain-card__data">
              <h2 className="pec-domain-card__title">
                SUSTAINABILITY & GREEN TECH
              </h2>
            </div>
          </article>

          <article className="pec-domain-card">
            <img src="./assets/DOMAINS/001.jpg" alt="FinTech" className="pec-domain-card__img" />
            <div className="pec-domain-card__data">
              <h2 className="pec-domain-card__title">OPEN INNOVATION</h2>
            </div>
          </article>

          <article className="pec-domain-card">
            <img src="./assets/DOMAINS/002.jpg" alt="Education Technology" className="pec-domain-card__img" />
            <div className="pec-domain-card__data">
              <h2 className="pec-domain-card__title">SCHOOL TRACK</h2>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
    </>
  );
};

export default Domains;
