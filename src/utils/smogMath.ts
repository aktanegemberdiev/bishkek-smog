/**
 * Transparent smog math.
 *
 * Berkeley Earth rule of thumb: breathing air with 22 µg/m³ of PM2.5 for 24 h
 * carries a health risk comparable to smoking 1 cigarette.
 */

export const PM_PER_CIGARETTE = 22;
export const CIGARETTES_PER_PACK = 20;
/** Heating season length in Bishkek, days per year. */
export const WINTER_DAYS = 120;
/**
 * Realistic seasonal AVERAGE (not peak) outdoor PM2.5 for the heating season, µg/m³.
 * The simulated winter day (see typicalPm25) averages ~210 over 24 h; we use a rounded 200.
 */
export const SEASON_BASELINE_PM25 = 200;
/** Cigarettes for ONE winter at the baseline, multiplier 1: 200 / 22 × 120 ≈ 1 091 (≈ 55 packs). */
export const CIGARETTES_PER_WINTER = (SEASON_BASELINE_PM25 / PM_PER_CIGARETTE) * WINTER_DAYS;

/** Effective respiratory dose of children vs adults (more air per kg of body weight, closer to the ground). */
export const CHILD_DOSE = { toddler: 1.3, schoolkid: 1.2, teen: 1.15 } as const;
/** Indoor PM2.5 in Bishkek homes ≈ 0.5–0.7 of outdoor (infiltration through windows and doors). */
export const INDOOR_RATIO = 0.6;
/** Daily walks: indoor baseline plus a share of time outdoors at full concentration. */
export const SENIOR_WALKER = 0.8;
/** Cardiovascular sensitivity weight: the same particles carry more risk for a weak heart. */
export const CARDIO_WEIGHT = 1.5;

export type PersonaId = 'child' | 'adult' | 'senior';
export const PERSONAS: readonly PersonaId[] = ['child', 'adult', 'senior'];

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const clamp01 = (v: number) => clamp(v, 0, 1);

/** Cigarettes per 24 h for a given PM2.5 concentration. */
export const dailyCigarettes = (pm25: number) => pm25 / PM_PER_CIGARETTE;

export const cigarettesToPacks = (cigarettes: number) => cigarettes / CIGARETTES_PER_PACK;

/* ---------------- Typical winter day in Bishkek ---------------- */

/** Bishkek is fixed at UTC+6 all year (no daylight saving since 2005), zone Asia/Bishkek. */
const BISHKEK_UTC_OFFSET_H = 6;

/** Local hour (0–23) in Asia/Bishkek for any instant. Deterministic: no Intl or timezone database needed. */
export const bishkekHour = (date: Date): number => (date.getUTCHours() + BISHKEK_UTC_OFFSET_H) % 24;

/**
 * Typical winter PM2.5 (µg/m³) by local hour, calibrated to seasonal ranges seen at Bishkek
 * urban monitoring stations. This is a deterministic simulation, NOT a live feed.
 *   07:00–10:59  morning rush & heating      ~200
 *   11:00–16:59  midday thermal lift         ~115
 *   17:00–01:59  evening inversion & stoves  ~285
 *   02:00–06:59  late-night settling         ~210
 */
export function typicalPm25(hour: number): number {
  if (hour >= 7 && hour < 11) return 200;
  if (hour >= 11 && hour < 17) return 115;
  if (hour >= 17 || hour < 2) return 285;
  return 210;
}

/* ---------------- 2-tap presets ---------------- */

export type OrganId = 'brain' | 'lungs' | 'heart';
export type OrganSeverity = Record<OrganId, number>;

export interface Preset {
  /** Number of heating seasons the total covers (1 = one winter; adult ranges use their midpoint). */
  winters: number;
  /** Dose multiplier vs an adult outdoors: children's respiratory dose, indoor/outdoor time, cardiovascular weight. */
  multiplier: number;
  /** 0..1 hidden-load estimate per organ, drives colour and rhythm of the silhouette. */
  severity: OrganSeverity;
}

