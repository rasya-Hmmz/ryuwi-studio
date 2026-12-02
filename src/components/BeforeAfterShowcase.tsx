'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight, Sparkles } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Interactive draggable Before / After UI Transformation Showcase
 * directly inspired by the X-Brand furniture redesign reference.
 */
export function BeforeAfterShowcase() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [split, setSplit] = useState(56);
  const [dragging, setDragging] = useState(false);

  function updateSplit(clientX: number) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(12, Math.min(88, pct)));
  }

  return (
    <section className="relative bg-[#09090b] px-4 py-24 text-white sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: EASE }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d6b483]">
              Live Transformation
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              Drag to see the{' '}
              <span className="font-serif font-normal italic text-[#e7cca1]">difference.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/55">
            Slide the glass divider left or right to compare a generic wireframe template against a
            bespoke KOVA editorial redesign.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mt-10"
        >
          <div
            ref={containerRef}
            data-cursor="DRAG"
            onPointerDown={(e) => {
              setDragging(true);
              updateSplit(e.clientX);
            }}
            onPointerMove={(e) => {
              if (dragging) updateSplit(e.clientX);
            }}
            onPointerUp={() => setDragging(false)}
            onPointerLeave={() => setDragging(false)}
            className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-[28px] border border-white/15 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.85)] sm:aspect-[16/8.5] sm:rounded-[34px]"
          >
            {/* AFTER LAYER (Full Background — Luxury Spatial Editorial Redesign) */}
            <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#161310] via-[#241e18] to-[#0a0908] p-5 sm:p-10">
              <div className="flex items-center justify-between">
                <div className="glass-nav-dark inline-flex items-center gap-4 rounded-full px-4 py-1.5 text-[11px] text-white/80">
                  <span className="font-semibold text-white">X-Brand</span>
                  <span className="hidden text-white/45 sm:inline">Showroom</span>
                  <span className="hidden text-white/45 sm:inline">Materials</span>
                  <span className="rounded-full bg-[#d6b483] px-2.5 py-0.5 text-[10px] font-semibold text-[#09090b]">
                    Book Visit
                  </span>
                </div>
                <span className="rounded-full border border-[#d6b483]/45 bg-[#d6b483]/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#e7cca1]">
                  After · KOVA Craft
                </span>
              </div>

              <div className="grid grid-cols-1 items-end gap-6 sm:grid-cols-[1.3fr_1fr]">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#d6b483]">
                    Architectural Collection 26
                  </p>
                  <h3 className="mt-2 font-serif text-2xl italic leading-tight text-[#f7f2ea] sm:text-5xl">
                    Sculptural timber that elevates modern living.
                  </h3>
                  <div className="mt-4 flex items-center gap-2.5">
                    <span className="btn-champagne inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-semibold">
                      <Sparkles className="h-3 w-3" />
                      Explore Flagship
                    </span>
                    <span className="glass-pill-dark rounded-full px-3.5 py-1.5 text-[11px] text-white/80">
                      120+ Pieces
                    </span>
                  </div>
                </div>

                <div className="glass-card-dark hidden rounded-2xl p-4 sm:block">
                  <div className="flex items-center justify-between font-mono text-[10px] text-white/50">
                    <span>OAK WOOD · EDITION 04</span>
                    <span className="text-[#e7cca1]">+148% CONV.</span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <div className="rounded-xl bg-white/[0.06] p-2.5">
                      <p className="font-mono text-sm font-semibold text-white">12+</p>
                      <p className="text-[10px] text-white/45">Awards</p>
                    </div>
                    <div className="rounded-xl bg-white/[0.06] p-2.5">
                      <p className="font-mono text-sm font-semibold text-[#e7cca1]">160K</p>
                      <p className="text-[10px] text-white/45">Visitors</p>
                    </div>
                    <div className="rounded-xl bg-white/[0.06] p-2.5">
                      <p className="font-mono text-sm font-semibold text-white">99</p>
                      <p className="text-[10px] text-white/45">Speed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* BEFORE LAYER (Clipped Left Side — Generic Flat Wireframe) */}
            <div
              className="absolute inset-0 flex flex-col justify-between bg-[#2b2d31] p-5 sm:p-10"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-6 w-20 rounded bg-white/15" />
                  <div className="hidden h-3 w-12 rounded bg-white/10 sm:block" />
                  <div className="hidden h-3 w-12 rounded bg-white/10 sm:block" />
                </div>
                <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white/50">
                  Before · Generic Template
                </span>
              </div>

              <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-[1.2fr_1fr]">
                <div className="space-y-3">
                  <div className="h-4 w-28 rounded bg-white/15" />
                  <div className="h-7 w-4/5 rounded bg-white/20" />
                  <div className="h-7 w-3/5 rounded bg-white/15" />
                  <div className="h-3 w-2/3 rounded bg-white/10" />
                  <div className="pt-2">
                    <div className="h-8 w-28 rounded bg-white/20" />
                  </div>
                </div>
                <div className="hidden aspect-[4/3] rounded-lg border border-dashed border-white/20 bg-white/5 sm:flex sm:items-center sm:justify-center">
                  <span className="font-mono text-xs text-white/30">static_hero_image.jpg</span>
                </div>
              </div>

              <div className="h-4 w-full rounded bg-white/10" />
            </div>

            {/* Draggable Glowing Champagne Glass Divider Handle */}
            <div
              className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-gradient-to-b from-transparent via-[#e7cca1] to-transparent"
              style={{ left: `${split}%` }}
            >
              <div className="glass-nav-dark absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#e7cca1]/70 text-[#e7cca1] shadow-[0_0_24px_rgba(214,180,131,0.55)]">
                <ArrowLeftRight className="h-4 w-4" />
              </div>
            </div>
          </div>

          {/* Accessible range slider for keyboard & easy mobile scrubbing */}
          <div className="mt-4 flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-widest text-white/40">
              Before
            </span>
            <input
              type="range"
              min={12}
              max={88}
              value={Math.round(split)}
              onChange={(e) => setSplit(Number(e.target.value))}
              aria-label="Compare before and after web design"
              className="h-1 flex-1 cursor-pointer accent-[#d6b483]"
            />
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#e7cca1]">
              After
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
