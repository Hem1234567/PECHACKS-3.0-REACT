import React, { useState } from 'react';

const faqDataLeft = [
  {
    "question": "Is this Hackathon an online event or offline?",
    "answer": "This is an offline event."
  },
  {
    "question": "Is there any registration fee?",
    "answer": "No, registrations for the event are entirely free of charge."
  },
  {
    "question": "Should you stay on campus overnight?",
    "answer": "Yes, we ask that all participants stay on campus throughout\n                  the hackathon for the best experience."
  },
  {
    "question": "What are the facilities arranged by the organizers?",
    "answer": "We have arranged everything for you, including meals,\n                  comfortable accommodations, and swag."
  },
  {
    "question": "I am a newbie, can I hack?",
    "answer": "Absolutely! Mentors will assist you throughout the event."
  },
  {
    "question": "Does this hackathon cover both software and hardware projects?",
    "answer": "Yes, it includes both software and hardware projects."
  },
  {
    "question": "What is the allowed team size for the hackathon?",
    "answer": "Teams can have up to 5 members. You can participate as a team of 3 to 5 members — however, teams with\n                  more than 5 members are not allowed."
  },
  {
    "question": "Can Arts and Science students participate in this hackathon?",
    "answer": "No, this hackathon is exclusively open to engineering students."
  }
];
const faqDataRight = [
  {
    "question": "What should I bring for the hackathon?",
    "answer": "Bring your student ID, laptops, gadgets, or anything else you\n                  want to work on."
  },
  {
    "question": "Will the hackathon have Wi-Fi facilities?",
    "answer": "Yes, we will provide Wi-Fi throughout the event."
  },
  {
    "question": "Can I participate without a team?",
    "answer": "No, this hackathon is a team event. You can form a team with your friends or other community members\n                  to\n                  participate."
  },
  {
    "question": "Will you sponsor our travel costs?",
    "answer": "No, we do not reimburse travel costs, but accommodation is\n                  provided for those traveling from outside the city."
  },
  {
    "question": "Will there be any mentoring sessions?",
    "answer": "Yes, mentors will guide you throughout the hackathon."
  },
  {
    "question": "Do I need to be a student to participate?",
    "answer": "Yes, this hackathon is open to high school and undergraduate\n                  students."
  },
  {
    "question": "Is inter-college participation allowed?",
    "answer": "Yes, inter-college teams are allowed! Participants from\n                  different colleges can collaborate and form a team together."
  },
  {
    "question": "Are only B.Tech or B.E students eligible to participate?",
    "answer": "No, students pursuing M.Tech or M.E are also eligible to participate in this hackathon."
  }
];

const FAQ = () => {
  const [openLeftIndex, setOpenLeftIndex] = useState(null);
  const [openRightIndex, setOpenRightIndex] = useState(null);

  const toggleLeft = (index) => {
    setOpenLeftIndex(openLeftIndex === index ? null : index);
  };

  const toggleRight = (index) => {
    setOpenRightIndex(openRightIndex === index ? null : index);
  };

  return (
    <>
      <section id="faq" className="faqs-container">
        <div className="section-heading about-not-selectable">
          <h1 className="heading-shadow about-not-selectable">FAQ'S</h1>
          <h2 className="heading-small">
            <div><div>F</div></div>
            <div><div>A</div></div>
            <div><div>Q</div></div>
            <div><div>'</div></div>
            <div><div>S</div></div>
          </h2>
        </div>
        
        <div className="faqs-row">
          {/* Left Column */}
          <div className="faqs-column">
            <div className="faqs-accordion">
              {faqDataLeft.map((faq, index) => (
                <div 
                  key={index} 
                  className={`faqs-accordion-item cursor-target ${openLeftIndex === index ? 'active' : ''}`}
                >
                  <button 
                    className={`faqs-accordion-button ${openLeftIndex === index ? 'active' : ''}`}
                    onClick={() => toggleLeft(index)}
                  >
                    {faq.question}
                    <span className="faqs-accordion-icon">{openLeftIndex === index ? '-' : '+'}</span>
                  </button>
                  <div 
                    className="faqs-accordion-content" 
                    style={{ maxHeight: openLeftIndex === index ? '200px' : '0', overflow: 'hidden', padding: openLeftIndex === index ? '1rem' : '0 1rem', transition: 'all 0.3s ease' }}
                  >
                    <p style={{ margin: 0 }}>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="faqs-column">
            <div className="faqs-accordion">
              {faqDataRight.map((faq, index) => (
                <div 
                  key={index} 
                  className={`faqs-accordion-item cursor-target ${openRightIndex === index ? 'active' : ''}`}
                >
                  <button 
                    className={`faqs-accordion-button ${openRightIndex === index ? 'active' : ''}`}
                    onClick={() => toggleRight(index)}
                  >
                    {faq.question}
                    <span className="faqs-accordion-icon">{openRightIndex === index ? '-' : '+'}</span>
                  </button>
                  <div 
                    className="faqs-accordion-content" 
                    style={{ maxHeight: openRightIndex === index ? '200px' : '0', overflow: 'hidden', padding: openRightIndex === index ? '1rem' : '0 1rem', transition: 'all 0.3s ease' }}
                  >
                    <p style={{ margin: 0 }}>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQ;
