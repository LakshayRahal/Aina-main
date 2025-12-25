import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { gsap } from 'gsap';

interface ExpandableCardProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  defaultExpanded?: boolean;
}

const ExpandableCard: React.FC<ExpandableCardProps> = ({
  title,
  subtitle,
  icon,
  children,
  className = "",
  defaultExpanded = false
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      if (isExpanded) {
        gsap.fromTo(contentRef.current, {
          height: 0,
          opacity: 0
        }, {
          height: 'auto',
          opacity: 1,
          duration: 0.5,
          ease: 'power2.out'
        });
      } else {
        gsap.to(contentRef.current, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in'
        });
      }
    }
  }, [isExpanded]);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
    
    // Add a subtle scale animation to the card
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        scale: 0.98,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: 'power2.inOut'
      });
    }
  };

  return (
    <div 
      ref={cardRef}
      className={`bg-black/60 backdrop-blur-sm rounded-2xl border border-blue-500/30 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden ${className}`}
    >
      <button
        onClick={handleToggle}
        className="w-full p-6 text-left flex items-center justify-between hover:bg-blue-500/10 transition-colors duration-200 group"
      >
        <div className="flex items-center space-x-4">
          {icon && (
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-200">
              {icon}
            </div>
          )}
          <div>
            <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors duration-200">
              {title}
            </h3>
            {subtitle && (
              <p className="text-blue-200 text-sm mt-1">{subtitle}</p>
            )}
          </div>
        </div>
        
        <div className="text-blue-300 group-hover:text-blue-400 transition-all duration-200 group-hover:scale-110">
          {isExpanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
        </div>
      </button>
      
      <div 
        ref={contentRef}
        className="overflow-hidden"
        style={{ height: isExpanded ? 'auto' : '0' }}
      >
        <div className="px-6 pb-6 border-t border-blue-500/20">
          <div className="pt-4">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpandableCard;