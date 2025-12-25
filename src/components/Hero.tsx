// import React, { useEffect, useRef } from 'react';
// import { gsap } from 'gsap';
// import { Play, ArrowRight, Sparkles, Zap, Shield } from 'lucide-react';
// import Scene3D from './Scene3D';
// import VideoPlayer from './VideoPlayer';
// import TextReveal from './TextReveal';

// const Hero: React.FC = () => {
//   const heroRef = useRef<HTMLElement>(null);
//   const titleRef = useRef<HTMLHeadingElement>(null);
//   const subtitleRef = useRef<HTMLParagraphElement>(null);
//   const ctaRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const tl = gsap.timeline({ delay: 2 });
    
//     tl.from(subtitleRef.current, {
//       duration: 1,
//       opacity: 0,
//       y: 30,
//       ease: 'power2.out'
//     })
//     .from(ctaRef.current, {
//       duration: 1,
//       opacity: 0,
//       y: 30,
//       ease: 'power2.out'
//     }, '-=0.3');

//     // Floating animation for feature cards
//     gsap.to('.feature-card', {
//       y: 10,
//       duration: 3,
//       ease: 'power2.inOut',
//       yoyo: true,
//       repeat: -1,
//       stagger: 0.5
//     });

//   }, []);

//   return (
//     <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-br from-black via-blue-900 to-black">
//       {/* Video Background with Player */}
//       <div className="absolute inset-0 z-0">
//         <VideoPlayer
//           src="https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
//           autoPlay={true}
//           muted={true}
//           loop={true}
//           className="w-full h-full"
//         />
//         <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-blue-900/50 to-black/80"></div>
//       </div>
      
//       {/* 3D Scene Overlay */}
//       <div className="absolute inset-0 z-10 opacity-30">
//         <Scene3D />
//       </div>
      
//       {/* Background Elements */}
//       <div className="absolute inset-0 overflow-hidden z-20">
//         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/30 to-blue-700/20 rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-br from-blue-600/20 to-black/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-blue-500/20 to-black/10 rounded-full blur-3xl"></div>
//       </div>

//       {/* Grid Pattern */}
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:14px_24px] z-20"></div>

//       <div className="relative z-30 container mx-auto px-6">
//         <div className="max-w-6xl mx-auto text-center">
//           {/* Badge */}
//           <div className="inline-flex items-center space-x-2 bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 rounded-full px-4 py-2 mb-8 shadow-lg">
//             <Sparkles className="w-4 h-4 text-blue-600" />
//             <span className="text-sm font-medium text-blue-300">AI-Powered Video Intelligence</span>
//             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
//           </div>

//           {/* Main Title */}
//           <div className="mb-6">
//             <TextReveal 
//               className="text-6xl md:text-8xl lg:text-9xl font-bold bg-gradient-to-r from-white via-blue-300 to-blue-100 bg-clip-text text-transparent tracking-tight leading-none drop-shadow-lg text-center"
//               delay={1.5}
//               stagger={0.1}
//             >
//               AINA
//             </TextReveal>
//           </div>

//           {/* Subtitle */}
//           <div ref={subtitleRef}>
//             <TextReveal 
//               className="text-2xl md:text-3xl lg:text-4xl text-white mb-4 font-light drop-shadow-md text-center"
//               delay={2.5}
//               stagger={0.05}
//             >
//               Transform Surveillance with AI
//             </TextReveal>
//           </div>

//           <p className="text-lg md:text-xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed drop-shadow-sm">
//             Intelligent video analysis that detects threats, recognizes faces, and provides real-time insights 
//             from your existing security infrastructure.
//           </p>

//           {/* CTA Buttons */}
//           <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
//             <button className="group bg-gradient-to-r from-blue-600 to-blue-800 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 flex items-center space-x-3 hover:from-blue-700 hover:to-blue-900">
//               <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
//               <span>Watch Demo</span>
//             </button>
//             <button className="group bg-black/30 backdrop-blur-sm border border-blue-500/30 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-black/50 hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center space-x-3">
//               <span>Learn More</span>
//               <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//             </button>
//           </div>

