import React, { useEffect, useRef } from 'react';

const Starfield = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const starfieldResizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    starfieldResizeCanvas();

    const starfieldStarCount = 200;
    const starfieldStars = Array.from({ length: starfieldStarCount }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      z: Math.random() * canvas.width,
      speed: Math.random() * 2 + 1,
    }));

    let animationFrameId;

    const starfieldAnimate = () => {
      // Clear with black backgound
      ctx.fillStyle = 'black';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < starfieldStarCount; i++) {
        let star = starfieldStars[i];
        star.z -= star.speed;

        if (star.z <= 0) {
          star.z = canvas.width;
          star.x = Math.random() * canvas.width;
          star.y = Math.random() * canvas.height;
          star.speed = Math.random() * 2 + 1;
        }

        const scale = 500 / star.z;
        const x = (star.x - canvas.width / 2) * scale + canvas.width / 2;
        const y = (star.y - canvas.height / 2) * scale + canvas.height / 2;

        if (x >= 0 && x < canvas.width && y >= 0 && y < canvas.height) {
          const size = (1 - star.z / canvas.width) * 2;
          const opacity = (1 - star.z / canvas.width) * 0.8;

          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(starfieldAnimate);
    };

    starfieldAnimate();

    window.addEventListener('resize', starfieldResizeCanvas);

    return () => {
      window.removeEventListener('resize', starfieldResizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/*  Starfield code starts  */}
      <canvas ref={canvasRef} className="starfield-canvas" id="starfieldCanvas"></canvas>
    </>
  );
};

export default Starfield;
