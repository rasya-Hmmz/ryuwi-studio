'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function ScrollVelocityBand() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const xRight = useTransform(scrollYProgress, [0, 1], ['-16%', '2%']);

  return (
    <div
      ref={ref}
      className="overflow-hidden border-y border-white/10 bg-[#0b0b0e] py-8 select-none sm:py-12"
    >
      <motion.div
        style={{ x: xLeft }}
        className="flex whitespace-nowrap text-4xl font-semibold tracking-tight text-white/90 sm:text-6xl"
      >
        <span className="mr-8">EDITORIAL CRAFT</span>
        <span className="mr-8 font-serif font-normal italic text-[#d6b483]">SPATIAL GLASS</span>
        <span className="mr-8">60FPS MOTION</span>
        <span className="mr-8 font-serif font-normal italic text-[#d6b483]">ZERO TEMPLATES</span>
        <span className="mr-8">EDITORIAL CRAFT</span>
        <span className="mr-8 font-serif font-normal italic text-[#d6b483]">SPATIAL GLASS</span>
      </motion.div>

      <motion.div
        style={{ x: xRight }}
        className="mt-3 flex whitespace-nowrap text-4xl font-semibold tracking-tight text-white/20 sm:text-6xl"
      >
        <span className="mr-8">DESIGN SYSTEMS</span>
        <span className="mr-8 font-serif font-normal italic text-[#d6b483]/45">NEXT.JS 15</span>
        <span className="mr-8">INTERACTIVE 3D</span>
        <span className="mr-8 font-serif font-normal italic text-[#d6b483]/45">CRAFTED BY RASYA</span>
        <span className="mr-8">DESIGN SYSTEMS</span>
        <span className="mr-8 font-serif font-normal italic text-[#d6b483]/45">NEXT.JS 15</span>
      </motion.div>
    </div>
  );
}
