'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, X } from 'lucide-react';
import { SELECTED_WORKS, type StudioWork } from '@/lib/studio-data';
import { SpotlightGlassCard } from './SpotlightGlassCard';

const EASE = [0.22, 1, 0.36, 1] as const;

const SWATCHES = [
  { name: 'Warm Oak', bg: 'from-[#1c1813] via-[#342a1f] to-[#0f0d0b]', dot: '#c2a07a' },
  { name: 'Smoked Walnut', bg: 'from-[#141313] via-[#262321] to-[#0a0a0a]', dot: '#4d443d' },
  { name: 'Limestone', bg: 'from-[#22211e] via-[#3d3a33] to-[#131210]', dot: '#e2d9cb' },
];

function WorkArtwork({ theme }: { theme: StudioWork['visualTheme'] }) {
  const [swatchIdx, setSwatchIdx] = useState(0);

  if (theme === 'architecture') {
    const activeSwatch = SWATCHES[swatchIdx];
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br p-6 text-white transition-all duration-500 ${activeSwatch.bg}`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-white/50">
          <span>Nordic Form · {activeSwatch.name}</span>
          <span className="rounded-full border border-[#d6b483]/45 bg-[#d6b483]/15 px-2.5 py-0.5 text-[#e7cca1]">
            Interactive
          </span>
        </div>
        <div className="my-4 grid grid-cols-3 gap-2.5">
          <div className="col-span-2 rounded-2xl border border-white/15 bg-white/[0.08] p-4 shadow-inner backdrop-blur-xl">
            <div className="h-2 w-12 rounded-full bg-[#d6b483]/80" />
            <p className="mt-3 font-serif text-xl italic text-white/95">
              Sculptural Oak &amp; Limestone
            </p>
            <div className="mt-3 flex items-center gap-2">
              {SWATCHES.map((s, idx) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSwatchIdx(idx);
                  }}
                  aria-label={`Switch material to ${s.name}`}
                  style={{ backgroundColor: s.dot }}
                  className={`h-5 w-5 rounded-full border transition-transform hover:scale-110 ${
                    idx === swatchIdx ? 'scale-110 border-white ring-2 ring-[#d6b483]' : 'border-white/30'
                  }`}
                />
              ))}
              <span className="ml-1 font-mono text-[10px] text-white/55">Try click</span>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#d6b483]/15 p-3.5 backdrop-blur-xl">
            <span className="font-mono text-[10px] text-[#e7cca1]">EDITION</span>
            <span className="font-mono text-2xl font-semibold text-white">26</span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-white/60">
          <span>Interactive Material Switcher</span>
          <span className="font-mono text-[#e7cca1]">60fps</span>
        </div>
      </div>
    );
  }

  if (theme === 'luxury-brand') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#121010] via-[#221c18] to-[#0a0909] p-6 text-white">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#d6b483]/85">
          <span>Aurelia Paris</span>
          <span>Brand Monograph</span>
        </div>
        <div className="my-4 flex flex-col items-center justify-center rounded-2xl border border-[#d6b483]/30 bg-white/[0.06] px-6 py-7 text-center backdrop-blur-xl">
          <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-white/55">
            Timeless Identity
          </span>
          <p className="mt-2 font-serif text-3xl italic tracking-tight text-[#f4ede2]">
            Aurelia Maison
          </p>
          <div className="mt-3 h-px w-16 bg-[#d6b483]/70" />
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-white/50">
          <span>SERIF / SANS SYSTEM</span>
          <span>EDITORIAL UI</span>
        </div>
      </div>
    );
  }

  if (theme === 'spatial-saas') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#141923] via-[#1d2637] to-[#0c1017] p-6 text-white">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-white/55">
          <span>Veloce Spatial</span>
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            99.98% LIVE
          </span>
        </div>
        <div className="my-4 rounded-2xl border border-white/15 bg-white/[0.08] p-4 backdrop-blur-2xl">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] text-white/55">Global Latency</p>
              <p className="font-mono text-2xl font-semibold text-white">42ms</p>
            </div>
            <div className="flex h-10 items-end gap-1">
              {[45, 62, 50, 74, 58, 80, 68, 90, 76, 84, 70, 95].map((h, idx) => (
                <motion.span
                  key={idx}
                  initial={{ scaleY: 0.35 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: idx * 0.04, ease: EASE }}
                  style={{ height: `${h}%`, transformOrigin: 'bottom' }}
                  className="w-1.5 rounded-full bg-[#d6b483]/90"
                />
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-white/50">
          <span>VISIONOS GLASS</span>
          <span>TELEMETRY</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#141416] via-[#222227] to-[#0a0a0c] p-6 text-white">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-white/55">
        <span>Kinetix EV</span>
        <span>Flagship Launch</span>
      </div>
      <div className="my-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-xl">
          <p className="font-mono text-[10px] text-white/50">RANGE</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-white">680 km</p>
        </div>
        <div className="rounded-2xl border border-[#d6b483]/35 bg-[#d6b483]/12 p-4 backdrop-blur-xl">
          <p className="font-mono text-[10px] text-[#e7cca1]">0–100 KM/H</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-white">2.9s</p>
        </div>
      </div>
      <div className="flex items-center justify-between font-mono text-[10px] text-white/50">
        <span>INTERACTIVE CONFIGURATOR</span>
        <span>2025</span>
      </div>
    </div>
  );
}

const CATEGORIES = ['All', 'Web Design', 'Brand Identity', 'Product UI'] as const;

export function SelectedWorkSection() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [selected, setSelected] = useState<StudioWork | null>(null);

  const works =
    filter === 'All' ? SELECTED_WORKS : SELECTED_WORKS.filter((w) => w.category === filter);

  return (
    <section
      id="work"
      className="relative -mt-6 rounded-t-[36px] bg-[#f4f2ee] px-4 py-20 text-[#121110] sm:rounded-t-[48px] sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: EASE }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a6d43]">
              Portfolio Archive
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#121110] sm:text-5xl">
              Selected{' '}
              <span className="font-serif font-normal italic text-[#8a6d43]">work.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-full border border-black/10 bg-black/[0.04] p-1">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active ? 'text-white' : 'text-black/60 hover:text-black'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#121110] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div layout className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {works.map((work, idx) => (
              <motion.div
                key={work.id}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
                className={idx % 2 === 1 ? 'md:mt-10' : ''}
              >
                <div data-cursor="VIEW">
                  <SpotlightGlassCard
                    tilt
                    lightSurface
                    onClick={() => setSelected(work)}
                    className="group cursor-pointer rounded-[28px] border border-black/10 bg-[#ece9e2] p-3.5 shadow-[0_20px_48px_-24px_rgba(0,0,0,0.22)]"
                  >
                  <div className="aspect-[16/10] overflow-hidden rounded-[20px]">
                    <WorkArtwork theme={work.visualTheme} />
                  </div>

                  <div className="flex items-start justify-between gap-4 px-2 pb-2 pt-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-black/50">
                        <span>{work.category}</span>
                        <span>·</span>
                        <span>{work.year}</span>
                        <span>·</span>
                        <span className="font-semibold text-[#8a6d43]">{work.metric}</span>
                      </div>
                      <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-[#121110] sm:text-xl">
                        {work.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-black/60 sm:text-sm">
                        {work.summary}
                      </p>
                    </div>

                    <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 bg-white text-[#121110] transition-all duration-300 group-hover:rotate-12 group-hover:bg-[#121110] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  </SpotlightGlassCard>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Spring-Animated iOS Liquid Glass Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-nav-dark max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[30px] p-6 text-white sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#d6b483]">
                    {selected.client} · {selected.year}
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold tracking-tight text-white">
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close case study"
                  className="glass-pill-dark flex h-9 w-9 items-center justify-center rounded-full text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 aspect-[16/9] overflow-hidden rounded-2xl border border-white/10">
                <WorkArtwork theme={selected.visualTheme} />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="glass-card-dark rounded-2xl p-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white/45">
                    The Challenge
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-white/75">{selected.challenge}</p>
                </div>
                <div className="glass-card-dark rounded-2xl p-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#d6b483]">
                    The Outcome · {selected.metric}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-white/75">{selected.outcome}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-white/75"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href="#contact"
                  onClick={() => setSelected(null)}
                  className="btn-champagne inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Request Similar Project
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