//           {/* Feature Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
//             <div className="feature-card bg-black/40 backdrop-blur-sm border border-blue-500/30 rounded-2xl p-6 hover:bg-black/60 hover:shadow-xl transition-all duration-300">
//               <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 mx-auto">
//                 <Shield className="w-6 h-6 text-white" />
//               </div>
//               <h3 className="text-lg font-semibold text-white mb-2">Real-Time Detection</h3>
//               <p className="text-blue-200 text-sm">Instant threat identification and automated alerts</p>
//             </div>

//             <div className="feature-card bg-black/40 backdrop-blur-sm border border-blue-500/30 rounded-2xl p-6 hover:bg-black/60 hover:shadow-xl transition-all duration-300">
//               <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center mb-4 mx-auto">
//                 <Zap className="w-6 h-6 text-white" />
//               </div>
//               <h3 className="text-lg font-semibold text-white mb-2">Legacy Integration</h3>
//               <p className="text-blue-200 text-sm">Works with existing cameras and infrastructure</p>
//             </div>

//             <div className="feature-card bg-black/40 backdrop-blur-sm border border-blue-500/30 rounded-2xl p-6 hover:bg-black/60 hover:shadow-xl transition-all duration-300">
//               <div className="w-12 h-12 bg-gradient-to-br from-blue-700 to-blue-900 rounded-xl flex items-center justify-center mb-4 mx-auto">
//                 <Sparkles className="w-6 h-6 text-white" />
//               </div>
//               <h3 className="text-lg font-semibold text-white mb-2">Natural Language</h3>
//               <p className="text-blue-200 text-sm">Query your footage using plain English</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero



// import React, { useEffect, useRef } from 'react';
// import { Play, ArrowRight, Sparkles, Zap, Shield } from 'lucide-react';

// const Hero = () => {
//   const heroRef = useRef(null);
//   const titleRef = useRef(null);
//   const subtitleRef = useRef(null);
//   const ctaRef = useRef(null);
//   const cardsRef = useRef([]);

//   useEffect(() => {
//     // Title animation
//     if (titleRef.current) {
//       titleRef.current.style.transform = 'translateY(50px)';
//       titleRef.current.style.opacity = '0';
      
//       setTimeout(() => {
//         titleRef.current.style.transition = 'all 1.5s ease-out';
//         titleRef.current.style.transform = 'translateY(0)';
//         titleRef.current.style.opacity = '1';
//       }, 500);
//     }

//     // Subtitle animation
//     if (subtitleRef.current) {
//       subtitleRef.current.style.transform = 'translateY(30px)';
//       subtitleRef.current.style.opacity = '0';
      
//       setTimeout(() => {
//         subtitleRef.current.style.transition = 'all 1s ease-out';
//         subtitleRef.current.style.transform = 'translateY(0)';
//         subtitleRef.current.style.opacity = '1';
//       }, 1200);
//     }

//     // CTA buttons animation
//     if (ctaRef.current) {
//       ctaRef.current.style.transform = 'translateY(30px)';
//       ctaRef.current.style.opacity = '0';
      
//       setTimeout(() => {
//         ctaRef.current.style.transition = 'all 1s ease-out';
//         ctaRef.current.style.transform = 'translateY(0)';
//         ctaRef.current.style.opacity = '1';
//       }, 1800);
//     }

//     // Cards animation
//     cardsRef.current.forEach((card, index) => {
//       if (card) {
//         card.style.transform = 'translateY(50px)';
//         card.style.opacity = '0';
        
//         setTimeout(() => {
//           card.style.transition = 'all 0.8s ease-out';
//           card.style.transform = 'translateY(0)';
//           card.style.opacity = '1';
//         }, 2200 + (index * 200));
//       }
//     });

