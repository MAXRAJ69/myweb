"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

export default function Overlay() {
  const overlayRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: overlayRef,
    offset: ["start start", "end end"]
  });

  // Section 1: Fades out smoothly as you scroll down
  const opacity1 = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -50]);
  const scale1 = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

  // Section 2: Fades in after Section 1, stays longer, then fades out
  const opacity2 = useTransform(scrollYProgress, [0.15, 0.3, 0.5, 0.65], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.15, 0.3, 0.5, 0.65], [50, 0, 0, -50]);
  const scale2 = useTransform(scrollYProgress, [0.15, 0.3], [0.9, 1]);

  // Section 3: Fades in after Section 2, stays until the end of the canvas scroll
  const opacity3 = useTransform(scrollYProgress, [0.55, 0.7, 0.9, 1], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.55, 0.7, 0.9, 1], [50, 0, 0, -50]);
  const scale3 = useTransform(scrollYProgress, [0.55, 0.7], [0.9, 1]);

  // Scroll indicator opacity (fades out as you scroll down)
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  return (
    <div ref={overlayRef} className="absolute inset-0 pointer-events-none z-10">
      
      {/* Section 1 - 0% */}
      <motion.div 
        style={{ opacity: opacity1, y: y1, scale: scale1 }}
        className="sticky top-0 h-screen flex flex-col items-center justify-center text-center px-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-4 text-white drop-shadow-lg">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-banana to-yellow-600">Raj</span> Wankhade.
          </h1>
          <p className="text-xl md:text-3xl text-gray-200 font-light max-w-2xl mx-auto drop-shadow-md">
            Architecting the future of <br className="md:hidden" />
            <span className="font-semibold text-white">Industrial IoT</span> & <span className="font-semibold text-white">Embedded Systems</span>.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
             <span className="px-5 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-sm font-medium text-white shadow-xl">Hardware</span>
             <span className="px-5 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-sm font-medium text-white shadow-xl">Firmware</span>
             <span className="px-5 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-sm font-medium text-white shadow-xl">Cloud</span>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          style={{ opacity: scrollIndicatorOpacity }}
          className="absolute bottom-12 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-white/50 uppercase tracking-widest font-semibold">Scroll to explore</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-5 h-8 border-2 border-white/30 rounded-full flex justify-center p-1"
          >
            <div className="w-1 h-2 bg-banana rounded-full" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* spacer to push the next sticky section down in the scroll layout */}
      <div className="h-screen" />

      {/* Section 2 - ~30% */}
      <motion.div 
        style={{ opacity: opacity2, y: y2, scale: scale2 }}
        className="sticky top-0 h-screen flex flex-col justify-center px-8 md:px-24"
      >
        <div className="max-w-3xl backdrop-blur-sm bg-black/10 p-8 rounded-3xl border border-white/10 shadow-2xl">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 text-balance leading-tight">
            Bridging <span className="text-banana">hardware</span> and <span className="text-banana">software</span>.
          </h2>
          <p className="text-lg md:text-2xl text-gray-300 font-light leading-relaxed">
            From low-level microcontroller programming and PCB design to scalable cloud infrastructure. 
            I build robust ecosystems that bring physical devices to life and connect them to the digital world.
          </p>
        </div>
      </motion.div>

      <div className="h-screen" />

      {/* Section 3 - ~60% */}
      <motion.div 
        style={{ opacity: opacity3, y: y3, scale: scale3 }}
        className="sticky top-0 h-screen flex flex-col items-end justify-center px-8 md:px-24 text-right"
      >
        <div className="max-w-3xl backdrop-blur-sm bg-black/10 p-8 rounded-3xl border border-white/10 shadow-2xl">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 text-balance leading-tight">
            Innovating <span className="text-banana">agricultural</span> & enterprise systems.
          </h2>
          <p className="text-lg md:text-2xl text-gray-300 font-light leading-relaxed">
            Delivering data-driven insights and automation to optimize resources, improve yields, and drive efficiency across large-scale operations.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-end">
             <div className="text-left">
               <div className="text-3xl md:text-4xl font-bold text-banana">10+</div>
               <div className="text-xs md:text-sm text-gray-400 uppercase tracking-wider mt-1">Products Deployed</div>
             </div>
             <div className="w-px h-12 bg-white/20 mx-4 self-center hidden md:block"></div>
             <div className="text-left">
               <div className="text-3xl md:text-4xl font-bold text-banana">99.9%</div>
               <div className="text-xs md:text-sm text-gray-400 uppercase tracking-wider mt-1">Uptime</div>
             </div>
          </div>
        </div>
      </motion.div>

      <div className="h-screen" />
    </div>
  );
}
