import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectCards } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-cards';
import { Eye, MessageSquare, Shield, Type, Volume2, Cpu } from 'lucide-react';
import Scene3D from './Scene3D';

gsap.registerPlugin(ScrollTrigger);

const Models: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.fromTo('.models-title', {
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
  }, []);

  const models = [
    {
      icon: <Shield className="w-16 h-16 text-red-400" />,
      name: "YoloV8",
      subtitle: "Object & Weapon Detection",
      description: "Advanced real-time object detection specifically trained for security applications. Identifies weapons, suspicious objects, and potential threats with 95%+ accuracy.",
      features: ["Real-time detection", "Weapon identification", "Crowd analysis", "Perimeter monitoring"],
      image: "https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    },
    {
      icon: <MessageSquare className="w-16 h-16 text-blue-400" />,
      name: "Paligemma",
      subtitle: "Video Summarization & Q&A",
      description: "Multimodal AI that understands and describes video content. Ask questions about surveillance footage in plain English and get detailed, contextual answers.",
      features: ["Video summarization", "Natural language queries", "Incident descriptions", "Timeline analysis"],
      image: "https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    },
    {
      icon: <Eye className="w-16 h-16 text-green-400" />,
      name: "YoloV8 + ResNet50",
      subtitle: "Face Detection & Recognition",
      description: "Sophisticated facial recognition system that identifies individuals, tracks movement patterns, and maintains privacy compliance with advanced biometric analysis.",
      features: ["Face recognition", "Identity tracking", "Access control", "Privacy protection"],
      image: "https://images.pexels.com/photos/8728382/pexels-photo-8728382.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    },
    {
      icon: <Type className="w-16 h-16 text-yellow-400" />,
      name: "Tesseract",
      subtitle: "Text Detection & OCR",
      description: "Optical Character Recognition that reads license plates, signs, documents, and any text visible in surveillance footage for comprehensive monitoring.",
      features: ["License plate reading", "Document scanning", "Sign recognition", "Text extraction"],
      image: "https://images.pexels.com/photos/97554/pexels-photo-97554.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    },
    {
      icon: <Volume2 className="w-16 h-16 text-purple-400" />,
      name: "Audio Transcription",
      subtitle: "Speech & Sound Analysis",
      description: "Advanced audio processing that transcribes conversations, detects unusual sounds, and identifies audio anomalies for complete situational awareness.",
      features: ["Speech-to-text", "Sound classification", "Audio alerts", "Conversation analysis"],
      image: "https://images.pexels.com/photos/164821/pexels-photo-164821.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    },
    {
      icon: <Cpu className="w-16 h-16 text-cyan-400" />,
      name: "GCP NLP",
      subtitle: "Natural Language Response",
      description: "Intelligent language processing that generates human-readable reports, automates incident documentation, and provides conversational security insights.",
      features: ["Automated reports", "Incident summaries", "Query responses", "Alert descriptions"],
      image: "https://images.pexels.com/photos/159201/circuit-circuit-board-resistor-computer-159201.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    }
  ];

  return (
    <section id="models" ref={sectionRef} className="py-20 bg-black">
      {/* 3D Background */}
      <div className="absolute inset-0 opacity-20">
        <Scene3D showCamera={true} />
      </div>
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="models-title text-4xl md:text-6xl font-bold text-white mb-6 relative z-10">
            Our Core Models
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto relative z-10">
            A comprehensive suite of AI models working together to provide 
            complete surveillance intelligence and automated security analysis.
          </p>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <Swiper
            modules={[Navigation, Pagination, Autoplay, EffectCards]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              }
            }}
            className="models-swiper"
          >
            {models.map((model, index) => (
              <SwiperSlide key={index}>
                <div className="bg-gray-900/50 backdrop-blur-lg rounded-2xl border border-gray-700/50 overflow-hidden hover:border-blue-500/50 transition-all duration-300 group cursor-pointer">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={model.image} 
                      alt={model.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-500/10 to-purple-500/20"></div>
                    <div className="absolute top-4 right-4">
                      {model.icon}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {model.name}
                    </h3>
                    <p className="text-blue-400 font-semibold mb-4">
                      {model.subtitle}
                    </p>
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {model.description}
                    </p>
                    
                    <div className="space-y-2">
                      <h4 className="text-white font-semibold mb-3">Key Features:</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {model.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center text-sm text-gray-400">
                            <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="mt-16 text-center relative z-10">
          <div className="inline-block bg-gradient-to-r from-purple-500/20 to-blue-500/20 p-8 rounded-2xl border border-purple-500/30">
            <h3 className="text-3xl font-bold text-white mb-4">
              Unified Intelligence
            </h3>
            <p className="text-lg text-gray-300 max-w-3xl">
              All models work seamlessly together, sharing insights and cross-referencing data 
              to provide the most comprehensive security analysis available today.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Models;