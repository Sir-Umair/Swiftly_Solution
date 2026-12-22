'use client';

import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Check, CheckCircle2 } from 'lucide-react';
import { PUBLISHER_NODES } from '@/lib/siteData';

const NODE_COORDS = [
  { x: 0.84, y: 0.36, z: 0.40 },
  { x: -0.78, y: 0.42, z: 0.46 },
  { x: 0.14, y: -0.68, z: 0.72 },
  { x: 0.72, y: -0.34, z: -0.60 },
  { x: -0.74, y: -0.28, z: -0.61 },
];

const ARC_PAIRS = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 0],
  [0, 2],
  [1, 3],
];

function rotatePoint(p, rotX, rotY) {
  // Rotate around Y axis
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = p.x * cosY + p.z * sinY;
  const z1 = -p.x * sinY + p.z * cosY;

  // Rotate around X axis
  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

export default function PublisherNetwork({ onRequestNiche }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const selectedRef = useRef(0);
  const hoverRef = useRef(-1);

  useEffect(() => {
    selectedRef.current = selectedIdx;
  }, [selectedIdx]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 640;
    let height = 420;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(240, rect.width);
      height = Math.max(240, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (ro) ro.observe(container);
    else window.addEventListener('resize', resize);

    let rotY = 0.2;
    let rotX = 0.22;
    let targetRotX = 0.22;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let dragDist = 0;
    let projectedNodes = [];

    const pulses = ARC_PAIRS.map((pair, idx) => ({
      pair,
      t: (idx * 0.19) % 1,
      speed: 0.0045 + (idx % 3) * 0.0014,
      color: idx % 2 === 0 ? '#70B9E8' : '#2864A8',
    }));

    const project = (p, radius, cx, cy) => {
      const fov = 4.2;
      const scale = fov / (fov - p.z * 0.9);
      return {
        x: cx + p.x * radius * scale,
        y: cy + p.y * radius * scale,
        z: p.z,
        scale,
      };
    };

    const drawArc = (a, b, radius, cx, cy, pulseT, isHighlight, pulseColor) => {
      const steps = 28;
      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const mx = a.x * (1 - t) + b.x * t;
        const my = a.y * (1 - t) + b.y * t;
        const mz = a.z * (1 - t) + b.z * t;
        const len = Math.hypot(mx, my, mz) || 1;
        const lift = 1 + Math.sin(t * Math.PI) * 0.28;
        const r = rotatePoint({ x: (mx / len) * lift, y: (my / len) * lift, z: (mz / len) * lift }, rotX, rotY);
        pts.push(project(r, radius, cx, cy));
      }

      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.strokeStyle = isHighlight ? 'rgba(40, 100, 168, 0.72)' : 'rgba(112, 185, 232, 0.42)';
      ctx.lineWidth = isHighlight ? 2 : 1.25;
      ctx.stroke();

      const pIdx = Math.min(pts.length - 1, Math.floor(pulseT * (pts.length - 1)));
      const pt = pts[pIdx];
      if (pt) {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, isHighlight ? 4 : 3, 0, Math.PI * 2);
        ctx.fillStyle = pulseColor;
        ctx.fill();
      }
    };

    let rafId = 0;
    const render = () => {
      if (!isDragging && !prefersReduced) {
        rotY += 0.0032;
        rotX += (targetRotX - rotX) * 0.05;
      }

      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2 + 8;
      const radius = Math.min(width, height) * 0.34;

      // Subtle ambient sphere glow
      const glow = ctx.createRadialGradient(cx, cy - radius * 0.12, radius * 0.15, cx, cy, radius * 1.12);
      glow.addColorStop(0, 'rgba(235, 243, 252, 0.95)');
      glow.addColorStop(0.75, 'rgba(213, 227, 255, 0.52)');
      glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.12, 0, Math.PI * 2);
      ctx.fill();

      // Core sphere outline
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(40, 100, 168, 0.25)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Latitude rings
      for (const lat of [-0.55, -0.25, 0.05, 0.35, 0.62]) {
        const ringR = Math.sqrt(Math.max(0, 1 - lat * lat));
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const ang = (i / 48) * Math.PI * 2;
          const pt = project(rotatePoint({ x: Math.cos(ang) * ringR, y: lat, z: Math.sin(ang) * ringR }, rotX, rotY), radius, cx, cy);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = 'rgba(40, 100, 168, 0.11)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Longitude rings
      for (let m = 0; m < 6; m++) {
        const phi = (m / 6) * Math.PI;
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const theta = (i / 48) * Math.PI * 2;
          const px = Math.sin(theta) * Math.cos(phi);
          const py = Math.cos(theta);
          const pz = Math.sin(theta) * Math.sin(phi);
          const pt = project(rotatePoint({ x: px, y: py, z: pz }, rotX, rotY), radius, cx, cy);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = 'rgba(112, 185, 232, 0.18)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Orbital decorative ring
      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const ang = (i / 72) * Math.PI * 2;
        const pt = project(
          rotatePoint({ x: Math.cos(ang) * 1.24, y: Math.sin(ang) * 0.22, z: Math.sin(ang) * 1.24 }, rotX + 0.3, rotY * 0.3),
          radius,
          cx,
          cy
        );
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = 'rgba(112, 185, 232, 0.34)';
      ctx.setLineDash([4, 6]);
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.setLineDash([]);

      // Arcs and pulses
      pulses.forEach((pulse) => {
        if (!prefersReduced) pulse.t = (pulse.t + pulse.speed) % 1;
        const [iA, iB] = pulse.pair;
        const isHighlight = iA === selectedRef.current || iB === selectedRef.current;
        drawArc(NODE_COORDS[iA], NODE_COORDS[iB], radius, cx, cy, pulse.t, isHighlight, pulse.color);
      });

      // Nodes sorted back-to-front
      projectedNodes = NODE_COORDS.map((coord, idx) => {
        const r = rotatePoint(coord, rotX, rotY);
        const p = project(r, radius, cx, cy);
        return { ...p, idx, label: PUBLISHER_NODES[idx].pill };
      }).sort((a, b) => a.z - b.z);

      projectedNodes.forEach((node) => {
        const active = node.idx === selectedRef.current;
        const hovered = node.idx === hoverRef.current;
        const depthAlpha = 0.5 + (node.z + 1) * 0.25;
        const r = (active ? 10 : hovered ? 9 : 7.5) * node.scale;

        if (active || hovered) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, r + 7, 0, Math.PI * 2);
          ctx.fillStyle = active ? 'rgba(112, 185, 232, 0.28)' : 'rgba(40, 100, 168, 0.16)';
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fillStyle = active ? '#2864A8' : '#142D4E';
        ctx.globalAlpha = active ? 1 : depthAlpha;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#FFFFFF';
        ctx.stroke();

        // Compact floating node label
        if (node.z > -0.35 || active) {
          const fontSize = width < 420 ? 10.5 : 11.5;
          ctx.font = `600 ${fontSize}px system-ui, -apple-system, sans-serif`;
          const textW = ctx.measureText(node.label).width;
          const padX = 7;
          const boxH = 20;
          const boxW = textW + padX * 2;
          const boxX = Math.max(8, Math.min(width - boxW - 8, node.x - boxW / 2));
          const boxY = Math.max(8, node.y - r - boxH - 6);

          ctx.globalAlpha = active ? 0.98 : Math.min(0.9, depthAlpha + 0.1);
          ctx.fillStyle = active ? '#142D4E' : 'rgba(255,255,255,0.92)';
          ctx.strokeStyle = active ? '#2864A8' : '#E5EAF1';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(boxX, boxY, boxW, boxH, 6);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = active ? '#FFFFFF' : '#142D4E';
          ctx.textBaseline = 'middle';
          ctx.textAlign = 'center';
          ctx.fillText(node.label, boxX + boxW / 2, boxY + boxH / 2 + 0.5);
        }
        ctx.globalAlpha = 1;
      });

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    const hitTest = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      for (let i = projectedNodes.length - 1; i >= 0; i--) {
        const n = projectedNodes[i];
        if (Math.hypot(x - n.x, y - n.y) <= 22) return n.idx;
      }
      return -1;
    };

    const onPointerDown = (e) => {
      isDragging = true;
      dragDist = 0;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e) => {
      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        dragDist += Math.hypot(dx, dy);
        rotY += dx * 0.008;
        rotX = Math.max(-0.9, Math.min(0.9, rotX + dy * 0.006));
        targetRotX = rotX;
        lastX = e.clientX;
        lastY = e.clientY;
        canvas.style.cursor = 'grabbing';
        if (prefersReduced) render();
      } else {
        const hit = hitTest(e.clientX, e.clientY);
        hoverRef.current = hit;
        canvas.style.cursor = hit !== -1 ? 'pointer' : 'grab';
      }
    };

    const onPointerUp = (e) => {
      if (isDragging && dragDist < 6) {
        const hit = hitTest(e.clientX, e.clientY);
        if (hit !== -1) {
          setSelectedIdx(hit);
          if (prefersReduced) render();
        }
      }
      isDragging = false;
      canvas.style.cursor = 'grab';
    };

    const onPointerLeave = () => {
      isDragging = false;
      hoverRef.current = -1;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  const current = PUBLISHER_NODES[selectedIdx];

  return (
    <section
      id="network"
      className="bg-light-surface-container-low py-12 sm:py-16 lg:py-section-y border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 lg:mb-10">
          <div className="max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-primary block mb-2">
              Global Publisher Network
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance mb-3">
              Connected Authority Across Vetted International Publishers
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Drag the globe or select a publisher node to inspect illustrative niche tiers, editorial vetting
              standards, and traffic benchmarks.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Select Publisher Niche">
            {PUBLISHER_NODES.map((node, idx) => {
              const selected = idx === selectedIdx;
              return (
                <button
                  key={node.pill}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedIdx(idx)}
                  className={`selection-chip px-3 py-1.5 font-label text-label-sm min-h-[38px] ${
                    selected ? 'is-selected' : ''
                  }`}
                >
                  {selected && <Check className="w-3.5 h-3.5 text-light-primary shrink-0" aria-hidden="true" />}
                  <span>{node.pill}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div
            ref={containerRef}
            className="lg:col-span-8 relative h-[320px] sm:h-[400px] lg:h-[460px] rounded-xl border border-light-outline-variant bg-light-surface overflow-hidden editorial-shadow touch-none"
          >
            <canvas
              ref={canvasRef}
              className="w-full h-full block cursor-grab"
              aria-label="Interactive 3D global publisher network globe"
            />
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 glass-panel px-3 py-1.5 rounded-full border border-light-outline-variant pointer-events-none flex items-center gap-2 max-w-[calc(100%-24px)]">
              <span className="w-2 h-2 rounded-full bg-light-primary shrink-0" />
              <span className="font-label text-label-sm text-light-on-surface truncate">
                Global Editorial Graph (Illustrative)
              </span>
            </div>
            <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 px-2.5 py-1 rounded-full bg-light-surface/90 border border-light-outline-variant pointer-events-none">
              <span className="font-mono text-[11px] text-light-on-surface-variant">Drag to rotate • Tap node</span>
            </div>
          </div>

          <aside
            className="lg:col-span-4 bg-light-surface border border-light-outline-variant rounded-xl p-5 sm:p-6 editorial-shadow flex flex-col justify-between gap-6"
            aria-live="polite"
          >
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-light-outline-variant">
                <div className="min-w-0">
                  <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
                    Publisher Node Inspector
                  </span>
                  <h3 className="font-headline text-[22px] leading-7 sm:text-headline-md text-light-on-surface mt-1">
                    {current.title}
                  </h3>
                </div>
                <span className="font-mono text-label-sm text-light-primary bg-light-surface-container px-3 py-1 rounded-full border border-primary-90 shrink-0">
                  {current.dr}
                </span>
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant">{current.desc}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-md bg-light-surface-container-low border border-light-outline-variant">
                  <span className="font-label text-label-sm text-light-on-surface-variant block mb-1">
                    Traffic Tier
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">{current.traffic}</span>
                </div>
                <div className="p-3.5 rounded-md bg-light-surface-container-low border border-light-outline-variant">
                  <span className="font-label text-label-sm text-light-on-surface-variant block mb-1">Link Type</span>
                  <span className="font-mono text-[13px] font-semibold text-light-on-surface">{current.type}</span>
                </div>
              </div>

              <ul className="flex flex-col gap-2 pt-1">
                <li className="flex items-start gap-2 font-body text-body-sm text-light-on-surface-variant">
                  <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Ahrefs &amp; SEMrush organic traffic verified</span>
                </li>
                <li className="flex items-start gap-2 font-body text-body-sm text-light-on-surface-variant">
                  <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Zero PBNs, link farms, or expired footprints</span>
                </li>
                <li className="flex items-start gap-2 font-body text-body-sm text-light-on-surface-variant">
                  <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Pre-approval of target domains before outreach</span>
                </li>
              </ul>
            </div>

            <a
              href="#contact"
              onClick={() => onRequestNiche && onRequestNiche('Custom Outreach')}
              className="cta-btn w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-secondary transition-colors duration-state-change"
            >
              <span className="font-label text-label-lg">Request Niche Publisher List</span>
              <ArrowRight className="cta-arrow w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
