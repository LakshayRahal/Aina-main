// // import React, { useEffect, useRef } from 'react';
// // import { gsap } from 'gsap';
// // import { ScrollTrigger } from 'gsap/ScrollTrigger';
// // import { Building2, Shield, Camera, Zap, Users, Globe, Award, TrendingUp } from 'lucide-react';
// // import Scene3D from './Scene3D';

// // gsap.registerPlugin(ScrollTrigger);

// // const EnterpriseShowcase: React.FC = () => {
// //   const sectionRef = useRef<HTMLElement>(null);

// //   useEffect(() => {
// //     gsap.fromTo('.enterprise-title', {
// //       opacity: 0,
// //       y: 50
// //     }, {
// //       opacity: 1,
// //       y: 0,
// //       duration: 1,
// //       scrollTrigger: {
// //         trigger: sectionRef.current,
// //         start: 'top 80%'
// //       }
// //     });

// //     gsap.fromTo('.enterprise-card', {
// //       opacity: 0,
// //       y: 30,
// //       scale: 0.9
// //     }, {
// //       opacity: 1,
// //       y: 0,
// //       scale: 1,
// //       duration: 0.8,
// //       stagger: 0.15,
// //       ease: 'back.out(1.7)',
// //       scrollTrigger: {
// //         trigger: '.enterprise-grid',
// //         start: 'top 80%'
// //       }
// //     });
// //   }, []);

// //   const enterpriseFeatures = [
// //     {
// //       icon: <Building2 className="w-8 h-8 text-blue-500" />,
// //       title: "Enterprise Integration",
// //       description: "Seamlessly integrate with Sony, Panasonic, Hikvision, and other enterprise camera systems",
// //       stats: "500+ Camera Support"
// //     },
// //     {
// //       icon: <Shield className="w-8 h-8 text-green-500" />,
// //       title: "Security Compliance",
// //       description: "SOC 2, ISO 27001, GDPR compliant with enterprise-grade security protocols",
// //       stats: "99.9% Uptime SLA"
// //     },
// //     {
// //       icon: <Users className="w-8 h-8 text-purple-500" />,
// //       title: "Multi-Tenant Architecture",
// //       description: "Serve multiple clients with isolated data processing and custom branding",
// //       stats: "Unlimited Clients"
// //     },
// //     {
// //       icon: <Globe className="w-8 h-8 text-cyan-500" />,
// //       title: "Global Deployment",
// //       description: "Cloud, on-premises, or hybrid deployment options with global edge computing",
// //       stats: "50+ Regions"
// //     },
// //     {
// //       icon: <Award className="w-8 h-8 text-yellow-500" />,
// //       title: "White Label Solution",
// //       description: "Complete white-label platform for system integrators and security providers",
// //       stats: "Custom Branding"
// //     },
// //     {
// //       icon: <TrendingUp className="w-8 h-8 text-red-500" />,
// //       title: "Revenue Opportunities",
// //       description: "Generate additional revenue streams with AI-powered surveillance services",
// //       stats: "40% Revenue Increase"
// //     }
// //   ];

// //   const clientLogos = [
// //     { name: "Sony", logo: "🎥" },
// //     { name: "Panasonic", logo: "📹" },
// //     { name: "Hikvision", logo: "🔒" },
// //     { name: "Axis", logo: "📷" },
// //     { name: "Bosch", logo: "🛡️" },
// //     { name: "Dahua", logo: "👁️" }
// //   ];

// //   return (
// //     <section ref={sectionRef} className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
// //       {/* 3D Background */}
// //       <div className="absolute inset-0 opacity-30">
// //         <Scene3D />
// //       </div>

// //       {/* Animated Grid */}
// //       <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:50px_50px]"></div>

// //       <div className="container mx-auto px-6 relative z-10">
// //         <div className="text-center mb-16">
// //           <div className="inline-flex items-center space-x-2 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-2 mb-6">
// //             <Building2 className="w-4 h-4 text-blue-400" />
// //             <span className="text-sm font-medium text-blue-300">Enterprise Solutions</span>
// //           </div>

// //           <h2 className="enterprise-title text-4xl md:text-6xl font-bold text-white mb-6">
// //             Partner with Industry Leaders
// //           </h2>
// //           <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
// //             AINA provides enterprise-grade video intelligence solutions for system integrators, 
// //             security providers, and technology partners worldwide.
// //           </p>
// //         </div>

