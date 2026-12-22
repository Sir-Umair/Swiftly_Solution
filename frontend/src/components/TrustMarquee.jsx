import { CLIENT_LOGOS } from '@/lib/siteData';

export default function TrustMarquee() {
  return (
    <section className="bg-light-surface-container-low border-b border-light-outline-variant py-8 sm:py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-6 lg:px-8 mb-6 text-center">
        <h2 className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
          Trusted by Leading Brands &amp; SEO Agencies
        </h2>
      </div>

      <div className="marquee-mask overflow-hidden w-full">
        <div className="marquee-track items-center gap-4 sm:gap-6 px-4">
          {CLIENT_LOGOS.map((logo) => (
            <div
              key={logo.name}
              className="flex items-center justify-center h-14 px-5 sm:px-6 rounded-md bg-light-surface border border-light-outline-variant hover:border-light-primary transition-colors duration-state-change shrink-0"
            >
              <img
                src={logo.src}
                alt={logo.name}
                loading="lazy"
                className="h-6 sm:h-7 w-auto max-w-[125px] object-contain"
              />
            </div>
          ))}
          {/* Duplicate set for seamless infinite scroll */}
          {CLIENT_LOGOS.map((logo) => (
            <div
              key={`dup-${logo.name}`}
              aria-hidden="true"
              className="flex items-center justify-center h-14 px-5 sm:px-6 rounded-md bg-light-surface border border-light-outline-variant shrink-0"
            >
              <img
                src={logo.src}
                alt=""
                loading="lazy"
                className="h-6 sm:h-7 w-auto max-w-[125px] object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
