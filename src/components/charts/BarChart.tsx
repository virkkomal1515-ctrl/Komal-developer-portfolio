import { useState } from 'react';
import { useElementWidth } from '../../hooks/useElementWidth';

export interface BarDatum {
  label: string;
  value: number;
}

interface BarChartProps {
  data: BarDatum[];
  height?: number;
  color?: string;
  highlightLast?: boolean;
  ariaLabel: string;
  format?: (value: number) => string;
}

const PAD = { top: 22, bottom: 24, x: 8 };

/** Vertical bars with rounded data-ends anchored to the baseline and a per-bar hover value. */
const BarChart = ({ data, height = 240, color = 'var(--series-2)', highlightLast = true, ariaLabel, format = (v) => v.toLocaleString() }: BarChartProps) => {
  const { ref, width: W } = useElementWidth<HTMLDivElement>(320);
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.value), 1);
  const innerH = height - PAD.top - PAD.bottom;
  const slot = (W - PAD.x * 2) / data.length;
  const barW = Math.min(slot * 0.56, 42);

  return (
    <div ref={ref}>
      <svg viewBox={`0 0 ${W} ${height}`} role="img" aria-label={ariaLabel} style={{ width: '100%', height: 'auto', display: 'block' }}>
        <line x1={PAD.x} x2={W - PAD.x} y1={PAD.top + innerH} y2={PAD.top + innerH} stroke="var(--line-strong)" />
        {data.map((d, i) => {
          const h = Math.max((d.value / max) * innerH, d.value > 0 ? 4 : 0);
          const x = PAD.x + i * slot + (slot - barW) / 2;
          const y = PAD.top + innerH - h;
          const isLast = i === data.length - 1;
          const emphasised = hover === i || (hover === null && highlightLast && isLast);
          const r = Math.min(4, h / 2);
          return (
            <g key={d.label} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}>
              <rect x={PAD.x + i * slot} y={PAD.top} width={slot} height={innerH} fill="transparent" />
              <path
                d={`M${x},${y + h} V${y + r} Q${x},${y} ${x + r},${y} H${x + barW - r} Q${x + barW},${y} ${x + barW},${y + r} V${y + h} Z`}
                fill={color}
                opacity={emphasised ? 1 : 0.45}
                style={{ transition: 'opacity .2s' }}
              />
              {emphasised && (
                <text x={x + barW / 2} y={y - 7} textAnchor="middle" className="chart__value">
                  {format(d.value)}
                </text>
              )}
              <text x={x + barW / 2} y={height - 6} textAnchor="middle" className="chart__axis">
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default BarChart;
