// Custom animated illustrations for the Home page (inline SVG, brand colours).
// Animation classes (.ha-*) live in Home.css and are disabled for reduced motion.
import { useId } from 'react';

const ORANGE = '#f07c1d';
const ORANGE_D = '#d44a00';
const BLUE = '#5b8cff';
const SKY = '#7dd3fc';
const LINE = 'rgba(255,255,255,0.22)';
const SOFT = 'rgba(255,255,255,0.08)';

/* ---------- small reusable glyphs ---------- */
const Shield = ({ x, y, s = 1, fill, stroke = ORANGE }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -46 L38 -32 V2 C38 26 20 42 0 50 C-20 42 -38 26 -38 2 V-32 Z" fill={fill} stroke={stroke} strokeWidth="3" />
    <rect x="-13" y="-6" width="26" height="22" rx="4" fill={stroke} />
    <path d="M-8 -6 V-13 A8 8 0 0 1 8 -13 V-6" fill="none" stroke={stroke} strokeWidth="4" />
    <circle cx="0" cy="4" r="3.5" fill="#0b1630" />
  </g>
);

const CloudGlyph = ({ x, y, s = 1, color = SKY }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-18 8 H18 A11 11 0 0 0 16 -14 A15 15 0 0 0 -12 -12 A10 10 0 0 0 -18 8 Z" fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
);

const ServerGlyph = ({ x, y, color = SKY }) => (
  <g transform={`translate(${x} ${y})`} fill="none" stroke={color} strokeWidth="2.5">
    <rect x="-16" y="-17" width="32" height="14" rx="3" />
    <rect x="-16" y="3" width="32" height="14" rx="3" />
    <circle cx="-9" cy="-10" r="1.6" fill={color} />
    <circle cx="-9" cy="10" r="1.6" fill={color} />
  </g>
);

const LaptopGlyph = ({ x, y, color = SKY }) => (
  <g transform={`translate(${x} ${y})`} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round">
    <rect x="-15" y="-13" width="30" height="20" rx="2" />
    <path d="M-21 11 H21 L18 15 H-18 Z" />
  </g>
);

const WifiGlyph = ({ x, y, color = SKY }) => (
  <g transform={`translate(${x} ${y})`} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round">
    <path d="M-17 -4 A24 24 0 0 1 17 -4" />
    <path d="M-10 3 A14 14 0 0 1 10 3" />
    <circle cx="0" cy="10" r="2.5" fill={color} />
  </g>
);

const BrickGlyph = ({ x, y, color = SKY }) => (
  <g transform={`translate(${x} ${y})`} fill="none" stroke={color} strokeWidth="2.5">
    <rect x="-17" y="-13" width="34" height="26" rx="2" />
    <path d="M-17 -4 H17 M-17 5 H17 M-4 -13 V-4 M6 -4 V5 M-6 5 V13" />
  </g>
);

const UserGlyph = ({ x, y, color = SKY }) => (
  <g transform={`translate(${x} ${y})`} fill="none" stroke={color} strokeWidth="2.5">
    <circle cx="0" cy="-7" r="7" />
    <path d="M-14 15 A14 14 0 0 1 14 15" />
  </g>
);

