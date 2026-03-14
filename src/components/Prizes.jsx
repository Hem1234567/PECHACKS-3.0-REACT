import React, { useState } from 'react';

const Prizes = () => {
  const [activeTrackCard, setActiveTrackCard] = useState(null);

  const handleTrackCardClick = (trackId) => {
    if (window.innerWidth <= 900) {
      setActiveTrackCard(activeTrackCard === trackId ? null : trackId);
    }
  };

  return (
    <>
      {/* prizes section */}
  <section id="prize-section">
    {/*  Prizes Header  */}
    <div className="section-heading">
      <h1 className="heading-shadow">PRIZES</h1>
      <h2 className="heading-small">
        <div>
          <div>P</div>
        </div>
        <div>
          <div>R</div>
        </div>
        <div>
          <div>I</div>
        </div>
        <div>
          <div>Z</div>
        </div>
        <div>
          <div>E</div>
        </div>
        <div>
          <div>S</div>
        </div>
      </h2>
    </div>

    <section className="nnprize-podium-section">
      <div className="nnprize-podium-stage">
        {/*  2ND PLACE (Left on Desktop, Middle on Mobile)  */}
        <div className="nnprize-podium-platform nnprize-second-platform">
          <div className="nnprize-award-display">
            <div className="nnprize-award-card-inner">
              <img src="./assets/medals/medal-2.png" className="nnprize-rank-img" alt="Rank 2"
                style={{ width: "50px !important", maxWidth: "50px !important", height: "auto" }} />
              <i className="fas fa-medal nnprize-bg-icon"></i>
              <h2 className="nnprize-award-title">Runner Up</h2>
              <div className="nnprize-award-prize">₹75,000</div>
              <a href="https://devfolio.co/projects/drone-and-iotbased-automated-water-sampling-with-realtime-public-data-6a04"
                className="nnprize-view-btn" target="_blank" rel="noopener noreferrer">View</a>
            </div>
          </div>
        </div>

        {/*  1ST PLACE (Center on Desktop, Top on Mobile)  */}
        <div className="nnprize-podium-platform nnprize-first-platform">
          <div className="nnprize-award-display">
            <div className="nnprize-award-card-inner">
              <img src="./assets/medals/medal-1.png" className="nnprize-rank-img" alt="Rank 1"
                style={{ width: "50px !important", maxWidth: "50px !important", height: "auto" }} />
              <i className="fas fa-trophy nnprize-bg-icon"></i>
              <h2 className="nnprize-award-title">Champion</h2>
              <div className="nnprize-award-prize">₹1,00,000</div>
              <a href="https://devfolio.co/projects/disha-ecosystem-6973" className="nnprize-view-btn"
                target="_blank" rel="noopener noreferrer">View</a>
            </div>
          </div>
        </div>

        {/*  3RD PLACE (Right on Desktop, Bottom on Mobile)  */}
        <div className="nnprize-podium-platform nnprize-third-platform">
          <div className="nnprize-award-display">
            <div className="nnprize-award-card-inner">
              <img src="./assets/medals/medal-3.png" className="nnprize-rank-img" alt="Rank 3"
                style={{ width: "50px !important", maxWidth: "50px !important", height: "auto" }} />
              <i className="fas fa-award nnprize-bg-icon"></i>
              <h2 className="nnprize-award-title">2nd Runner Up</h2>
              <div className="nnprize-award-prize">₹50,000</div>
              <a href="https://devfolio.co/projects/mesht-59ef" className="nnprize-view-btn" target="_blank" rel="noopener noreferrer">View</a>
            </div>
          </div>
        </div>
      </div>
    </section>


    <section className="nnprize-glass-section">
      {/*  Ambient Elements  */}
      <div className="nnprize-fog"></div>
      <div className="nnprize-fog"></div>
      <div className="nnprize-morph-shape"></div>

      <div className="nnprize-glass-content">
        <header className="nnprize-section-header">
          <h2 className="nnprize-section-title">Special Awards</h2>
        </header>

        <div className="nnprize-glass-grid">
          {/*  Special 1: All Girls Team  */}
          <article className="nnprize-glass-card nnprize-girls-card">
            <div className="nnprize-glass-card-header">
              <div className="nnprize-glass-icon-container"><i className="fas fa-venus-double"></i></div>
              <div className="nnprize-glass-number">01</div>
            </div>
            <div className="nnprize-glass-card-content">
              <h3 className="nnprize-glass-card-title">Best All-Girls Team</h3>
              <div className="nnprize-glass-prize-section">
                <span className="nnprize-glass-prize-label">Grand Prize</span>
                <div className="nnprize-glass-prize-amount">₹35,000</div>
              </div>
            </div>
          </article>

          {/*  Special 2: School Team  */}
          <article className="nnprize-glass-card nnprize-school-card">
            <div className="nnprize-glass-card-header">
              <div className="nnprize-glass-icon-container"><i className="fas fa-university"></i></div>
              <div className="nnprize-glass-number">02</div>
            </div>
            <div className="nnprize-glass-card-content">
              <h3 className="nnprize-glass-card-title">High School Track Prize</h3>
              <div className="nnprize-glass-prize-section">
                <span className="nnprize-glass-prize-label">Grand Prize</span>
                <div className="nnprize-glass-prize-amount">₹25,000</div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>


    <section className="nnprize-tech-section">
      <div className="section-heading">
        <h1 className="heading-shadow">TRACK PRIZES</h1>
        <h2 className="heading-small">
          <div>
            <div>T</div>
          </div>
          <div>
            <div>R</div>
          </div>
          <div>
            <div>A</div>
          </div>
          <div>
            <div>C</div>
          </div>
          <div>
            <div>K</div>
          </div>
          <div>
            <div style={{ margin: "0px 20px 0px 0px" }}></div>
          </div>
          <div>
            <div>P</div>
          </div>
          <div>
            <div>R</div>
          </div>
          <div>
            <div>I</div>
          </div>
          <div>
            <div>Z</div>
          </div>
          <div>
            <div>E</div>
          </div>
          <div>
            <div>S</div>
          </div>
        </h2>
      </div>

      <div className="nnprize-track-grid">

        {/*  Track 1: Auth0  */}
        <div 
          className={`nnprize-tech-card nnprize-card-track1 ${activeTrackCard === 1 ? 'nnprize-active-tap' : ''}`}
          onClick={() => handleTrackCardClick(1)}
        >
          <div className="nnprize-corner nnprize-top-left"></div>
          <div className="nnprize-corner nnprize-bottom-right"></div>
          <i className="fas fa-fingerprint nnprize-watermark-icon"></i>
          <div className="nnprize-card-content">
            <div>
              <div className="nnprize-card-label">Track 01</div>
              <h2 className="nnprize-tech-prize-title">Auth0</h2>
              <div className="nnprize-tech-description">
                <strong>Perks:</strong>
                <ul style={{ paddingLeft: "20px", listStyleType: "disc", marginTop: "5px", color: "#ccc" }}>
                  <li>Social login, MFA, passwordless auth</li>
                  <li>Free tier (up to 7,000 active users)</li>
                  <li>Secure AI & web apps easily</li>
                </ul>
              </div>
            </div>
            <div className="nnprize-tech-amount-box">
              <span className="nnprize-tech-amount-val"
                style={{ fontSize: "2rem", whiteSpace: "normal", lineHeight: "1.2" }}>Wireless Headphones</span>
              <span className="nnprize-tech-amount-label">For each team member</span>
            </div>
          </div>
        </div>

        {/*  Track 2: Gemini  */}
        <div 
          className={`nnprize-tech-card nnprize-card-track2 ${activeTrackCard === 2 ? 'nnprize-active-tap' : ''}`}
          onClick={() => handleTrackCardClick(2)}
        >
          <div className="nnprize-corner nnprize-top-left"></div>
          <div className="nnprize-corner nnprize-bottom-right"></div>
          <i className="fab fa-google nnprize-watermark-icon"></i>
          <div className="nnprize-card-content">
            <div>
              <div className="nnprize-card-label">Track 02</div>
              <h2 className="nnprize-tech-prize-title">Google Gemini</h2>
              <div className="nnprize-tech-description">
                <strong>Perks:</strong>
                <ul style={{ paddingLeft: "20px", listStyleType: "disc", marginTop: "5px", color: "#ccc" }}>
                  <li>Advanced AI models (chat, vision, code, UI automation)</li>
                  <li>Powerful API for GenAI apps</li>
                  <li>Seamless integration with Google Cloud</li>
                </ul>
              </div>
            </div>
            <div className="nnprize-tech-amount-box">
              <span className="nnprize-tech-amount-val"
                style={{ fontSize: "1.8rem", whiteSpace: "normal", lineHeight: "1.2" }}>Google Swag Kits</span>
              <span className="nnprize-tech-amount-label">Best Use of Gemini</span>
            </div>
          </div>
        </div>

        {/*  Track 12: Best Use of Kiro  */}
        <div 
          className={`nnprize-tech-card nnprize-card-track12 ${activeTrackCard === 12 ? 'nnprize-active-tap' : ''}`}
          onClick={() => handleTrackCardClick(12)}
        >
          <div className="nnprize-corner nnprize-top-left"></div>
          <div className="nnprize-corner nnprize-bottom-right"></div>
          <i className="fab fa-aws nnprize-watermark-icon"></i>
          <div className="nnprize-card-content">
            <div>
              <div className="nnprize-card-label">Track 12</div>
              <h2 className="nnprize-tech-prize-title">Best Use of Kiro</h2>
              <div className="nnprize-tech-description">
                <strong>Build using the Kiro framework focusing on planning, structure, and clarity.</strong>
                <ul style={{ paddingLeft: "20px", listStyleType: "disc", marginTop: "5px", color: "#ccc" }}>
                  <li>Public GitHub Repo with HERO folder (./kiro/)</li>
                  <li>Demo video demonstrating Kiro usage (Max 5 mins)</li>
                  <li>Authentic use of Kiro for planning/ideation</li>
                </ul>

              </div>
            </div>
            <div className="nnprize-tech-amount-box">
              <span className="nnprize-tech-amount-val" style={{ fontSize: "3rem", lineHeight: "1" }}>$200</span>
              <span className="nnprize-tech-amount-label">MAIN PRIZE</span>
            </div>
          </div>
        </div>

        {/*  Track 3: ElevenLabs  */}
        <div 
          className={`nnprize-tech-card nnprize-card-track3 ${activeTrackCard === 3 ? 'nnprize-active-tap' : ''}`}
          onClick={() => handleTrackCardClick(3)}
        >
          <div className="nnprize-corner nnprize-top-left"></div>
          <div className="nnprize-corner nnprize-bottom-right"></div>
          <i className="fas fa-wave-square nnprize-watermark-icon"></i>
          <div className="nnprize-card-content">
            <div>
              <div className="nnprize-card-label">Track 03</div>
              <h2 className="nnprize-tech-prize-title">ElevenLabs</h2>
              <div className="nnprize-tech-description">
                <strong>Perks:</strong>
                <ul style={{ paddingLeft: "20px", listStyleType: "disc", marginTop: "5px", color: "#ccc" }}>
                  <li>Human-like AI voice generation</li>
                  <li>Text-to-speech & voice agents</li>
                  <li>Emotionally expressive audio</li>
                </ul>
              </div>
            </div>
            <div className="nnprize-tech-amount-box">
              <span className="nnprize-tech-amount-val"
                style={{ fontSize: "2rem", whiteSpace: "normal", lineHeight: "1.2" }}>Wireless Earbuds</span>
              <span className="nnprize-tech-amount-label">For each team member</span>
            </div>
          </div>
        </div>

        {/*  Track 4: OpenRouter  */}
        <div 
          className={`nnprize-tech-card nnprize-card-track4 ${activeTrackCard === 4 ? 'nnprize-active-tap' : ''}`}
          onClick={() => handleTrackCardClick(4)}
        >
          <div className="nnprize-corner nnprize-top-left"></div>
          <div className="nnprize-corner nnprize-bottom-right"></div>
          <i className="fas fa-diagram-project nnprize-watermark-icon"></i>
          <div className="nnprize-card-content">
            <div>
              <div className="nnprize-card-label">Track 04</div>
              <h2 className="nnprize-tech-prize-title">OpenRouter</h2>
              <div className="nnprize-tech-description">
                <strong>Perks:</strong>
                <ul style={{ paddingLeft: "20px", listStyleType: "disc", marginTop: "5px", color: "#ccc" }}>
                  <li>Access multiple AI models (OpenAI, Claude, Llama, etc.) via one API</li>
                  <li>Easy model switching & cost control</li>
                  <li>Unified billing & key management</li>
                </ul>
              </div>
            </div>
            <div className="nnprize-tech-amount-box">
              <span className="nnprize-tech-amount-val"
                style={{ fontSize: "2rem", whiteSpace: "normal", lineHeight: "1.2" }}>Credits / Access</span>
              <span className="nnprize-tech-amount-label">Specifics may vary</span>
            </div>
          </div>
        </div>

        {/*  Track 5: DigitalOcean  */}
        <div 
          className={`nnprize-tech-card nnprize-card-track5 ${activeTrackCard === 5 ? 'nnprize-active-tap' : ''}`}
          onClick={() => handleTrackCardClick(5)}
        >
          <div className="nnprize-corner nnprize-top-left"></div>
          <div className="nnprize-corner nnprize-bottom-right"></div>
          <i className="fab fa-digital-ocean nnprize-watermark-icon"></i>
          <div className="nnprize-card-content">
            <div>
              <div className="nnprize-card-label">Track 05</div>
              <h2 className="nnprize-tech-prize-title">DigitalOcean</h2>
              <div className="nnprize-tech-description">
                <strong>Perks:</strong>
                <ul style={{ paddingLeft: "20px", listStyleType: "disc", marginTop: "5px", color: "#ccc" }}>
                  <li>$200 free cloud credits</li>
                  <li>GPU droplets & AI infrastructure</li>
                  <li>Easy app deployment</li>
                </ul>
              </div>
            </div>
            <div className="nnprize-tech-amount-box">
              <span className="nnprize-tech-amount-val"
                style={{ fontSize: "2rem", whiteSpace: "normal", lineHeight: "1.2" }}>Retro Wireless Mouse</span>
              <span className="nnprize-tech-amount-label">For each team member</span>
            </div>
          </div>
        </div>

        {/*  Track 6: Cloudflare  */}
        <div 
          className={`nnprize-tech-card nnprize-card-track6 ${activeTrackCard === 6 ? 'nnprize-active-tap' : ''}`}
          onClick={() => handleTrackCardClick(6)}
        >
          <div className="nnprize-corner nnprize-top-left"></div>
          <div className="nnprize-corner nnprize-bottom-right"></div>
          <i className="fab fa-cloudflare nnprize-watermark-icon"></i>
          <div className="nnprize-card-content">
            <div>
              <div className="nnprize-card-label">Track 06</div>
              <h2 className="nnprize-tech-prize-title">Cloudflare</h2>
              <div className="nnprize-tech-description">
                <strong>Perks:</strong>
                <ul style={{ paddingLeft: "20px", listStyleType: "disc", marginTop: "5px", color: "#ccc" }}>
                  <li>Cloudflare Workers & Workers AI</li>
                  <li>Serverless hosting, storage, security</li>
                  <li>Global CDN with free tier</li>
                </ul>
              </div>
            </div>
            <div className="nnprize-tech-amount-box">
              <span className="nnprize-tech-amount-val"
                style={{ fontSize: "2rem", whiteSpace: "normal", lineHeight: "1.2" }}>Arduino Kits</span>
              <span className="nnprize-tech-amount-label">For team</span>
            </div>
          </div>
        </div>

        {/*  Track 7: Solana  */}
        <div 
          className={`nnprize-tech-card nnprize-card-track7 ${activeTrackCard === 7 ? 'nnprize-active-tap' : ''}`}
          onClick={() => handleTrackCardClick(7)}
        >
          <div className="nnprize-corner nnprize-top-left"></div>
          <div className="nnprize-corner nnprize-bottom-right"></div>
          <i className="fas fa-coins nnprize-watermark-icon"></i>
          <div className="nnprize-card-content">
            <div>
              <div className="nnprize-card-label">Track 07</div>
              <h2 className="nnprize-tech-prize-title">Solana</h2>
              <div className="nnprize-tech-description">
                <strong>Perks:</strong>
                <ul style={{ paddingLeft: "20px", listStyleType: "disc", marginTop: "5px", color: "#ccc" }}>
                  <li>Ultra-fast blockchain</li>
                  <li>Near-zero transaction fees</li>
                  <li>Ideal for DeFi, games, payments</li>
                </ul>
              </div>
            </div>
            <div className="nnprize-tech-amount-box">
              <span className="nnprize-tech-amount-val"
                style={{ fontSize: "1.8rem", whiteSpace: "normal", lineHeight: "1.2" }}>Ledger Nano S Plus</span>
              <span className="nnprize-tech-amount-label">For each team member</span>
            </div>
          </div>
        </div>

        {/*  Track 8: Aptos  */}
        <div 
          className={`nnprize-tech-card nnprize-card-track8 ${activeTrackCard === 8 ? 'nnprize-active-tap' : ''}`}
          onClick={() => handleTrackCardClick(8)}
        >
          <div className="nnprize-corner nnprize-top-left"></div>
          <div className="nnprize-corner nnprize-bottom-right"></div>
          <i className="fas fa-layer-group nnprize-watermark-icon"></i>
          <div className="nnprize-card-content">
            <div>
              <div className="nnprize-card-label">Track 08</div>
              <h2 className="nnprize-tech-prize-title">Aptos</h2>
              <div className="nnprize-tech-description">
                <strong>Perks:</strong>
                <ul style={{ paddingLeft: "20px", listStyleType: "disc", marginTop: "5px", color: "#ccc" }}>
                  <li>High-performance Layer 1 blockchain</li>
                  <li>Fast transactions with low fees</li>
                  <li>Secure smart contracts using <em>Move language</em></li>
                </ul>
              </div>
            </div>
            <div className="nnprize-tech-amount-box">
              <span className="nnprize-tech-amount-val" style={{ fontSize: "2rem", lineHeight: "1.2" }}>$25</span>
              <span className="nnprize-tech-amount-label">Best use of Aptos</span>
            </div>
          </div>
        </div>

        {/*  Track 9: Orkes  */}
        <div 
          className={`nnprize-tech-card nnprize-card-track9 ${activeTrackCard === 9 ? 'nnprize-active-tap' : ''}`}
          onClick={() => handleTrackCardClick(9)}
        >
          <div className="nnprize-corner nnprize-top-left"></div>
          <div className="nnprize-corner nnprize-bottom-right"></div>
          <i className="fas fa-sitemap nnprize-watermark-icon"></i>
          <div className="nnprize-card-content">
            <div>
              <div className="nnprize-card-label">Track 09</div>
              <h2 className="nnprize-tech-prize-title">Orkes Conductor</h2>
              <div className="nnprize-tech-description">
                <strong>Perks:</strong>
                <ul style={{ paddingLeft: "20px", listStyleType: "disc", marginTop: "5px", color: "#ccc" }}>
                  <li>Powerful <em>workflow orchestration</em> platform</li>
                  <li>Easily build and manage <em>FinTech workflows</em></li>
                  <li>Supports microservices, APIs, and event-driven systems</li>
                </ul>
              </div>
            </div>
            <div className="nnprize-tech-amount-box">
              <span className="nnprize-tech-amount-val" style={{ fontSize: "1.5rem", lineHeight: "1.2" }}>Exclusive Orkes
                swags</span>
              <span className="nnprize-tech-amount-label">& project feature opportunity</span>
            </div>
          </div>
        </div>

        {/*  Track 10: Requestly  */}
        <div 
          className={`nnprize-tech-card nnprize-card-track10 ${activeTrackCard === 10 ? 'nnprize-active-tap' : ''}`}
          onClick={() => handleTrackCardClick(10)}
        >
          <div className="nnprize-corner nnprize-top-left"></div>
          <div className="nnprize-corner nnprize-bottom-right"></div>
          <i className="fas fa-laptop-code nnprize-watermark-icon"></i>
          <div className="nnprize-card-content">
            <div>
              <div className="nnprize-card-label">Track 10</div>
              <h2 className="nnprize-tech-prize-title">Requestly</h2>
              <div className="nnprize-tech-description">
                <strong>Perks:</strong>
                <ul style={{ paddingLeft: "20px", listStyleType: "disc", marginTop: "5px", color: "#ccc" }}>
                  <li>Modify and intercept <em>HTTP/HTTPS requests</em> easily</li>
                  <li>Mock APIs and test frontend without backend changes</li>
                  <li>Boost debugging, testing, and rapid prototyping</li>
                </ul>
              </div>
            </div>
            <div className="nnprize-tech-amount-box">
              <span className="nnprize-tech-amount-val" style={{ fontSize: "1.5rem", lineHeight: "1.2" }}>$200 for Best
                Project</span>
              <span className="nnprize-tech-amount-label">& Swag Kit for Runner-Up</span>
            </div>
          </div>
        </div>

        {/*  Track 11: InsForge  */}
        <div 
          className={`nnprize-tech-card nnprize-card-track11 ${activeTrackCard === 11 ? 'nnprize-active-tap' : ''}`}
          onClick={() => handleTrackCardClick(11)}
        >
          <div className="nnprize-corner nnprize-top-left"></div>
          <div className="nnprize-corner nnprize-bottom-right"></div>
          <i className="fas fa-robot nnprize-watermark-icon"></i>
          <div className="nnprize-card-content">
            <div>
              <div className="nnprize-card-label">Track 11</div>
              <h2 className="nnprize-tech-prize-title">InsForge</h2>
              <div className="nnprize-tech-description">
                <strong>Perks:</strong>
                <ul style={{ paddingLeft: "20px", listStyleType: "disc", marginTop: "5px", color: "#ccc" }}>
                  <li>Instant PostgreSQL, Auth & Storage</li>
                  <li>Auto-generated APIs & Edge Functions</li>
                  <li>Optimized for Cursor, Windsurf & Claude</li>
                </ul>
              </div>
            </div>
            <div className="nnprize-tech-amount-box">
              <span className="nnprize-tech-amount-val" style={{ fontSize: "1.8rem", lineHeight: "1.2" }}>$100</span>
              <span className="nnprize-tech-amount-label">Best use of InsForge</span>
            </div>
          </div>
        </div>


      </div>
    </section>
  </section>
    </>
  );
};

export default Prizes;
