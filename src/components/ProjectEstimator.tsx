'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Check } from 'lucide-react';
import { SpotlightGlassCard } from './SpotlightGlassCard';

interface BaseOption {
  id: string;
  label: string;
  scope: string;
  minPrice: number;
  maxPrice: number;
  minWeeks: number;
  maxWeeks: number;
}

const BASE_OPTIONS: BaseOption[] = [
  {
    id: 'landing',
    label: 'Editorial Website',
    scope: 'Web Design & Development',
    minPrice: 1500,
    maxPrice: 2400,
    minWeeks: 2,
    maxWeeks: 3,
  },
  {
    id: 'webapp',
    label: 'Full-Stack Web App',
    scope: 'Web Design & Development',
    minPrice: 3200,
    maxPrice: 5200,
    minWeeks: 4,
    maxWeeks: 6,
  },
  {
    id: 'brand',
    label: 'Brand Identity',
    scope: 'Brand Identity',
    minPrice: 1200,
    maxPrice: 2000,
    minWeeks: 2,
    maxWeeks: 3,
  },
  {
    id: 'product-ui',
    label: 'Product UI System',
    scope: 'Product UI',
    minPrice: 2200,
    maxPrice: 3600,
    minWeeks: 3,
    maxWeeks: 5,
  },
];

const ADDONS = [
  { id: 'motion', label: 'Interactive 3D & Motion', addPrice: 600, addWeeks: 1 },
  { id: 'design-system', label: 'Figma Design System', addPrice: 500, addWeeks: 1 },
  { id: 'express', label: 'Priority Express Delivery', addPrice: 700, addWeeks: -1 },
];

export function ProjectEstimator() {
  const [selectedBaseId, setSelectedBaseId] = useState(BASE_OPTIONS[0].id);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['motion']);

  const base = BASE_OPTIONS.find((b) => b.id === selectedBaseId) ?? BASE_OPTIONS[0];
  const activeAddons = ADDONS.filter((a) => selectedAddons.includes(a.id));

  const minPrice = base.minPrice + activeAddons.reduce((s, a) => s + a.addPrice, 0);
  const maxPrice = base.maxPrice + activeAddons.reduce((s, a) => s + a.addPrice, 0);
  const minWeeks = Math.max(1, base.minWeeks + activeAddons.reduce((s, a) => s + a.addWeeks, 0));
  const maxWeeks = Math.max(minWeeks + 1, base.maxWeeks + activeAddons.reduce((s, a) => s + a.addWeeks, 0));

  function toggleAddon(id: string) {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleAttachEstimate() {
    const addonNames = activeAddons.length
      ? activeAddons.map((a) => a.label).join(', ')
      : 'None';
    const summary = `Hi Rasya, I'm interested in a ${base.label} (Add-ons: ${addonNames}). Estimated timeline: ${minWeeks}–${maxWeeks} weeks, budget range: $${minPrice.toLocaleString()}–$${maxPrice.toLocaleString()}.`;

    window.dispatchEvent(
      new CustomEvent('ryuwi:apply-estimate', {
        detail: { scope: base.scope, message: summary },
      })
    );
  }

  return (
    <div className="mt-20 border-t border-white/10 pt-16">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d6b483]">
            Scope Estimator
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-4xl">
            Estimate your{' '}
            <span className="font-serif font-normal italic text-[#e7cca1]">timeline &amp; scope.</span>
          </h3>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-white/55 sm:text-sm">
          Select what you need to preview a transparent range, then attach it directly to your
          inquiry.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_0.9fr]">
        <div className="glass-card-dark space-y-6 rounded-[28px] p-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/45">
              01 · Project Type
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {BASE_OPTIONS.map((opt) => {
                const active = opt.id === selectedBaseId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedBaseId(opt.id)}
                    className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-xs font-medium transition ${
                      active
                        ? 'border-[#d6b483]/60 bg-[#d6b483]/15 text-[#f7f2ea]'
                        : 'border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className="font-mono text-[11px] text-[#e7cca1]/80">
                      {opt.minWeeks}–{opt.maxWeeks}w
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/45">
              02 · Optional Enhancements
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {ADDONS.map((addon) => {
                const active = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                      active
                        ? 'border-[#d6b483] bg-[#d6b483]/15 text-[#e7cca1]'
                        : 'border-white/15 bg-white/[0.03] text-white/60 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5" />}
                    <span>{addon.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <SpotlightGlassCard className="glass-card-dark flex flex-col justify-between rounded-[28px] p-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#d6b483]">
              Estimated Summary
            </p>
            <div className="mt-4 space-y-4">
              <div>
                <p className="text-xs text-white/50">Estimated Investment</p>
                <motion.p
                  key={`${minPrice}-${maxPrice}`}
                  initial={{ opacity: 0.4, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className="mt-1 font-mono text-2xl font-semibold tabular-nums text-white sm:text-3xl"
                >
                  ${minPrice.toLocaleString()} – ${maxPrice.toLocaleString()}
                </motion.p>
              </div>
              <div className="border-t border-white/10 pt-3">
                <p className="text-xs text-white/50">Estimated Timeline</p>
                <motion.p
                  key={`${minWeeks}-${maxWeeks}`}
                  initial={{ opacity: 0.4, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#e7cca1]"
                >
                  {minWeeks} – {maxWeeks} weeks
                </motion.p>
              </div>
            </div>
          </div>

          <a
            href="#contact"
            onClick={handleAttachEstimate}
            className="btn-champagne mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold"
          >
            <span>Attach Estimate to Inquiry</span>
            <ArrowDownRight className="h-4 w-4" />
          </a>
        </SpotlightGlassCard>
      </div>
    </div>
  );
}