const Check = ({ x, y, s = 1, color = '#22c55e' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r="10" fill={color} />
    <path d="M-4.5 0 L-1 3.5 L5 -3.5" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/* ======================================================================
   Hero: secure network around a central shield
   ====================================================================== */
const HERO_NODES = [
  { a: -90, G: CloudGlyph, label: 'Cloud' },
  { a: -30, G: ServerGlyph, label: 'Data Centre' },
  { a: 30, G: BrickGlyph, label: 'Firewall' },
  { a: 90, G: LaptopGlyph, label: 'Endpoints' },
  { a: 150, G: WifiGlyph, label: 'Wireless' },
  { a: 210, G: UserGlyph, label: 'Users' },
];

export function HeroArt() {
  const id = useId().replace(/:/g, '');
  const cx = 280;
  const cy = 260;
  const R = 190;
  const nodes = HERO_NODES.map((n) => {
    const rad = (n.a * Math.PI) / 180;
    return { ...n, x: cx + R * Math.cos(rad), y: cy + R * Math.sin(rad) };
  });

  return (
    <svg className="ha ha-hero" viewBox="0 0 560 520" role="img" aria-label="Secure network connecting cloud, data centre, firewall, endpoints, wireless and users">
      <defs>
        <radialGradient id={`${id}glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={ORANGE} stopOpacity="0.45" />
          <stop offset="1" stopColor={ORANGE} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}shield`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2b57" />
          <stop offset="1" stopColor="#0b1630" />
        </linearGradient>
      </defs>

      <circle cx={cx} cy={cy} r="150" fill={`url(#${id}glow)`} className="ha-breathe" />

      {[95, 140, 235].map((r, i) => (
        <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke={i === 1 ? 'rgba(240,124,29,0.35)' : LINE} strokeWidth="1.5" strokeDasharray={i === 1 ? '2 10' : '6 14'} className={i % 2 ? 'ha-spin-rev' : 'ha-spin'} style={{ transformOrigin: `${cx}px ${cy}px` }} />
      ))}

      {nodes.map((n, i) => (
        <g key={n.label}>
          <line x1={cx} y1={cy} x2={n.x} y2={n.y} stroke="rgba(125,211,252,0.28)" strokeWidth="1.5" />
          <line x1={cx} y1={cy} x2={n.x} y2={n.y} stroke={i % 2 ? SKY : ORANGE} strokeWidth="2.5" strokeDasharray="6 26" strokeLinecap="round" className="ha-flow" style={{ animationDelay: `${i * -0.4}s` }} />
        </g>
      ))}

      {nodes.map((n, i) => (
        <g key={n.label} className="ha-float" style={{ animationDelay: `${i * -0.9}s` }}>
          <circle cx={n.x} cy={n.y} r="34" fill="#101d3d" stroke="rgba(125,211,252,0.45)" strokeWidth="1.5" />
          <circle cx={n.x} cy={n.y} r="34" fill="none" stroke={SKY} strokeWidth="1.5" className="ha-ping" style={{ transformOrigin: `${n.x}px ${n.y}px`, animationDelay: `${i * 0.5}s` }} />
          <n.G x={n.x} y={n.y} />
          <text x={n.x} y={n.y + 52} textAnchor="middle" className="ha-label">{n.label}</text>
        </g>
      ))}

      <g className="ha-pulse" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <Shield x={cx} y={cy} s={1.25} fill={`url(#${id}shield)`} />
      </g>
      <circle cx={cx} cy={cy} r="70" fill="none" stroke={ORANGE} strokeWidth="2" className="ha-ping" style={{ transformOrigin: `${cx}px ${cy}px` }} />
    </svg>
  );
}

/* ======================================================================
   About: security operations console
   ====================================================================== */
export function AboutArt() {
  const id = useId().replace(/:/g, '');
  const bars = [38, 62, 48, 80, 56, 92, 70, 86];
  return (
    <svg className="ha ha-about" viewBox="0 0 520 460" role="img" aria-label="Security operations console showing monitored networks">
      <defs>
        <linearGradient id={`${id}panel`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#14254f" />
          <stop offset="1" stopColor="#0b1630" />
        </linearGradient>
        <linearGradient id={`${id}area`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={ORANGE} stopOpacity="0.45" />
          <stop offset="1" stopColor={ORANGE} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* main panel */}
      <rect x="20" y="30" width="420" height="300" rx="22" fill={`url(#${id}panel)`} />
      <g transform="translate(20 30)">
        <circle cx="26" cy="24" r="5" fill="#ef4444" />
        <circle cx="44" cy="24" r="5" fill="#f59e0b" />
        <circle cx="62" cy="24" r="5" fill="#22c55e" />
        <rect x="80" y="15" width="58" height="18" rx="9" fill={SOFT} />
        <circle cx="93" cy="24" r="4" fill="#22c55e" className="ha-blink" />
        <text x="103" y="28" className="ha-label ha-label--sm">LIVE</text>

        {/* traffic chart */}
        <text x="26" y="66" className="ha-label ha-label--muted">Network traffic</text>
        <path d="M26 190 C70 150 96 168 130 140 S190 96 230 122 S300 84 340 104 S380 70 396 76 V214 H26 Z" fill={`url(#${id}area)`} />
        <path d="M26 190 C70 150 96 168 130 140 S190 96 230 122 S300 84 340 104 S380 70 396 76" fill="none" stroke={ORANGE} strokeWidth="3" className="ha-draw" pathLength="1" />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1="26" x2="396" y1={96 + i * 40} y2={96 + i * 40} stroke={SOFT} />
        ))}

        {/* bars */}
        <text x="26" y="244" className="ha-label ha-label--muted">Endpoints protected</text>
        {bars.map((h, i) => (
          <rect key={i} x={26 + i * 46} y={290 - h * 0.4} width="28" height={h * 0.4} rx="4" fill={i % 3 === 2 ? ORANGE : BLUE} className="ha-grow" style={{ animationDelay: `${i * 0.12}s` }} />
        ))}
      </g>

      {/* floating shield card */}
      <g className="ha-float">
        <rect x="330" y="250" width="170" height="150" rx="20" fill="#ffffff" />
        <Shield x={415} y={315} s={0.85} fill="#fff1e8" stroke={ORANGE_D} />
        <rect x="360" y="368" width="110" height="10" rx="5" fill="#e4e8f0" />
        <rect x="360" y="368" width="78" height="10" rx="5" fill={ORANGE} className="ha-fill" />
      </g>

      {/* status chip */}
      <g className="ha-float" style={{ animationDelay: '-2s' }}>
        <rect x="0" y="360" width="210" height="64" rx="16" fill="#ffffff" />
        <Check x={36} y={392} s={1.3} />
        <text x="60" y="388" className="ha-chip-title">Zero Trust</text>
        <text x="60" y="406" className="ha-chip-sub">Access verified</text>
      </g>
    </svg>
  );
}

/* ======================================================================
   Service card scenes (viewBox 320x200)
   ====================================================================== */
function Scene({ children, label }) {
  return (
    <svg className="ha ha-scene" viewBox="0 0 320 200" role="img" aria-label={label}>
      <g opacity="0.5">
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 44 + 6} y1="0" x2={i * 44 + 6} y2="200" stroke="rgba(255,255,255,0.05)" />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 44 + 12} x2="320" y2={i * 44 + 12} stroke="rgba(255,255,255,0.05)" />
        ))}
      </g>
      {children}
    </svg>
  );
}

