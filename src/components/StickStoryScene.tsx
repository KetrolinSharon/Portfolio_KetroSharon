import { motion, useReducedMotion } from 'framer-motion';

export type StickSceneId =
  | 'foundation'
  | 'technology'
  | 'exploring'
  | 'building'
  | 'tce-degree'
  | 'school-hsc'
  | 'nptel-iiot'
  | 'ncc-corp'
  | 'brassy-intern';

interface StickStorySceneProps {
  scene: StickSceneId;
  active?: boolean;
  caption?: string;
  className?: string;
}

const CHAMPAGNE = 'var(--stick-ink)';
const SOFT_PINK = 'var(--stick-accent)';
const DUSTY_ROSE = 'var(--stick-rose)';

/** Reusable minimal champagne stick-human head + optional ponytail */
function Head({
  cx,
  cy,
  r = 9.5,
  animate = true,
  ponytail = true,
  cap,
  beret,
}: {
  cx: number;
  cy: number;
  r?: number;
  animate?: boolean;
  ponytail?: boolean;
  cap?: boolean;
  beret?: boolean;
}) {
  return (
    <motion.g
      style={{ originX: `${cx}px`, originY: `${cy + r}px` }}
      animate={animate ? { rotate: [0, 3, 0, -2, 0] } : undefined}
      transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Subtle flowing ponytail arc */}
      {ponytail && (
        <motion.path
          d={`M ${cx - r * 0.78} ${cy - r * 0.25} Q ${cx - r * 1.9} ${cy + r * 0.1} ${cx - r * 1.55} ${cy + r * 1.1}`}
          fill="none"
          stroke={SOFT_PINK}
          strokeWidth="2.1"
          strokeLinecap="round"
          animate={
            animate
              ? {
                  d: [
                    `M ${cx - r * 0.78} ${cy - r * 0.25} Q ${cx - r * 1.9} ${cy + r * 0.1} ${cx - r * 1.55} ${cy + r * 1.1}`,
                    `M ${cx - r * 0.78} ${cy - r * 0.25} Q ${cx - r * 2.15} ${cy - r * 0.1} ${cx - r * 1.85} ${cy + r * 0.95}`,
                    `M ${cx - r * 0.78} ${cy - r * 0.25} Q ${cx - r * 1.9} ${cy + r * 0.1} ${cx - r * 1.55} ${cy + r * 1.1}`,
                  ],
                }
              : undefined
          }
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="var(--stick-fill)"
        stroke={CHAMPAGNE}
        strokeWidth="2.15"
      />
      {/* Friendly tiny smile & eyes */}
      <circle cx={cx + 2.6} cy={cy - 1.2} r="1" fill={CHAMPAGNE} />
      <path
        d={`M ${cx + 0.5} ${cy + 3.2} Q ${cx + 3} ${cy + 4.8} ${cx + 5} ${cy + 2.8}`}
        fill="none"
        stroke={SOFT_PINK}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Minimal graduation cap */}
      {cap && (
        <g>
          <polygon
            points={`${cx - 12},${cy - 8.5} ${cx},${cy - 14} ${cx + 12},${cy - 8.5} ${cx},${cy - 3.8}`}
            fill="var(--stick-mid)"
            stroke={SOFT_PINK}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <motion.path
            d={`M ${cx + 11.2} ${cy - 8.5} L ${cx + 13} ${cy + 1}`}
            stroke={CHAMPAGNE}
            strokeWidth="1.3"
            strokeLinecap="round"
            animate={animate ? { rotate: [0, 8, -5, 0] } : undefined}
            style={{ originX: `${cx + 11.2}px`, originY: `${cy - 8.5}px` }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </g>
      )}
      {/* Minimal NCC cadet beret */}
      {beret && (
        <g>
          <path
            d={`M ${cx - 10.5} ${cy - 5} Q ${cx - 4} ${cy - 15} ${cx + 10} ${cy - 9.5} L ${cx + 8} ${cy - 4.8} Z`}
            fill="var(--stick-mid)"
            stroke={SOFT_PINK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx={cx + 5.5} cy={cy - 8.6} r="1.4" fill={CHAMPAGNE} />
        </g>
      )}
    </motion.g>
  );
}

/** Tiny 4-point luminous sparkle */
function Spark({
  x,
  y,
  scale = 1,
  color = SOFT_PINK,
  delay = 0,
  animate = true,
}: {
  x: number;
  y: number;
  scale?: number;
  color?: string;
  delay?: number;
  animate?: boolean;
}) {
  return (
    <motion.path
      d={`M ${x} ${y - 6 * scale} L ${x + 1.8 * scale} ${y - 1.8 * scale} L ${x + 6 * scale} ${y} L ${x + 1.8 * scale} ${y + 1.8 * scale} L ${x} ${y + 6 * scale} L ${x - 1.8 * scale} ${y + 1.8 * scale} L ${x - 6 * scale} ${y} L ${x - 1.8 * scale} ${y - 1.8 * scale} Z`}
      fill={color}
      animate={animate ? { opacity: [0.35, 1, 0.35], scale: [0.82, 1.16, 0.82] } : undefined}
      style={{ originX: `${x}px`, originY: `${y}px` }}
      transition={{ duration: 2.6, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  );
}

/** Scene 01 — Story: Building My Foundation (reading at desk, turning pages, rising idea) */
function FoundationScene({ animate }: { animate: boolean }) {
  return (
    <g>
      {/* Subtle window arc */}
      <path
        d="M 136 96 L 136 42 Q 136 22 158 22 Q 180 22 180 42 L 180 96"
        fill="none"
        stroke={DUSTY_ROSE}
        strokeOpacity="0.35"
        strokeWidth="1.4"
      />
      {/* Desk & stacked books */}
      <line x1="92" y1="86" x2="188" y2="86" stroke={SOFT_PINK} strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
      <line x1="102" y1="86" x2="102" y2="112" stroke={DUSTY_ROSE} strokeWidth="2" strokeLinecap="round" />
      <line x1="176" y1="86" x2="176" y2="112" stroke={DUSTY_ROSE} strokeWidth="2" strokeLinecap="round" />
      {/* Book stack */}
      <rect x="148" y="79" width="24" height="6" rx="2" fill="var(--stick-mid)" stroke={SOFT_PINK} strokeWidth="1.3" />
      <rect x="150" y="73" width="20" height="5.5" rx="2" fill="var(--stick-rose)" fillOpacity="0.5" stroke={CHAMPAGNE} strokeWidth="1.2" />

      {/* Open book + animated page flip */}
      <path
        d="M 105 84 Q 116 79 124 84 Q 132 79 143 84"
        fill="none"
        stroke={CHAMPAGNE}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <motion.path
        d="M 124 84 Q 128 73 139 76"
        fill="none"
        stroke={SOFT_PINK}
        strokeWidth="1.6"
        strokeLinecap="round"
        style={{ originX: '124px', originY: '84px' }}
        animate={animate ? { rotate: [0, -105, -105, 0], opacity: [0.9, 1, 0.4, 0.9] } : undefined}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Chair */}
      <line x1="60" y1="90" x2="84" y2="90" stroke={DUSTY_ROSE} strokeWidth="2" strokeLinecap="round" />
      <line x1="63" y1="68" x2="63" y2="112" stroke={DUSTY_ROSE} strokeWidth="2" strokeLinecap="round" />
      <line x1="81" y1="90" x2="81" y2="112" stroke={DUSTY_ROSE} strokeWidth="2" strokeLinecap="round" />

      {/* Seated Stick Human */}
      <Head cx={78} cy={49} animate={animate} />
      {/* Torso leaning gently toward book */}
      <line x1="78" y1="59" x2="73" y2="85" stroke={CHAMPAGNE} strokeWidth="2.2" strokeLinecap="round" />
      {/* Seated legs */}
      <path d="M 73 85 L 92 89 L 94 111" fill="none" stroke={CHAMPAGNE} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 73 85 L 86 92 L 88 111" fill="none" stroke={SOFT_PINK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
      {/* Reading arm reaching to flip page */}
      <motion.path
        d="M 76 66 L 94 78 L 116 80"
        fill="none"
        stroke={CHAMPAGNE}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={
          animate
            ? {
                d: [
                  'M 76 66 L 94 78 L 116 80',
                  'M 76 66 L 96 74 L 125 76',
                  'M 76 66 L 94 78 L 116 80',
                ],
              }
            : undefined
        }
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Rising knowledge sparkles */}
      <Spark x={121} y={50} scale={1.1} color={CHAMPAGNE} animate={animate} />
      <Spark x={135} y={38} scale={0.75} color={SOFT_PINK} delay={0.9} animate={animate} />
      <Spark x={106} y={40} scale={0.6} color={SOFT_PINK} delay={1.6} animate={animate} />
    </g>
  );
}

/** Scene 02 — Story: Entering the World of Technology (walking up steps toward glowing archway) */
function TechnologyScene({ animate }: { animate: boolean }) {
  return (
    <g>
      {/* Ascending geometric steps */}
      <path
        d="M 40 112 L 88 112 L 88 100 L 120 100 L 120 88 L 152 88 L 152 76 L 190 76"
        fill="none"
        stroke={SOFT_PINK}
        strokeOpacity="0.65"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Tech archway portal at top step */}
      <path
        d="M 158 76 L 158 38 Q 173 20 188 38 L 188 76"
        fill="none"
        stroke={CHAMPAGNE}
        strokeWidth="1.8"
        strokeOpacity="0.82"
      />
      <motion.circle
        cx="173"
        cy="49"
        r="6"
        fill="none"
        stroke={SOFT_PINK}
        strokeWidth="1.4"
        strokeDasharray="3 3"
        animate={animate ? { rotate: 360 } : undefined}
        style={{ originX: '173px', originY: '49px' }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      />
      <text x="167" y="52.5" fontSize="8" fill={CHAMPAGNE} fontFamily="monospace">
        {'{}'}
      </text>

      {/* Walking Stick Human climbing upward */}
      <motion.g
        animate={animate ? { y: [0, -3.5, 0], x: [0, 3, 0] } : undefined}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Head cx={104} cy={46} animate={animate} />
        {/* Torso tilted forward in stride */}
        <line x1="104" y1="56" x2="98" y2="80" stroke={CHAMPAGNE} strokeWidth="2.2" strokeLinecap="round" />
        {/* Book/satchel tucked at side */}
        <rect x="87" y="64" width="11" height="14" rx="2" fill="var(--stick-mid)" stroke={SOFT_PINK} strokeWidth="1.4" transform="rotate(-12 92 71)" />
        {/* Animated walking legs */}
        <motion.path
          d="M 98 80 L 112 87 L 115 99"
          fill="none"
          stroke={CHAMPAGNE}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={
            animate
              ? {
                  d: [
                    'M 98 80 L 112 87 L 115 99',
                    'M 98 80 L 104 92 L 100 100',
                    'M 98 80 L 112 87 L 115 99',
                  ],
                }
              : undefined
          }
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M 98 80 L 89 94 L 84 110"
          fill="none"
          stroke={SOFT_PINK}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={
            animate
              ? {
                  d: [
                    'M 98 80 L 89 94 L 84 110',
                    'M 98 80 L 96 95 L 92 108',
                    'M 98 80 L 89 94 L 84 110',
                  ],
                }
              : undefined
          }
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Reaching arm swinging forward */}
        <motion.path
          d="M 101 63 L 118 68 L 128 60"
          fill="none"
          stroke={CHAMPAGNE}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={
            animate
              ? {
                  d: [
                    'M 101 63 L 118 68 L 128 60',
                    'M 101 63 L 114 72 L 124 68',
                    'M 101 63 L 118 68 L 128 60',
                  ],
                }
              : undefined
          }
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.g>

      <Spark x={142} y={36} scale={0.95} color={CHAMPAGNE} animate={animate} />
      <Spark x={198} y={30} scale={0.7} color={SOFT_PINK} delay={0.8} animate={animate} />
    </g>
  );
}

/** Scene 03 — Story: Exploring Development (coding at laptop with floating UI & < /> brackets) */
function ExploringScene({ animate }: { animate: boolean }) {
  return (
    <g>
      {/* Floating code bracket & UI card above laptop */}
      <motion.g
        animate={animate ? { y: [0, -5, 0] } : undefined}
        transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="116" y="22" width="54" height="32" rx="6" fill="var(--stick-card)" fillOpacity="0.85" stroke={SOFT_PINK} strokeWidth="1.4" />
        <line x1="124" y1="31" x2="146" y2="31" stroke={CHAMPAGNE} strokeWidth="1.8" strokeLinecap="round" />
        <line x1="124" y1="38" x2="160" y2="38" stroke={SOFT_PINK} strokeOpacity="0.7" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="124" y1="45" x2="139" y2="45" stroke={DUSTY_ROSE} strokeWidth="1.5" strokeLinecap="round" />
        <text x="150" y="48" fontSize="9.5" fill={CHAMPAGNE} fontFamily="monospace">
          {'</>'}
        </text>
      </motion.g>

      {/* Studio Desk */}
      <line x1="94" y1="88" x2="188" y2="88" stroke={SOFT_PINK} strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
      <line x1="176" y1="88" x2="176" y2="112" stroke={DUSTY_ROSE} strokeWidth="2" strokeLinecap="round" />

      {/* Sleek Laptop */}
      <path d="M 110 86 L 138 86 L 146 66 L 122 66 Z" fill="var(--stick-mid)" fillOpacity="0.55" stroke={CHAMPAGNE} strokeWidth="1.7" strokeLinejoin="round" />
      <line x1="106" y1="86" x2="144" y2="86" stroke={CHAMPAGNE} strokeWidth="2" strokeLinecap="round" />

      {/* Seated Stick Human typing happily */}
      <Head cx={78} cy={47} animate={animate} />
      <line x1="78" y1="57" x2="73" y2="86" stroke={CHAMPAGNE} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 73 86 L 94 88 L 96 112" fill="none" stroke={CHAMPAGNE} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Typing arm oscillating lightly */}
      <motion.path
        d="M 76 64 L 94 79 L 116 83"
        fill="none"
        stroke={CHAMPAGNE}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={
          animate
            ? {
                d: [
                  'M 76 64 L 94 79 L 116 83',
                  'M 76 64 L 96 76 L 118 81',
                  'M 76 64 L 94 79 L 116 83',
                ],
              }
            : undefined
        }
        transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M 76 65 L 92 82 L 112 85"
        fill="none"
        stroke={SOFT_PINK}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={
          animate
            ? {
                d: [
                  'M 76 65 L 92 82 L 112 85',
                  'M 76 65 L 93 78 L 114 82',
                  'M 76 65 L 92 82 L 112 85',
                ],
              }
            : undefined
        }
        transition={{ duration: 0.75, repeat: Infinity, delay: 0.32, ease: 'easeInOut' }}
      />

      {/* Idea lightbulb spark */}
      <Spark x={98} y={32} scale={1.05} color={CHAMPAGNE} animate={animate} />
      <Spark x={182} y={34} scale={0.75} color={SOFT_PINK} delay={0.7} animate={animate} />
    </g>
  );
}

/** Scene 04 — Story: Turning Learning into Projects (orchestrating 3 floating app tiles) */
function BuildingScene({ animate }: { animate: boolean }) {
  return (
    <g>
      {/* Subtle connecting constellation arcs */}
      <path
        d="M 62 46 Q 110 18 158 46"
        fill="none"
        stroke={DUSTY_ROSE}
        strokeOpacity="0.45"
        strokeWidth="1.4"
        strokeDasharray="4 4"
      />

      {/* Tile 1: Music wave (Aura Music) */}
      <motion.g
        animate={animate ? { y: [0, -5, 0] } : undefined}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="44" y="34" width="32" height="24" rx="5" fill="var(--stick-card)" stroke={SOFT_PINK} strokeWidth="1.5" />
        <path d="M 52 50 L 52 44 M 57 52 L 57 41 M 62 49 L 62 44 M 67 51 L 67 42" stroke={CHAMPAGNE} strokeWidth="1.8" strokeLinecap="round" />
      </motion.g>

      {/* Tile 2: Book/chat room (Elphida) */}
      <motion.g
        animate={animate ? { y: [0, -6, 0] } : undefined}
        transition={{ duration: 3.1, repeat: Infinity, delay: 0.4, ease: 'easeInOut' }}
      >
        <rect x="94" y="16" width="34" height="24" rx="5" fill="var(--stick-mid)" fillOpacity="0.7" stroke={CHAMPAGNE} strokeWidth="1.5" />
        <line x1="102" y1="25" x2="120" y2="25" stroke={CHAMPAGNE} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="102" y1="31" x2="115" y2="31" stroke={SOFT_PINK} strokeWidth="1.5" strokeLinecap="round" />
      </motion.g>

      {/* Tile 3: Storefront bag (E-Commerce) */}
      <motion.g
        animate={animate ? { y: [0, -4.5, 0] } : undefined}
        transition={{ duration: 2.6, repeat: Infinity, delay: 0.85, ease: 'easeInOut' }}
      >
        <rect x="146" y="34" width="32" height="24" rx="5" fill="var(--stick-card)" stroke={SOFT_PINK} strokeWidth="1.5" />
        <rect x="155" y="43" width="14" height="10" rx="2" fill="none" stroke={CHAMPAGNE} strokeWidth="1.5" />
        <path d="M 158 43 Q 162 37 166 43" fill="none" stroke={SOFT_PINK} strokeWidth="1.4" />
      </motion.g>

      {/* Standing Stick Human conducting projects with outstretched arms */}
      <Head cx={110} cy={58} animate={animate} />
      <line x1="110" y1="68" x2="110" y2="91" stroke={CHAMPAGNE} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 110 91 L 99 112 M 110 91 L 122 112" stroke={CHAMPAGNE} strokeWidth="2.2" strokeLinecap="round" />
      <motion.path
        d="M 110 73 L 88 68 L 76 58"
        fill="none"
        stroke={CHAMPAGNE}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={animate ? { rotate: [0, -5, 0] } : undefined}
        style={{ originX: '110px', originY: '73px' }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M 110 73 L 132 68 L 145 58"
        fill="none"
        stroke={SOFT_PINK}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={animate ? { rotate: [0, 5, 0] } : undefined}
        style={{ originX: '110px', originY: '73px' }}
        transition={{ duration: 2.8, repeat: Infinity, delay: 0.3, ease: 'easeInOut' }}
      />

      <Spark x={36} y={66} scale={0.7} color={CHAMPAGNE} animate={animate} />
      <Spark x={186} y={64} scale={0.75} color={SOFT_PINK} delay={0.9} animate={animate} />
    </g>
  );
}

/** Scene 05 — Milestone: B.Tech IT, TCE (academic cap, glowing degree scroll, orbital sparkles) */
function TceDegreeScene({ animate }: { animate: boolean }) {
  return (
    <g>
      {/* Orbital academic arc */}
      <motion.ellipse
        cx="110"
        cy="66"
        rx="58"
        ry="34"
        fill="none"
        stroke={SOFT_PINK}
        strokeOpacity="0.3"
        strokeWidth="1.2"
        strokeDasharray="5 5"
        animate={animate ? { rotate: [0, 6, 0, -6, 0] } : undefined}
        style={{ originX: '110px', originY: '66px' }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Stick Human with graduation cap */}
      <Head cx={110} cy={47} cap animate={animate} />
      <line x1="110" y1="57" x2="110" y2="88" stroke={CHAMPAGNE} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 110 88 L 99 112 M 110 88 L 121 112" stroke={CHAMPAGNE} strokeWidth="2.2" strokeLinecap="round" />

      {/* Left arm on hip */}
      <path d="M 110 64 L 94 74 L 101 84" fill="none" stroke={CHAMPAGNE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Right arm holding up rolled diploma scroll */}
      <motion.g
        style={{ originX: '110px', originY: '64px' }}
        animate={animate ? { rotate: [0, -7, 0] } : undefined}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M 110 64 L 130 62 L 141 48" fill="none" stroke={CHAMPAGNE} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="136" y="39" width="22" height="9" rx="4" transform="rotate(-24 147 43)" fill="var(--stick-mid)" stroke={CHAMPAGNE} strokeWidth="1.5" />
        <line x1="145" y1="40" x2="148" y2="48" stroke={SOFT_PINK} strokeWidth="2" strokeLinecap="round" />
      </motion.g>

      <text x="52" y="42" fontSize="9" fill={SOFT_PINK} fontFamily="monospace">
        B.Tech IT
      </text>
      <Spark x={166} y={32} scale={1.1} color={CHAMPAGNE} animate={animate} />
      <Spark x={62} y={82} scale={0.75} color={SOFT_PINK} delay={0.8} animate={animate} />
    </g>
  );
}

/** Scene 06 — Milestone: HSC 96% (celebrating on pedestal with glowing sheet) */
function SchoolHscScene({ animate }: { animate: boolean }) {
  return (
    <g>
      {/* Clean achievement pedestal */}
      <rect x="78" y="96" width="64" height="16" rx="4" fill="var(--stick-mid)" fillOpacity="0.6" stroke={SOFT_PINK} strokeWidth="1.5" />
      <text x="97" y="107.5" fontSize="9.5" fill={CHAMPAGNE} fontFamily="monospace">
        96%
      </text>

      {/* Joyful Stick Human jumping slightly on pedestal */}
      <motion.g
        animate={animate ? { y: [0, -5, 0] } : undefined}
        transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Head cx={110} cy={38} animate={animate} />
        <line x1="110" y1="48" x2="110" y2="74" stroke={CHAMPAGNE} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 110 74 L 98 96 M 110 74 L 122 96" stroke={CHAMPAGNE} strokeWidth="2.2" strokeLinecap="round" />

        {/* Celebratory raised arms */}
        <motion.path
          d="M 110 54 L 90 42 L 82 28"
          fill="none"
          stroke={CHAMPAGNE}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={animate ? { rotate: [0, -9, 0] } : undefined}
          style={{ originX: '110px', originY: '54px' }}
          transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.g
          style={{ originX: '110px', originY: '54px' }}
          animate={animate ? { rotate: [0, 8, 0] } : undefined}
          transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M 110 54 L 130 42 L 138 30" fill="none" stroke={CHAMPAGNE} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          {/* Little ribboned certificate card */}
          <rect x="134" y="20" width="16" height="14" rx="2.5" fill="var(--stick-card)" stroke={SOFT_PINK} strokeWidth="1.4" />
          <line x1="138" y1="26" x2="146" y2="26" stroke={CHAMPAGNE} strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="142" cy="31" r="1.8" fill={SOFT_PINK} />
        </motion.g>
      </motion.g>

      <Spark x={62} y={40} scale={1} color={SOFT_PINK} animate={animate} />
      <Spark x={168} y={44} scale={1.15} color={CHAMPAGNE} delay={0.5} animate={animate} />
      <Spark x={52} y={76} scale={0.7} color={CHAMPAGNE} delay={1.1} animate={animate} />
    </g>
  );
}

/** Scene 07 — Milestone: NPTEL Industry 4.0 & IIoT (connecting glowing IoT sensor nodes) */
function NptelIiotScene({ animate }: { animate: boolean }) {
  return (
    <g>
      {/* Connected IIoT network lines */}
      <motion.path
        d="M 122 58 L 154 36 M 122 58 L 174 62 M 122 58 L 154 84"
        stroke={SOFT_PINK}
        strokeWidth="1.6"
        strokeDasharray="4 4"
        animate={animate ? { strokeDashoffset: [0, -16] } : undefined}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
      />
      {/* Sensor nodes */}
      <circle cx="154" cy="36" r="7" fill="var(--stick-mid)" stroke={CHAMPAGNE} strokeWidth="1.5" />
      <circle cx="174" cy="62" r="8" fill="var(--stick-card)" stroke={SOFT_PINK} strokeWidth="1.6" />
      <circle cx="154" cy="84" r="6.5" fill="var(--stick-mid)" stroke={CHAMPAGNE} strokeWidth="1.5" />
      {/* Inner pulsing core */}
      <motion.circle
        cx="174"
        cy="62"
        r="3"
        fill={CHAMPAGNE}
        animate={animate ? { opacity: [0.4, 1, 0.4], scale: [0.85, 1.25, 0.85] } : undefined}
        style={{ originX: '174px', originY: '62px' }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Central wireless ring */}
      <motion.circle
        cx="122"
        cy="58"
        r="9"
        fill="none"
        stroke={CHAMPAGNE}
        strokeOpacity="0.6"
        strokeWidth="1.3"
        animate={animate ? { scale: [0.85, 1.35], opacity: [0.8, 0] } : undefined}
        style={{ originX: '122px', originY: '58px' }}
        transition={{ duration: 2.1, repeat: Infinity, ease: 'easeOut' }}
      />
      <circle cx="122" cy="58" r="4.5" fill={SOFT_PINK} />

      {/* Stick Human reaching to link the network */}
      <Head cx={72} cy={46} animate={animate} />
      <line x1="72" y1="56" x2="72" y2="87" stroke={CHAMPAGNE} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 72 87 L 60 112 M 72 87 L 84 112" stroke={CHAMPAGNE} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 72 64 L 58 76 L 63 86" fill="none" stroke={SOFT_PINK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <motion.path
        d="M 72 64 L 96 62 L 116 58"
        fill="none"
        stroke={CHAMPAGNE}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={
          animate
            ? {
                d: [
                  'M 72 64 L 96 62 L 116 58',
                  'M 72 64 L 98 59 L 118 58',
                  'M 72 64 L 96 62 L 116 58',
                ],
              }
            : undefined
        }
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <text x="143" y="21" fontSize="8.5" fill={SOFT_PINK} fontFamily="monospace">
        IIoT
      </text>
      <Spark x={98} y={32} scale={0.75} color={CHAMPAGNE} animate={animate} />
    </g>
  );
}

/** Scene 08 — Milestone: NCC 'B' & 'C' Certificates, Corporal (proud salute, beret, waving flag) */
function NccCorpScene({ animate }: { animate: boolean }) {
  return (
    <g>
      {/* Waving pennant flag behind cadet */}
      <line x1="158" y1="22" x2="158" y2="112" stroke={CHAMPAGNE} strokeWidth="2" strokeLinecap="round" />
      <motion.path
        d="M 158 26 Q 174 22 188 30 Q 174 42 158 44 Z"
        fill="var(--stick-rose)"
        fillOpacity="0.65"
        stroke={SOFT_PINK}
        strokeWidth="1.4"
        strokeLinejoin="round"
        animate={
          animate
            ? {
                d: [
                  'M 158 26 Q 174 22 188 30 Q 174 42 158 44 Z',
                  'M 158 26 Q 173 31 189 26 Q 173 39 158 44 Z',
                  'M 158 26 Q 174 22 188 30 Q 174 42 158 44 Z',
                ],
              }
            : undefined
        }
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Corporal Chevron badge floating cleanly */}
      <g transform="translate(52, 48)">
        <path d="M 0 0 L 8 7 L 16 0" fill="none" stroke={SOFT_PINK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 0 6 L 8 13 L 16 6" fill="none" stroke={CHAMPAGNE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Cadet Stick Human standing tall in salute */}
      <Head cx={106} cy={43} beret ponytail={false} animate={false} />
      <line x1="106" y1="53" x2="106" y2="87" stroke={CHAMPAGNE} strokeWidth="2.3" strokeLinecap="round" />
      <path d="M 106 87 L 98 112 M 106 87 L 114 112" stroke={CHAMPAGNE} strokeWidth="2.2" strokeLinecap="round" />
      {/* Left arm straight at attention */}
      <line x1="106" y1="60" x2="94" y2="84" stroke={SOFT_PINK} strokeWidth="2" strokeLinecap="round" />
      {/* Right arm smartly saluting */}
      <motion.path
        d="M 106 60 L 126 57 L 117 40"
        fill="none"
        stroke={CHAMPAGNE}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={animate ? { rotate: [0, -3, 0] } : undefined}
        style={{ originX: '106px', originY: '60px' }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      <Spark x={136} y={28} scale={0.85} color={CHAMPAGNE} animate={animate} />
      <Spark x={62} y={82} scale={0.65} color={SOFT_PINK} delay={0.9} animate={animate} />
    </g>
  );
}

/** Scene 09 — Milestone: Brassy Technologies Intern (storefront bag + animated jsPDF receipt gliding out) */
function BrassyInternScene({ animate }: { animate: boolean }) {
  return (
    <g>
      {/* Floating Receipt sheet gliding smoothly */}
      <motion.g
        animate={animate ? { y: [0, -7, 0] } : undefined}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="152" y="24" width="32" height="40" rx="4" fill="var(--stick-card)" stroke={CHAMPAGNE} strokeWidth="1.5" />
        <line x1="158" y1="34" x2="178" y2="34" stroke={SOFT_PINK} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="158" y1="41" x2="174" y2="41" stroke={CHAMPAGNE} strokeOpacity="0.7" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="158" y1="48" x2="171" y2="48" stroke={CHAMPAGNE} strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" />
        <text x="159" y="59" fontSize="7.5" fill={SOFT_PINK} fontFamily="monospace">
          PDF
        </text>
      </motion.g>

      {/* Studio desk & laptop */}
      <line x1="88" y1="88" x2="188" y2="88" stroke={SOFT_PINK} strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
      <path d="M 102 86 L 128 86 L 136 68 L 112 68 Z" fill="var(--stick-mid)" fillOpacity="0.55" stroke={CHAMPAGNE} strokeWidth="1.6" strokeLinejoin="round" />

      {/* Shopping bag icon on desk */}
      <rect x="156" y="70" width="20" height="16" rx="2.5" fill="var(--stick-rose)" fillOpacity="0.35" stroke={SOFT_PINK} strokeWidth="1.4" />
      <path d="M 161 70 Q 166 62 171 70" fill="none" stroke={CHAMPAGNE} strokeWidth="1.4" />

      {/* Stick Human gesturing from screen toward storefront & receipt */}
      <Head cx={68} cy={47} animate={animate} />
      <line x1="68" y1="57" x2="66" y2="87" stroke={CHAMPAGNE} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 66 87 L 56 112 M 66 87 L 78 112" stroke={CHAMPAGNE} strokeWidth="2.2" strokeLinecap="round" />
      {/* Typing arm */}
      <path d="M 67 66 L 86 78 L 106 82" fill="none" stroke={SOFT_PINK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      {/* Presenting arm */}
      <motion.path
        d="M 68 64 L 96 52 L 136 46"
        fill="none"
        stroke={CHAMPAGNE}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={animate ? { rotate: [0, -4, 0] } : undefined}
        style={{ originX: '68px', originY: '64px' }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />

      <Spark x={128} y={32} scale={0.85} color={CHAMPAGNE} animate={animate} />
      <Spark x={194} y={40} scale={0.7} color={SOFT_PINK} delay={0.9} animate={animate} />
    </g>
  );
}

export function StickStoryScene({
  scene,
  active = true,
  caption,
  className = '',
}: StickStorySceneProps) {
  const prefersReduced = useReducedMotion();
  const shouldAnimate = !prefersReduced;

  return (
    <figure className={`flex flex-col items-center ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-[22px] border transition-all duration-300 ${
          active
            ? 'border-pink/38 bg-burgundy-elevated/65 shadow-[0_18px_46px_-22px_rgba(242,169,190,0.45)]'
            : 'border-pink/16 bg-burgundy/40'
        }`}
      >
        <svg
          viewBox="0 0 220 124"
          className="w-full h-auto block"
          role="img"
          aria-label={caption ?? `Animated stick figure illustration for ${scene}`}
        >
          <defs>
            <radialGradient id={`halo-${scene}`} cx="50%" cy="54%" r="46%">
              <stop
                offset="0%"
                stopColor={active ? DUSTY_ROSE : 'var(--stick-mid)'}
                stopOpacity={active ? '0.42' : '0.24'}
              />
              <stop offset="100%" stopColor="var(--stick-fill)" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft ambient rose halo */}
          <ellipse cx="110" cy="66" rx="88" ry="48" fill={`url(#halo-${scene})`} />

          {/* Ground hairline */}
          <line
            x1="28"
            y1="112"
            x2="192"
            y2="112"
            stroke={SOFT_PINK}
            strokeOpacity="0.28"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {scene === 'foundation' && <FoundationScene animate={shouldAnimate} />}
          {scene === 'technology' && <TechnologyScene animate={shouldAnimate} />}
          {scene === 'exploring' && <ExploringScene animate={shouldAnimate} />}
          {scene === 'building' && <BuildingScene animate={shouldAnimate} />}
          {scene === 'tce-degree' && <TceDegreeScene animate={shouldAnimate} />}
          {scene === 'school-hsc' && <SchoolHscScene animate={shouldAnimate} />}
          {scene === 'nptel-iiot' && <NptelIiotScene animate={shouldAnimate} />}
          {scene === 'ncc-corp' && <NccCorpScene animate={shouldAnimate} />}
          {scene === 'brassy-intern' && <BrassyInternScene animate={shouldAnimate} />}
        </svg>
      </div>

      {caption && (
        <figcaption
          className={`mt-2.5 text-[11.5px] font-medium tracking-[0.01em] text-center transition-colors ${
            active ? 'text-pink' : 'text-champagne/52'
          }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