//     // Floating animation for feature cards
//     const floatingAnimation = () => {
//       cardsRef.current.forEach((card, index) => {
//         if (card) {
//           const delay = index * 1000;
//           setTimeout(() => {
//             setInterval(() => {
//               card.style.transition = 'transform 3s ease-in-out';
//               card.style.transform = 'translateY(-10px)';
              
//               setTimeout(() => {
//                 card.style.transform = 'translateY(0px)';
//               }, 1500);
//             }, 3000);
//           }, delay);
//         }
//       });
//     };

//     setTimeout(floatingAnimation, 3000);
//   }, []);

//   return (
//     <section 
//       ref={heroRef} 
//       className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
//       style={{
//         background: 'linear-gradient(135deg, #000000 0%, #0a0a1a 25%, #1a1a2e 50%, #0a0a1a 75%, #000000 100%)'
//       }}
//     >
//       {/* Background Elements */}
//       <div className="absolute inset-0 overflow-hidden z-10">
//         <div 
//           className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
//           style={{
//             background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)',
//             animation: 'pulse 4s ease-in-out infinite'
//           }}
//         ></div>
//         <div 
//           className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-15"
//           style={{
//             background: 'radial-gradient(circle, rgba(29, 78, 216, 0.3) 0%, transparent 70%)',
//             animation: 'pulse 4s ease-in-out infinite 2s'
//           }}
//         ></div>
//         <div 
//           className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-10"
//           style={{
//             background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%)'
//           }}
//         ></div>
//       </div>

//       {/* Grid Pattern */}
//       <div 
//         className="absolute inset-0 z-20 opacity-30"
//         style={{
//           backgroundImage: `
//             linear-gradient(to right, rgba(59, 130, 246, 0.1) 1px, transparent 1px),
//             linear-gradient(to bottom, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
//           `,
//           backgroundSize: '50px 50px'
//         }}
//       ></div>

//       <div className="relative z-30 container mx-auto px-6">
//         <div className="max-w-6xl mx-auto text-center">
//           {/* Badge */}
//           <div className="inline-flex items-center space-x-2 bg-black/30 backdrop-blur-sm border border-blue-500/30 rounded-full px-4 py-2 mb-8 shadow-lg">
//             <Sparkles className="w-4 h-4 text-blue-400" />
//             <span className="text-sm font-medium text-blue-300">AI-Powered Video Intelligence</span>
//             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
//           </div>

//           {/* Main Title */}
//           <div className="mb-6">
//             <h1 
//               ref={titleRef}
//               className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-none drop-shadow-lg text-center"
//               style={{
//                 background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #60a5fa 100%)',
//                 WebkitBackgroundClip: 'text',
//                 WebkitTextFillColor: 'transparent',
//                 backgroundClip: 'text'
//               }}
//             >
//               AINA
//             </h1>
//           </div>

//           {/* Subtitle */}
//           <div ref={subtitleRef}>
//             <h2 className="text-2xl md:text-3xl lg:text-4xl text-white mb-4 font-light drop-shadow-md text-center">
//               Transform Surveillance with AI
//             </h2>
//           </div>

//           <p className="text-lg md:text-xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed drop-shadow-sm">
//             Intelligent video analysis that detects threats, recognizes faces, and provides real-time insights 
//             from your existing security infrastructure.
//           </p>

//           {/* CTA Buttons */}
//           <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
//             <button className="group bg-gradient-to-r from-blue-600 to-blue-800 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 flex items-center space-x-3 hover:from-blue-700 hover:to-blue-900">
//               <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
//               <span>Watch Demo</span>
//             </button>
//             <button className="group bg-black/30 backdrop-blur-sm border border-blue-500/30 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-black/50 hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center space-x-3">
//               <span>Learn More</span>
//               <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//             </button>
//           </div>

//           {/* Feature Cards */}
//           <div className="flex flex-col lg:flex-row justify-center items-stretch gap-6 max-w-5xl mx-auto">
//             <div 
//               ref={el => cardsRef.current[0] = el}
//               className="flex-1 bg-black/40 backdrop-blur-sm border border-blue-500/30 rounded-2xl p-6 hover:bg-black/60 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300 hover:scale-105"
//             >
//               <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 mx-auto">
//                 <Shield className="w-6 h-6 text-white" />
//               </div>
//               <h3 className="text-lg font-semibold text-white mb-2">Real-Time Detection</h3>
//               <p className="text-blue-200 text-sm">Instant threat identification and automated alerts</p>
//             </div>