function PenTestScene() {
  const pts = [[70, 60], [130, 140], [200, 70], [250, 140], [100, 110], [180, 120]];
  return (
    <Scene label="Network scan with a target crosshair">
      {[[0, 4], [4, 1], [1, 5], [5, 2], [2, 3], [5, 3], [0, 2]].map(([a, b]) => (
        <line key={`${a}${b}`} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke={LINE} strokeWidth="1.5" />
      ))}
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="7" fill={i === 5 ? '#ef4444' : SKY} className={i === 5 ? 'ha-blink' : undefined} />)}
      <g className="ha-scan-target">
        <circle cx="180" cy="120" r="26" fill="none" stroke={ORANGE} strokeWidth="2.5" />
        <circle cx="180" cy="120" r="12" fill="none" stroke={ORANGE} strokeWidth="2" />
        <path d="M180 86 V100 M180 140 V154 M146 120 H160 M200 120 H214" stroke={ORANGE} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </Scene>
  );
}

function FmsScene() {
  return (
    <Scene label="Managed server rack with maintenance gear">
      <rect x="92" y="34" width="96" height="136" rx="10" fill="#14254f" stroke={LINE} strokeWidth="1.5" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="104" y={48 + i * 30} width="72" height="20" rx="4" fill="rgba(255,255,255,0.06)" stroke={LINE} />
          <circle cx="116" cy={58 + i * 30} r="3" fill={i === 2 ? ORANGE : '#22c55e'} className="ha-blink" style={{ animationDelay: `${i * 0.3}s` }} />
          <rect x="128" y={55 + i * 30} width="38" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />
        </g>
      ))}
      <g className="ha-spin-slow" style={{ transformOrigin: '226px 120px' }}>
        <circle cx="226" cy="120" r="22" fill="none" stroke={ORANGE} strokeWidth="9" strokeDasharray="9 6.4" />
        <circle cx="226" cy="120" r="12" fill="#0b1630" stroke={ORANGE} strokeWidth="3" />
      </g>
      <Check x={226} y={58} s={1.1} />
    </Scene>
  );
}

