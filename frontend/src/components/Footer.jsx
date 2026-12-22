import Link from 'next/link';
import { Mail } from 'lucide-react';
import BrandLogo from './BrandLogo';
import LinkedInIcon from './LinkedInIcon';
import { SITE_CONFIG } from '@/lib/siteData';

export default function Footer({ isPricing = false }) {
  return (
    <footer className="bg-light-surface border-t border-light-outline-variant py-12 lg:py-14">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-light-outline-variant">
          <div className="sm:col-span-2 md:col-span-5 flex flex-col gap-4">
            <Link
              href={isPricing ? '/' : '/#top'}
              className="group flex items-center gap-2.5 self-start hover:opacity-90 transition-opacity"
            >
              <BrandLogo size={30} />
              <span className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors">
                {SITE_CONFIG.brandName}
              </span>
            </Link>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-sm">
              Strategic link building, editorial placements, and content-driven organic growth for businesses and SEO
              agencies worldwide.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-light-surface-container text-light-on-primary-container border border-primary-90 hover:bg-primary-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change group"
              >
                <LinkedInIcon className="w-4 h-4 text-light-primary shrink-0 transition-transform duration-state-change group-hover:scale-110" />
                <span className="font-label text-label-md">LinkedIn</span>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded bg-light-surface text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change break-all"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-label text-label-md">{SITE_CONFIG.contactEmail}</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5">
            <h3 className="font-label text-label-sm uppercase tracking-wider text-light-on-surface mb-1">
              Navigation
            </h3>
            <Link href="/" className="footer-link-hover font-body text-body-sm text-light-on-surface-variant">
              Home
            </Link>
            <Link href="/#services" className="footer-link-hover font-body text-body-sm text-light-on-surface-variant">
              Services
            </Link>
            <Link href="/#network" className="footer-link-hover font-body text-body-sm text-light-on-surface-variant">
              Publisher Network
            </Link>
            <Link href="/#performance" className="footer-link-hover font-body text-body-sm text-light-on-surface-variant">
              Performance
            </Link>
            <Link href="/#process" className="footer-link-hover font-body text-body-sm text-light-on-surface-variant">
              How It Works
            </Link>
            <Link
              href="/pricing"
              className={`footer-link-hover font-body text-body-sm ${
                isPricing ? 'text-light-primary font-semibold' : 'text-light-on-surface-variant'
              }`}
            >
              Pricing
            </Link>
            <Link href="/#about" className="footer-link-hover font-body text-body-sm text-light-on-surface-variant">
              About
            </Link>
            <Link href="/#faq" className="footer-link-hover font-body text-body-sm text-light-on-surface-variant">
              FAQ
            </Link>
          </div>

          <div className="md:col-span-4 flex flex-col gap-2.5">
            <h3 className="font-label text-label-sm uppercase tracking-wider text-light-on-surface mb-1">
              Services
            </h3>
            <Link href="/#services" className="footer-link-hover font-body text-body-sm text-light-on-surface-variant">
              Guest Post Placements
            </Link>
            <Link href="/#services" className="footer-link-hover font-body text-body-sm text-light-on-surface-variant">
              Link Insertions
            </Link>
            <Link href="/#services" className="footer-link-hover font-body text-body-sm text-light-on-surface-variant">
              Editorial Backlinks
            </Link>
            <Link href="/#services" className="footer-link-hover font-body text-body-sm text-light-on-surface-variant">
              SaaS Link Building
            </Link>
            <Link href="/#services" className="footer-link-hover font-body text-body-sm text-light-on-surface-variant">
              Custom Outreach
            </Link>
            <Link href="/#services" className="footer-link-hover font-body text-body-sm text-light-on-surface-variant">
              Content Writing
            </Link>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="font-body text-body-sm text-light-outline">
            © {SITE_CONFIG.year} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p className="font-body text-body-sm text-light-outline">
            White-Hat Editorial Link Building &amp; Organic Search Growth
          </p>
        </div>
      </div>
    </footer>
  );
}
