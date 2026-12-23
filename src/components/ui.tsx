import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image: string;
  breadcrumb?: { label: string; to?: string }[];
}

export function PageHero({ title, subtitle, image, breadcrumb }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-pine-950">
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-25"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-pine-950 via-pine-950/85 to-pine-950/50" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        {breadcrumb && (
          <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-pine-300">
            {breadcrumb.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {i > 0 && <span className="text-pine-500">/</span>}
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-brand-400 transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-brand-400">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="max-w-3xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-pine-200 sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">{eyebrow}</p>
      )}
      <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-pine-950 sm:text-3xl">
        {title}
      </h2>
      {description && <p className="mt-3 text-base leading-relaxed text-pine-600">{description}</p>}
    </div>
  );
}

export function CtaSection({
  title,
  description,
  primaryLabel = 'Get a Quote',
  primaryTo = '/contact',
}: {
  title: string;
  description: string;
  primaryLabel?: string;
  primaryTo?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-pine-950">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(600px 300px at 15% 20%, rgba(208,96,27,0.35), transparent), radial-gradient(500px 260px at 85% 80%, rgba(68,130,109,0.3), transparent)',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-pine-200">{description}</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={primaryTo}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-card transition-all hover:bg-brand-700 hover:shadow-lift"
            >
              {primaryLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/917016356381"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-lg border border-pine-700 px-6 py-3 text-sm font-semibold text-pine-100 transition-colors hover:border-brand-500 hover:text-brand-400"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Spinner({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-pine-500">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-pine-200 border-t-brand-600" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-red-200 bg-red-50 p-8 text-center">
      <p className="font-display text-base font-bold text-red-800">Something went wrong</p>
      <p className="mt-2 text-sm text-red-700">{message}</p>
      <button
        onClick={onRetry}
        className="mt-5 rounded-lg bg-red-700 px-5 py-2 text-sm font-semibold text-white hover:bg-red-800 transition-colors"
      >
        Try Again
      </button>
    </div>
  );
}

export function TitledList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm text-pine-700">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <div className="animate-fade-up" style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function formatReadTime(minutes: number) {
  return `${minutes} min read`;
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
