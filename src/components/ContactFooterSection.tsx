'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/studio-data';
import { SpotlightGlassCard } from './SpotlightGlassCard';
import { CountUpMetric } from './CountUpMetric';

const EASE = [0.22, 1, 0.36, 1] as const;

export function ContactFooterSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('Web Design & Development');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    function onSelectScope(e: Event) {
      const detail = (e as CustomEvent<string>).detail;
      if (typeof detail === 'string' && detail) {
        setScope(detail);
        setSubmitted(false);
      }
    }
    function onApplyEstimate(e: Event) {
      const detail = (e as CustomEvent<{ scope: string; message: string }>).detail;
      if (detail?.scope) setScope(detail.scope);
      if (detail?.message) setMessage(detail.message);
      setSubmitted(false);
      setError('');
    }
    window.addEventListener('kova:select-scope', onSelectScope);
    window.addEventListener('ryuwi:apply-estimate', onApplyEstimate);
    return () => {
      window.removeEventListener('kova:select-scope', onSelectScope);
      window.removeEventListener('ryuwi:apply-estimate', onApplyEstimate);
    };
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSending(true);
    try {
      const res = await fetch('https://formsubmit.co/ajax/rasya.hmmz@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          project_focus: scope,
          message,
          _subject: `[RYUWI Studio] New ${scope} inquiry from ${name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || data?.success === 'false') {
        const msg = String(data?.message || '');
        if (msg.toLowerCase().includes('activation')) {
          setError(
            'One-time verification is in progress. Please check the inbox of rasya.hmmz@gmail.com to activate this form, or email us directly.'
          );
        } else {
          setError(
            'We could not send your message just now. Please try again in a moment or reach out directly to rasya.hmmz@gmail.com.'
          );
        }
        return;
      }

      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setError('Network error while sending. Please email rasya.hmmz@gmail.com directly.');
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      {/* Champagne-Obsidian Editorial Banner + Testimonials */}
      <section
        id="testimonials"
        className="glass-sheet-light relative -mt-6 scroll-mt-20 rounded-t-[34px] px-4 pb-28 pt-20 text-[#121110] sm:rounded-t-[44px] sm:px-6 sm:pb-32 sm:pt-24"
      >
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <SpotlightGlassCard className="rounded-[32px] bg-gradient-to-br from-[#171512] via-[#221d17] to-[#0c0b0a] p-8 text-white shadow-2xl sm:p-12">
              <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1.2fr_1fr]">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d6b483]">
                    Why Brands Choose RYUWI
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
                    40+ projects.
                    <br />
                    <span className="font-serif font-normal italic text-[#e7cca1]">
                      One standard.
                    </span>
                  </h2>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">
                    Every launch is engineered with bespoke typography, responsive precision, and
                    measurable business impact.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div className="glass-card-dark rounded-2xl p-5">
                    <p className="font-mono text-3xl font-semibold text-[#e7cca1]">
                      <CountUpMetric target={98} suffix="%" />
                    </p>
                    <p className="mt-1 text-xs text-white/60">Client retention</p>
                  </div>
                  <div className="glass-card-dark rounded-2xl p-5">
                    <p className="font-mono text-3xl font-semibold text-white">&lt;1s</p>
                    <p className="mt-1 text-xs text-white/60">Avg. page load</p>
                  </div>
                  <div className="glass-card-dark rounded-2xl p-5">
                    <p className="font-mono text-3xl font-semibold text-white">
                      <CountUpMetric target={18} suffix="+" />
                    </p>
                    <p className="mt-1 text-xs text-white/60">Digital products</p>
                  </div>
                  <div className="glass-card-dark rounded-2xl p-5">
                    <p className="font-mono text-3xl font-semibold text-[#e7cca1]">24/7</p>
                    <p className="mt-1 text-xs text-white/60">Global delivery</p>
                  </div>
                </div>
              </div>
            </SpotlightGlassCard>
          </motion.div>

          {/* Testimonials */}
          <div className="mt-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a6d43]">
              Testimonials
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#121110] sm:text-4xl">
              Don&apos;t take our word for it.
            </h3>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {TESTIMONIALS.map((t, idx) => (
                <motion.div
                  key={t.author}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
                >
                  <SpotlightGlassCard
                    lightSurface
                    className="glass-card-light flex h-full flex-col justify-between rounded-[26px] p-6"
                  >
                    <p className="text-sm leading-relaxed text-black/80">&ldquo;{t.quote}&rdquo;</p>
                    <footer className="mt-6 border-t border-black/10 pt-4">
                      <p className="text-xs font-semibold text-[#121110]">{t.author}</p>
                      <p className="text-[11px] text-black/55">{t.role}</p>
                    </footer>
                  </SpotlightGlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dark Editorial Contact & Giant Wordmark Footer */}
      <footer
        id="contact"
        className="relative -mt-8 scroll-mt-20 rounded-t-[36px] border-t border-white/10 bg-[#0a0b0f] px-4 pb-36 pt-20 text-white shadow-[0_-24px_60px_-24px_rgba(0,0,0,0.55)] sm:rounded-t-[44px] sm:px-6 sm:pt-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.95fr_1.15fr]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d6b483]">
                Start a Conversation
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
                Let&apos;s build something{' '}
                <span className="font-serif font-normal italic text-[#e7cca1]">meaningful.</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">
                Share a brief note about your goals or ideas. There is no obligation — we respond
                personally within 24 hours with a thoughtful plan.
              </p>
              <div className="mt-8 space-y-2.5 text-xs text-white/55">
                <a
                  href="mailto:rasya.hmmz@gmail.com"
                  className="inline-block font-mono text-white/85 transition hover:text-[#e7cca1]"
                >
                  rasya.hmmz@gmail.com
                </a>
                <p className="flex items-center gap-2 text-white/50">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#d6b483]" />
                  <span>Your information is kept strictly private and never shared.</span>
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
            >
              <SpotlightGlassCard className="glass-card-dark rounded-[28px] p-6 sm:p-8">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-10 text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d6b483]/15 text-[#e7cca1]">
                      <CheckCircle2 className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold text-white">Inquiry sent</h3>
                    <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-white/60">
                      Your message has been delivered to Rasya at rasya.hmmz@gmail.com. We&apos;ll
                      respond within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="glass-pill-dark mt-6 rounded-full px-5 py-2 text-xs font-medium text-white"
                    >
                      Send Another Note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block font-mono text-[10px] uppercase tracking-widest text-white/45">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alex Morgan"
                          className="mt-1.5 w-full border-b border-white/20 bg-transparent pb-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#d6b483] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[10px] uppercase tracking-widest text-white/45">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@company.com"
                          className="mt-1.5 w-full border-b border-white/20 bg-transparent pb-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#d6b483] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-widest text-white/45">
                        Project Focus
                      </label>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {['Web Design & Development', 'Brand Identity', 'Product UI', 'Motion'].map(
                          (opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setScope(opt)}
                              className={`rounded-full border px-3 py-1.5 text-xs transition ${
                                scope === opt
                                  ? 'border-[#d6b483] bg-[#d6b483]/15 text-[#e7cca1]'
                                  : 'border-white/15 text-white/55 hover:border-white/35 hover:text-white'
                              }`}
                            >
                              {opt}
                            </button>
                          )
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-widest text-white/45">
                        Project Brief
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share your goals, timeline, and vision..."
                        className="mt-1.5 w-full resize-none border-b border-white/20 bg-transparent pb-2 text-sm text-white placeholder:text-white/30 focus:border-[#d6b483] focus:outline-none"
                      />
                    </div>

                    {error && (
                      <div className="rounded-xl border border-rose-400/35 bg-rose-500/15 px-3.5 py-2.5 text-xs text-rose-300">
                        {error}
                      </div>
                    )}

                    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        disabled={sending}
                        className="btn-champagne inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-semibold disabled:opacity-60 sm:w-auto"
                      >
                        {sending ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Sending safely...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Inquiry</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </>
                        )}
                      </button>

                      <span className="inline-flex items-center gap-1.5 text-[11px] text-white/45">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#d6b483]/80" />
                        Private &amp; spam-free · Reply within 24h
                      </span>
                    </div>
                  </form>
                )}
              </SpotlightGlassCard>
            </motion.div>
          </div>

          {/* Giant Editorial Wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mt-20 border-t border-white/10 pt-10"
          >
            <p className="select-none text-center font-serif text-[clamp(3.2rem,13vw,10.5rem)] leading-none tracking-tight text-white/[0.12]">
              RYUWI <span className="italic text-[#d6b483]/25">Studio</span>
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-white/45">
              <span>© 2026 RYUWI Studio. All rights reserved.</span>
              <span>
                Crafted by <strong className="font-semibold text-[#e7cca1]">Rasya</strong>
              </span>
            </div>
          </motion.div>
        </div>
      </footer>
    </>
  );
}
