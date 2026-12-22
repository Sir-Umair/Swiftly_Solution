'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import LinkedInIcon from './LinkedInIcon';
import { SITE_CONFIG } from '@/lib/siteData';

const HOME_NAV = [
  { label: 'Services', href: '/#services', id: 'services' },
  { label: 'Publisher Network', href: '/#network', id: 'network' },
  { label: 'Performance', href: '/#performance', id: 'performance' },
  { label: 'How It Works', href: '/#process', id: 'process' },
  { label: 'Pricing', href: '/pricing', id: 'pricing-page' },
  { label: 'About', href: '/#about', id: 'about' },
  { label: 'FAQ', href: '/#faq', id: 'faq' },
];

const PRICING_NAV = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#about' },
  { label: 'Pricing', href: '/pricing', active: true },
  { label: 'Contact', href: '#final-conversion' },
];

export default function Navbar() {
  const pathname = usePathname();
  const isPricing = pathname === '/pricing';
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isPricing) return;
    const sectionIds = ['services', 'network', 'performance', 'process', 'about', 'faq'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [isPricing]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems = isPricing ? PRICING_NAV : HOME_NAV;
  const quoteHref = isPricing ? '#final-conversion' : '#contact';

  return (
    <header className="sticky top-0 z-50 w-full bg-light-surface/95 backdrop-blur-md border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <Link
          href={isPricing ? '/' : '/#top'}
          className="group flex items-center gap-2 min-w-0 shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <BrandLogo size={32} />
          <span className="font-headline text-[17px] sm:text-headline-sm text-light-on-surface whitespace-nowrap group-hover:text-light-primary transition-colors">
            {SITE_CONFIG.brandName}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-5 xl:gap-6 min-w-0">
          {navItems.map((item) => {
            const isActive = isPricing ? Boolean(item.active) : item.id && activeId === item.id;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`nav-link-hover font-label text-label-md whitespace-nowrap transition-colors duration-state-change ${
                  isActive
                    ? 'is-active text-light-primary'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded bg-light-surface-container text-light-on-primary-container border border-primary-90 hover:bg-primary-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change group whitespace-nowrap"
          >
            <LinkedInIcon className="w-4 h-4 text-light-primary shrink-0 transition-transform duration-state-change group-hover:scale-110" />
            <span className="font-label text-label-md">LinkedIn</span>
          </a>

          <Link
            href={quoteHref}
            className="hidden sm:inline-flex items-center justify-center px-3.5 md:px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change whitespace-nowrap"
          >
            <span className="font-label text-label-md">Request a Quote</span>
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`lg:hidden overflow-hidden border-t border-light-outline-variant bg-light-surface transition-all duration-200 ${
          menuOpen ? 'max-h-[540px] opacity-100' : 'max-h-0 opacity-0 border-t-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col gap-1 px-gutter-md py-4" aria-label="Mobile Navigation">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={`font-label text-label-lg py-2.5 px-3 rounded-md transition-colors ${
                (isPricing && item.active) || (!isPricing && item.id === activeId)
                  ? 'bg-light-surface-container text-light-primary'
                  : 'text-light-on-surface hover:bg-light-surface-container-low hover:text-light-primary'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 mt-1 border-t border-light-outline-variant flex flex-col gap-2">
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded bg-light-surface-container text-light-on-primary-container border border-primary-90 font-label text-label-md hover:bg-primary-90 transition-colors"
            >
              <LinkedInIcon className="w-4 h-4 text-light-primary" />
              <span>Official LinkedIn</span>
            </a>
            <Link
              href={quoteHref}
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center min-h-[44px] rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-secondary transition-colors"
            >
              Request a Quote
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
