import React, { useState, useEffect, useRef } from 'react';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const pathRef = useRef(null);

  useEffect(() => {
    // SVG path length is approx 307.919
    const pathLength = 307.919;
    
    // Set initial dasharray
    if (pathRef.current) {
      pathRef.current.style.strokeDasharray = `${pathLength}, ${pathLength}`;
    }

    let ticking = false;

    const updateProgress = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      
      // Update DOM directly to bypass React render cycle for performance
      if (pathRef.current) {
        const strokeDashoffset = pathLength - (progress * pathLength) / 100;
        pathRef.current.style.strokeDashoffset = strokeDashoffset;
      }
      
      const shouldBeVisible = scrollY > 50;
      setIsVisible(prev => prev !== shouldBeVisible ? shouldBeVisible : prev);
      
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };

    // Passive listener improves scroll perf by assuring browser we won't call preventDefault
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial calculation
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div 
      className={`progress-wrap ${isVisible ? 'active-progress' : ''}`} 
      id="progress-scroll"
      onClick={scrollToTop}
      style={{
        cursor: 'pointer',
        opacity: isVisible ? 1 : 0,
        visibility: isVisible ? 'visible' : 'hidden',
        transform: isVisible ? 'translateY(0)' : 'translateY(15px)',
        transition: 'all 200ms linear'
      }}
    >
      <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
        <path 
          ref={pathRef}
          d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" 
          style={{
            transition: 'stroke-dashoffset 10ms linear'
          }}
        />
      </svg>
    </div>
  );
};

export default ScrollToTop;