//             <div 
//               ref={el => cardsRef.current[1] = el}
//               className="flex-1 bg-black/40 backdrop-blur-sm border border-blue-500/30 rounded-2xl p-6 hover:bg-black/60 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300 hover:scale-105"
//             >
//               <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center mb-4 mx-auto">
//                 <Zap className="w-6 h-6 text-white" />
//               </div>
//               <h3 className="text-lg font-semibold text-white mb-2">Legacy Integration</h3>
//               <p className="text-blue-200 text-sm">Works with existing cameras and infrastructure</p>
//             </div>

//             <div 
//               ref={el => cardsRef.current[2] = el}
//               className="flex-1 bg-black/40 backdrop-blur-sm border border-blue-500/30 rounded-2xl p-6 hover:bg-black/60 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300 hover:scale-105"
//             >
//               <div className="w-12 h-12 bg-gradient-to-br from-blue-700 to-blue-900 rounded-xl flex items-center justify-center mb-4 mx-auto">
//                 <Sparkles className="w-6 h-6 text-white" />
//               </div>
//               <h3 className="text-lg font-semibold text-white mb-2">Natural Language</h3>
//               <p className="text-blue-200 text-sm">Query your footage using plain English</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Gradient Transition */}
//       <div className="absolute bottom-0 left-0 right-0 h-32 z-40 pointer-events-none">
//         <div 
//           className="w-full h-full"
//           style={{
//             background: 'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.3) 30%, rgba(0, 0, 0, 0.7) 70%, #000000 100%)'
//           }}
//         ></div>
//       </div>

//       <style jsx>{`
//         @keyframes pulse {
//           0%, 100% {
//             transform: scale(1);
//             opacity: 0.3;
//           }
//           50% {
//             transform: scale(1.1);
//             opacity: 0.5;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default Hero;


