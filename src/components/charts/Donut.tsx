import { useState } from 'react';

export interface DonutSlice {
  label: string;
  value: number;
  color: string;
}

interface DonutProps {
  data: DonutSlice[];
  size?: number;
  centerLabel: string;
  centerValue: string;
  ariaLabel: string;
  format?: (value: number) => string;
}

/** Donut with 2px surface gaps between segments, hover/focus highlight and a legend that carries values. */
const Donut = ({ data, size = 200, centerLabel, centerValue, ariaLabel, format = (v) => v.toLocaleString() }: DonutProps) => {
  const [active, setActive] = useState<number | null>(null);
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  const r = 80;
  const stroke = 22;
  const c = 2 * Math.PI * r;
  const gap = data.filter((d) => d.value > 0).length > 1 ? 3 : 0;
  const offsets = data.reduce<number[]>((acc, _d, i) => [...acc, i === 0 ? 0 : acc[i - 1] + (data[i - 1].value / total) * c], []);

  const shown = active !== null ? data[active] : null;

  return (
    <div className="donut">
      <svg viewBox="0 0 200 200" width={size} height={size} role="img" aria-label={ariaLabel} style={{ maxWidth: '100%', height: 'auto' }}>
        <g transform="rotate(-90 100 100)">
          <circle cx="100" cy="100" r={r} fill="none" stroke="var(--surface-2)" strokeWidth={stroke} />
          {data.map((d, i) => {
            const len = (d.value / total) * c;
            const dash = Math.max(len - gap, 0);
            return (
              <circle
                key={d.label}
                cx="100"
                cy="100"
                r={r}
                fill="none"
                stroke={d.color}
                strokeWidth={active === i ? stroke + 6 : stroke}
                strokeDasharray={`${dash} ${c - dash}`}
                strokeDashoffset={-offsets[i]}
                style={{ transition: 'stroke-width .2s, opacity .2s', opacity: active === null || active === i ? 1 : 0.35, cursor: 'pointer' }}
                onPointerEnter={() => setActive(i)}
                onPointerLeave={() => setActive(null)}
              >
                <title>{`${d.label}: ${format(d.value)}`}</title>
              </circle>
            );
          })}
        </g>
        <text x="100" y="94" textAnchor="middle" className="donut__label">
          {shown ? shown.label : centerLabel}
        </text>
        <text x="100" y="120" textAnchor="middle" className="donut__value">
          {shown ? format(shown.value) : centerValue}
        </text>
      </svg>
      <ul className="legend">
        {data.map((d, i) => (
          <li key={d.label}>
            <button type="button" onPointerEnter={() => setActive(i)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} className={active === i ? 'is-active' : undefined}>
              <span className="legend__swatch" style={{ background: d.color }} aria-hidden />
              <span>{d.label}</span>
              <span className="legend__value">
                {format(d.value)} · {Math.round((d.value / total) * 100)}%
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Donut;
