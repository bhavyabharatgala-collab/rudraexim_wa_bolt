import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X, Mail, Linkedin, Instagram, Facebook, Twitter } from 'lucide-react';
import { COMPANY, NAV_LINKS } from '@/lib/company';
import Logo from './Logo';

const socials = [
  { icon: Linkedin, href: 'https://www.linkedin.com', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://www.instagram.com', label: 'Instagram' },
  { icon: Facebook, href: 'https://www.facebook.com', label: 'Facebook' },
  { icon: Twitter, href: 'https://x.com', label: 'X (Twitter)' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-pine-950 text-pine-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-5">
            <a
              href={`mailto:${COMPANY.email}`}
              className="flex items-center gap-1.5 truncate hover:text-white transition-colors"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-brand-400" />
              <span className="truncate">{COMPANY.email}</span>
            </a>
            <a
              href={`tel:${COMPANY.phoneHref}`}
              className="hidden items-center gap-1.5 hover:text-white transition-colors sm:flex"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-brand-400" />
              {COMPANY.phoneDisplay}
            </a>
          </div>
          <div className="flex items-center gap-1">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="rounded-full p-1.5 text-pine-200 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div
        className={`border-b transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 shadow-card backdrop-blur border-pine-100'
            : 'bg-white border-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Logo variant="dark" />

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-brand-600'
                      : 'text-pine-800 hover:text-brand-600 hover:bg-brand-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-card transition-all hover:bg-brand-700 hover:shadow-lift sm:inline-flex"
            >
              Get Quote
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="inline-flex rounded-lg p-2 text-pine-900 hover:bg-pine-50 lg:hidden"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {open && (
          <nav className="border-t border-pine-100 bg-white px-4 pb-4 pt-2 lg:hidden">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive ? 'bg-brand-50 text-brand-700' : 'text-pine-800 hover:bg-pine-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="mt-2 block rounded-lg bg-brand-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Get Quote
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
