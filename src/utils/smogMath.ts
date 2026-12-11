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
/** Realistic seasonal AVERAGE (not peak) PM2.5 for the heating season, µg/m³. */
export const SEASON_BASELINE_PM25 = 115;
/** Used when the live API is unreachable, µg/m³. */
export const FALLBACK_PM25 = 260;
export const TYPICAL_EVENING_PM25 = 260;
export const PEAK_PM25 = 420;

export type DistrictId = 'center' | 'south' | 'outskirts';
export type ModeId = 'live' | 'typical' | 'peak';
export type PersonaId = 'child' | 'adult' | 'senior';
export type ActivityId = 'indoors' | 'walking' | 'sports';

export const DISTRICTS: readonly DistrictId[] = ['center', 'south', 'outskirts'];
export const DISTRICT_MULTIPLIER: Record<DistrictId, number> = {
  center: 1.0,
  south: 0.85,
  outskirts: 1.3,
};

export const CHILD_MULTIPLIER = 1.35;
export const SENIOR_MULTIPLIER = 1.0;
export const ACTIVITY_MULTIPLIER: Record<ActivityId, number> = {
  indoors: 0.75,
  walking: 1.1,
  sports: 2.2,
};

export const PERSONA_RANGES: Record<PersonaId, { ageMin: number; ageMax: number }> = {
  child: { ageMin: 1, ageMax: 14 },
  adult: { ageMin: 18, ageMax: 55 },
  senior: { ageMin: 60, ageMax: 85 },
};
export const WINTERS_MIN = 1;
export const WINTERS_MAX = 10;

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const clamp01 = (v: number) => clamp(v, 0, 1);

/** Cigarettes per 24 h for a given PM2.5 concentration. */
export const dailyCigarettes = (pm25: number) => pm25 / PM_PER_CIGARETTE;

export const cigarettesToPacks = (cigarettes: number) => cigarettes / CIGARETTES_PER_PACK;

export const scenarioPm25 = (mode: ModeId, livePm25: number): number => {
  switch (mode) {
    case 'live':
      return livePm25;
    case 'typical':
      return TYPICAL_EVENING_PM25;
    case 'peak':
      return PEAK_PM25;
  }
};

export const applyDistrict = (pm25: number, district: DistrictId) => pm25 * DISTRICT_MULTIPLIER[district];

export interface SimInput {
  persona: PersonaId;
  /** Child 1–14, adult is not age-driven, senior 60–85. */
  age: number;
  winters: number;
  activity: ActivityId;
}

export const personaMultiplier = (persona: PersonaId, activity: ActivityId): number => {
  if (persona === 'child') return CHILD_MULTIPLIER;
  if (persona === 'adult') return ACTIVITY_MULTIPLIER[activity];
  return SENIOR_MULTIPLIER;
};

/** A child cannot have lived through more winters than their age. */
export const effectiveWinters = (input: SimInput): number =>
  input.persona === 'child' ? Math.min(input.winters, input.age) : input.winters;

export interface SeasonResult {
  multiplier: number;
  winters: number;
  seasonPm25: number;
  cigarettesPerDay: number;
  cigarettes: number;
  packs: number;
}

export function computeSeason(input: SimInput, district: DistrictId): SeasonResult {
  const multiplier = personaMultiplier(input.persona, input.activity);
  const winters = effectiveWinters(input);
  const seasonPm25 = applyDistrict(SEASON_BASELINE_PM25, district);
  const cigarettesPerDay = dailyCigarettes(seasonPm25) * multiplier;
  const cigarettes = cigarettesPerDay * WINTER_DAYS * winters;
  return {
    multiplier,
    winters,
    seasonPm25,
    cigarettesPerDay,
    cigarettes: Math.round(cigarettes),
    packs: Math.round(cigarettesToPacks(cigarettes)),
  };
}

/* ---------------- Senior acute cardiovascular risk ---------------- */

export type CardioLevel = 'low' | 'elevated' | 'high' | 'critical';
export const CARDIO_LEVELS: readonly CardioLevel[] = ['low', 'elevated', 'high', 'critical'];

/** Age 60 → ×1.0, age 85 → ×1.5. Older hearts and vessels are more vulnerable. */
export const ageVulnerability = (age: number) => 1 + clamp(age - 60, 0, 25) / 50;

export function cardioRisk(pm25: number, age: number): { level: CardioLevel; index: number; score: number } {
  const score = pm25 * ageVulnerability(age);
  const level: CardioLevel = score < 40 ? 'low' : score < 120 ? 'elevated' : score < 250 ? 'high' : 'critical';
  return { level, score, index: CARDIO_LEVELS.indexOf(level) };
}

/* ---------------- Organ severity & colours ---------------- */

