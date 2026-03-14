import React, { useState, useEffect, useRef } from 'react';

const Workshops = () => {
  const [activeDay, setActiveDay] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [contentTransitioning, setContentTransitioning] = useState(false);

  const handleDayChange = (day) => {
    if (day === activeDay || isTransitioning) return;
    setIsTransitioning(true);
    setContentTransitioning(true);
    setTimeout(() => {
      setActiveDay(day);
      setContentTransitioning(false);
      setIsTransitioning(false);
    }, 400);
  };

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        if (activeDay > 1) handleDayChange(activeDay - 1);
      } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        if (activeDay < 6) handleDayChange(activeDay + 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeDay, isTransitioning]);

  return (
    <>
      {/*  WORKSHOPS SECTION HTML  */}
    <section id="workshops-section" className="workshops-section">
      <div className="section-heading">
        <h1 className="heading-shadow">WORKSHOPS</h1>
        <h2 className="heading-small">
          <div>
            <div>W</div>
          </div>
          <div>
            <div>O</div>
          </div>
          <div>
            <div>R</div>
          </div>
          <div>
            <div>K</div>
          </div>
          <div>
            <div>S</div>
          </div>
          <div>
            <div>H</div>
          </div>
          <div>
            <div>O</div>
          </div>
          <div>
            <div>P</div>
          </div>
          <div>
            <div>S</div>
          </div>
        </h2>
      </div>

      <div className="workshop-cosmic-container">

        <div className="workshop-nebula-background">
          <div className="workshop-nebula-1"></div>
          <div className="workshop-nebula-2"></div>
        </div>

        <div className="workshop-wrapper">

          <div className="workshop-card" id="workshopCard">

            <canvas id="starfield" className="workshop-starfield-canvas"></canvas>

            <div className="workshop-card-content">

              <div className={`workshop-content-area ${contentTransitioning ? "workshop-transitioning" : ""}`} id="contentArea">

                {/*  Day 1: December 16, 2025  */}
                <div className={`workshop-content ${activeDay === 1 ? "active" : ""}`} data-day="1">
                  <div className="workshop-header">
                    <div className="workshop-meta-info">
                      <div className="workshop-meta-item">
                        <svg className="workshop-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                          stroke-width="2">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                          <line x1="16" y1="2" x2="16" y2="6"></line>
                          <line x1="8" y1="2" x2="8" y2="6"></line>
                          <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <span>December 16, 2025</span>
                      </div>
                      <span className="workshop-separator">•</span>
                      <div className="workshop-meta-item">
                        <svg className="workshop-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                          stroke-width="2">
                          <circle cx="12" cy="12" r="10"></circle>
                          <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <span>6:00 - 8:00 PM</span>
                      </div>
                    </div>
                    <h2 className="workshop-title">Pitch-perfect: The Art of Pitching Your Product in
                      Hackathons</h2>
                  </div>

                  <div className="workshop-speakers-section">
                    <h3 className="workshop-section-label">SPEAKER</h3>
                    <div className="workshop-speakers-grid">
                      <div className="workshop-speaker-item">
                        <div className="workshop-speaker-image">
                          <img src="./assets/Workshop/keerthana-day-1.jpg" alt="Keerthana M G" />
                        </div>
                        <div className="workshop-speaker-info">
                          <div className="workshop-speaker-name-row">
                            <p className="workshop-speaker-name">Keerthana M G</p>
                            <a href="https://www.linkedin.com/in/keerthana-m-g-12ba59256" target="_blank"
                              rel="noopener noreferrer" className="workshop-linkedin-link cursor-target">
                              <svg className="workshop-icon-tiny" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                stroke-width="2">
                                <path
                                  d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z">
                                </path>
                                <rect x="2" y="9" width="4" height="12"></rect>
                                <circle cx="4" cy="4" r="2"></circle>
                              </svg>
                            </a>
                          </div>
                          <p className="workshop-speaker-role">Backend Engineer, Happyfox</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="workshop-description-section">
                    <p className="workshop-description">Master the art of crafting compelling pitches that
                      win judges over.
                      Learn how to effectively communicate your hackathon project's value, story, and
                      impact in limited
                      timeframes.</p>
                  </div>

                  <div className="workshop-takeaways-section">
                    <h3 className="workshop-section-label">KEY TAKEAWAYS</h3>
                    <ul className="workshop-takeaways-list">
                      <li><span className="workshop-takeaway-bullet">▸</span><span>Crafting compelling
                          narratives for
                          technical products</span></li>
                      <li><span className="workshop-takeaway-bullet">▸</span><span>Structuring pitch decks
                          for maximum
                          impact</span></li>
                      <li><span className="workshop-takeaway-bullet">▸</span><span>Presentation techniques
                          and audience
                          engagement</span></li>
                    </ul>
                  </div>

                  <div className="workshop-actions-section">
                    <a href="https://gdg.community.dev/events/details/google-gdg-on-campus-panimalar-engineering-college-chennai-india-presents-pitch-perfect-the-art-of-pitching-your-product-in-hackathons/"
                      target="_blank" rel="noopener noreferrer" className="workshop-register-button cursor-target">
                      Register Now
                    </a>
                  </div>
                </div>

                {/*  Day 2  */}
                <div className={`workshop-content ${activeDay === 2 ? "active" : ""}`} data-day="2">
                  <div className="workshop-header">
                    <div className="workshop-meta-info">
                      <div className="workshop-meta-item">
                        <svg className="workshop-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                          stroke-width="2">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                          <line x1="16" y1="2" x2="16" y2="6"></line>
                          <line x1="8" y1="2" x2="8" y2="6"></line>
                          <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <span>December 17, 2025</span>
                      </div>
                      <span className="workshop-separator">•</span>
                      <div className="workshop-meta-item">
                        <svg className="workshop-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                          stroke-width="2">
                          <circle cx="12" cy="12" r="10"></circle>
                          <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <span>6:00 - 8:00 PM</span>
                      </div>
                    </div>
                    <h2 className="workshop-title">Design Thinking and Rapid Prototyping</h2>
                  </div>

                  <div className="workshop-speakers-section">
                    <h3 className="workshop-section-label">SPEAKER</h3>
                    <div className="workshop-speakers-grid">
                      <div className="workshop-speaker-item">
                        <div className="workshop-speaker-image">
                          <img src="./assets/Workshop/prajna-day-2.jpg" alt="Prajna R" />
                        </div>
                        <div className="workshop-speaker-info">
                          <div className="workshop-speaker-name-row">
                            <p className="workshop-speaker-name">Prajna R</p>
                          </div>
                          <p className="workshop-speaker-role">IBM</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="workshop-description-section">
                    <p className="workshop-description">Master the principles of design thinking and learn
                      rapid prototyping
                      techniques to transform ideas into tangible solutions during hackathons.</p>
                  </div>

                  <div className="workshop-takeaways-section">
                    <h3 className="workshop-section-label">KEY TAKEAWAYS</h3>
                    <ul className="workshop-takeaways-list">
                      <li><span className="workshop-takeaway-bullet">▸</span><span>Design thinking
                          methodologies</span></li>
                      <li><span className="workshop-takeaway-bullet">▸</span><span>Rapid prototyping
                          frameworks</span></li>
                      <li><span className="workshop-takeaway-bullet">▸</span><span>User-centered design
                          principles</span></li>
                    </ul>
                  </div>

                  <div className="workshop-actions-section">
                    <a href="https://gdg.community.dev/events/details/google-gdg-on-campus-panimalar-engineering-college-chennai-india-presents-design-thinking-and-rapid-prototyping/"
                      target="_blank" rel="noopener noreferrer" className="workshop-register-button cursor-target">
                      Register Now
                    </a>
                  </div>
                </div>

                {/*  Day 3  */}
                <div className={`workshop-content ${activeDay === 3 ? "active" : ""}`} data-day="3">
                  <div className="workshop-header">
                    <div className="workshop-meta-info">
                      <div className="workshop-meta-item">
                        <svg className="workshop-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                          stroke-width="2">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                          <line x1="16" y1="2" x2="16" y2="6"></line>
                          <line x1="8" y1="2" x2="8" y2="6"></line>
                          <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <span>December 18, 2025</span>
                      </div>
                      <span className="workshop-separator">•</span>
                      <div className="workshop-meta-item">
                        <svg className="workshop-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                          stroke-width="2">
                          <circle cx="12" cy="12" r="10"></circle>
                          <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <span>6:00 AM - 7:30 AM</span>
                      </div>
                    </div>
                    <h2 className="workshop-title">Build with Orkes Conductor</h2>
                  </div>

                  <div className="workshop-speakers-section">
                    <h3 className="workshop-section-label">SPEAKER</h3>
                    <div className="workshop-speakers-grid">
                      <div className="workshop-speaker-item">
                        <div className="workshop-speaker-image">
                          <img src="./assets/Workshop/riza-farheen.png" alt="A.S Vinith Aswath" />
                        </div>
                        <div className="workshop-speaker-info">
                          <div className="workshop-speaker-name-row">
                            <p className="workshop-speaker-name">Riza Farheen</p>
                            <a href="https://www.linkedin.com/in/riza-farheen/" target="_blank"
                              rel="noopener noreferrer" className="workshop-linkedin-link cursor-target">
                              <svg className="workshop-icon-tiny" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                stroke-width="2">
                                <path
                                  d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z">
                                </path>
                                <rect x="2" y="9" width="4" height="12"></rect>
                                <circle cx="4" cy="4" r="2"></circle>
                              </svg>
                            </a>
                          </div>
                          <p className="workshop-speaker-role">Developer Advocate, Orkes</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="workshop-description-section">
                    <p className="workshop-description">A quick introduction to building and managing scalable workflows
                      using
                      Orkes Conductor.</p>
                  </div>

                  <div className="workshop-takeaways-section">
                    <h3 className="workshop-section-label">KEY TAKEAWAYS</h3>
                    <ul className="workshop-takeaways-list">
                      <li><span className="workshop-takeaway-bullet">▸</span><span>Basics of workflow orchestration</span>
                      </li>
                      <li><span className="workshop-takeaway-bullet">▸</span><span>Creating and running workflows</span>
                      </li>
                      <li><span className="workshop-takeaway-bullet">▸</span><span>Monitoring and handling failures</span>
                      </li>
                    </ul>
                  </div>

                  <div className="workshop-actions-section">
                    <a href="https://gdg.community.dev/events/details/google-gdg-on-campus-panimalar-engineering-college-chennai-india-presents-build-with-orkes-conductor/"
                      target="_blank" rel="noopener noreferrer" className="workshop-register-button cursor-target">
                      Register Now
                    </a>
                  </div>
                </div>

                {/*  Day 4  */}
                <div className={`workshop-content ${activeDay === 4 ? "active" : ""}`} data-day="4">
                  <div className="workshop-header">
                    <div className="workshop-meta-info">
                      <div className="workshop-meta-item">
                        <svg className="workshop-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                          stroke-width="2">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                          <line x1="16" y1="2" x2="16" y2="6"></line>
                          <line x1="8" y1="2" x2="8" y2="6"></line>
                          <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <span>December 19, 2025</span>
                      </div>
                      <span className="workshop-separator">•</span>
                      <div className="workshop-meta-item">
                        <svg className="workshop-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                          stroke-width="2">
                          <circle cx="12" cy="12" r="10"></circle>
                          <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <span>6:30 - 8:30 PM</span>
                      </div>
                    </div>
                    <h2 className="workshop-title">Harnessing AI & Modern Web Technologies for Building
                      Industry-Grade Portfolio Websites</h2>
                  </div>

                  <div className="workshop-speakers-section">
                    <h3 className="workshop-section-label">SPEAKER</h3>
                    <div className="workshop-speakers-grid">
                      <div className="workshop-speaker-item">
                        <div className="workshop-speaker-image">
                          <img src="./assets/Workshop/Praveen-day-3.png" alt="Praveen Kumar Purushothaman" />
                        </div>
                        <div className="workshop-speaker-info">
                          <div className="workshop-speaker-name-row">
                            <p className="workshop-speaker-name">Praveen Kumar Purushothaman</p>
                            <a href="https://praveen.science/" target="_blank" rel="noopener noreferrer"
                              className="workshop-linkedin-link cursor-target">
                              <svg className="workshop-icon-tiny" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                stroke-width="2">
                                <path
                                  d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z">
                                </path>
                                <rect x="2" y="9" width="4" height="12"></rect>
                                <circle cx="4" cy="4" r="2"></circle>
                              </svg>
                            </a>
                          </div>
                          <p className="workshop-speaker-role">Director of Engineering, Cloudroit</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="workshop-description-section">
                    <p className="workshop-description">Build an industry-ready portfolio using AI,
                      Handlebars templates, JSON
                      content management, and modern deployment tools—all in one hands-on workshop.
                    </p>
                  </div>

                  <div className="workshop-takeaways-section">
                    <h3 className="workshop-section-label">KEY TAKEAWAYS</h3>
                    <ul className="workshop-takeaways-list">
                      <li><span className="workshop-takeaway-bullet">▸</span><span>Ethical AI
                          collaboration in software development</span></li>
                      <li><span className="workshop-takeaway-bullet">▸</span><span>Building JSON-powered
                          editable portfolio templates</span></li>
                      <li><span className="workshop-takeaway-bullet">▸</span><span>Handlebars templating
                          and Node.js dynamic generation</span></li>
                    </ul>
                  </div>

                  <div className="workshop-actions-section">
                    <a href="https://gdg.community.dev/events/details/google-gdg-on-campus-panimalar-engineering-college-chennai-india-presents-harnessing-ai-amp-modern-web-technologies-for-building-industry-grade-portfolio-websites/"
                      target="_blank" rel="noopener noreferrer" className="workshop-register-button cursor-target">
                      Register Now
                    </a>
                  </div>
                </div>

                {/*  Day 5  */}
                <div className={`workshop-content ${activeDay === 5 ? "active" : ""}`} data-day="5">
                  <div className="workshop-header">
                    <div className="workshop-meta-info">
                      <div className="workshop-meta-item">
                        <svg className="workshop-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                          stroke-width="2">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                          <line x1="16" y1="2" x2="16" y2="6"></line>
                          <line x1="8" y1="2" x2="8" y2="6"></line>
                          <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <span>December 20, 2025</span>
                      </div>
                      <span className="workshop-separator">•</span>
                      <div className="workshop-meta-item">
                        <svg className="workshop-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                          stroke-width="2">
                          <circle cx="12" cy="12" r="10"></circle>
                          <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <span>10:00 AM - 12:00 AM</span>
                      </div>
                    </div>
                    <h2 className="workshop-title">How to Solve Any Problem: A Practical Idea-to-MVP
                      Framework for Hackathons
                    </h2>
                  </div>

                  <div className="workshop-speakers-section">
                    <h3 className="workshop-section-label">SPEAKER</h3>
                    <div className="workshop-speakers-grid">
                      <div className="workshop-speaker-item">
                        <div className="workshop-speaker-image">
                          <img src="./assets/Workshop/vinith-day-4.jpg" alt="A.S Vinith Aswath" />
                        </div>
                        <div className="workshop-speaker-info">
                          <div className="workshop-speaker-name-row">
                            <p className="workshop-speaker-name">A.S Vinith Aswath</p>
                            <a href="https://www.linkedin.com/in/vinithaswath-alagarsamy-suresh-0947991a4"
                              target="_blank" rel="noopener noreferrer" className="workshop-linkedin-link cursor-target">
                              <svg className="workshop-icon-tiny" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                stroke-width="2">
                                <path
                                  d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z">
                                </path>
                                <rect x="2" y="9" width="4" height="12"></rect>
                                <circle cx="4" cy="4" r="2"></circle>
                              </svg>
                            </a>
                          </div>
                          <p className="workshop-speaker-role">Senior Software Engineer, Walmart</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="workshop-description-section">
                    <p className="workshop-description">A simple framework to turn ideas into a working MVP quickly during
                      hackathons by focusing on clarity, speed, and impact.</p>
                  </div>

                  <div className="workshop-takeaways-section">
                    <h3 className="workshop-section-label">KEY TAKEAWAYS</h3>
                    <ul className="workshop-takeaways-list">
                      <li><span className="workshop-takeaway-bullet">▸</span><span>Understand the real problem and user
                          need</span></li>
                      <li><span className="workshop-takeaway-bullet">▸</span><span>Develop only the core feature that
                          matters</span></li>
                      <li><span className="workshop-takeaway-bullet">▸</span><span>Test, get feedback, and improve
                          fast</span>
                      </li>
                    </ul>
                  </div>

                  <div className="workshop-actions-section">
                    <a href="https://gdg.community.dev/events/details/google-gdg-on-campus-panimalar-engineering-college-chennai-india-presents-how-to-solve-any-problem-a-practical-idea-to-mvp-framework-for-hackathons/"
                      target="_blank" rel="noopener noreferrer" className="workshop-register-button cursor-target">
                      Register Now
                    </a>
                  </div>
                </div>

                {/*  Day 6  */}
                <div className={`workshop-content ${activeDay === 6 ? "active" : ""}`} data-day="6">
                  <div className="workshop-header">
                    <div className="workshop-meta-info">
                      <div className="workshop-meta-item">
                        <svg className="workshop-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                          stroke-width="2">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                          <line x1="16" y1="2" x2="16" y2="6"></line>
                          <line x1="8" y1="2" x2="8" y2="6"></line>
                          <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <span>December 22, 2025</span>
                      </div>
                      <span className="workshop-separator">•</span>
                      <div className="workshop-meta-item">
                        <svg className="workshop-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                          stroke-width="2">
                          <circle cx="12" cy="12" r="10"></circle>
                          <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <span>7:00 PM - 8:00 PM</span>
                      </div>
                    </div>
                    <h2 className="workshop-title">From Idea to Production: Building a Full-Stack Web App with AI under 30
                      minutes</h2>
                  </div>

                  <div className="workshop-speakers-section">
                    <h3 className="workshop-section-label">SPEAKERS</h3>
                    <div className="workshop-speakers-grid">
                      <div className="workshop-speaker-item" style={{ width: "calc(50% - 1rem)", maxWidth: "none" }}>
                        <div className="workshop-speaker-image">
                          <img src="./assets/Workshop/hang.jpeg.jpg" alt="Hang Huang" />
                        </div>
                        <div className="workshop-speaker-info">
                          <div className="workshop-speaker-name-row">
                            <p className="workshop-speaker-name">Hang Huang</p>
                            <a href="https://www.linkedin.com/in/hang-huang-oliver/" target="_blank"
                              rel="noopener noreferrer" className="workshop-linkedin-link cursor-target">
                              <svg className="workshop-icon-tiny" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                stroke-width="2">
                                <path
                                  d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z">
                                </path>
                                <rect x="2" y="9" width="4" height="12"></rect>
                                <circle cx="4" cy="4" r="2"></circle>
                              </svg>
                            </a>
                          </div>
                          <p className="workshop-speaker-role">CEO & Co-Founder @ InsForge</p>
                        </div>
                      </div>
                      <div className="workshop-speaker-item" style={{ width: "calc(50% - 1rem)", maxWidth: "none" }}>
                        <div className="workshop-speaker-image">
                          <img src="./assets/Workshop/tony.png" alt="Tony Chang" />
                        </div>
                        <div className="workshop-speaker-info">
                          <div className="workshop-speaker-name-row">
                            <p className="workshop-speaker-name">Tony Chang</p>
                            <a href="https://www.linkedin.com/in/tony-chang-0430/" target="_blank"
                              rel="noopener noreferrer" className="workshop-linkedin-link cursor-target">
                              <svg className="workshop-icon-tiny" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                stroke-width="2">
                                <path
                                  d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z">
                                </path>
                                <rect x="2" y="9" width="4" height="12"></rect>
                                <circle cx="4" cy="4" r="2"></circle>
                              </svg>
                            </a>
                          </div>
                          <p className="workshop-speaker-role">CTO & Co-Founder @ InsForge</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="workshop-description-section">
                    <p className="workshop-description">Learn how to go from idea to a production-ready app in minutes using
                      InsForge and Cursor, while understanding how real teams use AI to accelerate.</p>
                  </div>

                  <div className="workshop-takeaways-section">
                    <h3 className="workshop-section-label">KEY TAKEAWAYS</h3>
                    <ul className="workshop-takeaways-list">
                      <li><span className="workshop-takeaway-bullet">▸</span><span>Idea to production-ready app in
                          minutes</span></li>
                      <li><span className="workshop-takeaway-bullet">▸</span><span>Using InsForge and Cursor</span></li>
                      <li><span className="workshop-takeaway-bullet">▸</span><span>How real teams use AI to
                          accelerate</span>
                      </li>
                    </ul>
                  </div>

                  <div className="workshop-actions-section">
                    <a href="https://gdg.community.dev/events/details/google-gdg-on-campus-panimalar-engineering-college-chennai-india-presents-from-idea-to-production-building-a-full-stack-web-app-with-ai-in-under-30-minutes/"
                      className="workshop-register-button cursor-target" style={{ opacity: "0.8", cursor: "default" }}>
                      Register Now
                    </a>
                  </div>
                </div>

              </div>

              <div className="workshop-navigation-column">
                <div className="workshop-day-buttons" id="dayButtons">
                  {[1, 2, 3, 4, 5, 6].map((day) => (
                    <button
                      key={day}
                      className={`workshop-day-button ${activeDay === day ? "workshop-active" : ""}`}
                      onClick={() => handleDayChange(day)}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default Workshops;
