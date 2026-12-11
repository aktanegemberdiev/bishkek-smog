import type { ReactNode } from 'react';

/**
 * Three cohesive 56×56 duotone icons: a line layer (currentColor) and a soft
 * tinted fill layer in the card's accent.
 */
interface IconProps {
  accent: string;
  className?: string;
}

function Frame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 56 56"
      width="56"
      height="56"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
      className={className}
    >
      {children}
    </svg>
  );
}

/** 1 — an open window letting a smog cloud into a bedroom (pillow below). */
export function WindowTrapIcon({ accent, className }: IconProps) {
  return (
    <Frame className={className}>
      <rect x="13" y="5" width="30" height="31" rx="4" />
      <path d="M13 20.5h30M28 5v15.5" strokeOpacity="0.55" />
      <path
        d="M19.5 32a5 5 0 0 1 .3-10A7.5 7.5 0 0 1 34 20.5 5.75 5.75 0 0 1 35 32z"
        fill={accent}
        fillOpacity="0.28"
        stroke={accent}
      />
      <path d="M24 38.5v2M30 39.5v2.5M36 38v2" stroke={accent} strokeOpacity="0.8" />
      <rect x="9" y="45" width="38" height="7" rx="3.5" fill={accent} fillOpacity="0.18" />
    </Frame>
  );
}

/** 2 — surgical mask vs. a tiny PM2.5 particle slipping straight through. */
export function MaskTrapIcon({ accent, className }: IconProps) {
  return (
    <Frame className={className}>
      <path
        d="M10 22c0-2.2 1.8-4 4-4h20c2.2 0 4 1.8 4 4v9c0 6-5 10-14 10S10 37 10 31z"
        fill={accent}
        fillOpacity="0.18"
      />
      <path d="M17 25h14M16 29.5h16M17 34h14" strokeOpacity="0.6" />
      <path d="M10 24C5 24 4 29 7 33M38 24c5 0 6 5 3 9" strokeOpacity="0.55" />
      <path d="M52 10 33 29" stroke={accent} strokeDasharray="1 4.5" />
      <circle cx="48" cy="14" r="3" fill={accent} stroke={accent} />
      <path d="M31 31l-4 4" stroke={accent} strokeDasharray="1 4.5" />
    </Frame>
  );
}

/** 3 — Chuy valley basin ringed by mountains, a warm-air inversion lid trapping the smoke. */
export function BasinTrapIcon({ accent, className }: IconProps) {
  return (
    <Frame className={className}>
      <g transform="translate(0 6)">
        <path d="M17 21C21 29 24 38 28 38S35 29 39 21Z" fill={accent} fillOpacity="0.2" stroke="none" />
        <path d="M3 24L11 12L17 21C21 29 24 38 28 38S35 29 39 21L45 12L53 24" />
        <rect x="7" y="1" width="42" height="5" rx="2.5" fill={accent} fillOpacity="0.3" stroke={accent} />
        <path d="M21 9l2 2.5 2-2.5M31 9l2 2.5 2-2.5" stroke={accent} strokeOpacity="0.7" />
        <path d="M20 26q2.5-3 5 0t5 0t5 0M23 32q2.5-3 5 0t5 0" stroke={accent} strokeOpacity="0.9" />
      </g>
    </Frame>
  );
}
