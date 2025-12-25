import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
  children: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

const TextReveal: React.FC<TextRevealProps> = ({ 
  children, 
  className = "", 
  delay = 0,
  stagger = 0.02 
}) => {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (textRef.current) {
      const chars = children.split('').map(char => 
        char === ' ' ? '&nbsp;' : char
      );
      
      textRef.current.innerHTML = chars.map(char => 
        `<span class="inline-block transform translate-y-full opacity-0">${char}</span>`
      ).join('');

      const spans = textRef.current.querySelectorAll('span');
      
      gsap.to(spans, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: stagger,
        delay: delay,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      });
    }
  }, [children, delay, stagger]);

  return (
    <div ref={textRef} className={`overflow-hidden ${className}`} />
  );
};

export default TextReveal;