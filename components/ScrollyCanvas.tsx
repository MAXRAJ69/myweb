"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

const FRAME_COUNT = 120; // 000 to 119

export default function ScrollyCanvas({ children }: { children?: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  // 1. Setup Scroll Tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress (0-1) to frame index (0 - 119)
  const currentIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  // 2. Preload Images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      const paddedIndex = String(i).padStart(3, "0");
      img.src = `/sequence/frame_${paddedIndex}_delay-0.067s.png`;
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // 3. Render Canvas
  useEffect(() => {
    if (images.length === 0) return;

    let animationFrameId: number;
    let lastRenderedFrame = -1;

    const render = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) return;

      const frameIndex = Math.round(currentIndex.get());
      const image = images[frameIndex];

      if (image && image.complete) {
        // Handle object-fit: cover logic manually for canvas
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = image.width / image.height;
        let drawWidth, drawHeight, offsetX = 0, offsetY = 0;

        if (canvasRatio > imgRatio) {
          drawWidth = canvas.width;
          drawHeight = canvas.width / imgRatio;
          offsetY = (canvas.height - drawHeight) / 2;
        } else {
          drawHeight = canvas.height;
          drawWidth = canvas.height * imgRatio;
          offsetX = (canvas.width - drawWidth) / 2;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
        lastRenderedFrame = frameIndex;
      }
    };

    // Ensure the first frame renders when loaded
    if (images[0]) {
      if (images[0].complete) {
        render();
      } else {
        images[0].onload = render;
      }
    }

    // Update canvas size on resize
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        render();
      }
    };

    handleResize(); // Initial sizing
    window.addEventListener("resize", handleResize);
    
    // Only render when the scroll value actually changes to a new integer frame
    const unsubscribe = currentIndex.on("change", (latest) => {
      const frameIndex = Math.round(latest);
      if (frameIndex !== lastRenderedFrame) {
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        animationFrameId = requestAnimationFrame(render);
      }
    });

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      unsubscribe();
    };
  }, [images, currentIndex]);

  return (
    <div ref={containerRef} className="relative h-[500vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
        />
        {/* Overlay gradient for better text readability */}
        <div className="absolute inset-0 bg-black/40 pointer-events-none" />
      </div>
      {children}
    </div>
  );
}