export type OrganId = 'brain' | 'lungs' | 'heart';
export type OrganSeverity = Record<OrganId, number>;

/** acute = today's air, chronic = accumulated winters. Weights per organ & persona. */
const WEIGHTS: Record<PersonaId, Record<OrganId, [number, number]>> = {
  child: { brain: [0.3, 0.45], lungs: [0.55, 0.55], heart: [0.35, 0.45] },
  adult: { brain: [0.3, 0.45], lungs: [0.55, 0.55], heart: [0.45, 0.5] },
  senior: { brain: [0.4, 0.5], lungs: [0.55, 0.55], heart: [0.65, 0.5] },
};

export function organSeverity(persona: PersonaId, pm25Today: number, totalCigarettes: number): OrganSeverity {
  const acute = clamp01(pm25Today / 350);
  const chronic = clamp01(totalCigarettes / 6000);
  const w = WEIGHTS[persona];
  const calc = (o: OrganId) => clamp01(w[o][0] * acute + w[o][1] * chronic);
  return { brain: calc('brain'), lungs: calc('lungs'), heart: calc('heart') };
}

export const COLOR_HEALTHY = '#38BDF8';
export const COLOR_WARNING = '#F59E0B';
export const COLOR_TOXIC = '#EF4444';

const hexToRgb = (hex: string): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const toHex = (rgb: number[]) => '#' + rgb.map((c) => Math.round(c).toString(16).padStart(2, '0')).join('');

export function lerpColor(a: string, b: string, t: number): string {
  const [ar, ag, ab] = hexToRgb(a);
  const [br, bg, bb] = hexToRgb(b);
  return toHex([ar + (br - ar) * t, ag + (bg - ag) * t, ab + (bb - ab) * t]);
}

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
export function lerpHue(a: string, b: string, t: number, mute = 0): string {
  const [ah, as, al] = rgbToHsl(hexToRgb(a));
  const [bh, bs, bl] = rgbToHsl(hexToRgb(b));
  // `mute` softens saturation mid-way so the green/yellow passage never turns neon.
  const sat = (as + (bs - as) * t) * (1 - mute * Math.sin(Math.PI * t));
  return toHex(hslToRgb([ah + (bh - ah) * t, sat, al + (bl - al) * t]));
}

/** cyan (healthy) → amber (warning) → crimson (toxic) */
export function severityColor(severity: number): string {
  const s = clamp01(severity);
  // Stay recognisably "alpine cyan" for clean air, then move decisively toward amber.
  return s < 0.5
    ? lerpHue(COLOR_HEALTHY, COLOR_WARNING, Math.pow(s / 0.5, 1.5), 0.5)
    : lerpHue(COLOR_WARNING, COLOR_TOXIC, (s - 0.5) / 0.5);
}

/** CSS / canvas colour stops matching `severityColor`, so legends and bars use the exact same ramp. */
export const SEVERITY_STOPS: ReadonlyArray<[number, string]> = Array.from({ length: 9 }, (_, i) => {
  const o = i / 8;
  return [o, severityColor(o)] as [number, string];
});
export const severityGradientCss = () => `linear-gradient(to right, ${SEVERITY_STOPS.map(([o, c]) => `${c} ${o * 100}%`).join(', ')})`;

/** Higher severity → faster, shallower, more laboured breathing. */
export const breathing = (lungSeverity: number) => ({
  duration: +(4.6 - 3.0 * clamp01(lungSeverity)).toFixed(2),
  scale: +(1.075 - 0.035 * clamp01(lungSeverity)).toFixed(3),
});
export const heartbeat = (heartSeverity: number) => +(1.6 - 0.8 * clamp01(heartSeverity)).toFixed(2);

/* ---------------- HEPA filter loading ---------------- */

/** Slider 0..1000 → 1 day … 1 month (30 d) … 1 winter (120 d). */
export function sliderToDays(v: number): number {
  const s = clamp(v, 0, 1000);
  const days = s <= 500 ? 1 + (29 * s) / 500 : 30 + (90 * (s - 500)) / 500;
  return Math.round(days);
}

/** Total PM2.5 "µg·days": today's air + typical seasonal days after that. */
export function filterCigaretteEquivalent(days: number, todayPm25: number, district: DistrictId): number {
  const seasonal = applyDistrict(SEASON_BASELINE_PM25, district);
  const exposure = todayPm25 + Math.max(0, days - 1) * seasonal;
  return dailyCigarettes(exposure);
}

/** 0 = pristine white, 1 = black soot. */
export function sootLevel(cigaretteEquivalent: number): number {
  const fullWinterAtCentre = dailyCigarettes(SEASON_BASELINE_PM25 * WINTER_DAYS + 120);
  return Math.pow(clamp01(cigaretteEquivalent / fullWinterAtCentre), 0.75);
}
