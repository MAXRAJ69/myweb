"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const DESKTOP_RADIUS = 235;
const MOBILE_RADIUS = 150;

export default function GlassHero() {
  const containerRef = useRef<HTMLElement>(null);
  const rawPos = useRef({ x: -999, y: -999 });
  const smoothedPos = useRef({ x: -999, y: -999 });
  const currentRadius = useRef(0);
  const targetRadius = useRef(0);
  const isTouch = useRef(false);
  const frameId = useRef(0);

  useEffect(() => {
    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lerpFactorPos = isReducedMotion ? 1 : 0.14;
    const lerpFactorRadius = isReducedMotion ? 1 : 0.12;

    const loop = () => {
      // Interpolate position
      smoothedPos.current.x += (rawPos.current.x - smoothedPos.current.x) * lerpFactorPos;
      smoothedPos.current.y += (rawPos.current.y - smoothedPos.current.y) * lerpFactorPos;

      // Interpolate radius
      currentRadius.current += (targetRadius.current - currentRadius.current) * lerpFactorRadius;

      // Calculate tilt based on mouse position (normalized from -1 to 1)
      let tiltX = 0;
      let tiltY = 0;
      let normX = 0;
      let normY = 0;
      if (!isTouch.current && smoothedPos.current.x !== -999) {
          const centerX = window.innerWidth / 2;
          const centerY = window.innerHeight / 2;
          normX = (smoothedPos.current.x - centerX) / centerX;
          normY = (smoothedPos.current.y - centerY) / centerY;
          tiltX = normY * -8; // Max 8 degrees up/down
          tiltY = normX * 8;  // Max 8 degrees left/right
      }

      // Update CSS variables
      if (containerRef.current) {
        containerRef.current.style.setProperty("--reveal-x", `${smoothedPos.current.x}px`);
        containerRef.current.style.setProperty("--reveal-y", `${smoothedPos.current.y}px`);
        containerRef.current.style.setProperty("--reveal-radius", `${currentRadius.current}px`);
        containerRef.current.style.setProperty("--tilt-x", `${tiltX}deg`);
        containerRef.current.style.setProperty("--tilt-y", `${tiltY}deg`);
        containerRef.current.style.setProperty("--glare-x", `${(normX + 1) * 50}%`);
        containerRef.current.style.setProperty("--glare-y", `${(normY + 1) * 50}%`);
      }

      frameId.current = requestAnimationFrame(loop);
    };

    frameId.current = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(frameId.current);
  }, []);

  const handlePointerMove = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch') {
        isTouch.current = true;
    }
    rawPos.current = { x: e.clientX, y: e.clientY };
    if (!isTouch.current) {
        targetRadius.current = window.innerWidth >= 768 ? DESKTOP_RADIUS : MOBILE_RADIUS;
    }
  };

  const handlePointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') {
      rawPos.current = { x: e.clientX, y: e.clientY };
      if (smoothedPos.current.x === -999) {
          smoothedPos.current = { x: e.clientX, y: e.clientY };
      }
      targetRadius.current = window.innerWidth >= 768 ? DESKTOP_RADIUS : MOBILE_RADIUS;
    }
  };

  const handlePointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') {
      targetRadius.current = 0;
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
      isTouch.current = true;
      const touch = e.touches[0];
      rawPos.current = { x: touch.clientX, y: touch.clientY };
      if (smoothedPos.current.x === -999) {
          smoothedPos.current = { x: touch.clientX, y: touch.clientY };
      }
      targetRadius.current = window.innerWidth >= 768 ? DESKTOP_RADIUS : MOBILE_RADIUS;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
      const touch = e.touches[0];
      rawPos.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = () => {
      targetRadius.current = 0;
  };

  return (
    <section 
        ref={containerRef}
        className="relative w-full h-screen overflow-hidden bg-transparent selection:bg-black selection:text-white"
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
    >
        {/* Layer 1: Base Portrait */}
        <div className="absolute inset-0 z-0 pointer-events-none">
            <Image 
                src="/images/Base_image_desktop.png"
                alt="Base Portrait"
                fill
                priority
                className="object-cover object-center animate-base-portrait"
            />
        </div>

        {/* Layer 2: Reveal Portrait with Masking */}
        <div 
            className="absolute inset-0 z-10 pointer-events-none"
            style={{ 
                maskImage: 'radial-gradient(circle var(--reveal-radius, 0px) at var(--reveal-x, -999px) var(--reveal-y, -999px), black 40%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(circle var(--reveal-radius, 0px) at var(--reveal-x, -999px) var(--reveal-y, -999px), black 40%, transparent 100%)',
                maskRepeat: 'no-repeat',
                WebkitMaskRepeat: 'no-repeat'
            }}
            aria-hidden="true"
        >
            <Image 
                src="/images/Reveal_image_desktop.png"
                alt="Reveal Portrait"
                fill
                priority
                className="object-cover object-center"
            />
        </div>

        {/* Layer 3: Technical grid and large circle */}
        <div className="absolute inset-0 z-20 pointer-events-none opacity-[0.07] bg-technical-grid mix-blend-multiply" aria-hidden="true">
             {/* large circle */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(80vw,800px)] h-[min(80vw,800px)] rounded-full border-[1px] border-black/40"></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(110vw,1200px)] h-[min(110vw,1200px)] rounded-full border-[1px] border-black/20"></div>
        </div>

        {/* Layer 4: Headline and copy */}
        <section className="absolute inset-0 z-30 pointer-events-none flex flex-col justify-end pb-[max(5.6vw,2.5rem)] px-[max(5.6vw,2rem)] text-black">
            <div className="flex flex-col md:flex-row justify-between items-end w-full gap-8">
                
                {/* Intro Copy - Wrapped in Glassmorphism for legibility & highlighted look */}
                <motion.div 
                    initial={{ opacity: 0, y: 40, filter: 'blur(20px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-xl lg:max-w-[40vw] xl:max-w-lg relative z-10"
                    style={{ perspective: '1200px' }}
                >
                    <div 
                        className="relative p-5 md:p-8 rounded-[2rem] bg-white/30 backdrop-blur-xl border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.08)] overflow-hidden transition-transform duration-100 ease-out will-change-transform"
                        style={{ 
                            transform: 'rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))',
                            transformStyle: 'preserve-3d'
                        }}
                    >
                    {/* Subtle inner highlight for the glass card */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-white/10 pointer-events-none" />
                    
                    {/* Dynamic Glare Effect */}
                    <div 
                        className="absolute inset-0 pointer-events-none opacity-60"
                        style={{
                            background: 'radial-gradient(circle at var(--glare-x, 50%) var(--glare-y, 50%), rgba(255,255,255,0.8) 0%, transparent 50%)',
                            mixBlendMode: 'overlay',
                            transform: 'translateZ(1px)' // Pop slightly above background
                        }}
                    />
                    
                    <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tighter mb-3 leading-none relative z-10">
                        <div className="overflow-hidden pb-3">
                            <motion.div 
                                initial={{ y: "100%" }} 
                                animate={{ y: 0 }} 
                                transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <span className="glossy-text-gold drop-shadow-[0_0_20px_rgba(250,204,21,0.6)]">Raj</span> <span className="glossy-text-dark drop-shadow-md">Wankhade.</span>
                            </motion.div>
                        </div>
                    </h1>
                    <div className="overflow-hidden mb-6 relative z-10">
                        <motion.p 
                            initial={{ opacity: 0, filter: 'blur(10px)' }}
                            animate={{ opacity: 1, filter: 'blur(0px)' }}
                            transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            className="text-lg md:text-xl lg:text-2xl text-gray-800 font-medium leading-snug tracking-tight"
                        >
                            Architecting the future of <strong className="text-black font-extrabold bg-white/50 px-2 py-1 rounded-lg">Industrial IoT</strong> & <br className="hidden md:block"/>
                            <strong className="text-black font-extrabold bg-white/50 px-2 py-1 rounded-lg mt-2 inline-block">Embedded Systems</strong>.
                        </motion.p>
                    </div>
                    <div className="relative z-10" style={{ transform: 'translateZ(20px)' }}>
                        <motion.div 
                            initial="hidden"
                            animate="visible"
                            variants={{
                                hidden: { opacity: 0 },
                                visible: {
                                    opacity: 1,
                                    transition: { staggerChildren: 0.1, delayChildren: 0.9 }
                                }
                            }}
                            className="flex flex-wrap gap-3 pointer-events-auto"
                        >
                            {["Hardware", "Firmware", "Cloud", "Developer", "Marketing"].map((tag) => (
                                <motion.span 
                                    key={tag}
                                    variants={{
                                        hidden: { opacity: 0, y: 15, scale: 0.8 },
                                        visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 350, damping: 25 } }
                                    }}
                                    whileHover={{ scale: 1.1, y: -3 }} 
                                    whileTap={{ scale: 0.95 }} 
                                    className="px-4 py-2 rounded-full border-[1.5px] border-gray-800/40 bg-white/40 text-black text-xs md:text-sm font-semibold backdrop-blur-md transition-colors hover:bg-black hover:text-white hover:border-black cursor-pointer shadow-sm"
                                >
                                    {tag}
                                </motion.span>
                            ))}
                        </motion.div>
                    </div>
                    
                    </div>
                </motion.div>



            </div>
        </section>

        {/* Layer 5: Navigation */}
        <header className="absolute top-0 left-0 right-0 z-40 px-[max(5.6vw,2rem)] pt-[max(2.5rem,env(safe-area-inset-top))] pointer-events-none">
            <nav className="flex justify-between items-center text-black w-full animate-nav">
                {/* Custom Mark */}
                <div className="flex items-center text-gray-900">
                    <span className="font-bold text-xl md:text-2xl tracking-tighter">Raj Wankhade</span>
                </div>
            </nav>
        </header>

        {/* Bottom Fade Transition for smooth scrolling into next sections */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#020617]/80 to-transparent z-40 pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1e1b4b] to-transparent z-40 pointer-events-none" />
    </section>
  );
}
