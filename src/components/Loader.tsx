// import React from 'react';
// import WordsPreloader from './WordsPreloader';

// const Loader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
//   const words = ['ANALYZE', 'INTERPRET', 'ACT', 'SECURE'];

//   return (
//     <WordsPreloader 
//       words={words}
//       onComplete={onComplete}
//       duration={4000}
//     />
//   );
// };

// export default Loader;


import React, { useEffect, useRef, useState } from 'react';

const Loader = ({ onComplete }) => {
  const taglineRef = useRef(null);
  const taglineSubtitleRef = useRef(null);
  const cinematicIntroRef = useRef(null);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    const tagline = taglineRef.current;
    const taglineSubtitle = taglineSubtitleRef.current;
    const cinematicIntro = cinematicIntroRef.current;

    if (!tagline || !taglineSubtitle || !cinematicIntro) return;

    // Animation timeline
    const animateIntro = async () => {
      // Phase 1: Show main tagline
      setTimeout(() => {
        tagline.style.opacity = '1';
        tagline.style.transition = 'opacity 1.5s ease-out';
      }, 500);

      // Phase 2: Show subtitle
      setTimeout(() => {
        taglineSubtitle.style.opacity = '1';
        taglineSubtitle.style.transition = 'opacity 1.2s ease-out';
      }, 1500);

      // Phase 3: Hold for a moment
      setTimeout(() => {
        // Fade out taglines
        tagline.style.opacity = '0';
        tagline.style.transition = 'opacity 0.8s ease-in';
        taglineSubtitle.style.opacity = '0';
        taglineSubtitle.style.transition = 'opacity 0.8s ease-in';
      }, 3500);

      // Phase 4: Fade out entire intro
      setTimeout(() => {
        cinematicIntro.style.opacity = '0';
        cinematicIntro.style.transition = 'opacity 1s ease-in-out';
        setIsAnimating(false);
      }, 4500);

      // Phase 5: Complete and remove from DOM
      setTimeout(() => {
        if (onComplete) {
          onComplete();
        }
      }, 5500);
    };

    animateIntro();
  }, [onComplete]);

  if (!isAnimating && cinematicIntroRef.current?.style.opacity === '0') {
    return null;
  }

  return (
    <div 
      ref={cinematicIntroRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        background: '#000000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        opacity: 1
      }}
    >
      <div>
        <div 
          ref={taglineRef}
          style={{
            fontSize: 'clamp(2rem, 5vw, 4rem)',
            fontWeight: 700,
            textAlign: 'center',
            color: '#ffffff',
            opacity: 0,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            background: 'linear-gradient(135deg, #ffffff 0%, #888888 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          The Future of Security
        </div>
        <div 
          ref={taglineSubtitleRef}
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.5rem)',
            fontWeight: 600,
            color: '#888888',
            textAlign: 'center',
            marginTop: '20px',
            opacity: 0,
            letterSpacing: '0.2em'
          }}
        >
          Is Here
        </div>
      </div>
    </div>
  );
};

export default Loader;