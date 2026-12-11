import { Organs } from './Organs';
import { BODY_FILL, BODY_STROKE, CUE_STROKE, type FigureProps, type OrganLayout } from './types';

const LAYOUT: OrganLayout = {
  brain: { x: 125, y: 46, s: 0.74 },
  vesselEnd: { x: 125, y: 96 },
  lungs: { x: 120, y: 132, s: 1.05 },
  heart: { x: 112, y: 144, s: 0.85 },
};

/** Gently stooped silhouette with hair bun, glasses, cardigan and a cane. */
export function SeniorFigure(props: FigureProps) {
  return (
    <svg viewBox="0 0 240 270" className="h-full w-full" role="img" aria-hidden strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="120" cy="263" rx="52" ry="5" fill="#0E1013" opacity="0.55" />
      {/* legs + shoes (upright) */}
      <g fill={BODY_FILL} stroke={BODY_STROKE} strokeWidth="2" fillOpacity="0.95">
        <rect x="95" y="180" width="23" height="78" rx="11.5" />
        <rect x="122" y="180" width="23" height="78" rx="11.5" />
        <rect x="90" y="249" width="32" height="11" rx="5.5" fill={BODY_STROKE} />
        <rect x="118" y="249" width="32" height="11" rx="5.5" fill={BODY_STROKE} />
      </g>
      {/* cane */}
      <path d="M186,168 L186,257" fill="none" stroke="#6B7280" strokeWidth="4.5" />
      <path d="M186,168 C186,154 168,154 168,166" fill="none" stroke="#6B7280" strokeWidth="4.5" />

      {/* upper body leans forward from the hips */}
      <g transform="rotate(7 120 192)">
        <g fill={BODY_FILL} stroke={BODY_STROKE} strokeWidth="2" fillOpacity="0.95">
          <rect x="57" y="100" width="23" height="88" rx="11.5" />
          <rect x="160" y="100" width="23" height="88" rx="11.5" />
          <rect x="78" y="90" width="84" height="106" rx="34" />
        </g>
        {/* cardigan: V-neck, placket, buttons, cuffs */}
        <g fill="none" stroke={CUE_STROKE} strokeWidth="3">
          <path d="M103,94 L120,130 L137,94" />
          <path d="M120,130 L120,194" />
          <path d="M60,176 L77,176 M163,176 L180,176" />
        </g>
        <g fill={CUE_STROKE}>
          <circle cx="120" cy="148" r="2.6" />
          <circle cx="120" cy="164" r="2.6" />
          <circle cx="120" cy="180" r="2.6" />
        </g>
        {/* head, tilted slightly forward */}
        <g transform="translate(5 10)">
          <g fill={BODY_FILL} stroke={BODY_STROKE} strokeWidth="2" fillOpacity="0.95">
            <rect x="108" y="66" width="24" height="26" rx="9" />
            <circle cx="120" cy="50" r="29" />
          </g>
          {/* grey hair cap + bun */}
          <path d="M91,48 A29,29 0 0 1 149,48 C141,36 99,36 91,48 Z" fill="#6B7280" />
          <circle cx="120" cy="19" r="10" fill="#6B7280" stroke={BODY_STROKE} strokeWidth="2" />
        </g>
        <Organs layout={LAYOUT} {...props} />
        {/* glasses sit on top of the organ layer so the age cue stays readable */}
        <g transform="translate(5 10)" fill="none" stroke="#9CA3AF" strokeWidth="2.2">
          <circle cx="108" cy="56" r="8" />
          <circle cx="132" cy="56" r="8" />
          <path d="M116,56 L124,56" />
        </g>
      </g>
    </svg>
  );
}
