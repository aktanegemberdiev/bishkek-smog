import { useId, type CSSProperties } from 'react';
import { severityColor } from '../../utils/smogMath';
import type { FigureProps, OrganLayout } from './types';

interface Props extends FigureProps {
  layout: OrganLayout;
}

/**
 * Brain, lungs and heart + vessels drawn in local coordinates (centred on 0,0)
 * and placed per character. Colours follow severity (cyan → amber → crimson)
 * with a CSS colour transition; lungs breathe, heart beats.
 */
export function Organs({ layout, severity, breathDuration, breathScale, beatDuration }: Props) {
  const uid = useId().replace(/:/g, '');
  const blur = `blur-${uid}`;
  const brain = severityColor(severity.brain);
  const lungs = severityColor(severity.lungs);
  const heart = severityColor(severity.heart);

  const { brain: b, lungs: l, heart: h } = layout;
  // Carotid-style vessels from the top of the heart up to the base of the brain.
  const hx = h.x;
  const hy = h.y - 12 * h.s;
  const bx = layout.vesselEnd?.x ?? b.x;
  const by = layout.vesselEnd?.y ?? b.y + 14 * b.s;
  const midY = (hy + by) / 2;

  const breatheStyle = {
    '--breathe-dur': `${breathDuration}s`,
    '--breathe-scale': breathScale,
  } as CSSProperties;
  const beatStyle = { '--beat-dur': `${beatDuration}s` } as CSSProperties;

  const fillCls = 'transition-colors duration-500';

  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <filter id={blur} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* Vessels */}
      <g fill="none" strokeWidth={2.5} opacity={0.55}>
        <path
          className={fillCls}
          style={{ stroke: heart }}
          d={`M${hx - 2},${hy} C${hx - 16},${midY} ${bx - 14},${midY - 8} ${bx - 6},${by}`}
        />
        <path
          className={fillCls}
          style={{ stroke: heart }}
          d={`M${hx + 2},${hy} C${hx + 18},${midY + 6} ${bx + 14},${midY - 8} ${bx + 6},${by}`}
        />
      </g>

      {/* Brain */}
      <g transform={`translate(${b.x} ${b.y}) scale(${b.s})`}>
        <circle r="20" className={fillCls} style={{ fill: brain }} opacity={0.22} filter={`url(#${blur})`} />
        <path
          className={fillCls}
          style={{ fill: brain }}
          d="M0,-14 C-9,-17 -19,-11 -19,-2 C-19,8 -10,14 0,12 Z"
        />
        <path
          className={fillCls}
          style={{ fill: brain }}
          d="M0,-14 C9,-17 19,-11 19,-2 C19,8 10,14 0,12 Z"
        />
        <g fill="none" stroke="#0E1013" strokeOpacity={0.45} strokeWidth={1.6}>
          <path d="M0,-13 L0,11" />
          <path d="M-12,-6 C-8,-3 -8,2 -12,5" />
          <path d="M-6,-9 C-3,-5 -3,0 -6,3" />
          <path d="M12,-6 C8,-3 8,2 12,5" />
          <path d="M6,-9 C3,-5 3,0 6,3" />
        </g>
      </g>

      {/* Lungs (breathing) */}
      <g transform={`translate(${l.x} ${l.y}) scale(${l.s})`}>
        <g className="organ-anim animate-breathe" style={breatheStyle}>
          <ellipse cx="0" cy="2" rx="30" ry="22" className={fillCls} style={{ fill: lungs }} opacity={0.2} filter={`url(#${blur})`} />
          <path
            className={fillCls}
            style={{ fill: lungs }}
            d="M-5,-15 C-15,-13 -25,2 -25,15 C-25,23 -19,25 -13,23 C-7,21 -5,13 -5,3 Z"
          />
          <path
            className={fillCls}
            style={{ fill: lungs }}
            d="M5,-15 C15,-13 25,2 25,15 C25,23 19,25 13,23 C7,21 5,13 5,3 Z"
          />
          <g fill="none" stroke="#0E1013" strokeOpacity={0.4} strokeWidth={1.6}>
            <path d="M-12,-2 C-14,4 -14,9 -12,14" />
            <path d="M-18,6 C-19,10 -18,14 -17,17" />
            <path d="M12,-2 C14,4 14,9 12,14" />
            <path d="M18,6 C19,10 18,14 17,17" />
          </g>
          <path d="M0,-24 L0,-8 M0,-8 L-5,-1 M0,-8 L5,-1" fill="none" strokeWidth={2.4} className={fillCls} style={{ stroke: lungs }} />
        </g>
      </g>

      {/* Heart (beating) */}
      <g transform={`translate(${h.x} ${h.y}) scale(${h.s})`}>
        <g className="organ-anim animate-beat" style={beatStyle}>
          <circle r="16" className={fillCls} style={{ fill: heart }} opacity={0.28} filter={`url(#${blur})`} />
          <path
            className={fillCls}
            style={{ fill: heart }}
            stroke="#0E1013"
            strokeOpacity={0.5}
            strokeWidth={1.5}
            d="M0,12 C-17,0 -15,-14 -6,-14 C-2,-14 0,-11 0,-9 C0,-11 2,-14 6,-14 C15,-14 17,0 0,12 Z"
          />
        </g>
      </g>
    </g>
  );
}
