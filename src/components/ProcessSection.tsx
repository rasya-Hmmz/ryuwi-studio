'use client';

import { useState } from 'react';
import { PROCESS_STEPS } from '@/lib/studio-data';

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
      className="relative -mt-6 rounded-t-[36px] bg-[#09090b] px-4 py-24 text-white sm:rounded-t-[48px] sm:px-6 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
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
        </div>

        {/* Typographic Deliverable Statement (inspired by Video 1) */}
        <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2.5 border-y border-white/10 py-10 text-xl font-medium tracking-tight sm:text-3xl">
          {DELIVERABLE_TAGS.map((label, idx) => (
            <span
              key={label}
              className={`transition-colors duration-300 ${
                idx < 4 ? 'text-white' : 'text-white/40 hover:text-[#e7cca1]'
              }`}
            >
              {label}
              {idx < DELIVERABLE_TAGS.length - 1 && (
                <span className="ml-4 text-[#d6b483]/60">·</span>
              )}
            </span>
          ))}
        </div>

        {/* Interactive 4-Step Champagne Progress Timeline */}
        <div className="mt-14">
          <div className="relative mb-8 hidden h-[2px] w-full bg-white/10 md:block">
            <div
              className="h-full bg-gradient-to-r from-[#d6b483] to-[#f0d8b1] transition-all duration-500"
              style={{ width: `${((activeStep + 1) / PROCESS_STEPS.length) * 100}%` }}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => {
              const isSelected = idx === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  className={`editorial-lift rounded-3xl border p-6 text-left transition ${
                    isSelected
                      ? 'border-[#d6b483]/50 bg-[#d6b483]/[0.08]'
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
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