function NocScene() {
  return (
    <Scene label="24/7 monitoring screen with live pulse">
      <rect x="54" y="30" width="212" height="122" rx="12" fill="#14254f" stroke={LINE} strokeWidth="1.5" />
      <path d="M150 152 V170 M120 172 H180" stroke={LINE} strokeWidth="4" strokeLinecap="round" />
      {[[90, 70], [120, 62], [170, 74], [210, 66], [230, 92], [104, 100], [196, 110]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill={SKY} className="ha-blink" style={{ animationDelay: `${i * 0.25}s` }} />
      ))}
      <path d="M66 126 H112 L122 106 L134 142 L146 96 L158 126 H254" fill="none" stroke={ORANGE} strokeWidth="2.5" strokeLinejoin="round" className="ha-ecg" pathLength="1" />
      <rect x="214" y="38" width="44" height="16" rx="8" fill="rgba(34,197,94,0.18)" />
      <text x="236" y="50" textAnchor="middle" className="ha-label ha-label--xs ha-label--green">24/7</text>
    </Scene>
  );
}

function IsoScene() {
  return (
    <Scene label="Certified compliance document with seal">
      <rect x="86" y="24" width="130" height="156" rx="10" fill="#f8fafc" />
      <rect x="104" y="46" width="70" height="8" rx="4" fill="#1b2b57" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="104" y={70 + i * 18} width={i === 3 ? 56 : 92} height="6" rx="3" fill="#cfd6e4" />
        </g>
      ))}
      <g className="ha-spin-slow" style={{ transformOrigin: '214px 142px' }}>
        <path d="M214 108 l7 9 11-3 1 11 10 5-6 9 6 9-10 5-1 11-11-3-7 9-7-9-11 3-1-11-10-5 6-9-6-9 10-5 1-11 11 3z" fill={ORANGE} />
      </g>
      <circle cx="214" cy="142" r="20" fill={ORANGE_D} />
      <path d="M205 142 l6 6 12-12" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="ha-draw-check" pathLength="1" />
    </Scene>
  );
}

function LicenseScene() {
  return (
    <Scene label="Software licences with a key">
      {[0, 1, 2].map((i) => (
        <rect key={i} x={70 + i * 16} y={44 + i * 14} width="140" height="96" rx="10" fill={i === 2 ? '#f8fafc' : 'rgba(255,255,255,0.12)'} stroke={i === 2 ? 'none' : LINE} />
      ))}
      <rect x="120" y="92" width="60" height="7" rx="3.5" fill="#1b2b57" />
      <rect x="120" y="108" width="84" height="6" rx="3" fill="#cfd6e4" />
      <rect x="120" y="122" width="70" height="6" rx="3" fill="#cfd6e4" />
      <g className="ha-key">
        <circle cx="240" cy="120" r="18" fill="none" stroke={ORANGE} strokeWidth="6" />
        <path d="M222 132 L188 166 M198 156 l8 8 M206 148 l8 8" stroke={ORANGE} strokeWidth="6" strokeLinecap="round" />
      </g>
    </Scene>
  );
}

function WebAppScene() {
  return (
    <Scene label="Web application being inspected for vulnerabilities">
      <rect x="48" y="30" width="200" height="140" rx="12" fill="#f8fafc" />
      <rect x="48" y="30" width="200" height="24" rx="12" fill="#dfe5ef" />
      <rect x="48" y="44" width="200" height="10" fill="#dfe5ef" />
      {[60, 72, 84].map((x) => <circle key={x} cx={x} cy="42" r="3.5" fill="#94a3b8" />)}
      <rect x="64" y="70" width="80" height="44" rx="6" fill="#cfd6e4" />
      <rect x="156" y="70" width="76" height="8" rx="4" fill="#1b2b57" />
      <rect x="156" y="86" width="64" height="6" rx="3" fill="#cfd6e4" />
      <rect x="156" y="98" width="70" height="6" rx="3" fill="#cfd6e4" />
      <rect x="64" y="126" width="168" height="6" rx="3" fill="#cfd6e4" />
      <rect x="64" y="140" width="120" height="6" rx="3" fill="#cfd6e4" />
      <g className="ha-magnify">
        <circle cx="226" cy="122" r="28" fill="rgba(240,124,29,0.12)" stroke={ORANGE} strokeWidth="6" />
        <path d="M246 142 L272 168" stroke={ORANGE} strokeWidth="9" strokeLinecap="round" />
        <g transform="translate(226 122)">
          <ellipse rx="7" ry="9" fill="#ef4444" />
          <path d="M-7 -2 H-13 M7 -2 H13 M-6 5 L-11 9 M6 5 L11 9 M-3 -8 L-6 -13 M3 -8 L6 -13" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>
    </Scene>
  );
}

