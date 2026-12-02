'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const SECTIONS = [
  { id: 'top', label: 'Hero' },
  { id: 'disciplines', label: 'Studio' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];

export function SpatialDock() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 32, restDelta: 0.001 });
  const [active, setActive] = useState('top');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    for (const sec of SECTIONS) {
      const el = document.getElementById(sec.id);
      if (!el) continue;
      const obs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActive(sec.id);
            }
          }
        },
        { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    }

    return () => {
      for (const obs of observers) obs.disconnect();
    };
  }, []);

  return (
    <>
      {/* Top Champagne Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#d6b483] via-[#f4dec0] to-[#d6b483]"
      />

      {/* Floating iOS Liquid Glass Bottom Dock */}
      <motion.nav
        aria-label="Section navigation dock"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 sm:block"
      >
        <div className="glass-nav-dark flex items-center gap-1 rounded-full p-1.5">
          {SECTIONS.map((sec) => {
            const isActive = active === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={() => setActive(sec.id)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  isActive ? 'text-[#09090b]' : 'text-white/65 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="spatial-dock-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-b from-[#ebd2aa] to-[#d4b17e] shadow-[0_6px_18px_-4px_rgba(214,180,131,0.65)]"
                  />
                )}
                {sec.label}
              </a>
            );
          })}
        </div>
      </motion.nav>
    </>
  );
}
