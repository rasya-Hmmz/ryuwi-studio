'use client';

import { useState } from 'react';
import { ArrowUpRight, Sparkles, X } from 'lucide-react';
import { SELECTED_WORKS, type StudioWork } from '@/lib/studio-data';

function WorkArtwork({ theme }: { theme: StudioWork['visualTheme'] }) {
  if (theme === 'architecture') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#191714] via-[#27221c] to-[#0e0d0b] p-6 text-white">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-white/45">
          <span>Nordic Form · 01</span>
          <span className="rounded-full border border-[#d6b483]/40 bg-[#d6b483]/15 px-2.5 py-0.5 text-[#e7cca1]">
            Showroom
          </span>
        </div>
        <div className="my-4 grid grid-cols-3 gap-2.5">
          <div className="col-span-2 rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-md">
            <div className="h-2 w-12 rounded-full bg-[#d6b483]/70" />
            <p className="mt-3 font-serif text-xl italic text-white/95">
              Sculptural Oak &amp; Limestone
            </p>
            <div className="mt-3 flex gap-1.5">
              <span className="h-5 w-5 rounded-full border border-white/30 bg-[#c2a07a]" />
              <span className="h-5 w-5 rounded-full border border-white/30 bg-[#3a332c]" />
              <span className="h-5 w-5 rounded-full border border-white/30 bg-[#e6dfd5]" />
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#d6b483]/15 p-3.5 backdrop-blur-md">
            <span className="font-mono text-[10px] text-[#e7cca1]">EDITION</span>
            <span className="font-mono text-2xl font-semibold text-white">26</span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-white/55">
          <span>Interactive 3D Material Switcher</span>
          <span className="font-mono">60fps</span>
        </div>
      </div>
    );
  }

  if (theme === 'luxury-brand') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#121010] via-[#1f1a17] to-[#0a0909] p-6 text-white">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#d6b483]/80">
          <span>Aurelia Paris</span>
          <span>Brand Monograph</span>
        </div>
        <div className="my-4 flex flex-col items-center justify-center rounded-2xl border border-[#d6b483]/25 bg-white/[0.04] px-6 py-7 text-center backdrop-blur-md">
          <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-white/50">
            Timeless Identity
          </span>
          <p className="mt-2 font-serif text-3xl italic tracking-tight text-[#f4ede2]">
            Aurelia Maison
          </p>
          <div className="mt-3 h-px w-16 bg-[#d6b483]/60" />
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-white/45">
          <span>SERIF / SANS SYSTEM</span>
          <span>EDITORIAL UI</span>
        </div>
      </div>
    );
  }

  if (theme === 'spatial-saas') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#151a24] via-[#1c2433] to-[#0d1118] p-6 text-white">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-white/50">
          <span>Veloce Spatial</span>
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            99.98% LIVE
          </span>
        </div>
        <div className="my-4 rounded-2xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-xl">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] text-white/50">Global Latency</p>
              <p className="font-mono text-2xl font-semibold text-white">42ms</p>
            </div>
            <div className="flex h-10 items-end gap-1">
              {[45, 62, 50, 74, 58, 80, 68, 90, 76, 84, 70, 95].map((h, idx) => (
                <span
                  key={idx}
                  style={{ height: `${h}%` }}
                  className="w-1.5 rounded-full bg-[#d6b483]/85"
                />
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-white/45">
          <span>VISIONOS GLASS</span>
          <span>TELEMETRY</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#141416] via-[#202024] to-[#0a0a0c] p-6 text-white">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-white/50">
        <span>Kinetix EV</span>
        <span>Flagship Launch</span>
      </div>
      <div className="my-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-md">
          <p className="font-mono text-[10px] text-white/45">RANGE</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-white">680 km</p>
        </div>
        <div className="rounded-2xl border border-[#d6b483]/30 bg-[#d6b483]/10 p-4 backdrop-blur-md">
          <p className="font-mono text-[10px] text-[#e7cca1]">0–100 KM/H</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-white">2.9s</p>
        </div>
      </div>
      <div className="flex items-center justify-between font-mono text-[10px] text-white/45">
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
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a6d43]">
              Portfolio Archive
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#121110] sm:text-5xl">
              Selected{' '}
              <span className="font-serif font-normal italic text-[#8a6d43]">work.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-black/10 bg-black/[0.04] p-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  filter === cat
                    ? 'bg-[#121110] text-white shadow-sm'
                    : 'text-black/60 hover:text-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {works.map((work, idx) => (
            <article
              key={work.id}
              onClick={() => setSelected(work)}
              className={`editorial-lift group cursor-pointer overflow-hidden rounded-[28px] border border-black/10 bg-[#ece9e2] p-3.5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.22)] ${
                idx % 2 === 1 ? 'md:mt-10' : ''
              }`}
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

                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 bg-white text-[#121110] transition group-hover:bg-[#121110] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-md"
        >
          <div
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
          </div>
        </div>
      )}
    </section>
  );
}
