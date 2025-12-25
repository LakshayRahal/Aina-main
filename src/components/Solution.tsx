import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Zap, Eye, Brain, Shield, Clock, BarChart, CheckCircle, TrendingUp } from 'lucide-react';
import ExpandableCard from './ExpandableCard';
import TextReveal from './TextReveal';

gsap.registerPlugin(ScrollTrigger);

const Solution: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Solution cards stagger animation
    gsap.fromTo('.solution-card', {
      opacity: 0,
      y: 50,
      scale: 0.9
    }, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      stagger: 0.15,
      ease: 'back.out(1.7)',
      scrollTrigger: {
        trigger: '.solution-grid',
        start: 'top 80%'
      }
    });

    // Add hover animations
    const cards = document.querySelectorAll('.solution-card');
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, { scale: 1.05, duration: 0.3, ease: 'power2.out' });
        gsap.to(card.querySelector('.solution-icon'), { rotation: 360, duration: 0.6, ease: 'power2.out' });
      });
      
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { scale: 1, duration: 0.3, ease: 'power2.out' });
        gsap.to(card.querySelector('.solution-icon'), { rotation: 0, duration: 0.6, ease: 'power2.out' });
      });
    });

  }, []);

  const solutions = [
    {
      icon: <Shield className="w-12 h-12 text-blue-500" />,
      title: "Legacy System Integration",
      description: "Works with your existing cameras and infrastructure without costly upgrades. Seamless integration with Sony, Panasonic, Hikvision, and other major brands.",
      details: (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-blue-50 p-3 rounded-lg">
              <h4 className="font-semibold text-blue-900 text-sm">Supported Protocols</h4>
              <p className="text-xs text-blue-700">RTSP, HTTP, ONVIF</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <h4 className="font-semibold text-green-900 text-sm">Setup Time</h4>
              <p className="text-xs text-green-700">Less than 24 hours</p>
            </div>
          </div>
        </div>
      ),
      color: "blue"
    },
    {
      icon: <Brain className="w-12 h-12 text-purple-500" />,
      title: "AI-Powered Analysis",
      description: "Advanced machine learning models detect objects, faces, weapons, and behavioral patterns with 95%+ accuracy.",
      details: (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {['Objects', 'Faces', 'Weapons', 'Behavior', 'Text', 'Audio'].map((item, i) => (
              <div key={i} className="bg-purple-50 p-2 rounded text-center">
                <span className="text-xs font-medium text-purple-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      ),
      color: "purple"
    },
    {
      icon: <Clock className="w-12 h-12 text-green-500" />,
      title: "Real-Time Processing",
      description: "Instant analysis of live footage and historical data for immediate threat detection and response.",
      details: (
        <div className="space-y-3">
          <div className="bg-green-50 p-3 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-green-900">Processing Speed</span>
              <span className="text-sm text-green-700">Real-time</span>
            </div>
          </div>
        </div>
      ),
      color: "green"
    },
    {
      icon: <Zap className="w-12 h-12 text-yellow-500" />,
      title: "Automated Alerts",
      description: "Smart notifications sent to security teams with contextual information and severity levels. Reduce false alarms by 90%.",
      details: (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-yellow-50 p-3 rounded-lg">
              <h4 className="font-semibold text-yellow-900 text-sm">Alert Types</h4>
              <p className="text-xs text-yellow-700">Email, SMS, Dashboard</p>
            </div>
            <div className="bg-red-50 p-3 rounded-lg">
              <h4 className="font-semibold text-red-900 text-sm">Response Time</h4>
              <p className="text-xs text-red-700">Instant notifications</p>
            </div>
          </div>
        </div>
      ),
      color: "yellow"
    },
    {
      icon: <BarChart className="w-12 h-12 text-red-500" />,
      title: "Analytics Dashboard",
      description: "Comprehensive reports, heatmaps, and insights for data-driven security decisions with exportable data.",
      details: (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-red-50 p-3 rounded-lg">
              <h4 className="font-semibold text-red-900 text-sm">Report Types</h4>
              <p className="text-xs text-red-700">Daily, Weekly, Custom</p>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <h4 className="font-semibold text-blue-900 text-sm">Export Formats</h4>
              <p className="text-xs text-blue-700">PDF, Excel, CSV</p>
            </div>
          </div>
        </div>
      ),
      color: "red"
    },
    {
      icon: <Eye className="w-12 h-12 text-cyan-500" />,
      title: "Natural Language Interface",
      description: "Query your surveillance system using plain English questions and get instant answers with video clips.",
      details: (
        <div className="space-y-3">
          <div className="bg-cyan-50 p-3 rounded-lg">
            <h4 className="font-semibold text-cyan-900 text-sm mb-2">Example Queries</h4>
            <div className="space-y-1">
              <p className="text-xs text-cyan-700">"Show me all visitors today"</p>
              <p className="text-xs text-cyan-700">"Find suspicious activity last night"</p>
            </div>
          </div>
        </div>
      ),
      color: "cyan"
    }
  ];

  return (
    <section id="solution" ref={sectionRef} className="py-20 bg-gradient-to-br from-blue-900 via-black to-blue-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-green-500/20 border border-green-400/30 rounded-full px-4 py-2 mb-6">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-300">Our Solution</span>
          </div>

          <TextReveal 
            className="text-4xl md:text-6xl font-bold text-white mb-6"
            stagger={0.05}
          >
            How AINA Solves It
          </TextReveal>
          
          <p className="text-xl text-blue-200 max-w-4xl mx-auto leading-relaxed">
            Transform your surveillance infrastructure into an intelligent security system 
            that thinks, learns, and acts proactively to protect what matters most.
          </p>
        </div>

        <div className="solution-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {solutions.map((solution, index) => (
            <ExpandableCard
              key={index}
              title={solution.title}
              subtitle={solution.description}
              icon={solution.icon}
              className="solution-card"
            >
              {solution.details}
            </ExpandableCard>
          ))}
        </div>

        <div className="text-center">
          <div className="inline-block bg-gradient-to-br from-blue-500/20 to-black/40 rounded-2xl p-8 border border-blue-500/30 max-w-4xl shadow-lg backdrop-blur-sm">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">
              The AINA Advantage
            </h3>
            <p className="text-lg text-blue-200 leading-relaxed mb-6">
              Our AI-first approach reduces false alarms by 90%, increases threat detection by 85%, 
              and enables security teams to focus on prevention rather than reaction.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">90%</div>
                <div className="text-sm text-blue-300">Fewer False Alarms</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-500 mb-2">85%</div>
                <div className="text-sm text-blue-300">Better Detection</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2">24/7</div>
                <div className="text-sm text-blue-300">Continuous Monitoring</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;