// //         {/* Client Logos */}
// //         <div className="mb-16">
// //           <p className="text-center text-gray-400 mb-8 text-lg">Trusted by leading technology companies</p>
// //           <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
// //             {clientLogos.map((client, index) => (
// //               <div key={index} className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl px-6 py-3 hover:bg-white/20 transition-all duration-300">
// //                 <span className="text-2xl">{client.logo}</span>
// //                 <span className="text-white font-semibold">{client.name}</span>
// //               </div>
// //             ))}
// //           </div>
// //         </div>

// //         {/* Enterprise Features Grid */}
// //         <div className="enterprise-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
// //           {enterpriseFeatures.map((feature, index) => (
// //             <div key={index} className="enterprise-card bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:border-blue-400/50 hover:bg-white/15 transition-all duration-300 group cursor-pointer">
// //               <div className="mb-6">
// //                 <div className="w-16 h-16 bg-gradient-to-br from-white/20 to-white/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
// //                   {feature.icon}
// //                 </div>
// //               </div>
// //               <h3 className="text-2xl font-semibold text-white mb-4">
// //                 {feature.title}
// //               </h3>
// //               <p className="text-gray-300 mb-4 leading-relaxed">
// //                 {feature.description}
// //               </p>
// //               <div className="inline-flex items-center bg-blue-500/20 rounded-full px-3 py-1">
// //                 <span className="text-sm font-medium text-blue-300">{feature.stats}</span>
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         {/* Partnership CTA */}
// //         <div className="text-center">
// //           <div className="inline-block bg-gradient-to-r from-blue-500/20 to-purple-500/20 p-8 rounded-2xl border border-blue-500/30 max-w-4xl">
// //             <h3 className="text-3xl font-bold text-white mb-4">
// //               Become a Technology Partner
// //             </h3>
// //             <p className="text-lg text-gray-300 mb-6 leading-relaxed">
// //               Join our partner ecosystem and offer cutting-edge AI video intelligence 
// //               as an additional service to your clients. Increase revenue and differentiate your offerings.
// //             </p>
// //             <div className="flex flex-col sm:flex-row gap-4 justify-center">
// //               <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105">
// //                 Partner Program
// //               </button>
// //               <button className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/30 transition-all duration-300">
// //                 Technical Documentation
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default EnterpriseShowcase;


// import React, { useEffect, useRef } from 'react';
// import { Building2, Shield, Camera, Zap, Users, Globe, Award, TrendingUp } from 'lucide-react';
// import Scene3D from './Scene3D';
// const EnterpriseShowcase = () => {
//   const sectionRef = useRef(null);

//   useEffect(() => {
//     // Simple fade-in animation for title
//     const title = document.querySelector('.enterprise-title');
//     if (title) {
//       title.style.opacity = '0';
//       title.style.transform = 'translateY(50px)';
//       setTimeout(() => {
//         title.style.transition = 'all 1s ease-out';
//         title.style.opacity = '1';
//         title.style.transform = 'translateY(0)';
//       }, 200);
//     }

//     // Staggered animation for cards
//     const cards = document.querySelectorAll('.enterprise-card');
//     cards.forEach((card, index) => {
//       card.style.opacity = '0';
//       card.style.transform = 'translateY(30px) scale(0.9)';
//       setTimeout(() => {
//         card.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
//         card.style.opacity = '1';
//         card.style.transform = 'translateY(0) scale(1)';
//       }, 400 + index * 150);
//     });
//   }, []);

