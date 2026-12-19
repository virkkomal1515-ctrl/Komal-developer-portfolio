import { useId, useMemo, useRef, useState, type PointerEvent } from 'react';
import { useElementWidth } from '../../hooks/useElementWidth';

export interface AreaPoint {
  label: string;
  value: number;
}

interface AreaChartProps {
  data: AreaPoint[];
  height?: number;
  color?: string;
  unit?: string;
  ariaLabel: string;
  /** Optional horizontal reference line (e.g. a target) */
  target?: number;
}

const PAD = { top: 16, right: 12, bottom: 26, left: 40 };

const niceMax = (v: number) => {
  const pow = 10 ** Math.floor(Math.log10(Math.max(v, 1)));
  return Math.ceil(v / pow) * pow;
};

/**
 * Single-series area chart with a crosshair + tooltip on hover/touch and
 * keyboard navigation (arrow keys) across points.
 */
const AreaChart = ({ data, height = 260, color = 'var(--series-1)', unit = '', ariaLabel, target }: AreaChartProps) => {
  const { ref: boxRef, width: W } = useElementWidth<HTMLDivElement>(640);
  const gradientId = useId();
  const svgRef = useRef<SVGSVGElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  const { points, path, area, max, ticks } = useMemo(() => {
    const max = niceMax(Math.max(...data.map((d) => d.value), target ?? 0) * 1.1);
    const innerW = W - PAD.left - PAD.right;
    const innerH = height - PAD.top - PAD.bottom;
    const step = data.length > 1 ? innerW / (data.length - 1) : 0;
    const points = data.map((d, i) => ({ x: PAD.left + i * step, y: PAD.top + innerH - (d.value / max) * innerH, ...d }));
    const path = points.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const base = PAD.top + innerH;
    const area = points.length ? `${path} L${points[points.length - 1].x},${base} L${points[0].x},${base} Z` : '';
    const ticks = [0, 0.5, 1].map((t) => ({ v: Math.round(max * t), y: PAD.top + innerH - t * innerH }));
    return { points, path, area, max, ticks };
  }, [data, height, target, W]);

  const onMove = (event: PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg || !points.length) return;
    const rect = svg.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * W;
    let nearest = 0;
    points.forEach((p, i) => {
      if (Math.abs(p.x - x) < Math.abs(points[nearest].x - x)) nearest = i;
    });
    setHover(nearest);
  };

  const active = hover !== null ? points[hover] : null;
  const innerH = height - PAD.top - PAD.bottom;
  const targetY = target !== undefined ? PAD.top + innerH - (target / max) * innerH : null;

  return (
    <div className="chart" ref={boxRef}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${height}`}
        role="img"
        aria-label={ariaLabel}
        tabIndex={0}
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') setHover((h) => Math.min((h ?? -1) + 1, points.length - 1));
          if (e.key === 'ArrowLeft') setHover((h) => Math.max((h ?? points.length) - 1, 0));
          if (e.key === 'Escape') setHover(null);
        }}
        onBlur={() => setHover(null)}
        style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.28" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((t) => (
          <g key={t.v}>
            <line x1={PAD.left} x2={W - PAD.right} y1={t.y} y2={t.y} stroke="var(--line)" strokeDasharray={t.v === 0 ? undefined : '2 4'} />
            <text x={PAD.left - 8} y={t.y + 4} textAnchor="end" className="chart__axis">
              {t.v}
            </text>
          </g>
        ))}
        {points
          .filter((_, i) => i % Math.ceil(points.length / Math.max(2, Math.floor(W / 110))) === 0)
          .map((p) => (
            <text key={p.label + p.x} x={p.x} y={height - 6} textAnchor="middle" className="chart__axis">
              {p.label}
            </text>
          ))}
        {targetY !== null && (
          <g>
            <line x1={PAD.left} x2={W - PAD.right} y1={targetY} y2={targetY} stroke="var(--muted)" strokeDasharray="6 4" />
            <text x={W - PAD.right} y={targetY - 6} textAnchor="end" className="chart__axis">
              target {target}
              {unit}
            </text>
          </g>
        )}
        <path d={area} fill={`url(#${gradientId})`} />
        <path d={path} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        {active && (
          <g pointerEvents="none">
            <line x1={active.x} x2={active.x} y1={PAD.top} y2={PAD.top + innerH} stroke="var(--line-strong)" />
            <circle cx={active.x} cy={active.y} r={5} fill={color} stroke="var(--surface)" strokeWidth={2} />
          </g>
        )}
      </svg>
      {active && (
        <div className="chart__tooltip" style={{ left: `${(active.x / W) * 100}%`, top: `${(active.y / height) * 100}%` }} role="status">
          <span className="muted">{active.label}</span>
          <strong>
            {active.value.toLocaleString()}
            {unit}
          </strong>
        </div>
      )}
    </div>
  );
};

export default AreaChart;
