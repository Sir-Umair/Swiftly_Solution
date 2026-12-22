'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/siteData';

export default function TestimonialsSlider() {
  const [offset, setOffset] = useState(0);

  const visible = [
    TESTIMONIALS[offset],
    TESTIMONIALS[(offset + 1) % TESTIMONIALS.length],
  ];

  const handlePrev = () => {
    setOffset((prev) => (prev - 2 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setOffset((prev) => (prev + 2) % TESTIMONIALS.length);
  };

  return (
    <section className="bg-light-surface py-12 sm:py-16 lg:py-section-y border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 lg:mb-10">
          <div>
            <span className="font-label text-label-sm uppercase tracking-wider text-light-primary block mb-2">
              Client Feedback
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              What Growth Teams Value Most
            </h2>
            <p className="font-body text-body-sm text-light-outline mt-1.5">
              Placeholder testimonial previews — verified client case studies are added upon publication consent.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonials"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface text-light-on-surface border border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container hover:text-light-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonials"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface text-light-on-surface border border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container hover:text-light-primary transition-colors"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visible.map((item) => (
            <article
              key={item.tag}
              className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-6 sm:p-8 hover:border-light-primary transition-colors flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
                    Sample Placeholder
                  </span>
                  <span className="font-mono text-mono-md text-light-primary">{item.tag}</span>
                </div>
                <p className="font-body text-body-lg text-light-on-surface text-pretty">{item.quote}</p>
              </div>
              <footer className="pt-4 border-t border-light-outline-variant">
                <p className="font-label text-label-lg text-light-on-surface">{item.author}</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">{item.company}</p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