//   const enterpriseFeatures = [
//     {
//       icon: <Building2 className="w-8 h-8 text-blue-400" />,
//       title: "Enterprise Integration",
//       description: "Seamlessly integrate with Sony, Panasonic, Hikvision, and other enterprise camera systems",
//       stats: "500+ Camera Support"
//     },
//     {
//       icon: <Shield className="w-8 h-8 text-emerald-400" />,
//       title: "Security Compliance",
//       description: "SOC 2, ISO 27001, GDPR compliant with enterprise-grade security protocols",
//       stats: "99.9% Uptime SLA"
//     },
//     {
//       icon: <Users className="w-8 h-8 text-purple-400" />,
//       title: "Multi-Tenant Architecture",
//       description: "Serve multiple clients with isolated data processing and custom branding",
//       stats: "Unlimited Clients"
//     },
//     {
//       icon: <Globe className="w-8 h-8 text-cyan-400" />,
//       title: "Global Deployment",
//       description: "Cloud, on-premises, or hybrid deployment options with global edge computing",
//       stats: "50+ Regions"
//     },
//     {
//       icon: <Award className="w-8 h-8 text-amber-400" />,
//       title: "White Label Solution",
//       description: "Complete white-label platform for system integrators and security providers",
//       stats: "Custom Branding"
//     },
//     {
//       icon: <TrendingUp className="w-8 h-8 text-rose-400" />,
//       title: "Revenue Opportunities",
//       description: "Generate additional revenue streams with AI-powered surveillance services",
//       stats: "40% Revenue Increase"
//     }
//   ];

//   const clientLogos = [
//     { name: "Sony", logo: "🎥" },
//     { name: "Panasonic", logo: "📹" },
//     { name: "Hikvision", logo: "🔒" },
//     { name: "Axis", logo: "📷" },
//     { name: "Bosch", logo: "🛡" },
//     { name: "Dahua", logo: "👁" }
//   ];

//   return (
//     <section 
//       ref={sectionRef} 
//       className="py-20 relative overflow-hidden"
//       style={{
//         background: `
//           linear-gradient(135deg, 
//             #0a0a0a 0%, 
//             #1a1a2e 15%, 
//             #16213e 35%, 
//             #0f1419 50%, 
//             #1e2a47 65%, 
//             #16213e 85%, 
//             #000000 100%
//           )
//         `
//       }}
//     >
//          <div className="absolute inset-0 opacity-30">
//        <Scene3D />
//      </div>
//       {/* Animated Grid Pattern */}
//       <div 
//         className="absolute inset-0 opacity-20"
//         style={{
//           backgroundImage: `
//             linear-gradient(to right, rgba(30, 58, 138, 0.3) 1px, transparent 1px),
//             linear-gradient(to bottom, rgba(30, 58, 138, 0.3) 1px, transparent 1px)
//           `,
//           backgroundSize: '50px 50px'
//         }}
//       ></div>

//       {/* Subtle animated dots */}
//       <div className="absolute inset-0">
//         {[...Array(20)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute w-1 h-1 bg-blue-400 rounded-full animate-pulse"
//             style={{
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//               animationDelay: `${Math.random() * 3}s`,
//               animationDuration: `${2 + Math.random() * 2}s`
//             }}
//           ></div>
//         ))}
//       </div>

      

//       <div className="container mx-auto px-6 relative z-10">
//         <div className="text-center mb-16">
//           <div className="inline-flex items-center space-x-2 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-2 mb-6 backdrop-blur-sm">
//             <Building2 className="w-4 h-4 text-blue-400" />
//             <span className="text-sm font-medium text-blue-300">Enterprise Solutions</span>
//           </div>

//           <h2 className="enterprise-title text-4xl md:text-6xl font-bold text-white mb-6 bg-gradient-to-r from-white via-blue-100 to-blue-200 bg-clip-text text-transparent">
//             Partner with Industry Leaders
//           </h2>
//           <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
//             AINA provides enterprise-grade video intelligence solutions for system integrators, 
//             security providers, and technology partners worldwide.
//           </p>
//         </div>

