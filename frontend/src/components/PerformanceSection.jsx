'use client';

import { useState, useEffect, useRef } from 'react';
import { Info } from 'lucide-react';

const CHART_DATA = {
  traffic: {
    area: 'M40,165 C140,158 220,136 320,104 C420,72 520,48 620,28 L620,180 L40,180 Z',
    line: 'M40,165 C140,158 220,136 320,104 C420,72 520,48 620,28',
    points: [
      { cx: 40, cy: 165 },
      { cx: 156, cy: 149 },
      { cx: 272, cy: 118 },
      { cx: 388, cy: 82 },
      { cx: 504, cy: 52 },
      { cx: 620, cy: 28 },
    ],
    caption: 'Sample 6-month organic traffic trajectory across editorial link campaigns',
  },
  dr: {
    area: 'M40,155 C140,140 220,124 320,96 C420,78 520,62 620,46 L620,180 L40,180 Z',
    line: 'M40,155 C140,140 220,124 320,96 C420,78 520,62 620,46',
    points: [
      { cx: 40, cy: 155 },
      { cx: 156, cy: 136 },
      { cx: 272, cy: 110 },
      { cx: 388, cy: 85 },
      { cx: 504, cy: 64 },
      { cx: 620, cy: 46 },
    ],
    caption: 'Illustrative Domain Rating progression from vetted referring domains',
  },
};

function AnimatedNumber({ target, prefix = '', suffix = '' }) {
  const [val, setVal] = useState(target);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let current = 0;
          const step = Math.max(1, Math.ceil(target / 24));
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              setVal(target);
              clearInterval(timer);
            } else {
              setVal(current);
            }
          }, 26);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {val}
      {suffix}
    </span>
  );
}

