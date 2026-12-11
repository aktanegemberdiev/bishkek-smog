/**
 * Flat-editorial lungs geometry in a 320×300 box, shared by the on-page SVG
 * and the Story canvas (Path2D accepts the same path strings).
 */
export const LUNGS_W = 320;
export const LUNGS_H = 300;

export const LUNG_RIGHT = 'M140,70 C100,62 56,110 44,176 C36,222 52,256 92,258 C122,260 138,240 140,212 Z';
export const LUNG_LEFT = 'M180,70 C220,62 264,110 276,176 C284,222 268,256 228,258 C198,260 182,240 180,212 Z';
/** Trachea + the two main bronchi and a few branches. */
export const BRONCHI =
  'M160,18 L160,92 M160,92 C150,104 140,112 128,122 M160,92 C170,104 180,112 192,122 M128,122 L110,150 M128,122 L120,162 M192,122 L210,150 M192,122 L200,162';
/** Thin vessel lines across the lobes (they pulse crimson in the last stage). */
export const VESSELS =
  'M128,122 C112,134 92,140 74,166 M128,122 C124,150 110,176 100,212 M192,122 C208,134 228,140 246,166 M192,122 C196,150 210,176 220,212 M110,150 C96,168 92,190 96,230 M210,150 C224,168 228,190 224,230';