function PostureScene() {
  const ring = (r) => Array.from({ length: 6 }).map((_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return `${160 + r * Math.cos(a)},${100 + r * Math.sin(a)}`;
  }).join(' ');
  const values = [0.9, 0.7, 0.85, 0.6, 0.8, 0.75];
  const shape = values.map((v, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return `${160 + 70 * v * Math.cos(a)},${100 + 70 * v * Math.sin(a)}`;
  }).join(' ');
  return (
    <Scene label="Security readiness radar chart">
      {[70, 47, 24].map((r) => <polygon key={r} points={ring(r)} fill="none" stroke={LINE} />)}
      <polygon points={shape} fill="rgba(240,124,29,0.3)" stroke={ORANGE} strokeWidth="2.5" className="ha-radar" style={{ transformOrigin: '160px 100px' }} />
      <g className="ha-spin" style={{ transformOrigin: '160px 100px' }}>
        <path d="M160 100 L160 30 A70 70 0 0 1 220 65 Z" fill="rgba(125,211,252,0.22)" />
      </g>
      <circle cx="160" cy="100" r="4" fill="#fff" />
    </Scene>
  );
}

function ConfigScene() {
  return (
    <Scene label="Configuration settings being optimised">
      <rect x="62" y="30" width="196" height="140" rx="12" fill="#14254f" stroke={LINE} strokeWidth="1.5" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="84" y={56 + i * 38} width="100" height="6" rx="3" fill="rgba(255,255,255,0.25)" />
          <rect x="196" y={50 + i * 38} width="40" height="20" rx="10" fill={i === 1 ? 'rgba(255,255,255,0.15)' : ORANGE} />
          <circle cx={i === 1 ? 206 : 226} cy={60 + i * 38} r="7" fill="#fff" className={i === 1 ? 'ha-toggle' : undefined} />
        </g>
      ))}
      <g className="ha-slide">
        <rect x="84" y="70" width="70" height="3" rx="1.5" fill={SKY} />
      </g>
      <Check x={244} y={160} s={1.2} />
    </Scene>
  );
}

const SERVICE_SCENES = {
  pentest: PenTestScene,
  fms: FmsScene,
  noc: NocScene,
  iso: IsoScene,
  licensing: LicenseScene,
  webapp: WebAppScene,
  posture: PostureScene,
  config: ConfigScene,
};

export function ServiceArt({ kind }) {
  const SceneComp = SERVICE_SCENES[kind] || PenTestScene;
  return <SceneComp />;
}

/* ======================================================================
   Solution areas (viewBox 480x420)
   ====================================================================== */
function CyberArt() {
  return (
    <svg className="ha ha-solution" viewBox="0 0 480 420" role="img" aria-label="Layered cybersecurity protecting systems">
      {[170, 130, 92].map((r, i) => (
        <circle key={r} cx="240" cy="210" r={r} fill="none" stroke={i === 0 ? 'rgba(240,124,29,0.4)' : LINE} strokeWidth="1.5" strokeDasharray={i === 0 ? '4 10' : undefined} className={i === 0 ? 'ha-spin' : undefined} style={{ transformOrigin: '240px 210px' }} />
      ))}
      <g className="ha-spin" style={{ transformOrigin: '240px 210px' }}>
        <path d="M240 210 L240 40 A170 170 0 0 1 387 125 Z" fill="rgba(125,211,252,0.12)" />
      </g>
      {[[110, 120, '#ef4444'], [372, 300, '#ef4444'], [360, 118, SKY], [120, 310, SKY]].map(([x, y, c], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="9" fill={c} className="ha-blink" style={{ animationDelay: `${i * 0.4}s` }} />
          {c === '#ef4444' && <path d={`M${x - 14} ${y - 14} L${x + 14} ${y + 14} M${x + 14} ${y - 14} L${x - 14} ${y + 14}`} stroke="#ef4444" strokeWidth="3" className="ha-blocked" style={{ animationDelay: `${i * 0.4}s` }} />}
        </g>
      ))}
      <g className="ha-pulse" style={{ transformOrigin: '240px 210px' }}>
        <Shield x={240} y={210} s={1.5} fill="#14254f" />
      </g>
    </svg>
  );
}

