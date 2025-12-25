import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';

interface WordsPreloaderProps {
  words: string[];
  onComplete: () => void;
  duration?: number;
  className?: string;
}

const WordsPreloader: React.FC<WordsPreloaderProps> = ({
  words,
  onComplete,
  duration = 3000,
  className = ""
}) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const wordDuration = duration / words.length;
    
    const interval = setInterval(() => {
      setCurrentWordIndex(prev => {
        if (prev < words.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          // Fade out after showing all words
          setTimeout(() => {
            gsap.to('.preloader-container', {
              opacity: 0,
              scale: 0.8,
              duration: 0.8,
              ease: 'power2.inOut',
              onComplete: () => {
                setIsVisible(false);
                onComplete();
              }
            });
          }, 500);
          return prev;
        }
      });
    }, wordDuration);

    return () => clearInterval(interval);
  }, [words, duration, onComplete]);

  useEffect(() => {
    // Animate word entrance
    gsap.fromTo('.current-word', {
      opacity: 0,
      y: 50,
      scale: 0.8
    }, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.6,
      ease: 'back.out(1.7)'
    });
  }, [currentWordIndex]);

  if (!isVisible) return null;

  return (
    <div className={`preloader-container fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 ${className}`}>
      <div className="text-center">
        <div className="current-word text-4xl md:text-6xl lg:text-8xl font-bold text-white mb-8 tracking-wider">
          {words[currentWordIndex]}
        </div>
        
        {/* Progress Bar */}
        <div className="w-64 h-1 bg-white/20 rounded-full mx-auto overflow-hidden">
          <div 
            className="h-full bg-white rounded-full transition-all duration-300 ease-out"
            style={{ 
              width: `${((currentWordIndex + 1) / words.length) * 100}%` 
            }}
          />
        </div>
        
        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/30 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WordsPreloader;