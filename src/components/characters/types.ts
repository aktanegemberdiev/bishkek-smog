import type { OrganSeverity } from '../../utils/smogMath';

export interface FigureProps {
  severity: OrganSeverity;
  /** Breathing animation: seconds per cycle + peak scale (tension). */
  breathDuration: number;
  breathScale: number;
  /** Heartbeat seconds per cycle. */
  beatDuration: number;
}

export interface OrganPlacement {
  x: number;
  y: number;
  s: number;
}

export interface OrganLayout {
  brain: OrganPlacement;
  lungs: OrganPlacement;
  heart: OrganPlacement;
  /** Where the vessels end (defaults to the base of the brain). */
  vesselEnd?: { x: number; y: number };
}

export const BODY_FILL = '#1F242D';
export const BODY_STROKE = '#2E3542';
export const CUE_STROKE = '#3A4252';
