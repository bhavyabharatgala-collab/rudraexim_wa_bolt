import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Instagram,
  Facebook,
  Twitter,
  CheckCircle2,
  AlertCircle,
  Send,
} from 'lucide-react';
import { COMPANY, NAV_LINKS } from '@/lib/company';
import { submitEnquiry } from '@/lib/data';
import Logo from './Logo';

const socials = [
  { icon: Linkedin, href: 'https://www.linkedin.com', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://www.instagram.com', label: 'Instagram' },
  { icon: Facebook, href: 'https://www.facebook.com', label: 'Facebook' },
  { icon: Twitter, href: 'https://x.com', label: 'X (Twitter)' },
];

const productLinks = [
  { label: 'Dehydrated Onion', to: '/products/dehydrated-white-onion-kibbled' },
  { label: 'Turmeric Powder', to: '/products/turmeric-powder' },
  { label: 'Cumin Seeds', to: '/products/cumin-seeds' },
  { label: 'Boric Acid', to: '/products/boric-acid' },
  { label: 'All Products', to: '/products' },
];

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export default function Footer() {
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await submitEnquiry({ ...form, source_page: 'footer' });
      setStatus('success');
      setForm({ full_name: '', email: '', phone: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <footer className="bg-pine-950 text-pine-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* About + enquiry */}
          <div className="lg:col-span-5">
            <Logo variant="light" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-pine-300">
              RUDRA EXIM is an Indian export house supplying dehydrated vegetables, spices and
              industrial chemicals to buyers in 25+ countries. Lab-tested quality, complete export
              documentation and on-time delivery — from our facility to your port.
            </p>

            <h3 className="mt-8 font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Enquiry
            </h3>
            {status === 'success' ? (
              <div className="mt-3 flex items-start gap-2 rounded-lg bg-pine-900 p-4 text-sm text-pine-100">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pine-400" />
                Thank you — your enquiry has been received. Our export team will reply within one
                business day.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-3 space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    value={form.full_name}
                    onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                    placeholder="Your name *"
                    className="w-full rounded-lg border border-pine-800 bg-pine-900 px-3.5 py-2.5 text-sm text-white placeholder:text-pine-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                  />
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Email *"
                    className="w-full rounded-lg border border-pine-800 bg-pine-900 px-3.5 py-2.5 text-sm text-white placeholder:text-pine-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                  />
                </div>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Phone / WhatsApp"
                  className="w-full rounded-lg border border-pine-800 bg-pine-900 px-3.5 py-2.5 text-sm text-white placeholder:text-pine-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
                <textarea
                  required
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="What are you looking to source? *"
                  className="w-full resize-none rounded-lg border border-pine-800 bg-pine-900 px-3.5 py-2.5 text-sm text-white placeholder:text-pine-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
                {status === 'error' && (
                  <p className="flex items-center gap-1.5 text-xs text-red-300">
                    <AlertCircle className="h-3.5 w-3.5" />
                    Something went wrong. Please try again or email us directly.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {status === 'sending' ? 'Sending…' : 'Send Enquiry'}
                </button>
              </form>
            )}
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-brand-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/privacy-policy" className="hover:text-brand-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-conditions" className="hover:text-brand-400 transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Products
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {productLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-brand-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>
                  {COMPANY.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <span className="block">{COMPANY.addressCity}</span>
                </span>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-2.5 hover:text-brand-400 transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand-400" />
                  <span className="break-all">{COMPANY.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${COMPANY.phoneHref}`}
                  className="flex items-center gap-2.5 hover:text-brand-400 transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand-400" />
                  {COMPANY.phoneDisplay}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="rounded-lg border border-pine-800 p-2 text-pine-300 hover:border-brand-500 hover:text-brand-400 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-pine-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-pine-400 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} RUDRA EXIM. All rights reserved.</p>
          <p>{COMPANY.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
