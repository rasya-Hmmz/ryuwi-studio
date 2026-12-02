import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { FloatingNav } from '@/components/FloatingNav';
import { ParticleSphere } from '@/components/ParticleSphere';
import { DisciplinesSection } from '@/components/DisciplinesSection';
import { SelectedWorkSection } from '@/components/SelectedWorkSection';
import { ProcessSection } from '@/components/ProcessSection';
import { ContactFooterSection } from '@/components/ContactFooterSection';
import { CLIENT_LOGOS } from '@/lib/studio-data';

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-[#09090b] text-white">
      <FloatingNav />

      {/* HERO — Obsidian Editorial + Interactive 3D Dot-Matrix Particle Sphere */}
      <section className="relative flex min-h-screen flex-col justify-between overflow-hidden px-4 pb-10 pt-28 sm:px-6 sm:pt-36">
        <ParticleSphere />

        <div className="relative z-10 mx-auto my-auto flex max-w-5xl flex-col items-center text-center">
          <div className="glass-pill-dark hero-rise inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-medium text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d6b483]" />
            <span>Independent Digital Design &amp; Engineering Studio</span>
          </div>

          <h1 className="hero-rise delay-1 mt-7 text-5xl font-semibold tracking-tight text-white sm:text-7xl md:text-[84px] md:leading-[1.03]">
            Design.{' '}
            <span className="font-serif font-normal italic text-[#e7cca1]">Build.</span>{' '}
            Grow<span className="text-[#d6b483]">.</span>
          </h1>

          <p className="hero-rise delay-2 mx-auto mt-6 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
            We partner with ambitious founders and creative brands to craft editorial websites,
            spatial interfaces, and high-converting digital products.
          </p>

          <div className="hero-rise delay-3 mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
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
          </div>
        </div>

        {/* Hero Bottom Stats & Marquee */}
        <div className="relative z-10 mx-auto mt-14 w-full max-w-6xl border-t border-white/10 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-8 sm:gap-12">
              <div>
                <p className="font-mono text-xl font-semibold text-white sm:text-2xl">40+</p>
                <p className="text-[11px] text-white/45">Shipped launches</p>
              </div>
              <div>
                <p className="font-mono text-xl font-semibold text-[#e7cca1] sm:text-2xl">12</p>
                <p className="text-[11px] text-white/45">Design recognitions</p>
              </div>
              <div>
                <p className="font-mono text-xl font-semibold text-white sm:text-2xl">3+</p>
                <p className="text-[11px] text-white/45">Years crafting UI</p>
              </div>
            </div>

            <p className="hidden max-w-xs text-right text-xs text-white/45 md:block">
              Move your cursor across the canvas · Interactive 3D particle field
            </p>
          </div>

          {/* Client Logo Marquee (inspired by Video 2) */}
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
        </div>
      </section>

      <DisciplinesSection />
      <SelectedWorkSection />
      <ProcessSection />
      <ContactFooterSection />
    </div>
  );
}
