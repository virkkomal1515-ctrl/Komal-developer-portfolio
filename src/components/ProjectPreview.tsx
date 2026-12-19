import type { DemoId } from '../types';

/** Lightweight illustrative thumbnails for each demo (the real thing loads on demand). */
const ProjectPreview = ({ id }: { id: DemoId }) => {
  if (id === 'pulse') {
    return (
      <svg viewBox="0 0 320 200" className="preview" aria-hidden>
        <rect x="12" y="12" width="68" height="40" rx="8" className="pv-card" />
        <rect x="88" y="12" width="68" height="40" rx="8" className="pv-card" />
        <rect x="164" y="12" width="68" height="40" rx="8" className="pv-card" />
        <rect x="240" y="12" width="68" height="40" rx="8" className="pv-card" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={20 + i * 76} y="22" width="28" height="5" rx="2.5" className="pv-ink-soft" />
            <rect x={20 + i * 76} y="33" width="40" height="9" rx="3" className="pv-ink" />
          </g>
        ))}
        <rect x="12" y="60" width="196" height="128" rx="10" className="pv-card" />
        <path className="pv-area pv-anim" d="M24,160 L44,148 L64,152 L84,130 L104,138 L124,112 L144,120 L164,98 L184,106 L196,90 L196,176 L24,176 Z" />
        <path className="pv-line pv-anim" d="M24,160 L44,148 L64,152 L84,130 L104,138 L124,112 L144,120 L164,98 L184,106 L196,90" />
        <rect x="216" y="60" width="92" height="128" rx="10" className="pv-card" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x="226" y={74 + i * 22} width="42" height="5" rx="2.5" className="pv-ink-soft" />
            <rect x="226" y={83 + i * 22} width="72" height="4" rx="2" className="pv-track" />
            <rect x="226" y={83 + i * 22} width={[52, 40, 66, 30, 70][i]} height="4" rx="2" className={i === 4 ? 'pv-crit' : i === 2 ? 'pv-warn' : 'pv-good'} />
          </g>
        ))}
      </svg>
    );
  }
  if (id === 'ledger') {
    return (
      <svg viewBox="0 0 320 200" className="preview" aria-hidden>
        <rect x="12" y="12" width="140" height="176" rx="10" className="pv-card" />
        <g transform="translate(82 100) rotate(-90)" className="pv-spin">
          <circle r="44" fill="none" strokeWidth="16" stroke="var(--series-1)" strokeDasharray="140 137" />
          <circle r="44" fill="none" strokeWidth="16" stroke="var(--series-2)" strokeDasharray="60 217" strokeDashoffset="-143" />
          <circle r="44" fill="none" strokeWidth="16" stroke="var(--series-3)" strokeDasharray="30 247" strokeDashoffset="-206" />
          <circle r="44" fill="none" strokeWidth="16" stroke="var(--series-4)" strokeDasharray="35 242" strokeDashoffset="-239" />
        </g>
        <rect x="160" y="12" width="148" height="84" rx="10" className="pv-card" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="172" y={26 + i * 17} width="124" height="5" rx="2.5" className="pv-track" />
            <rect x="172" y={26 + i * 17} width={[100, 116, 60, 84][i]} height="5" rx="2.5" fill={`var(--series-${i + 1})`} />
          </g>
        ))}
        <rect x="160" y="104" width="148" height="84" rx="10" className="pv-card" />
        {[30, 38, 26, 44, 34, 48].map((h, i) => (
          <rect key={i} x={174 + i * 22} y={176 - h} width="12" height={h} rx="3" className={i === 5 ? 'pv-bar-on' : 'pv-bar'} />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 200" className="preview" aria-hidden>
      {[0, 1, 2, 3].map((c) => (
        <g key={c}>
          <rect x={12 + c * 76} y="12" width="68" height="176" rx="10" className="pv-col" />
          <rect x={20 + c * 76} y="22" width="34" height="5" rx="2.5" className="pv-ink-soft" />
          {Array.from({ length: [3, 2, 1, 2][c] }).map((_, i) => (
            <g key={i} className={c === 1 && i === 0 ? 'pv-float' : undefined}>
              <rect x={18 + c * 76} y={36 + i * 46} width="56" height="38" rx="7" className="pv-card" />
              <rect x={24 + c * 76} y={44 + i * 46} width="16" height="5" rx="2.5" fill={`var(--series-${((c + i) % 3) + 1})`} />
              <rect x={24 + c * 76} y={54 + i * 46} width="42" height="4" rx="2" className="pv-ink-soft" />
              <rect x={24 + c * 76} y={62 + i * 46} width="30" height="4" rx="2" className="pv-ink-soft" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
};

export default ProjectPreview;
