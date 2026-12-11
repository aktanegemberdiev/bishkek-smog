import { Organs } from './Organs';
import { BODY_FILL, BODY_STROKE, CUE_STROKE, type FigureProps, type OrganLayout } from './types';

const LAYOUT: OrganLayout = {
  brain: { x: 120, y: 47, s: 1.0 },
  lungs: { x: 120, y: 131, s: 1.1 },
  heart: { x: 112, y: 144, s: 0.9 },
};

/** Upright, balanced adult silhouette with clean shoulder geometry. */
export function AdultFigure(props: FigureProps) {
  return (
    <svg viewBox="0 0 240 270" className="h-full w-full" role="img" aria-hidden strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="120" cy="263" rx="54" ry="5" fill="#0E1013" opacity="0.55" />
      <g fill={BODY_FILL} stroke={BODY_STROKE} strokeWidth="2" fillOpacity="0.95">
        {/* legs + shoes */}
        <rect x="94" y="178" width="24" height="80" rx="12" />
        <rect x="122" y="178" width="24" height="80" rx="12" />
        <rect x="89" y="249" width="33" height="11" rx="5.5" fill={BODY_STROKE} />
        <rect x="118" y="249" width="33" height="11" rx="5.5" fill={BODY_STROKE} />
        {/* arms */}
        <rect x="55" y="97" width="24" height="90" rx="12" />
        <rect x="161" y="97" width="24" height="90" rx="12" />
        {/* neck + torso + head */}
        <rect x="108" y="68" width="24" height="26" rx="9" />
        <rect x="76" y="86" width="88" height="110" rx="38" />
        <circle cx="120" cy="47" r="30" />
      </g>
      {/* hair + shirt neckline cue */}
      <path d="M90,45 A30,30 0 0 1 150,45 C142,34 98,34 90,45 Z" fill={BODY_STROKE} />
      <path d="M104,89 C110,100 130,100 136,89" fill="none" stroke={CUE_STROKE} strokeWidth="3" />
      <Organs layout={LAYOUT} {...props} />
    </svg>
  );
}