//         {/* Client Logos */}
//         <div className="mb-16">
//           <p className="text-center text-gray-400 mb-8 text-lg">Trusted by leading technology companies</p>
//           <div className="flex flex-wrap justify-center items-center gap-8 opacity-70">
//             {clientLogos.map((client, index) => (
//               <div 
//                 key={index} 
//                 className="flex items-center space-x-3 bg-black/30 backdrop-blur-sm rounded-xl px-6 py-3 hover:bg-blue-900/20 transition-all duration-300 border border-gray-700/50 hover:border-blue-500/30"
//               >
//                 <span className="text-2xl">{client.logo}</span>
//                 <span className="text-white font-semibold">{client.name}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Enterprise Features Grid */}
//         <div className="enterprise-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
//           {enterpriseFeatures.map((feature, index) => (
//             <div 
//               key={index} 
//               className="enterprise-card bg-black/40 backdrop-blur-lg rounded-2xl p-8 border border-gray-700/50 hover:border-blue-400/50 hover:bg-black/50 transition-all duration-300 group cursor-pointer hover:shadow-2xl hover:shadow-blue-500/10"
//             >
//               <div className="mb-6">
//                 <div className="w-16 h-16 bg-gradient-to-br from-gray-700/50 to-blue-900/30 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-gray-600/30">
//                   {feature.icon}
//                 </div>
//               </div>
//               <h3 className="text-2xl font-semibold text-white mb-4">
//                 {feature.title}
//               </h3>
//               <p className="text-gray-300 mb-4 leading-relaxed">
//                 {feature.description}
//               </p>
//               <div className="inline-flex items-center bg-blue-500/20 rounded-full px-3 py-1 border border-blue-500/30">
//                 <span className="text-sm font-medium text-blue-300">{feature.stats}</span>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Partnership CTA */}
//         <div className="text-center">
//           <div className="inline-block bg-gradient-to-r from-black/40 via-blue-900/20 to-black/40 p-8 rounded-2xl border border-blue-500/30 max-w-4xl backdrop-blur-lg">
//             <h3 className="text-3xl font-bold text-white mb-4 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
//               Become a Technology Partner
//             </h3>
//             <p className="text-lg text-gray-300 mb-6 leading-relaxed">
//               Join our partner ecosystem and offer cutting-edge AI video intelligence 
//               as an additional service to your clients. Increase revenue and differentiate your offerings.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <button className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 border border-blue-500/30">
//                 Partner Program
//               </button>
//               <button className="bg-black/40 backdrop-blur-sm border border-gray-600/50 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-black/60 hover:border-blue-500/30 transition-all duration-300">
//                 Technical Documentation
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default EnterpriseShowcase;


import React, { useEffect, useRef } from 'react';
import { Building2, Shield, Camera, Zap, Users, Globe, Award, TrendingUp } from 'lucide-react';
import Scene3D from './Scene3D';

