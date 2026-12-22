'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Check,
  Clock,
  Cloud,
  FileText,
  Handshake,
  Headphones,
  Link2,
  Mail,
  PenTool,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  ClipboardCheck,
} from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import HeroIllustration from './HeroIllustration';
import TrustMarquee from './TrustMarquee';
import PublisherNetwork from './PublisherNetwork';
import PerformanceSection from './PerformanceSection';
import TestimonialsSlider from './TestimonialsSlider';
import FaqAccordion from './FaqAccordion';
import ContactForm from './ContactForm';
import LinkedInIcon from './LinkedInIcon';
import {
  SITE_CONFIG,
  SERVICES,
  WHY_PILLARS,
  PROCESS_STEPS,
  HOME_PACKAGES,
  HOME_FAQS,
  SERVICE_OPTIONS,
} from '@/lib/siteData';

const SERVICE_ICONS = {
  article: FileText,
  link: Link2,
  shield: ShieldCheck,
  cloud: Cloud,
  sliders: SlidersHorizontal,
  pen: PenTool,
};

const PILLAR_ICONS = {
  handshake: Handshake,
  target: Target,
  fact_check: ClipboardCheck,
  award: Award,
  search: Search,
  support: Headphones,
};

export default function HomePageClient() {
  const [selectedService, setSelectedService] = useState('');

  const handleSelectService = (svc) => {
    setSelectedService(svc);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <Navbar />

      <main id="top" className="flex-1">
        {/* 1. HERO */}
        <section className="relative overflow-hidden bg-light-surface hero-radial-bg border-b border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6 flex flex-col gap-5 z-10 min-w-0">
                <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-light-surface-container border border-primary-90">
                  <span className="w-2 h-2 rounded-full bg-light-primary shrink-0" />
                  <span className="font-label text-[11px] sm:text-label-sm uppercase tracking-wider text-light-on-primary-container">
                    Editorial Link Building &amp; Organic Growth
                  </span>
                </div>

                <h1 className="font-headline text-[34px] leading-[40px] sm:text-[46px] sm:leading-[52px] lg:text-display-lg text-light-on-surface text-balance">
                  <span className="hero-phrase">Build Authority.</span>{' '}
                  <span className="hero-phrase">Earn Trust.</span>{' '}
                  <span className="hero-phrase">Grow Organically.</span>
                </h1>

                <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                  We help businesses and SEO agencies strengthen their online presence through strategic link building,
                  quality editorial placements, and content-driven growth.
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <a
                    href="#services"
                    className="cta-btn min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change editorial-shadow"
                  >
                    <span className="font-label text-label-lg">Explore Our Services</span>
                    <ArrowRight className="cta-arrow w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href="#contact"
                    className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-surface text-light-on-surface border border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change"
                  >
                    <span className="font-label text-label-lg">Let&apos;s Work Together</span>
                  </a>
                </div>

                {/* Agency Pillars */}
                <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-5 border-t border-light-outline-variant max-w-lg">
                  <div className="pillar-hover rounded-md border border-transparent p-1.5 sm:p-2">
                    <p className="font-mono text-[12px] sm:text-mono-md text-light-primary">100% Manual</p>
                    <p className="font-body text-[12px] sm:text-body-sm text-light-on-surface-variant">
                      Editorial Outreach
                    </p>
                  </div>
                  <div className="pillar-hover rounded-md border border-transparent p-1.5 sm:p-2">
                    <p className="font-mono text-[12px] sm:text-mono-md text-light-primary">Zero PBNs</p>
                    <p className="font-body text-[12px] sm:text-body-sm text-light-on-surface-variant">
                      Real Traffic Sites
                    </p>
                  </div>
                  <div className="pillar-hover rounded-md border border-transparent p-1.5 sm:p-2">
                    <p className="font-mono text-[12px] sm:text-mono-md text-light-primary">White-Hat</p>
                    <p className="font-body text-[12px] sm:text-body-sm text-light-on-surface-variant">
                      Algorithm Safe
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 relative flex items-center justify-center lg:pl-4 min-w-0">
                <HeroIllustration />
              </div>
            </div>
          </div>
        </section>

        {/* 2. TRUST MARQUEE */}
        <TrustMarquee />

        {/* 3. CORE SERVICES */}
        <section
          id="services"
          className="bg-light-surface py-12 sm:py-16 lg:py-section-y border-b border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10 lg:mb-12">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-primary block mb-2">
                Our Core Services
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance mb-3">
                Strategic Link Building Engineered for Sustainable Rankings
              </h2>
              <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant text-pretty">
                Every placement is secured through manual outreach on vetted, traffic-verified publications—never
                automated networks or private blog farms.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
              {SERVICES.map((service) => {
                const Icon = SERVICE_ICONS[service.icon] || FileText;
                return (
                  <article
                    key={service.title}
                    className="service-card h-full bg-light-surface border border-light-outline-variant rounded-lg p-6 editorial-shadow flex flex-col justify-between gap-6"
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between gap-2">
                        <div className="service-icon-box w-11 h-11 rounded-md bg-light-surface-container flex items-center justify-center text-light-primary shrink-0">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-[11px] sm:text-label-sm px-2.5 py-0.5 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant whitespace-nowrap">
                          {service.code}
                        </span>
                      </div>
                      <div className="flex flex-col gap-2">
                        <h3 className="font-headline text-headline-sm text-light-on-surface">{service.title}</h3>
                        <p className="font-body text-body-md text-light-on-surface-variant">{service.description}</p>
                      </div>
                    </div>

                    <footer className="pt-4 border-t border-light-outline-variant">
                      <a
                        href="#contact"
                        onClick={() => handleSelectService(service.title)}
                        className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-light-secondary transition-colors"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="service-arrow w-4 h-4" aria-hidden="true" />
                      </a>
                    </footer>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. 3D PUBLISHER NETWORK */}
        <PublisherNetwork onRequestNiche={handleSelectService} />

        {/* 5. SEO PERFORMANCE */}
        <PerformanceSection />

        {/* 6. WHY CHOOSE US */}
        <section className="bg-light-surface-container-low py-12 sm:py-16 lg:py-section-y border-b border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10 lg:mb-12">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-primary block mb-2">
                Why Swiftify Solutions
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                The Editorial Standard Built for Long-Term Search Authority
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {WHY_PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.icon] || ShieldCheck;
                return (
                  <div
                    key={pillar.title}
                    className="pillar-card bg-light-surface border border-light-outline-variant rounded-lg p-6"
                  >
                    <div className="pillar-icon w-10 h-10 rounded-md bg-light-surface-container flex items-center justify-center text-light-primary mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface mb-1.5">{pillar.title}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">{pillar.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. HOW IT WORKS */}
        <section
          id="process"
          className="bg-light-surface py-12 sm:py-16 lg:py-section-y border-b border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10 lg:mb-12">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-primary block mb-2">
                How It Works
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                A Clear Four-Stage Process From Brief to Live Placement
              </h2>
            </div>

            <div className="relative">
              <div
                className="hidden lg:block absolute top-8 left-12 right-12 h-0.5 bg-light-outline-variant"
                aria-hidden="true"
              >
                <div className="h-full bg-light-primary w-full" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 relative z-10">
                {PROCESS_STEPS.map((step, i) => (
                  <div
                    key={step.number}
                    className="process-step-card bg-light-surface border border-light-outline-variant rounded-lg p-6 editorial-shadow"
                  >
                    <div
                      className={`process-badge w-12 h-12 rounded-full flex items-center justify-center font-mono text-mono-md mb-4 ${
                        i === 0
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container border border-primary-90 text-light-primary'
                      }`}
                    >
                      {step.number}
                    </div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface mb-1.5">{step.title}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. CAMPAIGN PACKAGES PREVIEW */}
        <section
          id="pricing"
          className="bg-light-surface-container-low py-12 sm:py-16 lg:py-section-y border-b border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 lg:mb-12">
              <div className="max-w-2xl">
                <span className="font-label text-label-sm uppercase tracking-wider text-light-primary block mb-2">
                  Campaign Models
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance mb-3">
                  Flexible Link Building Packages Tailored to Your Scope
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Every campaign is scoped transparently around your target niche, DR requirements, and monthly link
                  velocity. Request a tailored quote with zero lock-in contracts.
                </p>
              </div>
              <Link
                href="/pricing"
                className="cta-btn self-start md:self-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded border border-light-primary bg-light-surface text-light-primary hover:bg-light-primary hover:text-light-on-primary font-label text-label-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>Compare Full Plans</span>
                <ArrowRight className="cta-arrow w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {HOME_PACKAGES.map((pkg) => (
                <article
                  key={pkg.name}
                  className={`plan-card h-full bg-light-surface rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                    pkg.featured
                      ? 'border-2 border-light-primary recommended-shadow'
                      : 'border border-light-outline-variant editorial-shadow'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-label text-label-sm uppercase tracking-wider ${
                          pkg.featured ? 'text-light-primary' : 'text-light-on-surface-variant'
                        }`}
                      >
                        {pkg.eyebrow}
                      </span>
                      {pkg.badge && (
                        <span className="px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-primary-container font-label text-label-sm">
                          {pkg.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="font-headline text-headline-md text-light-on-surface mt-1.5 mb-2">{pkg.name}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant pb-4 border-b border-light-outline-variant">
                      {pkg.summary}
                    </p>
                    <div className="py-4">
                      <span className="font-headline text-headline-sm text-light-primary">{pkg.priceLabel}</span>
                      <span className="font-body text-body-sm text-light-on-surface-variant block">
                        {pkg.cycleLabel}
                      </span>
                    </div>
                    <ul className="flex flex-col gap-2.5">
                      {pkg.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 font-body text-body-md text-light-on-surface"
                        >
                          <Check className="w-4 h-4 text-light-primary shrink-0 mt-1" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#contact"
                    onClick={() => handleSelectService('Custom Outreach')}
                    className={`min-h-[44px] w-full inline-flex items-center justify-center px-5 py-3 rounded font-label text-label-lg transition-colors duration-state-change ${
                      pkg.featured
                        ? 'bg-light-primary text-light-on-primary hover:bg-light-secondary'
                        : 'border border-light-primary text-light-primary hover:bg-light-primary hover:text-light-on-primary'
                    }`}
                  >
                    Request a Quote
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. TESTIMONIALS */}
        <TestimonialsSlider />

        {/* 10. ABOUT */}
        <section
          id="about"
          className="bg-light-surface-container-low py-12 sm:py-16 lg:py-section-y border-b border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden border border-light-outline-variant editorial-shadow bg-light-surface">
                  <img
                    src="/images/workspace.png"
                    alt="Swiftify Solutions minimalist editorial strategy workspace"
                    className="w-full h-64 sm:h-80 md:h-96 object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col gap-6">
                <div>
                  <span className="font-label text-label-sm uppercase tracking-wider text-light-primary block mb-2">
                    About Swiftify Solutions
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance mb-4">
                    Built on Outreach Expertise and Uncompromising Editorial Standards
                  </h2>
                  <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant text-pretty mb-4">
                    Swiftify Solutions was founded to bridge the gap between what SEO agencies promise and what
                    actually moves organic rankings. We don&apos;t rely on automated link schemes or private blog
                    networks.
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Every campaign is executed manually by specialists in publisher vetting, editorial content, and
                    relationship-based outreach—helping businesses and partner agencies earn lasting digital authority.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-light-outline-variant">
                  <div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">Quality First</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Relevance and real traffic over vanity volume.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">Full Clarity</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Pre-approved domains and transparent metrics.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">Zero Lock-In</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Flexible campaigns built around your pace.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. FAQ */}
        <section
          id="faq"
          className="bg-light-surface py-12 sm:py-16 lg:py-section-y border-b border-light-outline-variant"
        >
          <div className="max-w-4xl mx-auto px-gutter-md sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-primary block mb-2">
                Frequently Asked Questions
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Everything You Need to Know About Our Process
              </h2>
            </div>

            <FaqAccordion items={HOME_FAQS} defaultOpenIndex={0} />
          </div>
        </section>

        {/* 12. CONTACT */}
        <section id="contact" className="bg-light-surface-container-low py-12 sm:py-16 lg:py-section-y">
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 flex flex-col gap-6 min-w-0">
                <div>
                  <span className="font-label text-label-sm uppercase tracking-wider text-light-primary block mb-2">
                    Start a Conversation
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance mb-3">
                    Let&apos;s Build Your Organic Authority Strategy
                  </h2>
                  <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant text-pretty">
                    Share your website and campaign goals. We will prepare a tailored proposal with vetted publisher
                    options and clear timelines.
                  </p>
                </div>

                <div className="flex flex-col gap-4 pt-5 border-t border-light-outline-variant">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-label text-label-lg text-light-on-surface">100% Manual Vetting</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Every domain verified for real traffic and editorial integrity.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-label text-label-lg text-light-on-surface">Prompt Response</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Our team responds within one business day—no automated spam.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-label text-label-lg text-light-on-surface">Direct Inquiry Email</p>
                      <a
                        href={`mailto:${SITE_CONFIG.contactEmail}`}
                        className="font-body text-body-sm text-light-primary hover:underline break-all"
                      >
                        {SITE_CONFIG.contactEmail}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <LinkedInIcon className="w-5 h-5 text-light-primary shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="font-label text-label-lg text-light-on-surface">Official LinkedIn</p>
                      <a
                        href={SITE_CONFIG.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-body text-body-sm text-light-primary hover:underline break-all"
                      >
                        linkedin.com/company/swiftifysolutions
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-light-surface border border-light-outline-variant rounded-xl p-5 sm:p-8 editorial-shadow min-w-0">
                <ContactForm
                  source="home"
                  options={SERVICE_OPTIONS}
                  selectedValue={selectedService}
                  onSelectionChange={setSelectedService}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
