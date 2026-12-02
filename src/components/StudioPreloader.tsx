'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function StudioPreloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 950;
    let raf = 0;

    function tick(now: number) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setProgress(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 180);
      }
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#070709] px-6 py-10 text-white"
        >
          <div className="flex w-full max-w-6xl items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-white/40">
            <span>KOVA Studio</span>
            <span>Edition 2026</span>
          </div>

          <div className="flex flex-col items-center text-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="font-serif text-5xl italic tracking-tight text-[#f4ede2] sm:text-7xl"
            >
              KOVA<span className="text-[#d6b483]">.</span>
            </motion.p>
            <div className="mt-6 h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#d6b483] to-[#f4dec0] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex w-full max-w-6xl items-end justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
              Crafted by Rasya
            </span>
            <span className="font-mono text-4xl font-semibold tabular-nums text-[#e7cca1] sm:text-5xl">
              {String(progress).padStart(2, '0')}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