export default function PerformanceSection() {
  const [chartMode, setChartMode] = useState('traffic');
  const active = CHART_DATA[chartMode];

  return (
    <section
      id="performance"
      className="bg-light-surface py-12 sm:py-16 lg:py-section-y border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10">
          <div className="max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-primary block mb-2">
              SEO Performance Intelligence
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Measurable Authority &amp; Organic Growth Trajectory
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant self-start md:self-auto">
            <Info className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Illustrative sample figures for demonstration
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-low p-4 sm:p-6 lg:p-8 editorial-shadow">
          {/* KPIs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-6 lg:mb-8">
            <div className="kpi-card glass-panel rounded-lg border border-light-outline-variant p-4">
              <span className="font-label text-label-sm text-light-on-surface-variant block mb-1">Domain Rating</span>
              <p className="font-headline text-[22px] sm:text-headline-md text-light-on-surface">
                <AnimatedNumber target={68} prefix="DR " />
              </p>
              <span className="font-mono text-[12px] font-semibold text-success">+34 pts (Sample)</span>
            </div>

            <div className="kpi-card glass-panel rounded-lg border border-light-outline-variant p-4">
              <span className="font-label text-label-sm text-light-on-surface-variant block mb-1">Organic Traffic</span>
              <p className="font-headline text-[22px] sm:text-headline-md text-light-on-surface">
                <AnimatedNumber target={215} prefix="+" suffix="%" />
              </p>
              <span className="font-mono text-[12px] font-semibold text-light-primary">YoY Surge (Sample)</span>
            </div>

            <div className="kpi-card glass-panel rounded-lg border border-light-outline-variant p-4">
              <span className="font-label text-label-sm text-light-on-surface-variant block mb-1">Backlink Growth</span>
              <p className="font-headline text-[22px] sm:text-headline-md text-light-on-surface">
                <AnimatedNumber target={142} />
              </p>
              <span className="font-mono text-[12px] font-semibold text-light-primary">Live Editorial Links</span>
            </div>

            <div className="kpi-card glass-panel rounded-lg border border-light-outline-variant p-4">
              <span className="font-label text-label-sm text-light-on-surface-variant block mb-1">
                Referring Domains
              </span>
              <p className="font-headline text-[22px] sm:text-headline-md text-light-on-surface">
                <AnimatedNumber target={98} />
              </p>
              <span className="font-mono text-[12px] font-semibold text-light-on-surface-variant">
                Unique Root Domains
              </span>
            </div>

            <div className="kpi-card glass-panel rounded-lg border border-light-outline-variant p-4 col-span-2 sm:col-span-1">
              <span className="font-label text-label-sm text-light-on-surface-variant block mb-1">
                Placement Progress
              </span>
              <p className="font-headline text-[22px] sm:text-headline-md text-light-on-surface">
                <AnimatedNumber target={94} suffix="%" />
              </p>
              <div className="w-full h-2 rounded-full bg-light-surface-container mt-2 overflow-hidden">
                <div className="h-full bg-light-primary rounded-full" style={{ width: '94%' }} />
              </div>
            </div>
          </div>

          {/* Chart & Log */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            <div className="lg:col-span-8 bg-light-surface rounded-lg border border-light-outline-variant p-4 sm:p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    Illustrative Organic Growth Curve
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{active.caption}</p>
                </div>

                <div
                  className="inline-flex self-start p-1 rounded-md bg-light-surface-container-low border border-light-outline-variant"
                  role="tablist"
                  aria-label="Chart Metric Switcher"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={chartMode === 'traffic'}
                    onClick={() => setChartMode('traffic')}
                    className={`px-3 py-1.5 rounded font-label text-label-sm transition-colors ${
                      chartMode === 'traffic'
                        ? 'bg-light-primary text-light-on-primary shadow-sm'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    Organic Traffic
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={chartMode === 'dr'}
                    onClick={() => setChartMode('dr')}
                    className={`px-3 py-1.5 rounded font-label text-label-sm transition-colors ${
                      chartMode === 'dr'
                        ? 'bg-light-primary text-light-on-primary shadow-sm'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    Domain Rating
                  </button>
                </div>
              </div>

              <div className="w-full pt-2">
                <svg
                  viewBox="0 0 640 210"
                  className="w-full h-auto"
                  role="img"
                  aria-label={`Illustrative ${chartMode === 'traffic' ? 'Organic Traffic' : 'Domain Rating'} growth trend line`}
                >
                  <defs>
                    <linearGradient id="chartFillGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2864A8" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#70B9E8" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  <line x1="40" y1="30" x2="620" y2="30" stroke="#E5EAF1" strokeWidth="1" />
                  <line x1="40" y1="80" x2="620" y2="80" stroke="#E5EAF1" strokeWidth="1" />
                  <line x1="40" y1="130" x2="620" y2="130" stroke="#E5EAF1" strokeWidth="1" />
                  <line x1="40" y1="180" x2="620" y2="180" stroke="#E5EAF1" strokeWidth="1" />
                  <path d={active.area} fill="url(#chartFillGrad)" className="transition-all duration-300" />
                  <path
                    d={active.line}
                    fill="none"
                    stroke="#2864A8"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="transition-all duration-300"
                  />
                  {active.points.map((pt, i) => (
                    <circle
                      key={i}
                      cx={pt.cx}
                      cy={pt.cy}
                      r={i === active.points.length - 1 ? 5.5 : 4.5}
                      fill={i === active.points.length - 1 ? '#2864A8' : '#FFFFFF'}
                      stroke={i === active.points.length - 1 ? '#FFFFFF' : '#2864A8'}
                      strokeWidth="2.5"
                    />
                  ))}
                  {['M1', 'M2', 'M3', 'M4', 'M5', 'M6'].map((m, i) => (
                    <text
                      key={m}
                      x={40 + i * 116 - (i === 5 ? 14 : 6)}
                      y="202"
                      fill={i === 5 ? '#142D4E' : '#69788B'}
                      fontSize="12"
                      fontWeight={i === 5 ? '600' : '400'}
                      fontFamily="monospace"
                    >
                      {m}
                    </text>
                  ))}
                </svg>
              </div>
            </div>

            <div className="lg:col-span-4 bg-light-surface rounded-lg border border-light-outline-variant p-4 sm:p-6 flex flex-col justify-between gap-4">
              <div>
                <h3 className="font-headline text-headline-sm text-light-on-surface mb-1">Sample Placement Log</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant mb-4">
                  Illustrative transparent reporting format
                </p>

                <div className="flex flex-col gap-2.5">
                  {[
                    { title: 'SaaS Editorial #01', meta: 'Guest Post • Dofollow', dr: 'DR 72' },
                    { title: 'B2B Tech Hub #02', meta: 'Link Insertion • Indexed', dr: 'DR 68' },
                    { title: 'Cloud Journal #03', meta: 'Editorial Backlink', dr: 'DR 81' },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="p-3 rounded-md border border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="font-label text-label-md text-light-on-surface truncate">{item.title}</p>
                        <p className="font-body text-body-sm text-light-on-surface-variant truncate">{item.meta}</p>
                      </div>
                      <span className="font-mono text-mono-md text-light-primary shrink-0">{item.dr}</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="font-body text-body-sm text-light-outline">
                Every live campaign includes a dedicated report with URLs, anchor text, DR, and traffic metrics.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
