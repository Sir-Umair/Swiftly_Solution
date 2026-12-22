'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';

export default function FaqAccordion({ items, defaultOpenIndex = 0 }) {
  const [openIdx, setOpenIdx] = useState(defaultOpenIndex);

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.question}
            data-open={isOpen ? 'true' : 'false'}
            className={`faq-item rounded-xl border overflow-hidden transition-colors duration-200 ${
              isOpen
                ? 'bg-light-surface-container-low border-light-primary'
                : 'bg-light-surface border-light-outline-variant hover:border-light-primary/60'
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              className="w-full min-h-[56px] flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-inset transition-colors"
            >
              <span className="font-headline text-[17px] leading-6 sm:text-headline-sm text-light-on-surface">
                {item.question}
              </span>
              <span
                className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 ${
                  isOpen
                    ? 'bg-light-primary border-light-primary text-light-on-primary rotate-45'
                    : 'bg-light-surface-container-low border-light-outline-variant text-light-primary'
                }`}
                aria-hidden="true"
              >
                <Plus className="w-4 h-4" />
              </span>
            </button>
            <div className="faq-body">
              <div className="faq-body-inner">
                <div className="px-5 sm:px-6 pb-5 pt-1">
                  <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
