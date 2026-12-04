'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';

/**
 * Le fil bleu qui coud la page.
 *
 * <ThreadedPage> pose un SVG derrière son contenu et y trace un fil qui passe
 * par chaque <ThreadPoint x={…} /> rencontré, dans l'ordre du document.
 * Le fil se coud au fur et à mesure du scroll, une aiguille en tête.
 * Visible à partir de xl : en dessous, les marges sont trop étroites pour lui.
 */

const useIsoLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;

type Pt = { x: number; y: number };

/** Courbe lisse (Catmull-Rom → Bézier) passant par tous les points */
function smoothPath(pts: Pt[]) {
  if (pts.length < 2) return '';
  let d = `M${pts[0].x},${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const t = 0.18;
    d += ` C${p1.x + (p2.x - p0.x) * t},${p1.y + (p2.y - p0.y) * t} ${p2.x - (p3.x - p1.x) * t},${p2.y - (p3.y - p1.y) * t} ${p2.x},${p2.y}`;
  }
  return d;
}

export function ThreadPoint({
  x,
  className,
}: {
  x: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      data-thread-x={x}
      className={`block h-0 w-0 ${className ?? ''}`}
    />
  );
}

export function ThreadedPage({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const needleRef = useRef<SVGGElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [d, setD] = useState('');
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.35', 'end 0.85'],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const measure = () => {
      const box = el.getBoundingClientRect();
      const pts: Pt[] = [];
      el.querySelectorAll<HTMLElement>('[data-thread-x]').forEach((p) => {
        if (p.offsetParent === null) return; // point masqué (display:none)
        const r = p.getBoundingClientRect();
        pts.push({
          x: Number(p.dataset.threadX) * box.width,
          y: r.top - box.top,
        });
      });
      setSize({ w: box.width, h: box.height });
      setD(smoothPath(pts));
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // L'aiguille suit la pointe du fil
  const placeNeedle = (v: number) => {
    const path = pathRef.current;
    const needle = needleRef.current;
    if (!path || !needle) return;
    const len = path.getTotalLength();
    if (!len) return;
    const at = Math.max(0.001, Math.min(v, 1)) * len;
    const p = path.getPointAtLength(at);
    const q = path.getPointAtLength(Math.max(0, at - 2));
    const angle = (Math.atan2(p.y - q.y, p.x - q.x) * 180) / Math.PI;
    needle.setAttribute(
      'transform',
      `translate(${p.x} ${p.y}) rotate(${angle - 90})`
    );
    needle.style.opacity = v > 0.995 ? '0' : '1';
  };
  useMotionValueEvent(progress, 'change', placeNeedle);
  useEffect(() => placeNeedle(progress.get()), [d]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={ref} className="relative">
      {d && (
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 hidden xl:block"
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
        >
          <defs>
            <mask
              id="thread-sewn"
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width={size.w}
              height={size.h}
            >
              {reduce ? (
                <path d={d} stroke="#fff" strokeWidth={14} fill="none" />
              ) : (
                <m.path
                  d={d}
                  stroke="#fff"
                  strokeWidth={14}
                  fill="none"
                  style={{ pathLength: progress }}
                />
              )}
            </mask>
          </defs>

          {/* Trous d'aiguille : le tracé à venir, à peine visible */}
          <path
            d={d}
            fill="none"
            stroke="var(--color-encre)"
            strokeOpacity={0.12}
            strokeWidth={1}
            strokeDasharray="1 11"
          />

          {/* Point avant cousu */}
          <g mask="url(#thread-sewn)">
            <path
              ref={pathRef}
              d={d}
              fill="none"
              stroke="var(--color-encre)"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeDasharray="8 4"
            />
          </g>

          {!reduce && (
            <g ref={needleRef} style={{ opacity: 0 }}>
              <path
                d="M0 0 L-1.6 -46 Q0 -54 1.6 -46 Z"
                fill="#b9b6ae"
                stroke="#6f6a61"
                strokeWidth={0.7}
              />
              <ellipse cx="0" cy="-45" rx="0.7" ry="2.6" fill="#f5efe3" />
            </g>
          )}
        </svg>
      )}
      <div className="relative z-[1]">{children}</div>
    </div>
  );
}
