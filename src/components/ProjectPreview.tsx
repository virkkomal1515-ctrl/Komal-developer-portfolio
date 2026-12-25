import type { ProjectId } from '../types';

/**
 * Illustrated thumbnails drawn in each product's own brand — the real apps load on demand.
 * Colours are hard-coded on purpose: each app keeps its identity regardless of the portfolio theme.
 */
const ProjectPreview = ({ id }: { id: ProjectId }) => {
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

  if (id === 'flowforge') {
    // Node tones mirror FlowForge's own colour-coding: trigger, action, condition, notification, end.
    const nodes = [
      { x: 52, y: 76, fill: '#ecfdf5', stroke: '#6ee7b7' },
      { x: 112, y: 76, fill: '#eff6ff', stroke: '#93c5fd' },
      { x: 172, y: 76, fill: '#fffbeb', stroke: '#fcd34d' },
      { x: 172, y: 134, fill: '#f5f3ff', stroke: '#c4b5fd' },
      { x: 172, y: 30, fill: '#f1f5f9', stroke: '#cbd5e1' },
      { x: 112, y: 134, fill: '#f1f5f9', stroke: '#cbd5e1' },
    ];
    const edges = ['M98,92 H112', 'M158,92 H172', 'M218,86 C226,86 226,46 218,46', 'M218,98 C228,98 228,150 218,150', 'M172,150 H158'];
    return (
      <svg viewBox="0 0 320 200" className="preview" aria-hidden style={{ background: '#f8fafc' }}>
        <defs>
          <pattern id="pv-dots" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" fill="#cbd5e1" />
          </pattern>
        </defs>
        <rect width="320" height="200" fill="url(#pv-dots)" />
        <rect width="320" height="22" fill="#fff" />
        <rect y="22" width="320" height="1" fill="#e2e8f0" />
        <rect x="8" y="6" width="10" height="10" rx="3" fill="#4f46e5" />
        <rect x="23" y="8.5" width="34" height="5" rx="2" fill="#0f172a" />
        <rect x="230" y="5" width="34" height="12" rx="4" fill="#fff" stroke="#e2e8f0" />
        <rect x="268" y="5" width="44" height="12" rx="4" fill="#4f46e5" />
        <rect x="0" y="23" width="40" height="177" fill="#fff" />
        <rect x="40" y="23" width="1" height="177" fill="#e2e8f0" />
        {['#6ee7b7', '#93c5fd', '#fcd34d', '#c4b5fd', '#cbd5e1'].map((c, i) => (
          <rect key={c} x="7" y={32 + i * 20} width="26" height="13" rx="3" fill="#fff" stroke={c} strokeWidth="1.5" />
        ))}
        {edges.map((d) => (
          <path key={d} d={d} fill="none" stroke="#94a3b8" strokeWidth="1.5" />
        ))}
        {nodes.map((n, i) => (
          <g key={i} className={i === 2 ? 'pv-float' : undefined}>
            <rect x={n.x} y={n.y} width="46" height="32" rx="5" fill={n.fill} stroke={i === 2 ? '#4f46e5' : n.stroke} strokeWidth={i === 2 ? 2 : 1.5} />
            <rect x={n.x + 6} y={n.y + 8} width="20" height="3" rx="1.5" fill="#94a3b8" />
            <rect x={n.x + 6} y={n.y + 16} width="32" height="4" rx="2" fill="#0f172a" />
          </g>
        ))}
        <rect x="238" y="23" width="82" height="177" fill="#fff" />
        <rect x="238" y="23" width="1" height="177" fill="#e2e8f0" />
        <rect x="246" y="32" width="40" height="5" rx="2" fill="#0f172a" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="246" y={46 + i * 26} width="28" height="3" rx="1.5" fill="#94a3b8" />
            <rect x="246" y={53 + i * 26} width="66" height="11" rx="3" fill="#fff" stroke="#cbd5e1" />
          </g>
        ))}
        <rect x="246" y="130" width="66" height="26" rx="4" fill="#ecfdf5" stroke="#a7f3d0" />
        <circle cx="254" cy="143" r="3" fill="#10b981" />
        <rect x="261" y="141" width="44" height="4" rx="2" fill="#047857" />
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
