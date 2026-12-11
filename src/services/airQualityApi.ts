import { FALLBACK_PM25 } from '../utils/smogMath';

const ENDPOINT =
  'https://air-quality-api.open-meteo.com/v1/air-quality?latitude=42.8746&longitude=74.5698&current=pm2_5,pm10,us_aqi';

export interface AirReading {
  pm25: number;
  pm10: number | null;
  usAqi: number | null;
  /** 'live' = Open-Meteo answered, 'fallback' = request failed / timed out. */
  source: 'live' | 'fallback';
  time: string | null;
}

export const FALLBACK_READING: AirReading = {
  pm25: FALLBACK_PM25,
  pm10: null,
  usAqi: null,
  source: 'fallback',
  time: null,
};

const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : null);

/** Keyless Open-Meteo Air Quality API for Bishkek, with timeout + graceful fallback. */
export async function fetchBishkekAir(timeoutMs = 6000): Promise<AirReading> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(ENDPOINT, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = (await res.json()) as { current?: Record<string, unknown> };
    const pm25 = num(json.current?.pm2_5);
    if (pm25 === null) throw new Error('No PM2.5 in response');
    return {
      pm25,
      pm10: num(json.current?.pm10),
      usAqi: num(json.current?.us_aqi),
      source: 'live',
      time: typeof json.current?.time === 'string' ? json.current.time : null,
    };
  } catch {
    return FALLBACK_READING;
  } finally {
    window.clearTimeout(timer);
  }
}
