'use client';

import { useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SpotlightGlassCardProps {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  lightSurface?: boolean;
  onClick?: () => void;
}

export function SpotlightGlassCard({
  children,
  className = '',
  tilt = false,
  lightSurface = false,
  onClick,
}: SpotlightGlassCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });
  const [rot, setRot] = useState({ rx: 0, ry: 0 });

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x: px, y: py, active: true });

    if (tilt) {
      const ry = ((px - 50) / 50) * 4.5;
      const rx = -((py - 50) / 50) * 4.5;
      setRot({ rx, ry });
    }
  }

  function handleLeave() {
    setCoords((prev) => ({ ...prev, active: false }));
    if (tilt) setRot({ rx: 0, ry: 0 });
  }

  const spotlightBg = lightSurface
    ? `radial-gradient(360px circle at ${coords.x}% ${coords.y}%, rgba(214, 180, 131, 0.24), transparent 65%)`
    : `radial-gradient(360px circle at ${coords.x}% ${coords.y}%, rgba(231, 204, 161, 0.2), transparent 65%)`;

  return (
    <motion.div
      ref={ref}
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      animate={tilt ? { rotateX: rot.rx, rotateY: rot.ry } : undefined}
      transition={{ type: 'spring', stiffness: 260, damping: 24, mass: 0.6 }}
      style={tilt ? { transformPerspective: 1000, transformStyle: 'preserve-3d' } : undefined}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: spotlightBg,
        }}
      />
      {children}
    </motion.div>
  );
}
