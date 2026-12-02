import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0b0f] px-4 py-12 text-white">
      <div className="glass-card-dark w-full max-w-md rounded-[30px] p-8 text-center">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#d6b483] font-mono text-sm font-semibold text-[#09090b]">
          R
        </div>
        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#d6b483]">
          Error 404
        </p>
        <h1 className="mt-2 font-serif text-3xl italic text-white">Page not found.</h1>
        <p className="mt-2 text-xs leading-relaxed text-white/60">
          The page you are looking for may have moved or does not exist. Let&apos;s bring you back
          to RYUWI Studio.
        </p>

        <Link
          href="/"
          className="btn-champagne mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to RYUWI Studio</span>
        </Link>
      </div>
    </div>
  );
}
