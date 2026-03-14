import React from 'react';

const Home = () => {
  return (
    <>
      {/* home section starts */}
  <div className="home-main-container" id="home">
    <div className="home-content-wrapper">
      {/*  Title Container  */}
      <div className="home-title-container">
        <h1 className="home-hud-title" id="homeHudTitle">
          PEC&nbsp;HACKS&nbsp;
          <span className="glitch-30" id="glitchElement">
            3.0
            <span aria-hidden="true">3.0</span>
            <span aria-hidden="true">3.0</span>
          </span>
        </h1>
        <p className="home-title-text">DECEMBER 27-28, 2025</p>
        <p className="home-title-text">
          36-hr International Level HACKATHON IN CHENNAI
        </p>
      </div>

      {/*  Content Container (Buttons + Timer)  */}
      <div className="home-content-container">
        {/*  Button Container  */}
        <div className="home-button-container">
          <div className="home-button-row">
            {/*  Visit 2.0 button with blue theme  */}
            <div className="home-galaxy-button">
              <button className="home-space-button home-blue-theme cursor-target"
                >
                <span className="home-backdrop"></span>
                <span className="home-galaxy"></span>
                <label className="home-text" style={{ fontFamily: "'Teko', sans-serif", fontSize: "large" }}>Visit 1.0</label>
              </button>
            </div>
            {/*  Community button with original theme  */}
            <div className="home-galaxy-button">
              <button className="home-space-button cursor-target"
                >
                <span className="home-backdrop"></span>
                <span className="home-galaxy"></span>
                <label className="home-text" style={{ fontFamily: "'Teko', sans-serif", fontSize: "large" }}>Visit 2.0</label>
              </button>
            </div>
          </div>
          {/*  NEW APPLY BUTTONS  */}
          <div className="home-space-btn-wrapper">
            <a href="https://youtu.be/jhfaQ4hmcxc?si=En4RL8fiVibW-luJ" target="_blank" style={{ textDecoration: "none" }}>
              <button className="home-apply-btn college cursor-target">
                Watch 3.0 After Movie
              </button>
            </a>
            {/*  <a href="https://docs.google.com/forms/d/e/1FAIpQLScUTsP3sUL4erhowbtNXd06VNQTKlmz0mFT5ZtV0LwEu3uCsw/viewform"
              target="_blank" style={{ textDecoration: "none" }}>
              <button className="home-apply-btn schools cursor-target">
                High School Form
              </button>
            </a>  */}
          </div>
        </div>

        {/*  Timer Container  */}
        {/*  <div className="home-timer-container">
          <div className="home-timer">
            <div className="home-timer-unit">
              <div className="home-timer-value" style={{ fontFamily: "'Outfit', sans-serif" }} id="homeDays">
                00
              </div>
              <div className="home-timer-label">Days</div>
            </div>
            <div className="home-timer-unit">
              <div className="home-timer-value" style={{ fontFamily: "'Outfit', sans-serif" }} id="homeHours">
                00
              </div>
              <div className="home-timer-label">Hours</div>
            </div>
            <div className="home-timer-unit">
              <div className="home-timer-value" style={{ fontFamily: "'Outfit', sans-serif" }} id="homeMinutes">
                00
              </div>
              <div className="home-timer-label">Minutes</div>
            </div>
            <div className="home-timer-unit">
              <div className="home-timer-value" style={{ fontFamily: "'Outfit', sans-serif" }} id="homeSeconds">
                00
              </div>
              <div className="home-timer-label">Seconds</div>
            </div>
          </div>
        </div>  */}
      </div>
    </div>
  </div>
    </>
  );
};

export default Home;
