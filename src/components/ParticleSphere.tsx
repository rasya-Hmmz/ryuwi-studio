'use client';

import { useEffect, useRef } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
  isAccent: boolean;
}

/**
 * Interactive 60fps 3D Fibonacci dot-matrix particle sphere + horizon wave
 * inspired by editorial Awwwards studio heroes.
 */
export function ParticleSphere() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;

    // Build Fibonacci sphere points
    const count = 420;
    const points: Point3D[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      points.push({
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
        isAccent: i % 9 === 0,
      });
    }

    let targetRotX = 0.2;
    let targetRotY = 0;
    let rotX = 0.2;
    let rotY = 0;

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onPointerMove(e: PointerEvent) {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetRotY = nx * 0.65;
      targetRotX = 0.2 + ny * 0.35;
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let autoSpin = 0;

    function render() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      if (!prefersReduced) {
        autoSpin += 0.0032;
      }
      rotX += (targetRotX - rotX) * 0.04;
      rotY += (targetRotY - rotY) * 0.04;

      const angleY = autoSpin + rotY;
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const cx = width / 2;
      const cy = height * 0.56;
      const sphereRadius = Math.min(width * 0.36, height * 0.42, 235);

      // Subtle champagne radial halo behind sphere
      const halo = ctx.createRadialGradient(cx, cy, 8, cx, cy, sphereRadius * 1.45);
      halo.addColorStop(0, 'rgba(214, 180, 131, 0.14)');
      halo.addColorStop(0.55, 'rgba(214, 180, 131, 0.04)');
      halo.addColorStop(1, 'rgba(9, 9, 11, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      // Horizon dot wave across bottom
      const cols = 38;
      const rows = 8;
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const u = c / (cols - 1);
          const v = r / (rows - 1);
          const wx = u * width;
          const wave = Math.sin(u * 8 + autoSpin * 2.2 + r * 0.6) * 14 * (1 - v * 0.5);
          const wy = height * 0.66 + v * height * 0.32 + wave;
          const alpha = (1 - Math.abs(u - 0.5) * 1.6) * (0.08 + v * 0.14);
          if (alpha > 0.02) {
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(wx, wy, 1.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Project 3D sphere points
      for (const p of points) {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const perspective = 2.6 / (2.6 - z2);
        const sx = cx + x1 * sphereRadius * perspective;
        const sy = cy + y2 * sphereRadius * perspective;

        const depthAlpha = Math.max(0.08, Math.min(0.92, (z2 + 1.2) / 2.2));
        const dotSize = Math.max(0.85, perspective * 1.35);

        ctx.fillStyle = p.isAccent
          ? `rgba(214, 180, 131, ${(depthAlpha * 0.95).toFixed(3)})`
          : `rgba(244, 242, 238, ${(depthAlpha * 0.68).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, dotSize, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    }

    render();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
