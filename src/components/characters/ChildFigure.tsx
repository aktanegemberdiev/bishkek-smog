import { Organs } from './Organs';
import { BODY_FILL, BODY_STROKE, CUE_STROKE, type FigureProps, type OrganLayout } from './types';

const LAYOUT: OrganLayout = {
  brain: { x: 120, y: 88, s: 1.15 },
  lungs: { x: 120, y: 164, s: 0.95 },
  heart: { x: 113, y: 176, s: 0.75 },
};

/** Smaller, lighter frame, larger head-to-shoulder ratio, hoodie + backpack cues. */
export function ChildFigure(props: FigureProps) {
  return (
    <svg viewBox="0 0 240 270" className="h-full w-full" role="img" aria-hidden strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="120" cy="263" rx="40" ry="5" fill="#0E1013" opacity="0.55" />
      {/* backpack peeking out behind the body */}
      <rect x="78" y="124" width="84" height="76" rx="24" fill="#262C37" stroke={BODY_STROKE} strokeWidth="2" />
      <g fill={BODY_FILL} stroke={BODY_STROKE} strokeWidth="2" fillOpacity="0.95">
        {/* legs + shoes */}
        <rect x="98" y="204" width="21" height="52" rx="10.5" />
        <rect x="121" y="204" width="21" height="52" rx="10.5" />
        <rect x="93" y="248" width="30" height="11" rx="5.5" fill={BODY_STROKE} />
        <rect x="117" y="248" width="30" height="11" rx="5.5" fill={BODY_STROKE} />
        {/* arms */}
        <rect x="68" y="138" width="20" height="64" rx="10" />
        <rect x="152" y="138" width="20" height="64" rx="10" />
        {/* neck + torso + head */}
        <rect x="109" y="114" width="22" height="20" rx="8" />
        <rect x="86" y="128" width="68" height="86" rx="30" />
        <circle cx="120" cy="86" r="37" />
      </g>
      {/* hair */}
      <path d="M83,82 A37,37 0 0 1 157,82 C146,66 94,66 83,82 Z" fill={BODY_STROKE} />
      {/* hoodie hood + drawstrings, backpack straps */}
      <g fill="none" stroke={CUE_STROKE} strokeWidth="3">
        <path d="M94,128 C98,150 142,150 146,128" />
        <path d="M112,148 L111,162 M128,148 L129,162" />
        <path d="M97,134 L97,182 M143,134 L143,182" />
      </g>
      <Organs layout={LAYOUT} {...props} />
    </svg>
  );
}
