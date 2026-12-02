'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DISCIPLINES } from '@/lib/studio-data';

export function DisciplinesSection() {
  const [activeId, setActiveId] = useState<string>(DISCIPLINES[0].id);

  return (
    <section id="disciplines" className="relative bg-[#09090b] px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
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
        </div>

        <div className="divide-y divide-white/10">
          {DISCIPLINES.map((item) => {
            const isActive = activeId === item.id;
            return (
              <div
                key={item.id}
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
                      isActive ? 'text-white' : 'text-white/55 group-hover:text-white'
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
                            ? 'border-[#d6b483]/40 bg-[#d6b483]/10 text-[#e7cca1]'
                            : 'border-white/10 bg-white/[0.03] text-white/45'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span
                    className={`hidden h-10 w-10 items-center justify-center rounded-full border transition md:flex ${
                      isActive
                        ? 'border-[#d6b483] bg-[#d6b483] text-[#09090b]'
                        : 'border-white/15 text-white/40 group-hover:border-white/40 group-hover:text-white'
                    }`}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>

                {isActive && (
                  <div className="mt-5 grid grid-cols-1 gap-4 pt-2 md:grid-cols-[0.4fr_1.4fr_2fr_auto]">
                    <div className="hidden md:block" />
                    <p className="text-sm leading-relaxed text-white/70 md:col-span-2">
                      {item.summary}
                    </p>
                    <div className="flex flex-wrap gap-2 md:col-start-2 md:col-span-2">
                      {item.deliverables.map((d) => (
                        <span
                          key={d}
                          className="font-mono text-[11px] text-white/45"
                        >
                          · {d}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
