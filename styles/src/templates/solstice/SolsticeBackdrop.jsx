const STARS = [
  [3, 8, 1.4], [7, 19, 0.9], [11, 5, 1.2], [15, 29, 1.0], [18, 14, 1.6],
  [22, 34, 0.9], [26, 7, 1.1], [29, 22, 1.4], [33, 41, 0.8], [36, 12, 1.3],
  [40, 27, 0.9], [43, 5, 1.5], [47, 18, 1.1], [50, 35, 0.9], [54, 10, 1.2],
  [58, 24, 1.0], [62, 6, 1.3], [66, 16, 0.9], [70, 8, 1.1], [74, 21, 1.0],
  [78, 11, 1.4], [82, 26, 0.9], [86, 9, 1.2], [90, 19, 1.5], [95, 7, 1.1],
  [5, 42, 0.8], [13, 48, 1.0], [21, 52, 0.9], [27, 45, 1.2], [34, 58, 0.8],
  [41, 49, 1.1], [48, 44, 0.9], [52, 56, 1.0], [56, 39, 1.2], [60, 51, 0.8],
  [93, 34, 1.1], [97, 29, 0.9], [88, 39, 1.0], [92, 46, 0.8], [8, 31, 0.9],
  [17, 21, 1.2], [24, 15, 1.1], [31, 31, 0.8], [38, 37, 1.0], [45, 29, 1.2],
  [51, 14, 1.4], [55, 28, 0.9], [63, 21, 0.8], [76, 15, 1.2], [84, 17, 1.0],
  [10, 13, 1.0], [20, 4, 1.1], [32, 16, 0.9], [49, 25, 1.1], [59, 12, 1.3],
  [69, 4, 1.0], [80, 5, 1.2], [96, 18, 1.0], [4, 24, 0.8], [46, 52, 0.9],
  [39, 62, 0.9], [49, 63, 1.1], [57, 60, 0.9], [25, 61, 1.0], [16, 62, 0.8],
]

const FLARE_STARS = [
  { x: 52, y: 120, s: 24 },
  { x: 376, y: 58, s: 18 },
  { x: 422, y: 214, s: 22 },
  { x: 604, y: 108, s: 26 },
  { x: 706, y: 146, s: 16 },
  { x: 1408, y: 102, s: 28 },
  { x: 1188, y: 42, s: 16 },
]

const GRID_HORIZON_LINES = [202, 208, 216, 226, 238, 253, 272, 295, 322]
const GRID_LEFT_RAYS = [
  [688, -120], [662, 120], [634, 310], [602, 470], [566, 610], [520, 730],
]
const GRID_RIGHT_RAYS = [
  [752, 1560], [778, 1320], [806, 1130], [838, 970], [874, 830], [920, 710],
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
            <stop offset="0%" stopColor="#040404" />
            <stop offset="40%" stopColor="#0a0705" />
            <stop offset="72%" stopColor="#3c1e09" />
            <stop offset="88%" stopColor="#753d0f" />
            <stop offset="100%" stopColor="#140c06" />
          </linearGradient>

          <radialGradient id="solFlareGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="28%" stopColor="#dbeafe" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#dbeafe" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="solSunBack" cx="62%" cy="62%" r="28%">
            <stop offset="0%" stopColor="#ffca45" stopOpacity="0.95" />
            <stop offset="30%" stopColor="#e5871e" stopOpacity="0.65" />
            <stop offset="68%" stopColor="#7a3409" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0a0705" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1440" height="760" fill="url(#solSkyGrad)" />
        <rect width="1440" height="760" fill="url(#solSunBack)" />

        {STARS.map(([x, y, r]) => (
          <circle
            key={`${x}-${y}`}
            cx={x * 14.4}
            cy={y * 7.4}
            r={r}
            fill={x % 3 === 0 ? '#f6d194' : '#f6efe4'}
            opacity={0.42 + (x % 5) * 0.12}
          />
        ))}

        {FLARE_STARS.map((star) => (
          <g
            key={`${star.x}-${star.y}`}
            transform={`translate(${star.x}, ${star.y})`}
          >
            <circle r={star.s * 0.65} fill="url(#solFlareGlow)" opacity="0.7" />
            <rect
              x={-star.s}
              y={-0.8}
              width={star.s * 2}
              height="1.6"
              fill="#ffffff"
              opacity="0.9"
            />
            <rect
              x={-0.8}
              y={-star.s}
              width="1.6"
              height={star.s * 2}
              fill="#ffffff"
              opacity="0.9"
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
          <linearGradient id="solGridLine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#fde68a" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
          </linearGradient>

          <linearGradient id="solFloorBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a1007" />
            <stop offset="100%" stopColor="#040303" />
          </linearGradient>

          <linearGradient id="solCenterRoad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#f6efe4" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Jagged black mountain ridges overlapping in front of the eclipsed planet */}
        <path
          d="M-30 202 L-30 164 L265 164 L288 132 L318 146 L350 100 L388 128 L434 136 L456 82 L470 14 L488 102 L528 144 L575 148 L612 116 L652 98 L684 128 L742 142 L794 122 L840 148 L876 114 L904 32 L928 2 L958 36 L990 66 L1022 88 L1068 98 L1112 124 L1178 70 L1220 88 L1266 114 L1320 92 L1382 84 L1470 72 L1470 202 Z"
          fill="#060403"
          style={{
            transform: `translate(${offset.x * 0.5}px, ${offset.y * 0.2}px)`,
            transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />

        {/* Glossy dark perspective floor */}
        <rect y="202" width="1440" height="138" fill="url(#solFloorBg)" />

        {GRID_HORIZON_LINES.map((yPos, idx) => (
          <line
            key={yPos}
            x1="0"
            y1={yPos}
            x2="1440"
            y2={yPos}
            stroke="url(#solGridLine)"
            strokeWidth={idx > 5 ? 1.5 : 1.1}
            opacity={0.75 + idx * 0.03}
          />
        ))}

        {GRID_LEFT_RAYS.map(([topX, bottomX]) => (
          <line
            key={`l-${topX}`}
            x1={topX}
            y1="202"
            x2={bottomX}
            y2="340"
            stroke="#f5efe6"
            strokeWidth="1.25"
            opacity="0.86"
          />
        ))}

        {GRID_RIGHT_RAYS.map(([topX, bottomX]) => (
          <line
            key={`r-${topX}`}
            x1={topX}
            y1="202"
            x2={bottomX}
            y2="340"
            stroke="#f5efe6"
            strokeWidth="1.25"
            opacity="0.86"
          />
        ))}

        {/* Iconic white vanishing center path strip */}
        <polygon
          points="716,202 724,202 742,340 698,340"
          fill="url(#solCenterRoad)"
        />
      </svg>
    </div>
  )
}
