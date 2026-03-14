import React, { useEffect, useState, useRef } from 'react';

const AnimatedCounter = ({ target, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let startTimestamp = null;
          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            setCount(Math.floor(progress * target));
            if (progress < 1) {
              window.requestAnimationFrame(step);
            }
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [target, duration, hasAnimated]);

  return <div className="stat-number" ref={elementRef}>{count.toLocaleString()}</div>;
};

const About = () => {
  return (
    <>
      {/* About section starts */}
  <section id="about" className="about-section">
    <div className="about-absolute-inset"></div>

    <div className="about-container about-relative-z-10">
      {/*  Header  */}
      <div className="section-heading about-not-selectable">
        <h1 className="heading-shadow about-not-selectable">ABOUT US</h1>
        <h2 className="heading-small">
          <div>
            <div>A</div>
          </div>
          <div>
            <div>B</div>
          </div>
          <div>
            <div>O</div>
          </div>
          <div>
            <div>U</div>
          </div>
          <div>
            <div>T</div>
          </div>
          <div>
            <div style={{ margin: "0px 20px 0px 0px" }}></div>
          </div>
          <div>
            <div>U</div>
          </div>
          <div>
            <div>S</div>
          </div>
        </h2>
      </div>

      {/*  Content  */}
      <div className="about-content">
        <div className="about-content-wrapper">
          <h3 className="about-title">Welcome, Innovators and Change-Makers!</h3>
          <p className="about-para">
            "Welcome to <span className="about-highlight-text">PEC HACKS</span>,
            where innovation meets impact! We are thrilled to invite you to
            this exciting hackathon organized by
            <span className="about-bold-white">
              PANIMALAR ENGINEERING COLLEGE, CHENNAI, TAMILNADU</span>. It is your gateway to a world of possibilities,
            where
            passionate individuals like you come together to unleash their
            creativity, solve real-world challenges, and make a meaningful
            difference."
          </p>

          {/*  Updated Stats Section with Bento Grid  */}
          <section className="about-stats-section">
            <div className="stats-bento-grid">
              {/*  Registrations (Large Box)  */}
              <div className="stat-box stat-box-large">
                <div className="stat-box-content">
                  <div className="stat-icon">
                    <i className="fas fa-user-plus"></i>
                  </div>
                  <AnimatedCounter target={10000} />
                  <span className="stat-plus">+</span>
                  <div className="stat-label">Registrations</div>
                </div>
              </div>

              {/*  Colleges (Small Box)  */}
              <div className="stat-box stat-box-small">
                <div className="stat-box-content">
                  <div className="stat-icon">
                    <i className="fas fa-university"></i>
                  </div>
                  <AnimatedCounter target={360} />
                  <span className="stat-plus">+</span>
                  <div className="stat-label">Colleges</div>
                </div>
              </div>

              {/*  Cities (Small Box)  */}
              <div className="stat-box stat-box-small">
                <div className="stat-box-content">
                  <div className="stat-icon"><i className="fas fa-city"></i></div>
                  <AnimatedCounter target={80} />
                  <span className="stat-plus">+</span>
                  <div className="stat-label">Cities</div>
                </div>
              </div>

              {/*  Hackers (Small Box)  */}
              <div className="stat-box stat-box-small">
                <div className="stat-box-content">
                  <div className="stat-icon"><i className="fas fa-trophy"></i></div>
                  <span className="stat-plus">₹</span>
                  <AnimatedCounter target={40} />
                  <span className="stat-plus">Lakhs +</span>
                  <div className="stat-label">Prize Pool</div>
                </div>
              </div>

              {/*  Projects (Small Box)  */}
              <div className="stat-box stat-box-small">
                <div className="stat-box-content">
                  <div className="stat-icon">
                    <i className="fas fa-lightbulb"></i>
                  </div>
                  <AnimatedCounter target={100} />
                  <span className="stat-plus">+</span>
                  <div className="stat-label">Projects</div>
                </div>
              </div>

              {/*  Prize Pool (Large Box)  */}
              <div className="stat-box stat-box-large">
                <div className="stat-box-content">
                  <div className="stat-icon">
                    <i className="fas fa-user-secret"></i>
                  </div>
                  <AnimatedCounter target={500} />
                  <span className="stat-plus">+</span>
                  <div className="stat-label">Hackers</div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>

    {/*  OUR PATRONS SECTION  */}
    {/*  Header  */}
    <div className="section-heading about-not-selectable">
      <h1 className="heading-shadow about-not-selectable">OUR PATRONS</h1>
      <h2 className="heading-small">
        <div>
          <div>O</div>
        </div>
        <div>
          <div>U</div>
        </div>
        <div>
          <div>R</div>
        </div>
        <div>
          <div style={{ margin: "0px 35px 0px 0px" }}></div>
        </div>
        <div>
          <div>P</div>
        </div>
        <div>
          <div>A</div>
        </div>
        <div>
          <div>T</div>
        </div>
        <div>
          <div>R</div>
        </div>
        <div>
          <div>O</div>
        </div>
        <div>
          <div>N</div>
        </div>
        <div>
          <div>S</div>
        </div>
      </h2>
    </div>

    <div className="about-flex about-flex-col about-gap-30 about-mt-50">
      {/*  Our Patrons Grid  */}
      <div className="about-patrons-grid">
        {/*  Dr. P Chinnadurai  */}
        <div className="about-patron-card">
          <img src="./assets/patrons/chinna-durai.jpg" alt="" className="about-patron-image" />
          <div className="about-patron-info">
            <h3 className="about-patron-name">Dr. P Chinnadurai</h3>
            <p className="about-patron-role">Secretary & Correspondent</p>
          </div>
        </div>

        {/*  Dr. C Sakthi Kumar  */}
        <div className="about-patron-card">
          <img src="./assets/patrons/sakthi-kumar.jpg" alt="" className="about-patron-image" />
          <div className="about-patron-info">
            <h3 className="about-patron-name">Dr. C Sakthi Kumar</h3>
            <p className="about-patron-role">Director</p>
          </div>
        </div>

        {/*  Mrs. C Vijayarajeswari  */}
        <div className="about-patron-card">
          <img src="./assets/patrons/rajeswari-1.jpg" alt="" className="about-patron-image" />
          <div className="about-patron-info">
            <h3 className="about-patron-name">Mrs. C Vijayarajeswari</h3>
            <p className="about-patron-role">Director</p>
          </div>
        </div>

        {/*  Dr. Saranya Sree Sakthi Kumar  */}
        <div className="about-patron-card">
          <img src="./assets/patrons/saranya-sree-sakthi-kumar.jpg" alt="" className="about-patron-image" />
          <div className="about-patron-info">
            <h3 className="about-patron-name">Dr. Saranya Sree Sakthi Kumar</h3>
            <p className="about-patron-role">Director</p>
          </div>
        </div>
      </div>

      {/*  CO PATRONS  */}
      <div className="about-text-center about-mb-30 about-mt-30">
        <h3 className="about-text-4xl about-font-bold about-text-white" style={{ fontFamily: "'Teko', sans-serif" }}>CO PATRONS
        </h3>
      </div>

      {/*  Co Patrons Grid  */}
      <div className="about-patrons-grid about-max-w-600">
        {/*  Dr. K. Mani  */}
        <div className="about-patron-card">
          <img src="./assets/patrons/mani.jpg" alt="" className="about-patron-image" />
          <div className="about-patron-info">
            <h3 className="about-patron-name">Dr.K.Mani</h3>
            <p className="about-patron-role">Principal</p>
          </div>
        </div>

        {/*  Dr.S.Prasanna Devi  */}
        <div className="about-patron-card">
          <img src="./assets/patrons/coa.png" alt="" className="about-patron-image" />
          <div className="about-patron-info">
            <h3 className="about-patron-name">Dr.S.Prasanna Devi</h3>
            <p className="about-patron-role">Chief Academic Officer</p>
          </div>
        </div>
      </div>

      {/*  ORGANIZED BY AND IN ASSOCIATION WITH  */}
      <div className="about-association-container">
        {/*  Organized By Container  */}
        <div className="about-organized-container">
          <h3 className="about-organized-title">ORGANISED BY</h3>
          <div className="about-logo-container">
            <img src="./assets/patrons/image (1).png" alt="" className="about-logo-image" />
            <p className="about-logo-text">Panimalar Engineering College</p>
          </div>
        </div>

        {/*  In Association With Container  */}
        <div className="about-associated-container">
          <h3 className="about-associated-title">IN ASSOCIATION WITH</h3>
          <div className="about-associated-logos">
            <div className="about-associated-logo-item">
              <img src="./assets/patrons/GDGpec.png" alt="" className="about-logo-image" />
              <p className="about-logo-text">Google Developer Groups</p>
            </div>
            <div className="about-associated-logo-item">
              <img src="./assets/patrons/IEEE-LOGO.png" alt="" className="about-logo-image" />
              <p className="about-logo-text">IEEE</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
    </>
  );
};

export default About;
