"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function InteractiveBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [flakes, setFlakes] = useState<{ id: number, left: string, size: number, duration: string, delay: string, opacity: number }[]>([]);

  // Use springs for a buttery smooth delay/following effect
  const springConfig = { damping: 25, stiffness: 120, mass: 0.5 };
  const smoothX = useSpring(0, springConfig);
  const smoothY = useSpring(0, springConfig);

  useEffect(() => {
    // Generate snow
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const flakeCount = isMobile ? 30 : 80;
    
    const newFlakes = Array.from({ length: flakeCount }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 4 + 2, // 2px to 6px
      duration: `${Math.random() * 10 + 10}s`, // 10s to 20s
      delay: `-${Math.random() * 20}s`, // start at different points
      opacity: Math.random() * 0.6 + 0.2
    }));
    setFlakes(newFlakes);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      smoothX.set(e.clientX);
      smoothY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isVisible, smoothX, smoothY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-slate-950">
      
      {/* 1. Base Winter Gradient (Deep Night Blue) */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-[#0f172a] to-[#1e1b4b] opacity-90" />

      {/* 2. Snowflakes */}
      {flakes.map(flake => (
        <div
          key={flake.id}
          className="absolute top-0 bg-white rounded-full animate-snow shadow-[0_0_8px_rgba(255,255,255,0.8)]"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            opacity: flake.opacity
          }}
        />
      ))}

      {/* 3. Deep Space Nebula Effects */}
      <div className="hidden md:block absolute top-[10%] left-[20%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-purple-900/30 rounded-full mix-blend-screen filter blur-[100px] animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="hidden md:block absolute bottom-[10%] right-[10%] w-[60vw] h-[40vw] max-w-[700px] max-h-[500px] bg-blue-900/20 rounded-full mix-blend-screen filter blur-[120px] animate-pulse" style={{ animationDuration: '12s' }} />

      {/* 4. Distant CSS Planet */}
      <div className="absolute top-[15%] right-[15%] w-32 h-32 md:w-48 md:h-48 rounded-full opacity-80" 
           style={{ 
             background: 'radial-gradient(circle at 30% 30%, #475569, #0f172a)',
             boxShadow: 'inset -10px -10px 20px rgba(0,0,0,0.8), 0 0 20px rgba(125,211,252,0.2)'
           }} 
      />

      {/* 5. Glowing Ice/Space Platforms */}
      <div className="hidden md:block absolute top-[30%] left-[5%] w-[30vw] max-w-[300px] h-[4px] bg-cyan-400/30 rounded-full blur-[1px] animate-float opacity-80 shadow-[0_0_15px_rgba(34,211,238,0.5)]" style={{ animationDelay: '0s' }} />
      
      <div className="hidden md:block absolute top-[60%] right-[20%] w-[20vw] max-w-[200px] h-[3px] bg-purple-400/30 rounded-full blur-[1px] animate-float opacity-80 shadow-[0_0_15px_rgba(192,132,252,0.5)]" style={{ animationDelay: '2s' }} />

      <div className="hidden md:block absolute bottom-[25%] left-[25%] w-[25vw] max-w-[250px] h-[3px] bg-blue-400/30 rounded-full blur-[1px] animate-float opacity-80 shadow-[0_0_15px_rgba(96,165,250,0.5)]" style={{ animationDelay: '4s' }} />

      {/* 5. The glowing orb following cursor (Soft white/cyan flare) */}
      <motion.div
        className="hidden md:block absolute rounded-full z-20 mix-blend-overlay"
        style={{
          width: 800,
          height: 800,
          left: 0,
          top: 0,
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
          background: "radial-gradient(circle, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0) 60%)",
          opacity: isVisible ? 1 : 0,
          filter: "blur(40px)"
        }}
        animate={{ opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.8 }}
      />
    </div>
  );
}
