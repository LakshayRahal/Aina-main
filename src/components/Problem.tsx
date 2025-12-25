import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertTriangle, Camera, Database, Clock, TrendingDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Problem: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Marquee animation
    if (marqueeRef.current) {
      gsap.to(marqueeRef.current, {
        x: '-100%',
        duration: 30,
        ease: 'none',
        repeat: -1
      });
    }

    // Section content animation
    gsap.fromTo('.problem-content', {
      opacity: 0,
      y: 50
    }, {
      opacity: 1,
      y: 0,
      duration: 1,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
      }
    });

    // Problem cards stagger animation
    gsap.fromTo('.problem-card', {
      opacity: 0,
      y: 30,
      scale: 0.9
    }, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.6,
      stagger: 0.2,
      ease: 'back.out(1.7)',
      scrollTrigger: {
        trigger: '.problem-cards',
        start: 'top 80%'
      }
    });

  }, []);

  const problems = [
    {
      icon: <AlertTriangle className="w-8 h-8 text-red-500" />,
      title: "Missed Threats",
      description: "Critical security incidents go undetected in overwhelming amounts of surveillance footage",
      stat: "85% of threats missed"
    },
    {
      icon: <Camera className="w-8 h-8 text-orange-500" />,
      title: "Legacy Systems",
      description: "Outdated security infrastructure lacks intelligent analysis capabilities",
      stat: "70% using legacy tech"
    },
    {
      icon: <Database className="w-8 h-8 text-blue-500" />,
      title: "Data Overload",
      description: "Terabytes of video data with no efficient way to extract actionable insights",
      stat: "99% data unused"
    },
    {
      icon: <Clock className="w-8 h-8 text-purple-500" />,
      title: "Reactive Response",
      description: "Security teams can only respond after incidents occur, not prevent them",
      stat: "Hours to respond"
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-black via-blue-900/20 to-black relative overflow-hidden">
      {/* Marquee Banner */}
      <div className="relative mb-16 overflow-hidden bg-gradient-to-r from-red-500/10 to-orange-500/10 py-4">
        <div ref={marqueeRef} className="flex whitespace-nowrap text-4xl md:text-6xl font-bold text-red-400/40 select-none">
          <span className="mx-8">SURVEILLANCE CHALLENGES</span>
          <span className="mx-8">•</span>
          <span className="mx-8">RAW DATA OVERLOAD</span>
          <span className="mx-8">•</span>
          <span className="mx-8">MISSED THREATS</span>
          <span className="mx-8">•</span>
          <span className="mx-8">LEGACY SYSTEMS</span>
          <span className="mx-8">•</span>
          <span className="mx-8">SURVEILLANCE CHALLENGES</span>
          <span className="mx-8">•</span>
          <span className="mx-8">RAW DATA OVERLOAD</span>
        </div>
      </div>

      <div className="container mx-auto px-6">
        <div className="problem-content text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-red-500/20 border border-red-400/30 rounded-full px-4 py-2 mb-6">
            <TrendingDown className="w-4 h-4 text-red-600" />
            <span className="text-sm font-medium text-red-300">Current State of Security</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            The Challenge
          </h2>
          <p className="text-xl text-blue-200 max-w-4xl mx-auto leading-relaxed">
            Traditional surveillance systems generate massive amounts of data but lack the intelligence 
            to automatically detect, analyze, and respond to security threats in real-time.
          </p>
        </div>

        <div className="problem-cards grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {problems.map((problem, index) => (
            <div key={index} className="problem-card bg-black/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 border border-blue-500/30">
              <div className="mb-6">
                {problem.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">
                {problem.title}
              </h3>
              <p className="text-blue-200 mb-4 leading-relaxed">
                {problem.description}
              </p>
              <div className="inline-flex items-center bg-blue-500/20 rounded-full px-3 py-1">
                <span className="text-sm font-medium text-blue-300">{problem.stat}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <div className="inline-block bg-black/60 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-blue-500/30 max-w-2xl">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl flex items-center justify-center">
                <AlertTriangle className="w-8 h-8 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">
              The Cost of Inefficiency
            </h3>
            <p className="text-lg text-blue-200 leading-relaxed">
              Security teams spend <span className="font-semibold text-red-600">80% of their time</span> manually reviewing footage 
              instead of preventing incidents
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;