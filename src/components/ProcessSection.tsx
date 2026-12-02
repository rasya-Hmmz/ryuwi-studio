'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '@/lib/studio-data';
import { SpotlightGlassCard } from './SpotlightGlassCard';
import { ProjectEstimator } from './ProjectEstimator';

const EASE = [0.22, 1, 0.36, 1] as const;

const DELIVERABLE_TAGS = [
  'Landing pages',
  'Corporate websites',
  'Luxury brand sites',
  'Award-level showcases',
  'Web apps & dashboards',
  'SaaS platforms',
  'Interactive 3D heroes',
  'Design systems',
];

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="process"
      className="relative -mt-8 scroll-mt-20 rounded-t-[36px] border-t border-white/10 bg-[#0a0b0f] px-4 pb-32 pt-20 text-white shadow-[0_-24px_60px_-24px_rgba(0,0,0,0.55)] sm:rounded-t-[44px] sm:px-6 sm:pb-36 sm:pt-24"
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
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d6b483]">
              How We Work
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              From idea to{' '}
              <span className="font-serif font-normal italic text-[#d6b483]">launch.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/55">
            What we build — from flagship websites to full-stack digital products, engineered for
            longevity and speed.
          </p>
        </motion.div>

        {/* Typographic Deliverable Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8 }}
          className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2.5 border-y border-white/10 py-10 text-xl font-medium tracking-tight sm:text-3xl"
        >
          {DELIVERABLE_TAGS.map((label, idx) => (
            <span
              key={label}
              className={`cursor-default transition-colors duration-300 ${
                idx < 4 ? 'text-white' : 'text-white/35 hover:text-[#e7cca1]'
              }`}
            >
              {label}
              {idx < DELIVERABLE_TAGS.length - 1 && (
                <span className="ml-4 text-[#d6b483]/60">·</span>
              )}
            </span>
          ))}
        </motion.div>

        {/* Interactive 4-Step Champagne Progress Timeline */}
        <div className="mt-14">
          <div className="relative mb-8 hidden h-[2px] w-full overflow-hidden rounded-full bg-white/10 md:block">
            <motion.div
              animate={{ width: `${((activeStep + 1) / PROCESS_STEPS.length) * 100}%` }}
              transition={{ type: 'spring', stiffness: 220, damping: 28 }}
              className="h-full bg-gradient-to-r from-[#d6b483] to-[#f4dec0]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => {
              const isSelected = idx === activeStep;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                >
                  <SpotlightGlassCard
                    className={`h-full cursor-pointer rounded-3xl border p-6 text-left transition-colors ${
                      isSelected
                        ? 'border-[#d6b483]/55 bg-[#d6b483]/[0.09]'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? 'text-[#e7cca1]' : 'text-white/40'
                      }`}
                    >
                      {item.step}
                    </span>
                    <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-white/60">{item.desc}</p>
                  </SpotlightGlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>

        <ProjectEstimator />
      </div>
    </section>
  );
}