import React, { useEffect, useRef } from 'react';
import { Play, ArrowRight, Sparkles, Zap, Shield } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    // Title animation
    if (titleRef.current) {
      titleRef.current.style.transform = 'translateY(50px)';
      titleRef.current.style.opacity = '0';
      
      setTimeout(() => {
        titleRef.current.style.transition = 'all 1.5s ease-out';
        titleRef.current.style.transform = 'translateY(0)';
        titleRef.current.style.opacity = '1';
      }, 500);
    }

    // Subtitle animation
    if (subtitleRef.current) {
      subtitleRef.current.style.transform = 'translateY(30px)';
      subtitleRef.current.style.opacity = '0';
      
      setTimeout(() => {
        subtitleRef.current.style.transition = 'all 1s ease-out';
        subtitleRef.current.style.transform = 'translateY(0)';
        subtitleRef.current.style.opacity = '1';
      }, 1200);
    }

    // CTA buttons animation
    if (ctaRef.current) {
      ctaRef.current.style.transform = 'translateY(30px)';
      ctaRef.current.style.opacity = '0';
      
      setTimeout(() => {
        ctaRef.current.style.transition = 'all 1s ease-out';
        ctaRef.current.style.transform = 'translateY(0)';
        ctaRef.current.style.opacity = '1';
      }, 1800);
    }

    // Cards animation
    cardsRef.current.forEach((card, index) => {
      if (card) {
        card.style.transform = 'translateY(50px)';
        card.style.opacity = '0';
        
        setTimeout(() => {
          card.style.transition = 'all 0.8s ease-out';
          card.style.transform = 'translateY(0)';
          card.style.opacity = '1';
        }, 2200 + (index * 200));
      }
    });

    // Floating animation for feature cards
    const floatingAnimation = () => {
      cardsRef.current.forEach((card, index) => {
        if (card) {
          const delay = index * 1000;
          setTimeout(() => {
            setInterval(() => {
              card.style.transition = 'transform 3s ease-in-out';
              card.style.transform = 'translateY(-10px)';
              
              setTimeout(() => {
                card.style.transform = 'translateY(0px)';
              }, 1500);
            }, 3000);
          }, delay);
        }
      });
    };

    setTimeout(floatingAnimation, 3000);
  }, []);

  return (
    <section 
      ref={heroRef} 
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      style={{
        background: 'linear-gradient(135deg, #000000 0%, #0a0a1a 25%, #1a1a2e 50%, #0a0a1a 75%, #000000ff 100%)'
      }}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden z-10">
        <div 
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)',
            animation: 'pulse 4s ease-in-out infinite'
          }}
        ></div>
        <div 
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-15"
          style={{
            background: 'radial-gradient(circle, rgba(29, 78, 216, 0.3) 0%, transparent 70%)',
            animation: 'pulse 4s ease-in-out infinite 2s'
          }}
        ></div>
        <div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%)'
          }}
        ></div>
      </div>

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 z-20 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      ></div>

      <div className="relative z-30 container mx-auto px-6">
        <div className="max-w-6xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-black/30 backdrop-blur-sm border border-blue-500/30 rounded-full px-4 py-2 mb-8 shadow-lg">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium text-blue-300">AI-Powered Video Intelligence</span>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          </div>

          {/* Main Title */}
          <div className="mb-6">
            <h1 
              ref={titleRef}
              className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-none drop-shadow-lg text-center"
              style={{
                background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #60a5fa 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              AINA
            </h1>
          </div>

          {/* Subtitle */}
          <div ref={subtitleRef}>
            <h2 className="text-2xl md:text-3xl lg:text-4xl text-white mb-4 font-light drop-shadow-md text-center">
              Transform Surveillance with AI
            </h2>
          </div>

          <p className="text-lg md:text-xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed drop-shadow-sm">
            Intelligent video analysis that detects threats, recognizes faces, and provides real-time insights 
            from your existing security infrastructure.
          </p>

          {/* CTA Buttons */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="group bg-gradient-to-r from-blue-600 to-blue-800 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 flex items-center space-x-3 hover:from-blue-700 hover:to-blue-900">
              <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>Watch Demo</span>
            </button>
            <button className="group bg-black/30 backdrop-blur-sm border border-blue-500/30 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-black/50 hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center space-x-3">
              <span>Learn More</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Feature Cards */}
          <div className="flex flex-col lg:flex-row justify-center items-stretch gap-8 max-w-6xl mx-auto mb-20">
            <div 
              ref={el => cardsRef.current[0] = el}
              className="flex-1 bg-black/40 backdrop-blur-sm border border-blue-500/30 rounded-2xl p-8 hover:bg-black/60 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300 hover:scale-105"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Real-Time Detection</h3>
              <p className="text-blue-200 text-sm">Instant threat identification and automated alerts</p>
            </div>

            <div 
              ref={el => cardsRef.current[1] = el}
              className="flex-1 bg-black/40 backdrop-blur-sm border border-blue-500/30 rounded-2xl p-8 hover:bg-black/60 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300 hover:scale-105"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Legacy Integration</h3>
              <p className="text-blue-200 text-base">Works with existing cameras and infrastructure</p>
            </div>

            <div 
              ref={el => cardsRef.current[2] = el}
              className="flex-1 bg-black/40 backdrop-blur-sm border border-blue-500/30 rounded-2xl p-8 hover:bg-black/60 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300 hover:scale-105"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-700 to-blue-900 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Natural Language</h3>
              <p className="text-blue-200 text-base">Query your footage using plain English</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Transition */}
      <div className="absolute bottom-0 left-0 right-0 h-32 z-40 pointer-events-none">
        <div 
          className="w-full h-full"
          style={{
            background: 'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.3) 30%, rgba(0, 0, 0, 0.7) 70%, #000000 100%)'
          }}
        ></div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.3;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.5;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;