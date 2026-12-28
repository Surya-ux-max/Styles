const STARS = [
  [3, 8, 1.3, 0], [7, 19, 0.8, 1], [11, 5, 1.1, 2], [15, 29, 0.9, 0], [18, 14, 1.4, 3],
  [22, 34, 0.8, 1], [26, 7, 1.0, 2], [29, 22, 1.3, 0], [33, 41, 0.7, 3], [36, 12, 1.2, 1],
  [40, 27, 0.8, 2], [43, 5, 1.4, 0], [47, 18, 1.0, 3], [50, 35, 0.8, 1], [54, 10, 1.1, 2],
  [58, 24, 0.9, 0], [62, 6, 1.2, 3], [66, 16, 0.8, 1], [70, 8, 1.0, 2], [74, 21, 0.9, 0],
  [78, 11, 1.3, 3], [82, 26, 0.8, 1], [86, 9, 1.1, 2], [90, 19, 1.4, 0], [95, 7, 1.0, 3],
  [5, 42, 0.7, 1], [13, 48, 0.9, 2], [21, 52, 0.8, 0], [27, 45, 1.1, 3], [34, 58, 0.7, 1],
  [41, 49, 1.0, 2], [48, 44, 0.8, 0], [52, 56, 0.9, 3], [56, 39, 1.1, 1], [60, 51, 0.7, 2],
  [93, 34, 1.0, 0], [97, 29, 0.8, 3], [88, 39, 0.9, 1], [92, 46, 0.7, 2], [8, 31, 0.8, 0],
  [17, 21, 1.1, 3], [24, 15, 1.0, 1], [31, 31, 0.7, 2], [38, 37, 0.9, 0], [45, 29, 1.1, 3],
  [51, 14, 1.3, 1], [55, 28, 0.8, 2], [63, 21, 0.7, 0], [76, 15, 1.1, 3], [84, 17, 0.9, 1],
]

const FLARE_STARS = [
  { x: 96, y: 128, s: 18 },
  { x: 422, y: 196, s: 16 },
  { x: 604, y: 102, s: 22 },
  { x: 1348, y: 112, s: 20 },
]

const GRID_HORIZON_LINES = [202, 209, 218, 229, 243, 260, 282, 310]
const GRID_LEFT_RAYS = [
  [688, -140], [662, 110], [634, 305], [602, 465], [564, 608], [516, 728],
]
const GRID_RIGHT_RAYS = [
  [752, 1580], [778, 1330], [806, 1135], [838, 975], [876, 832], [924, 712],
]

export function SolsticeBackdrop() {
  return (
    <div className="sol-backdrop-wrap" aria-hidden="true">
      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMax slice"
        className="sol-backdrop-svg"
      >
        <defs>
          <linearGradient id="solSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#040304" />
            <stop offset="38%" stopColor="#0a0604" />
            <stop offset="68%" stopColor="#2c1306" />
            <stop offset="86%" stopColor="#662d0c" />
            <stop offset="100%" stopColor="#120905" />
          </linearGradient>

          <radialGradient id="solFlareGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff7ed" stopOpacity="1" />
            <stop offset="32%" stopColor="#fdba74" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#d96b27" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="solSunBack" cx="63%" cy="61%" r="32%">
            <stop offset="0%" stopColor="#ffd78a" stopOpacity="0.92" />
            <stop offset="28%" stopColor="#d96b27" stopOpacity="0.58" />
            <stop offset="66%" stopColor="#6b2809" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0a0604" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="solLeftMist" cx="14%" cy="76%" r="36%">
            <stop offset="0%" stopColor="#5c260a" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#040304" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1440" height="760" fill="url(#solSkyGrad)" />
        <rect width="1440" height="760" fill="url(#solSunBack)" />
        <rect width="1440" height="760" fill="url(#solLeftMist)" />

        {STARS.map(([x, y, r, phase]) => (
          <circle
            key={`${x}-${y}`}
            cx={x * 14.4}
            cy={y * 7.4}
            r={r}
            fill={x % 3 === 0 ? '#f6d194' : '#f6efe4'}
            className={`sol-star sol-star-p${phase}`}
          />
        ))}

        {FLARE_STARS.map((star) => (
          <g
            key={`${star.x}-${star.y}`}
            transform={`translate(${star.x}, ${star.y})`}
            className="sol-flare-star"
          >
            <circle r={star.s * 0.72} fill="url(#solFlareGlow)" opacity="0.65" />
            <rect
              x={-star.s}
              y={-0.6}
              width={star.s * 2}
              height="1.2"
              fill="#fff7ed"
              opacity="0.88"
            />
            <rect
              x={-0.6}
              y={-star.s}
              width="1.2"
              height={star.s * 2}
              fill="#fff7ed"
              opacity="0.88"
            />
          </g>
        ))}
      </svg>
    </div>
  )
}

