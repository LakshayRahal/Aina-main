import React, { useEffect, useState } from 'react';
import { Menu, X, Shield, ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      '.header-nav',
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 1, delay: 0.5, ease: 'power2.out' }
    );
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header-nav fixed top-0 left-0 right-0 z-50  backdrop-blur-xl  ">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent">
                AINA
              </h1>
              <p className="text-xs text-blue-400 -mt-1">Video Intelligence</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            <a
              href="#solution"
              className="px-4 py-2 text-blue-200 hover:text-white hover:bg-blue-500/20 rounded-lg transition-all duration-200 font-medium"
            >
              Solution
            </a>
            <a
              href="#models"
              className="px-4 py-2 text-blue-200 hover:text-white hover:bg-blue-500/20 rounded-lg transition-all duration-200 font-medium"
            >
              Models
            </a>
            <a
              href="#workflow"
              className="px-4 py-2 text-blue-200 hover:text-white hover:bg-blue-500/20 rounded-lg transition-all duration-200 font-medium"
            >
              How It Works
            </a>
            <a
              href="#faq"
              className="px-4 py-2 text-blue-200 hover:text-white hover:bg-blue-500/20 rounded-lg transition-all duration-200 font-medium"
            >
              FAQ
            </a>
          </div>

          {/* Desktop Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <button className="px-4 py-2 text-blue-200 hover:text-white font-medium transition-colors">
              Sign In
            </button>
            <button className="group px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center space-x-2">
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 text-blue-200 hover:text-white hover:bg-blue-500/20 rounded-lg transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-blue-500/20 shadow-xl">
            <div className="container mx-auto px-6 py-6 space-y-4">
              <a
                href="#solution"
                className="block px-4 py-3 text-blue-200 hover:text-white hover:bg-blue-500/20 rounded-lg transition-colors font-medium"
              >
                Solution
              </a>
              <a
                href="#models"
                className="block px-4 py-3 text-blue-200 hover:text-white hover:bg-blue-500/20 rounded-lg transition-colors font-medium"
              >
                Models
              </a>
              <a
                href="#workflow"
                className="block px-4 py-3 text-blue-200 hover:text-white hover:bg-blue-500/20 rounded-lg transition-colors font-medium"
              >
                How It Works
              </a>
              <a
                href="#faq"
                className="block px-4 py-3 text-blue-200 hover:text-white hover:bg-blue-500/20 rounded-lg transition-colors font-medium"
              >
                FAQ
              </a>
              <div className="pt-4 border-t border-blue-500/20 space-y-3">
                <button className="w-full px-4 py-3 text-blue-200 hover:text-white hover:bg-blue-500/20 rounded-lg transition-colors font-medium text-left">
                  Sign In
                </button>
                <button className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