const EnterpriseShowcase = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Simple fade-in animation for title
    const title = document.querySelector('.enterprise-title');
    if (title) {
      title.style.opacity = '0';
      title.style.transform = 'translateY(50px)';
      setTimeout(() => {
        title.style.transition = 'all 1s ease-out';
        title.style.opacity = '1';
        title.style.transform = 'translateY(0)';
      }, 200);
    }

    // Staggered animation for cards
    const cards = document.querySelectorAll('.enterprise-card');
    cards.forEach((card, index) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px) scale(0.9)';
      setTimeout(() => {
        card.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
      }, 400 + index * 150);
    });
  }, []);

  const enterpriseFeatures = [
    {
      icon: <Building2 className="w-8 h-8 text-blue-400" />,
      title: "Enterprise Integration",
      description: "Seamlessly integrate with Sony, Panasonic, Hikvision, and other enterprise camera systems",
      stats: "500+ Camera Support"
    },
    {
      icon: <Shield className="w-8 h-8 text-emerald-400" />,
      title: "Security Compliance",
      description: "SOC 2, ISO 27001, GDPR compliant with enterprise-grade security protocols",
      stats: "99.9% Uptime SLA"
    },
    {
      icon: <Users className="w-8 h-8 text-purple-400" />,
      title: "Multi-Tenant Architecture",
      description: "Serve multiple clients with isolated data processing and custom branding",
      stats: "Unlimited Clients"
    },
    {
      icon: <Globe className="w-8 h-8 text-cyan-400" />,
      title: "Global Deployment",
      description: "Cloud, on-premises, or hybrid deployment options with global edge computing",
      stats: "50+ Regions"
    },
    {
      icon: <Award className="w-8 h-8 text-amber-400" />,
      title: "White Label Solution",
      description: "Complete white-label platform for system integrators and security providers",
      stats: "Custom Branding"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-rose-400" />,
      title: "Revenue Opportunities",
      description: "Generate additional revenue streams with AI-powered surveillance services",
      stats: "40% Revenue Increase"
    }
  ];

  const clientLogos = [
    { name: "Sony", logo: "🎥" },
    { name: "Panasonic", logo: "📹" },
    { name: "Hikvision", logo: "🔒" },
    { name: "Axis", logo: "📷" },
    { name: "Bosch", logo: "🛡" },
    { name: "Dahua", logo: "👁" }
  ];

  return (
    <section 
      ref={sectionRef} 
      className="py-20 relative overflow-hidden"
      style={{
        background: `
          linear-gradient(180deg, 
            #000000 0%, 
            #0a0a0f 8%, 
            #0f0f1a 20%, 
            #141424 35%, 
            #1a1a2e 50%, 
            #141424 65%, 
            #0f0f1a 80%, 
            #0a0a0f 92%, 
            #000000 100%
          )
        `
      }}
    >
      {/* Smooth gradient fade at top for seamless transition */}
      <div 
        className="absolute top-0 left-0 right-0 h-20 pointer-events-none z-20"
        style={{
          background: 'linear-gradient(to bottom, #000000 0%, rgba(0, 0, 0, 0.8) 40%, transparent 100%)'
        }}
      ></div>

      {/* Smooth gradient fade at bottom for seamless transition */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none z-20"
        style={{
          background: 'linear-gradient(to top, #000000 0%, rgba(0, 0, 0, 0.8) 40%, transparent 100%)'
        }}
      ></div>

      {/* 3D Scene Background */}
      <div className="absolute inset-0 opacity-40 z-1">
        <Scene3D />
      </div>

      {/* Animated Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-15 z-2"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(30, 58, 138, 0.4) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(30, 58, 138, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      ></div>

      {/* Subtle animated dots */}
      <div className="absolute inset-0 z-3">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          ></div>
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-2 mb-6 backdrop-blur-sm">
            <Building2 className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium text-blue-300">Enterprise Solutions</span>
          </div>

          <h2 className="enterprise-title text-4xl md:text-6xl font-bold text-white mb-6 bg-gradient-to-r from-white via-blue-100 to-blue-200 bg-clip-text text-transparent">
            Partner with Industry Leaders
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            AINA provides enterprise-grade video intelligence solutions for system integrators, 
            security providers, and technology partners worldwide.
          </p>
        </div>

        {/* Client Logos */}
        <div className="mb-16">
          <p className="text-center text-gray-400 mb-8 text-lg">Trusted by leading technology companies</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-80">
            {clientLogos.map((client, index) => (
              <div 
                key={index} 
                className="flex items-center space-x-3 bg-black/70 backdrop-blur-lg rounded-xl px-6 py-3 hover:bg-slate-800/60 transition-all duration-300 border border-gray-600/60 hover:border-blue-500/60"
              >
                <span className="text-2xl">{client.logo}</span>
                <span className="text-white font-semibold">{client.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Enterprise Features Grid */}
        <div className="enterprise-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {enterpriseFeatures.map((feature, index) => (
            <div 
              key={index} 
              className="enterprise-card bg-black/60 backdrop-blur-xl rounded-2xl p-8 border border-gray-600/60 hover:border-blue-400/70 hover:bg-black/70 transition-all duration-300 group cursor-pointer hover:shadow-2xl hover:shadow-blue-600/20 hover:backdrop-blur-2xl"
            >
              <div className="mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-gray-700/70 to-slate-800/60 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-gray-500/50 backdrop-blur-sm">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                {feature.description}
              </p>
              <div className="inline-flex items-center bg-blue-500/30 rounded-full px-3 py-1 border border-blue-400/50 backdrop-blur-sm">
                <span className="text-sm font-medium text-blue-300">{feature.stats}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Partnership CTA */}
        <div className="text-center">
          <div className="inline-block bg-gradient-to-r from-black/70 via-slate-800/50 to-black/70 p-8 rounded-2xl border border-gray-500/60 max-w-4xl backdrop-blur-xl hover:border-blue-500/60 transition-all duration-300">
            <h3 className="text-3xl font-bold text-white mb-4 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              Become a Technology Partner
            </h3>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              Join our partner ecosystem and offer cutting-edge AI video intelligence 
              as an additional service to your clients. Increase revenue and differentiate your offerings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-700 via-blue-800 to-slate-900 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:shadow-xl hover:shadow-blue-600/25 transition-all duration-300 transform hover:scale-105 border border-blue-600/40">
                Partner Program
              </button>
              <button className="bg-black/60 backdrop-blur-sm border border-gray-700/50 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-slate-900/70 hover:border-blue-600/40 transition-all duration-300">
                Technical Documentation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnterpriseShowcase;