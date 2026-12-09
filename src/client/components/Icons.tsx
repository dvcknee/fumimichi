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
        : 'Ấn Đạt (1/3 - Đạt >= 80%)';
  const classes = ['hanko-stamp', stars === 3 ? 'mastered' : '', animate ? 'stamped-animate' : '']
    .filter(Boolean)
    .join(' ');
  return (
    <span className={classes} title={title} aria-label={title}>
      {kanji}
    </span>
  );
}

export function SumiBranch({ stage }: { stage: 1 | 2 | 3 | 4 | 5 | 6 }) {
  return (
    <svg width="56" height="64" viewBox="0 0 56 64" fill="none" aria-hidden="true">
      {/* Ground ink stroke */}
      <path d="M12 58H44" stroke="var(--border)" strokeWidth="1.5" strokeLinecap="round" />
      {/* Seed / Root base */}
      <circle cx="28" cy="54" r="3" fill="var(--ink-rule)" />
      {stage >= 2 && (
        <path d="M28 54V34" stroke="var(--ink-rule)" strokeWidth="2.2" strokeLinecap="round" />
      )}
      {stage >= 3 && (
        <>
          <path d="M28 36V18" stroke="var(--ink-rule)" strokeWidth="2" strokeLinecap="round" />
          <path d="M28 38C21 35 16 29 18 22C23 23 27 29 28 38Z" fill="var(--accent)" opacity="0.85" />
        </>
      )}
      {stage >= 4 && (
        <>
          <path d="M28 30L39 21" stroke="var(--ink-rule)" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M28 27C35 24 40 17 38 10C32 12 28 19 28 27Z" fill="var(--success)" opacity="0.85" />
        </>
      )}
      {stage >= 5 && (
        <path d="M27 20C21 17 18 11 20 6C25 8 27 13 27 20Z" fill="var(--success)" opacity="0.9" />
      )}
      {stage >= 6 && (
        <circle cx="40" cy="19" r="4.2" fill="var(--danger)" />
      )}
    </svg>
  );
}
