import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Video, Cpu, Zap, AlertCircle, BarChart3, ArrowRight } from 'lucide-react';
import VideoBackground from './VideoBackground';

gsap.registerPlugin(ScrollTrigger);

const Workflow: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.fromTo('.workflow-title', {
      opacity: 0,
      y: 50
    }, {
      opacity: 1,
      y: 0,
      duration: 1,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%'
      }
    });

    // Animate workflow steps
    gsap.fromTo('.workflow-step', {
      opacity: 0,
      x: 50,
      scale: 0.9
    }, {
      opacity: 1,
      x: 0,
      scale: 1,
      duration: 0.8,
      stagger: 0.2,
      ease: 'back.out(1.7)',
      scrollTrigger: {
        trigger: '.workflow-container',
        start: 'top 80%'
      }
    });
  }, []);

  const workflowSteps = [
    {
      icon: <Video className="w-12 h-12 text-blue-400" />,
      title: "Video Input",
      description: "Live streams and archived footage from your existing surveillance infrastructure",
      details: [
        "Real-time camera feeds",
        "Historical footage analysis",
        "Multiple format support",
        "Secure data ingestion"
      ],
      color: "blue"
    },
    {
      icon: <Cpu className="w-12 h-12 text-purple-400" />,
      title: "Feature Extraction",
      description: "AI models analyze and extract meaningful features from video content",
      details: [
        "Object identification",
        "Motion pattern analysis",
        "Audio transcription",
        "Text recognition"
      ],
      color: "purple"
    },
    {
      icon: <Zap className="w-12 h-12 text-yellow-400" />,
      title: "Model Training",
      description: "Continuous learning and adaptation to your specific security environment",
      details: [
        "Custom model training",
        "Behavioral pattern learning",
        "False positive reduction",
        "Environment adaptation"
      ],
      color: "yellow"
    },
    {
      icon: <AlertCircle className="w-12 h-12 text-red-400" />,
      title: "Real-time Analysis",
      description: "Instant threat detection and intelligent alert generation",
      details: [
        "Threat classification",
        "Risk assessment",
        "Priority scoring",
        "Context analysis"
      ],
      color: "red"
    },
    {
      icon: <BarChart3 className="w-12 h-12 text-green-400" />,
      title: "Alerts & Reports",
      description: "Comprehensive reporting and actionable security insights",
      details: [
        "Real-time notifications",
        "Detailed incident reports",
        "Analytics dashboard",
        "Trend analysis"
      ],
      color: "green"
    }
  ];

  return (
    <section id="workflow" ref={sectionRef} className="py-20 bg-gradient-to-br from-gray-900 via-black to-purple-900/20">
      {/* Video Background for Workflow */}
      <VideoBackground 
        src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27eecc69a27dbc4ff2b87d38afc35f1a9e7c02d&profile_id=139&oauth2_token_id=57447761"
        className="absolute inset-0 opacity-20"
      />
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 relative z-10">
          <h2 className="workflow-title text-4xl md:text-6xl font-bold text-white mb-6">
            How AINA Works
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            A seamless five-step process that transforms raw surveillance data 
            into intelligent security insights and proactive threat prevention.
          </p>
        </div>

        {/* Desktop Workflow */}
        <div className="hidden lg:block workflow-container relative z-10">
          <div className="flex justify-between items-center mb-12">
            {workflowSteps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className={`workflow-step bg-gray-800/50 backdrop-blur-lg p-8 rounded-2xl border border-${step.color}-500/30 hover:border-${step.color}-500/70 transition-all duration-300 cursor-pointer group w-64`}>
                  <div className="text-center">
                    <div className="mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">
                      {step.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
                {index < workflowSteps.length - 1 && (
                  <ArrowRight className="w-8 h-8 text-gray-500 mx-4" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile/Tablet Workflow Slider */}
        <div className="lg:hidden relative z-10">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 30
              }
            }}
          >
            {workflowSteps.map((step, index) => (
              <SwiperSlide key={index}>
                <div className={`workflow-step bg-gray-800/50 backdrop-blur-lg p-8 rounded-2xl border border-${step.color}-500/30 hover:border-${step.color}-500/70 transition-all duration-300 cursor-pointer group`}>
                  <div className="text-center">
                    <div className="mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                      {step.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      {step.title}
                    </h3>
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {step.description}
                    </p>
                    <div className="space-y-2">
                      {step.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-center text-sm text-gray-400 justify-center">
                          <div className={`w-2 h-2 bg-${step.color}-400 rounded-full mr-2`}></div>
                          {detail}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="mt-16 text-center relative z-10">
          <div className="inline-block bg-gradient-to-r from-green-500/20 to-blue-500/20 p-8 rounded-2xl border border-green-500/30">
            <h3 className="text-3xl font-bold text-white mb-4">
              End-to-End Intelligence
            </h3>
            <p className="text-lg text-gray-300 max-w-3xl">
              From raw video input to actionable security insights, AINA processes millions of data points 
              in real-time to keep your facilities safe and secure.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Workflow;