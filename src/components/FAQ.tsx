import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HelpCircle, MessageSquare, Shield, Clock, Database, Zap, Globe, Search, BarChart } from 'lucide-react';
import ExpandableCard from './ExpandableCard';
import TextReveal from './TextReveal';

gsap.registerPlugin(ScrollTrigger);

const FAQ: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.fromTo('.faq-item', {
      opacity: 0,
      y: 30
    }, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.1,
      scrollTrigger: {
        trigger: '.faq-container',
        start: 'top 80%'
      }
    });
  }, []);

  const faqs = [
    {
      icon: <Shield className="w-6 h-6" />,
      question: "How does AINA integrate with existing surveillance systems?",
      answer: (
        <div className="space-y-4">
          <p className="text-gray-600 leading-relaxed">
            AINA is designed to work with your current infrastructure without requiring hardware upgrades. 
            Our software connects to existing cameras through standard protocols (RTSP, HTTP, etc.) and begins analyzing footage immediately.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">Quick Setup</h4>
              <p className="text-sm text-blue-700">Integration typically takes less than 24 hours</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">Zero Downtime</h4>
              <p className="text-sm text-green-700">No disruption to ongoing operations</p>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: <Search className="w-6 h-6" />,
      question: "What types of threats can AINA detect?",
      answer: (
        <div className="space-y-4">
          <p className="text-gray-600 leading-relaxed">
            AINA can identify weapons, suspicious behavior patterns, unauthorized access, crowd anomalies, 
            abandoned objects, facial recognition matches, license plate violations, and much more.
          </p>
          <div className="grid grid-cols-3 gap-3">
            {['Weapons', 'Suspicious Behavior', 'Unauthorized Access', 'Crowd Anomalies', 'Abandoned Objects', 'License Plates'].map((threat, i) => (
              <div key={i} className="bg-gray-50 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-gray-700">{threat}</span>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      icon: <BarChart className="w-6 h-6" />,
      question: "How accurate is the threat detection system?",
      answer: (
        <div className="space-y-4">
          <p className="text-gray-600 leading-relaxed">
            Our AI models achieve 95%+ accuracy in threat detection while reducing false positives by 90% 
            compared to traditional systems.
          </p>
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">95%+</div>
                <div className="text-sm text-gray-600">Detection Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">90%</div>
                <div className="text-sm text-gray-600">Fewer False Positives</div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: <Database className="w-6 h-6" />,
      question: "Can AINA handle both live and archived footage?",
      answer: (
        <div className="space-y-4">
          <p className="text-gray-600 leading-relaxed">
            Yes, AINA processes both real-time camera feeds and historical footage. You can analyze past events, 
            search through archived video using natural language queries, and generate comprehensive reports.
          </p>
          <div className="space-y-2">
            {['Real-time processing', 'Historical analysis', 'Natural language search', 'Comprehensive reporting'].map((feature, i) => (
              <div key={i} className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-600">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      icon: <Shield className="w-6 h-6" />,
      question: "What about data privacy and security compliance?",
      answer: (
        <div className="space-y-4">
          <p className="text-gray-600 leading-relaxed">
            AINA is built with privacy-first principles and complies with GDPR, CCPA, and other major privacy regulations.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">Compliance</h4>
              <p className="text-sm text-green-700">GDPR, CCPA, SOC 2, ISO 27001</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">Security</h4>
              <p className="text-sm text-blue-700">End-to-end encryption, audit trails</p>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: <Clock className="w-6 h-6" />,
      question: "How quickly can AINA be deployed?",
      answer: (
        <div className="space-y-4">
          <p className="text-gray-600 leading-relaxed">
            Most installations are completed within 24-48 hours. Our team handles the entire setup process 
            including system integration, AI model calibration, and staff training.
          </p>
          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="text-center">
                <div className="text-xl font-bold text-green-600">24-48h</div>
                <div className="text-xs text-gray-600">Installation</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-blue-600">1 Week</div>
                <div className="text-xs text-gray-600">Full Optimization</div>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="faq" ref={sectionRef} className="py-20 bg-gradient-to-br from-black via-blue-900/30 to-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-2 mb-6">
            <HelpCircle className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-300">FAQ</span>
          </div>
          
          <TextReveal 
            className="text-4xl md:text-6xl font-bold text-white mb-6"
            stagger={0.05}
          >
            Frequently Asked Questions
          </TextReveal>
          
          <p className="text-xl text-blue-200 max-w-4xl mx-auto">
            Get answers to common questions about AINA's capabilities, 
            deployment, and integration with your existing security infrastructure.
          </p>
        </div>

        <div className="faq-container max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <ExpandableCard
              key={index}
              title={faq.question}
              icon={faq.icon}
              className="faq-item mb-6"
              defaultExpanded={index === 0}
            >
              {faq.answer}
            </ExpandableCard>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-blue-500/20 to-black/40 p-8 rounded-2xl border border-blue-500/30 backdrop-blur-sm">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Still Have Questions?
            </h3>
            <p className="text-blue-200 mb-6">
              Our technical team is ready to discuss your specific security requirements.
            </p>
            <button className="bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
              Schedule a Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;