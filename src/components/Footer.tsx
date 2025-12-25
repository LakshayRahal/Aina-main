import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Mail, Phone, MapPin, Linkedin, Twitter, Github, ArrowRight, Send } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.fromTo(
      '.footer-content',
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
        },
      }
    );

    // Floating blob animation
    gsap.to('.floating-blob', {
      y: 20,
      x: 10,
      duration: 4,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1,
    });

    gsap.to('.floating-blob-2', {
      y: -15,
      x: -20,
      duration: 6,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1,
    });
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative bg-gradient-to-br from-black via-blue-900/20 to-black overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="floating-blob absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="floating-blob-2 absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-16">
        {/* Contact Form Section */}
        <div className="footer-content bg-black/60 backdrop-blur-sm rounded-3xl shadow-xl border border-blue-500/30 p-8 md:p-12 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-2 mb-6">
                <Send className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-300">Get Started Today</span>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Ready to Transform Your Security?
              </h3>
              <p className="text-xl text-blue-200 mb-8 leading-relaxed">
                Get started with AINA and experience the future of intelligent surveillance.
                Our team will help you deploy a custom solution tailored to your needs.
              </p>
              <div className="space-y-4">
                <div className="flex items-center text-blue-200">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                    <Mail className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="font-medium">contact@aina-security.com</span>
                </div>
                <div className="flex items-center text-blue-200">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mr-4">
                    <Phone className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="font-medium">+1 (555) 123-AINA</span>
                </div>
                <div className="flex items-center text-blue-200">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center mr-4">
                    <MapPin className="w-5 h-5 text-purple-600" />
                  </div>
                  <span className="font-medium">San Francisco, CA</span>
                </div>
              </div>
            </div>

            <div>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="bg-black/40 border border-blue-500/30 rounded-xl px-4 py-3 text-white placeholder-blue-300 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="bg-black/40 border border-blue-500/30 rounded-xl px-4 py-3 text-white placeholder-blue-300 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Company Name"
                  className="w-full bg-black/40 border border-blue-500/30 rounded-xl px-4 py-3 text-white placeholder-blue-300 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
                <textarea
                  rows={4}
                  placeholder="Tell us about your security requirements..."
                  className="w-full bg-black/40 border border-blue-500/30 rounded-xl px-4 py-3 text-white placeholder-blue-300 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                ></textarea>
                <button
                  type="submit"
                  className="group w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-blue-500/25 flex items-center justify-center space-x-2"
                >
                  <span>Request Demo & Consultation</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="footer-content grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <h4 className="text-3xl font-bold text-white">AINA</h4>
                <p className="text-blue-600 font-medium">Video Intelligence</p>
              </div>
            </div>
            <p className="text-blue-200 text-lg leading-relaxed mb-6">
              Empowering smarter surveillance through artificial intelligence.
              Transform your security infrastructure with cutting-edge AI models
              that detect, analyze, and respond to threats in real-time.
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="w-10 h-10 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 hover:text-blue-400 rounded-xl flex items-center justify-center transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 hover:text-blue-400 rounded-xl flex items-center justify-center transition-all duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 hover:text-blue-400 rounded-xl flex items-center justify-center transition-all duration-300"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h5 className="text-xl font-semibold text-white mb-6">Solutions</h5>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-blue-200 hover:text-blue-400 transition-colors font-medium">
                  Object Detection
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-blue-400 transition-colors font-medium">
                  Facial Recognition
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-blue-400 transition-colors font-medium">
                  Behavioral Analysis
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-blue-400 transition-colors font-medium">
                  Text Recognition
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-blue-400 transition-colors font-medium">
                  Audio Processing
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-xl font-semibold text-white mb-6">Company</h5>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-blue-200 hover:text-blue-400 transition-colors font-medium">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-blue-400 transition-colors font-medium">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-blue-400 transition-colors font-medium">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-blue-400 transition-colors font-medium">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-blue-400 transition-colors font-medium">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-content border-t border-blue-500/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-blue-300 text-center md:text-left font-medium">
              © 2025 AINA Video Intelligence. All rights reserved.
            </p>
            <div className="flex items-center mt-4 md:mt-0">
              <span className="text-blue-300 mr-2">Powered by</span>
              <span className="text-blue-600 font-semibold">Advanced AI & Machine Learning</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