export function SolsticeHorizonFloor({ offset }) {
  return (
    <div className="sol-floor-overlay" aria-hidden="true">
      <svg
        viewBox="0 0 1440 340"
        preserveAspectRatio="xMidYMax slice"
        className="sol-floor-svg"
      >
        <defs>
          <linearGradient id="solGridFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5a453" stopOpacity="0.82" />
            <stop offset="55%" stopColor="#d96b27" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#d96b27" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="solFloorBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#140b06" />
            <stop offset="58%" stopColor="#090605" />
            <stop offset="100%" stopColor="#070606" />
          </linearGradient>

          <radialGradient id="solHorizonPool" cx="50%" cy="0%" r="48%">
            <stop offset="0%" stopColor="#d96b27" stopOpacity="0.4" />
            <stop offset="60%" stopColor="#5c260a" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#070606" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="solCenterRoad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff7ed" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#f5a453" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#070606" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="solRayFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f6efe4" stopOpacity="0.72" />
            <stop offset="60%" stopColor="#d96b27" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#070606" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Distant softer haze ridge for atmospheric depth */}
        <path
          d="M-30 202 L-30 156 L180 148 L310 120 L435 138 L585 96 L725 134 L865 82 L1010 118 L1190 76 L1360 112 L1470 86 L1470 202 Z"
          fill="#1b0e07"
          opacity="0.72"
          style={{
            transform: `translate(${offset.x * 0.25}px, ${offset.y * 0.12}px)`,
            transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />

        {/* Primary jagged obsidian mountain peaks overlapping in front of the planet */}
        <path
          d="M-30 202 L-30 166 L265 166 L288 134 L318 148 L350 102 L388 130 L434 138 L456 86 L470 22 L488 106 L528 146 L575 150 L612 118 L652 100 L684 130 L742 144 L794 124 L840 150 L876 116 L904 38 L928 10 L958 44 L990 72 L1022 92 L1068 102 L1112 126 L1178 74 L1220 92 L1266 116 L1320 94 L1382 86 L1470 76 L1470 202 Z"
          fill="#060403"
          style={{
            transform: `translate(${offset.x * 0.55}px, ${offset.y * 0.2}px)`,
            transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />

        {/* Seamless dark perspective floor fading into the page ground */}
        <rect y="202" width="1440" height="138" fill="url(#solFloorBg)" />
        <rect y="202" width="1440" height="138" fill="url(#solHorizonPool)" />

        {/* Subtle glowing horizon ridge line */}
        <line x1="0" y1="202" x2="1440" y2="202" stroke="#f5a453" strokeWidth="1.2" opacity="0.6" />

        {GRID_HORIZON_LINES.map((yPos, idx) => (
          <line
            key={yPos}
            x1="0"
            y1={yPos}
            x2="1440"
            y2={yPos}
            stroke="#f5a453"
            strokeWidth="1"
            opacity={Math.max(0.08, 0.62 - idx * 0.08)}
          />
        ))}

        {GRID_LEFT_RAYS.map(([topX, bottomX]) => (
          <line
            key={`l-${topX}`}
            x1={topX}
            y1="202"
            x2={bottomX}
            y2="340"
            stroke="url(#solRayFade)"
            strokeWidth="1.15"
          />
        ))}

        {GRID_RIGHT_RAYS.map(([topX, bottomX]) => (
          <line
            key={`r-${topX}`}
            x1={topX}
            y1="202"
            x2={bottomX}
            y2="340"
            stroke="url(#solRayFade)"
            strokeWidth="1.15"
          />
        ))}

        {/* Fading luminous center path line */}
        <polygon
          points="717,202 723,202 742,340 698,340"
          fill="url(#solCenterRoad)"
        />
      </svg>
    </div>
  )
}
