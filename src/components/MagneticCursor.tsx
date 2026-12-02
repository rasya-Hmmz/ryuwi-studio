'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function MagneticCursor() {
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPointer, setIsPointer] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const smoothX = useSpring(mouseX, { stiffness: 420, damping: 34, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 420, damping: 34, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || prefersReduced) return;
    setEnabled(true);

    function handleMove(e: PointerEvent) {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const labelled = target?.closest<HTMLElement>('[data-cursor]');
      if (labelled) {
        setCursorLabel(labelled.dataset.cursor || null);
        setIsPointer(true);
        return;
      }
      setCursorLabel(null);
      const clickable = target?.closest('a, button, input, textarea, [role="button"]');
      setIsPointer(Boolean(clickable));
    }

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const size = cursorLabel ? 72 : isPointer ? 38 : 20;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: size,
        height: size,
        backgroundColor: cursorLabel
          ? 'rgba(214, 180, 131, 0.92)'
          : isPointer
            ? 'rgba(214, 180, 131, 0.16)'
            : 'rgba(255, 255, 255, 0.08)',
        borderColor: cursorLabel
          ? 'rgba(255, 255, 255, 0.6)'
          : 'rgba(214, 180, 131, 0.65)',
      }}
      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      className="pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full border backdrop-blur-md"
    >
      {cursorLabel && (
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#09090b]">
          {cursorLabel}
        </span>
      )}
    </motion.div>
  );
}
