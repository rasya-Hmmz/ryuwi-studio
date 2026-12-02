'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { DISCIPLINES } from '@/lib/studio-data';

const EASE = [0.22, 1, 0.36, 1] as const;

const DISCIPLINE_TO_SCOPE: Record<string, string> = {
  'web-design': 'Web Design & Development',
  development: 'Web Design & Development',
  'brand-identity': 'Brand Identity',
  'motion-systems': 'Motion',
};

export function DisciplinesSection() {
  const [activeId, setActiveId] = useState<string>(DISCIPLINES[0].id);

  function handleSelectDiscipline(id: string) {
    const scope = DISCIPLINE_TO_SCOPE[id] ?? 'Web Design & Development';
    window.dispatchEvent(new CustomEvent('kova:select-scope', { detail: scope }));
  }

  return (
    <section id="disciplines" className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div className="glass-card-dark mx-auto max-w-6xl rounded-[34px] p-6 sm:p-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: EASE }}
          className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d6b483]">
              Capabilities
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Four disciplines.{' '}
              <span className="font-serif font-normal italic text-[#d6b483]">One studio.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/55">
            Everything ambitious brands need to move from raw concept to a category-defining
            digital presence — under one roof.
          </p>
        </motion.div>

        <div className="divide-y divide-white/10">
          {DISCIPLINES.map((item, idx) => {
            const isActive = activeId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
                onMouseEnter={() => setActiveId(item.id)}
                onClick={() => setActiveId(item.id)}
                className="group cursor-pointer py-7 transition-colors sm:py-9"
              >
                <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[0.4fr_1.4fr_2fr_auto]">
                  <span className="font-mono text-xs text-white/35 transition group-hover:text-[#d6b483]">
                    {item.number}
                  </span>

                  <h3
                    className={`text-2xl font-medium tracking-tight transition-colors sm:text-3xl ${
                      isActive ? 'text-white' : 'text-white/50 group-hover:text-white'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full border px-2.5 py-1 text-[11px] transition ${
                          isActive
                            ? 'border-[#d6b483]/45 bg-[#d6b483]/12 text-[#e7cca1]'
                            : 'border-white/10 bg-white/[0.03] text-white/45'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <motion.a
                    href="#contact"
                    title={`Inquire about ${item.title}`}
                    aria-label={`Inquire about ${item.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectDiscipline(item.id);
                    }}
                    animate={{ rotate: isActive ? 0 : -45, scale: isActive ? 1.05 : 1 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className={`hidden h-10 w-10 items-center justify-center rounded-full border transition-colors md:flex ${
                      isActive
                        ? 'border-[#d6b483] bg-[#d6b483] text-[#09090b] hover:brightness-110'
                        : 'border-white/15 text-white/40 group-hover:border-white/40 group-hover:text-white'
                    }`}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </motion.a>
                </div>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.32, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 grid grid-cols-1 gap-4 pt-2 md:grid-cols-[0.4fr_1.4fr_2fr_auto]">
                        <div className="hidden md:block" />
                        <p className="text-sm leading-relaxed text-white/75 md:col-span-2">
                          {item.summary}
                        </p>
                        <div className="flex flex-wrap gap-2 md:col-start-2 md:col-span-2">
                          {item.deliverables.map((d) => (
                            <span key={d} className="font-mono text-[11px] text-[#e7cca1]/80">
                              · {d}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
