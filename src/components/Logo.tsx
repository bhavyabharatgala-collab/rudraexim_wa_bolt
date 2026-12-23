import { Anchor } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Logo({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const isLight = variant === 'light';
  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <span className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-card group-hover:shadow-lift transition-shadow">
        <Anchor className="h-5 w-5" strokeWidth={2.5} />
        <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-pine-400 ring-2 ring-white" />
      </span>
      <span className="leading-tight">
        <span
          className={`block font-display text-lg font-extrabold tracking-tight ${
            isLight ? 'text-white' : 'text-pine-950'
          }`}
        >
          RUDRA <span className="text-brand-500">EXIM</span>
        </span>
        <span
          className={`block text-[10px] font-semibold uppercase tracking-[0.22em] ${
            isLight ? 'text-pine-200' : 'text-pine-500'
          }`}
        >
          Export Excellence
        </span>
      </span>
    </Link>
  );
}
