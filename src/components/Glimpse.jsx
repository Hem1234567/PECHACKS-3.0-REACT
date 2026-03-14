import React from 'react';

const Glimpse = () => {
  return (
    <>
      {/*  Glimpse Section  */}
  <section id="glimpse" className="glimpse-section">
    <div className="glimpse-title">GLIMPSE</div>
    <div className="video-container">
      <iframe width="560" height="315" src="https://www.youtube.com/embed/ldYAX1xME0M?si=SNC_oTtGj66hdb06"
        title="YouTube video player" frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>
  </section>
    </>
  );
};

export default Glimpse;