function IntegrationArt() {
  const boxes = [
    { x: 60, y: 70, t: 'ERP' },
    { x: 60, y: 290, t: 'CRM' },
    { x: 340, y: 70, t: 'API' },
    { x: 340, y: 290, t: 'AI' },
  ];
  return (
    <svg className="ha ha-solution" viewBox="0 0 480 420" role="img" aria-label="Business applications integrated through a central hub">
      {boxes.map((b, i) => (
        <g key={b.t}>
          <path d={`M${b.x + 40} ${b.y + 30} C ${b.x + 40} 210, 240 ${b.y + 30}, 240 210`} fill="none" stroke={LINE} strokeWidth="2" />
          <path d={`M${b.x + 40} ${b.y + 30} C ${b.x + 40} 210, 240 ${b.y + 30}, 240 210`} fill="none" stroke={i % 2 ? SKY : ORANGE} strokeWidth="3" strokeDasharray="8 22" strokeLinecap="round" className="ha-flow" style={{ animationDelay: `${i * -0.5}s` }} />
        </g>
      ))}
      {boxes.map((b, i) => (
        <g key={b.t} className="ha-float" style={{ animationDelay: `${i * -1.2}s` }}>
          <rect x={b.x} y={b.y} width="80" height="60" rx="14" fill="#14254f" stroke="rgba(125,211,252,0.4)" strokeWidth="1.5" />
          <text x={b.x + 40} y={b.y + 36} textAnchor="middle" className="ha-box-text">{b.t}</text>
        </g>
      ))}
      <g className="ha-spin-slow" style={{ transformOrigin: '240px 210px' }}>
        <rect x="190" y="160" width="100" height="100" rx="24" fill="none" stroke="rgba(240,124,29,0.5)" strokeWidth="2" strokeDasharray="6 8" />
      </g>
      <rect x="205" y="175" width="70" height="70" rx="18" fill={ORANGE} />
      <path d="M226 200 L216 210 L226 220 M254 200 L264 210 L254 220 M245 194 L235 226" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CloudArt() {
  return (
    <svg className="ha ha-solution" viewBox="0 0 480 420" role="img" aria-label="Cloud platform connected to servers with backup and security">
      <g className="ha-float">
        <path d="M120 200 H350 A62 62 0 0 0 338 78 A88 88 0 0 0 176 88 A60 60 0 0 0 120 200 Z" fill="#14254f" stroke="rgba(125,211,252,0.5)" strokeWidth="2" />
        <Shield x={240} y={150} s={0.8} fill="#0b1630" />
      </g>
      {[150, 240, 330].map((x, i) => (
        <g key={x}>
          <line x1={x} y1="210" x2={x} y2="290" stroke={LINE} strokeWidth="2" />
          <line x1={x} y1="210" x2={x} y2="290" stroke={i === 1 ? ORANGE : SKY} strokeWidth="3" strokeDasharray="6 14" strokeLinecap="round" className={i === 1 ? 'ha-flow-up' : 'ha-flow'} />
          <g transform={`translate(${x} 330)`}>
            <rect x="-40" y="-36" width="80" height="30" rx="7" fill="#14254f" stroke={LINE} />
            <rect x="-40" y="4" width="80" height="30" rx="7" fill="#14254f" stroke={LINE} />
            <circle cx="-26" cy="-21" r="3.5" fill="#22c55e" className="ha-blink" style={{ animationDelay: `${i * 0.3}s` }} />
            <circle cx="-26" cy="19" r="3.5" fill={i === 1 ? ORANGE : '#22c55e'} className="ha-blink" style={{ animationDelay: `${i * 0.3 + 0.5}s` }} />
            <rect x="-14" y="-24" width="44" height="6" rx="3" fill="rgba(255,255,255,0.2)" />
            <rect x="-14" y="16" width="44" height="6" rx="3" fill="rgba(255,255,255,0.2)" />
          </g>
        </g>
      ))}
    </svg>
  );
}

const SOLUTION_ART = { cyber: CyberArt, integration: IntegrationArt, cloud: CloudArt };

export function SolutionArt({ kind }) {
  const Art = SOLUTION_ART[kind] || CyberArt;
  return <Art />;
}
