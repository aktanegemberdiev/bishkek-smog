import { useId, type CSSProperties } from 'react';
import { BRONCHI, LUNGS_H, LUNGS_W, LUNG_LEFT, LUNG_RIGHT, VESSELS } from '../utils/lungsShape';

export type LungStage = 0 | 1 | 2 | 3;

interface StageLook {
  /** Lobe fill. */
  lobe: string;
  /** Bronchi stroke (pink → red). */
  bronchi: string;
  /** Strength of the ash/soot overlay on the lower lobes, 0..1. */
  soot: number;
  /** Breathing cycle in seconds and peak scale. */
  breathDur: number;
  breathScale: number;
  /** Background glow. */
  glow: string;
}

const LOOK: Record<LungStage, StageLook> = {
  0: { lobe: '#F4978E', bronchi: '#F9C5BE', soot: 0, breathDur: 5.2, breathScale: 1.085, glow: '#F4978E' },
  1: { lobe: '#E58F8D', bronchi: '#E8665C', soot: 0.34, breathDur: 4.4, breathScale: 1.07, glow: '#C98A86' },
  2: { lobe: '#A57779', bronchi: '#D1453F', soot: 0.62, breathDur: 3.4, breathScale: 1.052, glow: '#7A5E62' },
  3: { lobe: '#4A4448', bronchi: '#EF4444', soot: 0.88, breathDur: 2.7, breathScale: 1.04, glow: '#EF4444' },
};

/** Custom flat-editorial lungs that darken, redden and breathe harder with every winter. */
export function LungsIllustration({ stage }: { stage: LungStage }) {
  const uid = useId().replace(/:/g, '');
  const look = LOOK[stage];
  const breathe = { '--breathe-dur': `${look.breathDur}s`, '--breathe-scale': look.breathScale } as CSSProperties;
  const ease = 'transition-all duration-700 ease-out';

  return (
    <svg viewBox={`0 0 ${LUNGS_W} ${LUNGS_H}`} className="h-full w-full" role="img" aria-hidden strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <radialGradient id={`glow-${uid}`} cx="50%" cy="52%" r="52%">
          <stop offset="0%" stopColor={look.glow} stopOpacity="0.32" />
          <stop offset="100%" stopColor={look.glow} stopOpacity="0" />
        </radialGradient>
        {/* ash settles in the lower lobes first */}
        <linearGradient id={`soot-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.3" stopColor="#2A2C33" stopOpacity="0" />
          <stop offset="1" stopColor="#2A2C33" stopOpacity="1" />
        </linearGradient>
        <clipPath id={`clip-${uid}`}>
          <path d={LUNG_RIGHT} />
          <path d={LUNG_LEFT} />
        </clipPath>
      </defs>

      <rect width={LUNGS_W} height={LUNGS_H} fill={`url(#glow-${uid})`} className={ease} />

      <g className="organ-anim animate-breathe" style={breathe}>
        {/* lobes */}
        <g className={ease} style={{ fill: look.lobe }}>
          <path d={LUNG_RIGHT} />
          <path d={LUNG_LEFT} />
        </g>

        {/* soot, clipped to the lobes */}
        <g clipPath={`url(#clip-${uid})`}>
          <rect
            x="0"
            y="60"
            width={LUNGS_W}
            height="210"
            fill={`url(#soot-${uid})`}
            className={ease}
            style={{ opacity: look.soot }}
          />
        </g>

        {/* lobe fissures */}
        <g fill="none" stroke="#0E1013" strokeOpacity="0.22" strokeWidth="2.5">
          <path d="M60,150 C84,158 112,160 136,150" />
          <path d="M260,150 C236,158 208,160 184,150" />
        </g>

        {/* vessels: only visible (and pulsing) after 5+ winters */}
        <g className={ease} style={{ opacity: stage === 3 ? 1 : 0 }}>
          <path d={VESSELS} fill="none" stroke="#EF4444" strokeWidth="2.6" className={stage === 3 ? 'animate-vessel' : ''} />
        </g>

        {/* trachea + bronchi */}
        <path d={BRONCHI} fill="none" strokeWidth="7" className={ease} style={{ stroke: look.bronchi }} />
      </g>
    </svg>
  );
}
