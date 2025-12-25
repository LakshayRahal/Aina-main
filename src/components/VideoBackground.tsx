import React, { useRef, useEffect } from 'react';

interface VideoBackgroundProps {
  src: string;
  className?: string;
  overlay?: boolean;
}

const VideoBackground: React.FC<VideoBackgroundProps> = ({ 
  src, 
  className = "", 
  overlay = true 
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(console.error);
    }
  }, []);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={src} type="video/mp4" />
        {/* Fallback for browsers that don't support video */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600"></div>
      </video>
      
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-transparent to-black/30"></div>
      )}
    </div>
  );
};

export default VideoBackground;