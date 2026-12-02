'use client';

import { useEffect, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import Lenis from 'lenis';

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Smoothly intercept anchor #hash clicks through Lenis
    function handleAnchorClick(e: MouseEvent) {
      const target = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash || hash === '#') return;
      const el = document.querySelector<HTMLElement>(hash);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: -12, duration: 1.1 });
      }
    }

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {/* Dedicated GPU-promoted fixed ambient canvas — eliminates scroll-repaint jank */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 transform-gpu"
        style={{
          backgroundImage: `
            radial-gradient(62rem 44rem at 14% 8%, rgba(214, 180, 131, 0.2), transparent 58%),
            radial-gradient(54rem 40rem at 86% 24%, rgba(148, 163, 184, 0.2), transparent 56%),
            radial-gradient(58rem 44rem at 24% 62%, rgba(120, 113, 108, 0.22), transparent 60%),
            radial-gradient(56rem 42rem at 82% 86%, rgba(214, 180, 131, 0.18), transparent 58%),
            linear-gradient(165deg, #12141b 0%, #090a0e 50%, #111319 100%)
          `,
        }}
      />

      {/* Sleek VisionOS Spatial Entrance (subtle de-blur + zoom-in, zero cheesy loader) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.985, filter: 'blur(8px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
