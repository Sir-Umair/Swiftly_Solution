'use client';

import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, Mail } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import FaqAccordion from './FaqAccordion';
import ContactForm from './ContactForm';
import LinkedInIcon from './LinkedInIcon';
import {
  SITE_CONFIG,
  PRICING_PLANS,
  PRICING_INCLUDED,
  COMPARISON_ROWS,
  PRICING_FAQS,
  PLAN_OPTIONS,
} from '@/lib/siteData';

export default function PricingPageClient() {
  const [billing, setBilling] = useState('monthly');
  const [hoveredCol, setHoveredCol] = useState(null);
  const [mobilePlan, setMobilePlan] = useState('growth');
  const [expandedCards, setExpandedCards] = useState({ growth: true });
  const [selectedPlan, setSelectedPlan] = useState('');

  const isAnnual = billing === 'annual';

  const toggleMobileFeatures = (id) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleChoosePlan = (proposalValue) => {
    setSelectedPlan(proposalValue);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <Navbar />

      <main id="top" className="flex-1">
        {/* SECTION 1 — HERO */}
        <section className="bg-light-surface pt-12 pb-10 lg:pt-16 lg:pb-12 border-b border-light-outline-variant">
          <div className="max-w-4xl mx-auto px-gutter-md sm:px-6 lg:px-8 text-center flex flex-col items-center gap-4">
            <h1 className="font-display text-[34px] leading-[40px] sm:text-[46px] sm:leading-[52px] lg:text-display-lg text-light-on-surface text-balance">
              Transparent Link Building Pricing
            </h1>
            <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              Flexible link-building solutions designed to strengthen your authority, improve organic visibility, and
              support sustainable SEO growth.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {['100% Manual Editorial Outreach', 'Zero PBNs', 'Transparent Reporting'].map((pill) => (
                <span
                  key={pill}
                  className="font-label text-label-sm text-light-on-surface-variant px-3 py-1 rounded border border-light-outline-variant bg-light-surface-container-low"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2 — PLANS */}
        <section
          id="retainers"
          className="bg-light-surface-container-low py-12 lg:py-16 border-b border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  Choose Your Growth Plan
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                  {isAnnual
                    ? 'Annual billing • Discount configured per agreement'
                    : 'Flexible monthly retainers • Custom rate tailored to your scope'}
                </p>
              </div>

              <div
                className="inline-flex items-center self-start sm:self-auto p-1 rounded-md bg-light-surface border border-light-outline-variant"
                role="group"
                aria-label="Billing Cycle"
              >
                <button
                  type="button"
                  aria-pressed={!isAnnual}
                  onClick={() => setBilling('monthly')}
                  className={`px-4 py-2 rounded font-label text-label-md transition-colors min-h-[40px] ${
                    !isAnnual
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  aria-pressed={isAnnual}
                  onClick={() => setBilling('annual')}
                  className={`px-4 py-2 rounded font-label text-label-md transition-colors min-h-[40px] ${
                    isAnnual
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface'
                  }`}
                >
                  Annual
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {PRICING_PLANS.map((plan) => {
                const isExpanded = Boolean(expandedCards[plan.id]);
                return (
                  <article
                    key={plan.id}
                    className={`plan-card bg-light-surface rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-6 h-full ${
                      plan.isPopular
                        ? 'border-2 border-light-primary recommended-shadow'
                        : 'border border-light-outline-variant editorial-shadow'
                    }`}
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-headline text-headline-md text-light-on-surface">{plan.name}</h3>
                        {plan.isPopular ? (
                          <span className="px-2.5 py-1 rounded bg-light-primary/10 text-light-primary border border-light-primary/20 font-label text-label-sm">
                            {plan.badge}
                          </span>
                        ) : (
                          <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                            {plan.badge}
                          </span>
                        )}
                      </div>

                      <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                        {plan.description}
                      </p>

                      <div className="py-4 border-y border-light-outline-variant">
                        <p
                          className={`font-headline text-[24px] leading-8 sm:text-headline-md tabular-nums ${
                            plan.isPopular ? 'text-light-primary' : 'text-light-on-surface'
                          }`}
                        >
                          {isAnnual ? plan.annualPrice : plan.monthlyPrice}
                        </p>
                        <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                          {isAnnual ? plan.annualNote : plan.monthlyNote}
                        </p>
                      </div>

                      {/* Mobile collapsible toggle */}
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => toggleMobileFeatures(plan.id)}
                        className="md:hidden flex items-center justify-between w-full py-1.5 font-label text-label-md text-light-primary"
                      >
                        <span>View included deliverables</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>

                      <ul className={`${isExpanded ? 'flex' : 'hidden'} md:flex flex-col gap-2.5`}>
                        {plan.features.map((feat) => (
                          <li
                            key={feat.label}
                            className="flex items-start gap-2.5 font-body text-body-sm text-light-on-surface"
                          >
                            <Check className="w-4 h-4 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                            <span className={feat.strong ? 'font-semibold' : ''}>{feat.label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href="#final-conversion"
                      onClick={() => handleChoosePlan(plan.proposalValue)}
                      className={`cta-btn w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded font-label text-label-lg transition-colors duration-state-change ${
                        plan.isPopular
                          ? 'bg-light-primary text-light-on-primary hover:bg-light-secondary'
                          : 'bg-light-surface-container text-light-on-primary-container border border-primary-90 hover:bg-primary-90'
                      }`}
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="cta-arrow w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 3 — WHAT'S INCLUDED */}
        <section
          id="whats-included"
          className="bg-light-surface py-12 lg:py-16 border-b border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-primary block mb-1.5">
                Every Plan Includes
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                What&apos;s Included Across All Campaigns
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {PRICING_INCLUDED.map((item) => (
                <div
                  key={item.title}
                  className="included-card p-6 rounded-md border border-light-outline-variant bg-light-surface-container-low flex flex-col gap-1.5"
                >
                  <h3 className="font-headline text-headline-sm text-light-on-surface">{item.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4 — COMPARISON */}
        <section
          id="comparison"
          className="bg-light-surface-container-low py-12 lg:py-16 border-b border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-6 lg:px-8">
            <div className="mb-10">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-primary block mb-1.5">
                Compare Plans
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Key Package Differences
              </h2>
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block bg-light-surface border border-light-outline-variant rounded-lg editorial-shadow overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                    <th className="py-4 px-6 font-headline text-headline-sm text-light-on-surface w-2/5">Feature</th>
                    {['starter', 'growth', 'enterprise'].map((col) => (
                      <th
                        key={col}
                        onMouseEnter={() => setHoveredCol(col)}
                        onMouseLeave={() => setHoveredCol(null)}
                        className={`py-4 px-6 font-headline text-headline-sm text-center w-1/5 cursor-pointer capitalize transition-colors ${
                          hoveredCol === col ? 'bg-light-surface-container' : ''
                        } ${col === 'growth' ? 'text-light-primary' : 'text-light-on-surface'}`}
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant font-body text-body-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature} className="hover:bg-light-surface-container-low/60 transition-colors">
                      <th scope="row" className="py-4 px-6 font-label text-label-md text-light-on-surface">
                        {row.feature}
                      </th>
                      {[
                        { key: 'starter', val: row.starter, strong: row.emphasis[0] },
                        { key: 'growth', val: row.growth, strong: row.emphasis[1] },
                        { key: 'enterprise', val: row.enterprise, strong: row.emphasis[2] },
                      ].map((cell) => (
                        <td
                          key={cell.key}
                          onMouseEnter={() => setHoveredCol(cell.key)}
                          onMouseLeave={() => setHoveredCol(null)}
                          className={`py-4 px-6 text-center transition-colors ${
                            hoveredCol === cell.key ? 'bg-light-surface-container' : ''
                          } ${cell.strong ? 'font-semibold text-light-on-surface' : 'text-light-on-surface-variant'}`}
                        >
                          {cell.val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Tabbed Comparison */}
            <div className="md:hidden bg-light-surface border border-light-outline-variant rounded-lg p-4 editorial-shadow">
              <div
                className="grid grid-cols-3 gap-1 p-1 rounded-md bg-light-surface-container-low border border-light-outline-variant mb-4"
                role="tablist"
                aria-label="Compare Mobile Plans"
              >
                {['starter', 'growth', 'enterprise'].map((planKey) => {
                  const active = mobilePlan === planKey;
                  return (
                    <button
                      key={planKey}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setMobilePlan(planKey)}
                      className={`py-2 px-2 rounded font-label text-label-sm capitalize transition-colors ${
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {planKey}
                    </button>
                  );
                })}
              </div>
              <dl className="divide-y divide-light-outline-variant font-body text-body-sm">
                {COMPARISON_ROWS.map((row) => (
                  <div key={row.feature} className="py-3 flex items-center justify-between gap-3">
                    <dt className="font-label text-label-md text-light-on-surface">{row.feature}</dt>
                    <dd className="text-right font-medium text-light-primary shrink-0">{row[mobilePlan]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* SECTION 5 — CUSTOM CAMPAIGN BANNER */}
        <section className="bg-light-surface py-12 lg:py-16 border-b border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-6 lg:px-8">
            <div className="bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary rounded-lg p-6 sm:p-10 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl flex flex-col gap-2">
                <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
                  Custom &amp; Agency Solutions
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  Need a Custom Link Building Campaign?
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Have specific publisher, niche, agency white-label, or campaign requirements? Let&apos;s discuss a
                  solution that fits your goals.
                </p>
              </div>
              <a
                href="#final-conversion"
                onClick={() => handleChoosePlan('Custom Campaign')}
                className="cta-btn self-start lg:self-auto shrink-0 min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-secondary transition-colors duration-state-change"
              >
                <span className="font-label text-label-lg">Discuss Your Requirements</span>
                <ArrowRight className="cta-arrow w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 6 — PRICING FAQ */}
        <section
          id="faq"
          className="bg-light-surface-container-low py-12 lg:py-16 border-b border-light-outline-variant"
        >
          <div className="max-w-4xl mx-auto px-gutter-md sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-primary block mb-1.5">
                FAQ
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Pricing &amp; Ordering Questions
              </h2>
            </div>

            <FaqAccordion items={PRICING_FAQS} defaultOpenIndex={0} />
          </div>
        </section>

        {/* SECTION 7 — FINAL CONVERSION */}
        <section id="final-conversion" className="bg-light-surface py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 flex flex-col gap-5 min-w-0">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  Ready to Build Stronger Backlinks?
                </h2>
                <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant text-pretty">
                  Choose the right package or discuss a custom campaign with our team. Every proposal request is
                  delivered directly to our outreach lead.
                </p>

                <div className="flex flex-col gap-3 pt-2 border-t border-light-outline-variant">
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="inline-flex items-center gap-2 font-body text-body-sm text-light-primary hover:underline break-all"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{SITE_CONFIG.contactEmail}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-body text-body-sm text-light-primary hover:underline break-all"
                  >
                    <LinkedInIcon className="w-4 h-4 shrink-0" />
                    <span>linkedin.com/company/swiftifysolutions</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 bg-light-surface-container-low border border-light-outline-variant rounded-lg p-5 sm:p-8 editorial-shadow min-w-0">
                <ContactForm
                  source="pricing"
                  options={PLAN_OPTIONS}
                  selectLabel="Plan or Service *"
                  selectPlaceholder="Select a plan or service..."
                  detailsLabel="Campaign Requirements *"
                  detailsPlaceholder="Share your target market, niche, and campaign objectives..."
                  submitLabel="Get Started"
                  selectedValue={selectedPlan}
                  onSelectionChange={setSelectedPlan}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer isPricing />
    </div>
  );
}
