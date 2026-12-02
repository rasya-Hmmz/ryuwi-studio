'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

export function BeforeAfterShowcase() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [split, setSplit] = useState(52);
  const [dragging, setDragging] = useState(false);

  function updateSplit(clientX: number) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(10, Math.min(90, pct)));
  }

  return (
    <section className="relative bg-[#09090b] px-4 py-20 text-white sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: EASE }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d6b483]">
              Transformation
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              Before &amp;{' '}
              <span className="font-serif font-normal italic text-[#e7cca1]">after craft.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/55">
            Drag the divider to compare a plain wireframe layout with a refined KOVA architectural
            flagship.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mt-10"
        >
          <div
            ref={containerRef}
            onPointerDown={(e) => {
              setDragging(true);
              updateSplit(e.clientX);
            }}
            onPointerMove={(e) => {
              if (dragging) updateSplit(e.clientX);
            }}
            onPointerUp={() => setDragging(false)}
            onPointerLeave={() => setDragging(false)}
            className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-[26px] border border-white/12 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.8)] sm:aspect-[16/8.2] sm:rounded-[32px]"
          >
            {/* AFTER LAYER — Calm Architectural Showcase (no fake dead buttons) */}
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#171411] via-[#221d17] to-[#0a0908] p-5 sm:p-10">
              <div className="flex items-center justify-between">
                <div className="glass-nav-dark inline-flex items-center gap-3 rounded-full px-4 py-1.5 text-[11px] text-white/75">
                  <span className="font-semibold text-white">X-Brand</span>
                  <span className="hidden text-white/40 sm:inline">· Architectural Furniture</span>
                </div>
                <span className="rounded-full border border-[#d6b483]/40 bg-[#d6b483]/12 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#e7cca1]">
                  After
                </span>
              </div>

              <div className="grid grid-cols-1 items-end gap-6 sm:grid-cols-[1.3fr_1fr]">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#d6b483]">
                    Collection 2026
                  </p>
                  <h3 className="mt-2 font-serif text-2xl italic leading-tight text-[#f7f2ea] sm:text-5xl">
                    Sculptural timber for quiet, modern spaces.
                  </h3>
                </div>

                <div className="glass-card-dark hidden rounded-2xl p-4 sm:block">
                  <div className="flex items-center justify-between font-mono text-[10px] text-white/50">
                    <span>OAK EDITION 04</span>
                    <span className="text-[#e7cca1]">+148% INQUIRIES</span>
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

            {/* BEFORE LAYER — Flat Wireframe */}
            <div
              className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-[#25272b] p-5 sm:p-10"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-5 w-16 rounded bg-white/15" />
                  <div className="hidden h-2.5 w-10 rounded bg-white/10 sm:block" />
                  <div className="hidden h-2.5 w-10 rounded bg-white/10 sm:block" />
                </div>
                <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white/50">
                  Before
                </span>
              </div>

              <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-[1.2fr_1fr]">
                <div className="space-y-3">
                  <div className="h-3.5 w-24 rounded bg-white/15" />
                  <div className="h-7 w-4/5 rounded bg-white/20" />
                  <div className="h-7 w-3/5 rounded bg-white/15" />
                  <div className="h-3 w-2/3 rounded bg-white/10" />
                </div>
                <div className="hidden aspect-[4/3] rounded-lg border border-dashed border-white/20 bg-white/5 sm:flex sm:items-center sm:justify-center">
                  <span className="font-mono text-xs text-white/30">wireframe_placeholder</span>
                </div>
              </div>

              <div className="h-3 w-full rounded bg-white/10" />
            </div>

            {/* Subtle Glass Divider */}
            <div
              className="pointer-events-none absolute inset-y-0 z-20 w-[1.5px] bg-gradient-to-b from-transparent via-[#e7cca1]/90 to-transparent"
              style={{ left: `${split}%` }}
            >
              <div className="glass-nav-dark absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#e7cca1]/60 text-[#e7cca1]">
                <ArrowLeftRight className="h-4 w-4" />
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-widest text-white/40">
              Before
            </span>
            <input
              type="range"
              min={10}
              max={90}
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
