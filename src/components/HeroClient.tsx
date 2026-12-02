'use client';

import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { ParticleSphere } from './ParticleSphere';
import { CountUpMetric } from './CountUpMetric';
import { CLIENT_LOGOS } from '@/lib/studio-data';

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroClient() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden px-4 pb-10 pt-28 sm:px-6 sm:pt-36"
    >
      <ParticleSphere />

      {/* Center Editorial Typography — calm, spacious, museum-grade */}
      <div className="relative z-10 mx-auto my-auto flex max-w-4xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="glass-pill-dark inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-medium tracking-wide text-white/80"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#d6b483]" />
          <span>Independent Digital Design &amp; Engineering Studio</span>
        </motion.p>

        <h1 className="mt-7 flex flex-wrap items-baseline justify-center gap-x-4 text-5xl font-semibold tracking-tight text-white sm:text-7xl md:text-[84px] md:leading-[1.03]">
          <span className="overflow-hidden">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
              className="inline-block"
            >
              Design.
            </motion.span>
          </span>
          <span className="overflow-hidden">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.18, ease: EASE }}
              className="inline-block font-serif font-normal italic text-[#e7cca1]"
            >
              Build.
            </motion.span>
          </span>
          <span className="overflow-hidden">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.28, ease: EASE }}
              className="inline-block"
            >
              Grow<span className="text-[#d6b483]">.</span>
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.36, ease: EASE }}
          className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base"
        >
          We partner with ambitious founders and creative brands to craft editorial websites,
          refined glass interfaces, and high-converting digital products.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.44, ease: EASE }}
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

      {/* Bottom Metrics & Subtle Client Strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.54, ease: EASE }}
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

          <a
            href="#disciplines"
            className="hidden items-center gap-1.5 font-mono text-[11px] text-white/45 transition hover:text-[#e7cca1] md:inline-flex"
          >
            <span>Scroll to explore</span>
            <ArrowDownRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-8 overflow-hidden border-t border-white/10 pt-6">
          <div className="marquee-track flex items-center gap-14">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
              <span
                key={`${logo}-${idx}`}
                className="font-serif text-base tracking-[0.22em] text-white/25"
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
