'use client';

import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { ParticleSphere } from './ParticleSphere';
import { CountUpMetric } from './CountUpMetric';
import { CLIENT_LOGOS } from '@/lib/studio-data';

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroClient() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden px-4 pb-12 pt-28 sm:px-6 sm:pt-36"
    >
      <ParticleSphere />

      {/* Floating iOS Liquid Glass Ambient Widgets (Desktop) */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
        transition={{
          opacity: { duration: 0.7, delay: 0.45 },
          x: { duration: 0.7, delay: 0.45, ease: EASE },
          y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="glass-nav-dark pointer-events-none absolute left-8 top-40 z-10 hidden items-center gap-3 rounded-2xl px-4 py-3 xl:flex"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d6b483]/15 text-[#e7cca1]">
          <Layers className="h-4 w-4" />
        </span>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/45">
            Design System
          </p>
          <p className="text-xs font-semibold text-white">Spatial Glass · 60fps</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
        transition={{
          opacity: { duration: 0.7, delay: 0.55 },
          x: { duration: 0.7, delay: 0.55, ease: EASE },
          y: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="glass-nav-dark pointer-events-none absolute right-8 top-48 z-10 hidden items-center gap-3 rounded-2xl px-4 py-3 xl:flex"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
          <Sparkles className="h-4 w-4" />
        </span>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/45">
            Availability
          </p>
          <p className="text-xs font-semibold text-white">2 Slots Open · 2026</p>
        </div>
      </motion.div>

      {/* Center Kinetic Typography */}
      <div className="relative z-10 mx-auto my-auto flex max-w-5xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="glass-pill-dark inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-medium text-white/85"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d6b483] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d6b483]" />
          </span>
          <span>Independent Digital Design &amp; Engineering Studio</span>
        </motion.div>

        <h1 className="mt-7 flex flex-wrap items-baseline justify-center gap-x-4 text-5xl font-semibold tracking-tight text-white sm:text-7xl md:text-[88px] md:leading-[1.02]">
          <span className="overflow-hidden">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
              className="inline-block"
            >
              Design.
            </motion.span>
          </span>
          <span className="overflow-hidden">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.22, ease: EASE }}
              className="inline-block font-serif font-normal italic text-[#e7cca1]"
            >
              Build.
            </motion.span>
          </span>
          <span className="overflow-hidden">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.34, ease: EASE }}
              className="inline-block"
            >
              Grow<span className="text-[#d6b483]">.</span>
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.42, ease: EASE }}
          className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base"
        >
          We partner with ambitious founders and creative brands to craft editorial websites,
          spatial glass interfaces, and high-converting digital products.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.52, ease: EASE }}
          className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center"
        >
          <a
            href="#work"
            className="btn-champagne inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-semibold sm:text-sm"
          >
            <span>Explore Selected Work</span>
            <ArrowDownRight className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="glass-pill-dark inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-medium text-white sm:text-sm"
          >
            <span>Book a Discovery Call</span>
            <ArrowUpRight className="h-4 w-4 text-[#d6b483]" />
          </a>
        </motion.div>
      </div>

      {/* Hero Bottom Stats & Marquee */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.62, ease: EASE }}
        className="relative z-10 mx-auto mt-14 w-full max-w-6xl border-t border-white/10 pt-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-8 sm:gap-12">
            <div>
              <p className="font-mono text-xl font-semibold text-white sm:text-2xl">
                <CountUpMetric target={40} suffix="+" />
              </p>
              <p className="text-[11px] text-white/45">Shipped launches</p>
            </div>
            <div>
              <p className="font-mono text-xl font-semibold text-[#e7cca1] sm:text-2xl">
                <CountUpMetric target={12} />
              </p>
              <p className="text-[11px] text-white/45">Design recognitions</p>
            </div>
            <div>
              <p className="font-mono text-xl font-semibold text-white sm:text-2xl">
                <CountUpMetric target={3} suffix="+" />
              </p>
              <p className="text-[11px] text-white/45">Years crafting UI</p>
            </div>
          </div>

          <p className="hidden max-w-xs text-right font-mono text-[11px] text-white/45 md:block">
            Move cursor across canvas · Interactive 3D particle sphere
          </p>
        </div>

        <div className="mt-8 overflow-hidden border-t border-white/10 pt-6">
          <div className="marquee-track flex items-center gap-12">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
              <span
                key={`${logo}-${idx}`}
                className="font-serif text-lg tracking-[0.2em] text-white/30 transition hover:text-[#e7cca1]"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