export const PRESETS: Record<PersonaId, readonly Preset[]> = {
  child: [
    // toddler: one winter; schoolkid / teen: cumulative since birth (≈ 8 and 13 winters)
    { winters: 1, multiplier: CHILD_DOSE.toddler, severity: { brain: 0.25, lungs: 0.4, heart: 0.25 } },
    { winters: 8, multiplier: CHILD_DOSE.schoolkid, severity: { brain: 0.4, lungs: 0.6, heart: 0.4 } },
    { winters: 13, multiplier: CHILD_DOSE.teen, severity: { brain: 0.5, lungs: 0.75, heart: 0.5 } },
  ],
  adult: [
    // "1–2 winters" → 1.5, "3–5 winters" → 4, "lifelong" → 10
    { winters: 1.5, multiplier: 1, severity: { brain: 0.25, lungs: 0.35, heart: 0.3 } },
    { winters: 4, multiplier: 1, severity: { brain: 0.4, lungs: 0.55, heart: 0.45 } },
    { winters: 10, multiplier: 1, severity: { brain: 0.65, lungs: 0.8, heart: 0.7 } },
  ],
  senior: [
    // Same one-winter timeframe as the toddler. Mostly home (indoor 0.6), daily walks (0.8),
    // blood pressure / heart (indoor 0.6 × cardiovascular weight 1.5).
    { winters: 1, multiplier: INDOOR_RATIO, severity: { brain: 0.5, lungs: 0.55, heart: 0.6 } },
    { winters: 1, multiplier: SENIOR_WALKER, severity: { brain: 0.6, lungs: 0.75, heart: 0.7 } },
    { winters: 1, multiplier: INDOOR_RATIO * CARDIO_WEIGHT, severity: { brain: 0.8, lungs: 0.8, heart: 0.95 } },
  ],
};

export interface PresetLoad {
  cigarettes: number;
  /** Rounded to the nearest 5 — it is an estimate, and "~90" reads honestly. */
  packs: number;
}

export function presetLoad(preset: Preset): PresetLoad {
  const cigarettes = CIGARETTES_PER_WINTER * preset.multiplier * preset.winters;
  return {
    cigarettes: Math.round(cigarettes),
    packs: Math.max(5, Math.round(cigarettesToPacks(cigarettes) / 5) * 5),
  };
}

/** The strongest organ signal of a preset, 0..1 — used to tint the Story card. */
export const overallSeverity = (s: OrganSeverity) => Math.max(s.brain, s.lungs, s.heart);

/* ---------------- Colours ---------------- */

export const COLOR_HEALTHY = '#38BDF8';
export const COLOR_WARNING = '#F59E0B';
export const COLOR_TOXIC = '#EF4444';

const hexToRgb = (hex: string): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const toHex = (rgb: number[]) => '#' + rgb.map((c) => Math.round(c).toString(16).padStart(2, '0')).join('');

function rgbToHsl([r, g, b]: [number, number, number]): [number, number, number] {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(h * 60 + 360) % 360, s, l];
}

function hslToRgb([h, s, l]: [number, number, number]): [number, number, number] {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}

/** Blend through hue (not RGB) so cyan → amber passes green/yellow instead of a muddy grey-green. */
function lerpHue(a: string, b: string, t: number, mute = 0): string {
  const [ah, as, al] = rgbToHsl(hexToRgb(a));
  const [bh, bs, bl] = rgbToHsl(hexToRgb(b));
  // `mute` softens saturation mid-way so the green/yellow passage never turns neon.
  const sat = (as + (bs - as) * t) * (1 - mute * Math.sin(Math.PI * t));
  return toHex(hslToRgb([ah + (bh - ah) * t, sat, al + (bl - al) * t]));
}

/** cyan (healthy) → amber (warning) → crimson (toxic) */
export function severityColor(severity: number): string {
  const s = clamp01(severity);
  return s < 0.5
    ? lerpHue(COLOR_HEALTHY, COLOR_WARNING, Math.pow(s / 0.5, 1.5), 0.5)
    : lerpHue(COLOR_WARNING, COLOR_TOXIC, (s - 0.5) / 0.5);
}

/** Higher severity → faster, shallower, more laboured breathing. */
export const breathing = (lungSeverity: number) => ({
  duration: +(4.6 - 3.0 * clamp01(lungSeverity)).toFixed(2),
  scale: +(1.075 - 0.035 * clamp01(lungSeverity)).toFixed(3),
});
export const heartbeat = (heartSeverity: number) => +(1.6 - 0.8 * clamp01(heartSeverity)).toFixed(2);
