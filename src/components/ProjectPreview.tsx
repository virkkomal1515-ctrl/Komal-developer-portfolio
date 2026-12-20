import type { DemoId } from '../types';

/**
 * Illustrated thumbnails drawn in each product's own brand — the real apps load on demand.
 * Colours are hard-coded on purpose: each app keeps its identity regardless of the portfolio theme.
 */
const ProjectPreview = ({ id }: { id: DemoId }) => {
  if (id === 'pulse') {
    const line = 'M70,150 L88,140 L106,144 L124,124 L142,130 L160,108 L178,116 L196,96 L214,102 L232,86';
    return (
      <svg viewBox="0 0 320 200" className="preview" aria-hidden style={{ background: '#0a0e0c' }}>
        <defs>
          <pattern id="pv-grid" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M16 0H0V16" fill="none" stroke="rgba(190,255,215,0.08)" />
          </pattern>
        </defs>
        <rect width="320" height="200" fill="url(#pv-grid)" />
        <rect width="34" height="200" fill="#070a09" />
        <rect x="8" y="10" width="18" height="18" rx="4" fill="#c6f36b" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x="11" y={44 + i * 22} width="12" height="12" rx="3" fill={i === 0 ? '#c6f36b' : '#2a352f'} />
        ))}
        <rect x="34" y="0" width="286" height="22" fill="#070a09" />
        <rect x="44" y="8" width="34" height="6" rx="1" fill="#c6f36b" />
        <rect x="262" y="7" width="46" height="9" rx="2" fill="none" stroke="#c6f36b" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={44 + i * 68} y="32" width="60" height="34" rx="3" fill="#111714" stroke="rgba(190,255,215,0.2)" />
            <path d={`M${44 + i * 68},40 V32 H${52 + i * 68}`} stroke="#c6f36b" strokeWidth="2" fill="none" />
            <rect x={50 + i * 68} y="40" width="24" height="3" rx="1" fill="#4a5a51" />
            <rect x={50 + i * 68} y="49" width="34" height="8" rx="1" fill="#e2f1e7" />
          </g>
        ))}
        <rect x="44" y="74" width="178" height="116" rx="3" fill="#111714" stroke="rgba(190,255,215,0.2)" />
        <path d={`${line} L232,180 L70,180 Z`} fill="rgba(198,243,107,0.14)" />
        <path className="pv-anim" d={line} fill="none" stroke="#c6f36b" strokeWidth="2" />
        <rect x="228" y="74" width="82" height="116" rx="3" fill="#111714" stroke="rgba(190,255,215,0.2)" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x="236" y={84 + i * 21} width="36" height="4" rx="1" fill="#4a5a51" />
            <rect x="236" y={92 + i * 21} width="66" height="3" fill="#19211d" />
            <rect x="236" y={92 + i * 21} width={[48, 40, 58, 30, 62][i]} height="3" fill={i === 4 ? '#ff5f56' : i === 2 ? '#ffb547' : '#5bd68a'} />
          </g>
        ))}
      </svg>
    );
  }

  if (id === 'ledger') {
    return (
      <svg viewBox="0 0 320 200" className="preview" aria-hidden style={{ background: '#f5f1e8' }}>
        <rect width="74" height="200" fill="#0f2a20" />
        <circle cx="18" cy="18" r="7" fill="#b8f0c9" />
        <text x="30" y="22" fill="#e9f1ec" fontFamily="Instrument Serif, Georgia, serif" fontSize="13">
          ledger
        </text>
        <rect x="8" y="38" width="58" height="13" rx="6.5" fill="#b8f0c9" />
        <rect x="14" y="58" width="36" height="4" rx="2" fill="#3c5a4e" />
        <rect x="14" y="70" width="30" height="4" rx="2" fill="#3c5a4e" />
        <rect x="8" y="150" width="58" height="38" rx="8" fill="#1c3a2f" />
        <rect x="14" y="174" width="46" height="4" rx="2" fill="#2f5547" />
        <rect x="14" y="174" width="28" height="4" rx="2" fill="#b8f0c9" />
        <text x="86" y="28" fill="#12241d" fontFamily="Instrument Serif, Georgia, serif" fontSize="16">
          Your money
        </text>
        <rect x="86" y="38" width="224" height="50" rx="12" fill="#14402f" />
        <text x="98" y="70" fill="#f2f7f4" fontFamily="Instrument Serif, Georgia, serif" fontSize="22">
          ₹33,100
        </text>
        <rect x="98" y="77" width="90" height="4" rx="2" fill="#2f5c4a" />
        <rect x="98" y="77" width="64" height="4" rx="2" fill="#b8f0c9" />
        <rect x="86" y="96" width="106" height="94" rx="12" fill="#fff" />
        <g transform="translate(139 143) rotate(-90)" className="pv-spin">
          <circle r="28" fill="none" strokeWidth="10" stroke="#08805c" strokeDasharray="114 62" />
          <circle r="28" fill="none" strokeWidth="10" stroke="#c2410c" strokeDasharray="40 136" strokeDashoffset="-116" />
          <circle r="28" fill="none" strokeWidth="10" stroke="#7a5cc4" strokeDasharray="13 163" strokeDashoffset="-158" />
          <circle r="28" fill="none" strokeWidth="10" stroke="#b8860b" strokeDasharray="4 172" strokeDashoffset="-172" />
        </g>
        <rect x="200" y="96" width="110" height="94" rx="12" fill="#fff" />
        {[30, 38, 26, 44, 34, 50].map((h, i) => (
          <rect key={i} x={212 + i * 16} y={178 - h} width="9" height={h} rx="3" fill="#08805c" opacity={i === 5 ? 1 : 0.4} />
        ))}
      </svg>
    );
  }

  const cols = ['#d9ccff', '#ffd23f', '#ffb3c7', '#9df0c8'];
  const tags = ['#3ddc97', '#ff8fa3', '#b79cff'];
  return (
    <svg viewBox="0 0 320 200" className="preview" aria-hidden style={{ background: '#fff4dc' }}>
      <rect width="320" height="26" fill="#ffd23f" />
      <rect y="26" width="320" height="2.5" fill="#111" />
      <rect x="10" y="6" width="14" height="14" rx="4" fill="#ff5c8a" stroke="#111" strokeWidth="2" transform="rotate(-6 17 13)" />
      <text x="29" y="18" fontFamily="Space Grotesk, Geist, sans-serif" fontWeight="700" fontSize="12" fill="#111">
        flow.
      </text>
      <rect x="66" y="7" width="30" height="12" rx="3" fill="#111" />
      <rect x="100" y="7" width="40" height="12" rx="3" fill="#fff" stroke="#111" strokeWidth="1.5" />
      {cols.map((c, ci) => (
        <g key={c}>
          <rect x={12 + ci * 76} y="40" width="68" height="150" rx="8" fill="#111" />
          <rect x={10 + ci * 76} y="38" width="68" height="150" rx="8" fill="#fff" stroke="#111" strokeWidth="2" />
          <path d={`M${11 + ci * 76},54 V46 a7 7 0 0 1 7 -7 H${70 + ci * 76} a7 7 0 0 1 7 7 V54 Z`} fill={c} />
          <rect x={10 + ci * 76} y="54" width="68" height="2" fill="#111" />
          {Array.from({ length: [3, 2, 1, 2][ci] }).map((_, i) => (
            <g key={i} className={ci === 1 && i === 0 ? 'pv-float' : undefined}>
              <rect x={19 + ci * 76} y={65 + i * 40} width="54" height="32" rx="5" fill="#111" />
              <rect x={17 + ci * 76} y={63 + i * 40} width="54" height="32" rx="5" fill="#fff" stroke="#111" strokeWidth="1.5" />
              <rect x={22 + ci * 76} y={68 + i * 40} width="18" height="6" rx="2" fill={tags[(ci + i) % 3]} stroke="#111" strokeWidth="1" />
              <rect x={22 + ci * 76} y={79 + i * 40} width="40" height="3.5" rx="1.5" fill="#111" />
              <rect x={22 + ci * 76} y={86 + i * 40} width="26" height="3.5" rx="1.5" fill="#bbb" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
};

export default ProjectPreview;
