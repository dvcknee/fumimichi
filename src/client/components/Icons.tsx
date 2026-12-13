interface IconProps {
  size?: number;
}

export function IconSun({ size = 15 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

export function IconMoon({ size = 15 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export function IconVolume({ size = 15 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

export function IconLock({ size = 14 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="1" ry="1" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

export function IconBook({ size = 15 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

export function IconPath({ size = 15 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="6" cy="19" r="3" />
      <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
      <circle cx="18" cy="5" r="3" />
    </svg>
  );
}

export function IconLayers({ size = 15 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

export function IconHome({ size = 15 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9l9-7 9 7v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
      <polyline points="9 21 9 12 15 12 15 21" />
    </svg>
  );
}

export function IconUser({ size = 15 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function IconExam({ size = 15 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="3" width="16" height="18" rx="1.5" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </svg>
  );
}

export function HankoSeal({ stars, animate = false }: { stars: 0 | 1 | 2 | 3; animate?: boolean }) {
  if (stars === 0) {
    return (
      <span className="hanko-stamp unstamped" title="Chưa đóng dấu hoàn thành">
        未
      </span>
    );
  }
  const kanji = stars === 3 ? '極' : stars === 2 ? '良' : '可';
  const title =
    stars === 3
      ? 'Ấn Tinh thông (3/3 - Đạt 100%)'
      : stars === 2
        ? 'Ấn Khá (2/3 - Đạt >= 85%)'
        : 'Ấn Đạt chuẩn qua bài (1/3)';
  const classes = ['hanko-stamp', stars === 3 ? 'mastered' : '', animate ? 'stamped-animate' : '']
    .filter(Boolean)
    .join(' ');
  return (
    <span className={classes} title={title} aria-label={title}>
      {kanji}
    </span>
  );
}

const PLUM_BLOSSOM_COORDS: ReadonlyArray<readonly [number, number]> = [
  [88, 36],
  [128, 28],
  [108, 21],
  [73, 47],
  [145, 41],
  [116, 43],
];

const PLUM_BUD_COORDS: ReadonlyArray<readonly [number, number]> = [
  [92, 40],
  [125, 33],
  [106, 26],
];

export function SumiBranch({ stage }: { stage: 1 | 2 | 3 | 4 | 5 | 6 }) {
  const activeBlossoms =
    stage === 6 ? PLUM_BLOSSOM_COORDS : stage === 5 ? PLUM_BLOSSOM_COORDS.slice(0, 3) : [];
  const activeBuds =
    stage === 4 ? PLUM_BUD_COORDS : stage === 5 ? PLUM_BLOSSOM_COORDS.slice(3, 5) : [];

  return (
    <svg
      viewBox="0 0 220 118"
      fill="none"
      className="bonsai-svg"
      aria-hidden="true"
    >
      {/* Enso calligraphic circle in background */}
      <circle
        cx="110"
        cy="54"
        r="43"
        stroke="var(--border)"
        strokeWidth="1.2"
        strokeDasharray="94 15"
      />

      {/* Artist vermilion Hanko stamp in upper-right corner */}
      <g transform="translate(188 10)">
        <rect
          x="0"
          y="0"
          width="18"
          height="18"
          rx="1.5"
          stroke="var(--danger)"
          strokeWidth="1.3"
        />
        <text
          x="9"
          y="13.5"
          textAnchor="middle"
          fill="var(--danger)"
          fontSize="11.5"
          fontWeight="700"
          className="jp-serif"
        >
          文
        </text>
      </g>

      {/* Ceramic Bonsai pot & moss mound */}
      <ellipse cx="110" cy="108" rx="46" ry="3.5" fill="var(--border)" opacity="0.55" />
      <path
        d="M74 92H146L138 106H82Z"
        fill="var(--accent)"
        opacity="0.88"
        stroke="var(--ink-rule)"
        strokeWidth="1.3"
      />
      <rect
        x="70"
        y="89"
        width="80"
        height="4"
        rx="1"
        fill="var(--surface)"
        stroke="var(--ink-rule)"
        strokeWidth="1.3"
      />
      <path d="M78 89Q110 79 142 89Z" fill="var(--success)" opacity="0.74" />

      <g className="bonsai-sway-group">
        {stage === 1 && (
          <>
            <ellipse cx="110" cy="85" rx="5.5" ry="3.8" fill="var(--ink-rule)" />
            <path
              d="M110 84Q111 71 117 65"
              stroke="var(--success)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M116 66C110 62 106 66 111 70C114 71 116 68 116 66Z"
              fill="var(--success)"
            />
            <path
              d="M117 65C123 60 127 65 121 69C118 70 117 67 117 65Z"
              fill="var(--accent)"
            />
          </>
        )}

        {stage >= 2 && (
          <path
            d="M108 86C104 72 98 62 106 48C110 41 114 36 111 27"
            stroke="var(--ink-rule)"
            strokeWidth={stage >= 3 ? '4.4' : '3'}
            strokeLinecap="round"
          />
        )}

        {stage === 2 && (
          <>
            <path
              d="M106 53C96 49 93 41 99 38C104 40 107 47 106 53Z"
              fill="var(--success)"
            />
            <path
              d="M111 33C120 28 124 34 118 39C114 41 111 37 111 33Z"
              fill="var(--accent)"
            />
          </>
        )}

        {stage >= 3 && (
          <>
            <path
              d="M104 58C92 53 82 49 74 47"
              stroke="var(--ink-rule)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M108 44C121 39 132 39 143 41"
              stroke="var(--ink-rule)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <ellipse cx="77" cy="45" rx="16" ry="7" fill="var(--success)" opacity="0.78" />
            <ellipse cx="140" cy="39" rx="17" ry="7" fill="var(--accent)" opacity="0.78" />
          </>
        )}

        {stage >= 4 && (
          <>
            <ellipse cx="109" cy="25" rx="22" ry="9" fill="var(--success)" opacity="0.85" />
            <ellipse cx="93" cy="36" rx="15" ry="6.5" fill="var(--accent)" opacity="0.76" />
          </>
        )}

        {activeBuds.map(([cx, cy]) => (
          <circle
            key={`bud-${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="2.6"
            fill="var(--danger)"
            opacity="0.9"
          />
        ))}

        {activeBlossoms.map(([cx, cy]) => (
          <g key={`blossom-${cx}-${cy}`} transform={`translate(${cx} ${cy})`}>
            <circle cx="0" cy="-4.2" r="3.1" fill="var(--danger)" />
            <circle cx="4" cy="-1.2" r="3.1" fill="var(--danger)" />
            <circle cx="2.5" cy="3.5" r="3.1" fill="var(--danger)" />
            <circle cx="-2.5" cy="3.5" r="3.1" fill="var(--danger)" />
            <circle cx="-4" cy="-1.2" r="3.1" fill="var(--danger)" />
            <circle cx="0" cy="0" r="1.6" fill="var(--surface)" />
          </g>
        ))}
      </g>

      {stage === 6 && (
        <ellipse
          className="bonsai-petal-drift"
          cx="152"
          cy="52"
          rx="3"
          ry="1.8"
          fill="var(--danger)"
        />
      )}
    </svg>
  );
}
