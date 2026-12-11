import { fmt, formatInt, plural, quote, tidy, translations, type Lang } from '../i18n/translations';
import { LUNGS_H, LUNGS_W, BRONCHI, LUNG_LEFT, LUNG_RIGHT } from './lungsShape';
import { PRESETS, severityColor, type PersonaId } from './smogMath';

export const STORY_W = 1080;
export const STORY_H = 1920;

export interface StoryOptions {
  lang: Lang;
  persona: PersonaId;
  /** Index (0–2) of the preset inside the persona. */
  preset: number;
  packs: number;
  /** 0..1 — tints the lung silhouette and the ambient glow. */
  severity: number;
  /** Bare site domain shown at the bottom, e.g. "bishkek-smog.example". */
  url: string;
}

const FONT = `Inter, "Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif`;
const C = { canvas: '#0E1013', ash: '#9CA3AF', snow: '#F9FAFB', amber: '#F59E0B' };

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width <= maxWidth || !line) line = test;
    else {
      lines.push(line);
      line = w;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Shrinks the font until the wrapped text fits `maxLines`. Returns the final lines (font left set on ctx). */
function fitWrap(
  ctx: CanvasRenderingContext2D,
  text: string,
  weight: number,
  start: number,
  min: number,
  maxLines: number,
  width: number,
): { lines: string[]; size: number } {
  let size = start;
  for (;;) {
    ctx.font = `${weight} ${size}px ${FONT}`;
    const lines = wrap(ctx, text, width);
    if (lines.length <= maxLines || size <= min) return { lines, size };
    size -= 4;
  }
}

/** Draws centred text with extra letter spacing (portable: no ctx.letterSpacing needed). */
function spacedCentered(ctx: CanvasRenderingContext2D, text: string, cx: number, y: number, spacing: number) {
  const chars = [...text];
  const widths = chars.map((c) => ctx.measureText(c).width);
  const total = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
  let x = cx - total / 2;
  const align = ctx.textAlign;
  ctx.textAlign = 'left';
  chars.forEach((c, i) => {
    ctx.fillText(c, x, y);
    x += widths[i] + spacing;
  });
  ctx.textAlign = align;
}

async function ensureFonts(sample: string) {
  if (!('fonts' in document)) return;
  try {
    await Promise.all([400, 500, 600, 700, 800].map((w) => document.fonts.load(`${w} 48px Inter`, sample)));
    await document.fonts.ready;
  } catch {
    /* system fallback is fine */
  }
}

const hexA = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};

/**
 * Renders the 1080×1920 (9:16) Instagram Stories card: lots of dark space,
 * one lung silhouette, one human takeaway, one slogan, the site domain.
 * No author name and no methodology text — those live on the website only.
 */
export async function renderStoryCanvas(o: StoryOptions): Promise<HTMLCanvasElement> {
  const t = translations[o.lang];
  const copy = t.sim.presets[o.persona][o.preset];
  const params = PRESETS[o.persona][o.preset];

  const city = t.story.city.toLocaleUpperCase(o.lang === 'ky' ? 'ky' : o.lang);
  const subject = `${t.persona[o.persona]}  ·  ${copy.label}`;
  const hidden = tidy(t.story.hidden[o.persona]);
  const packsLine = tidy(fmt(t.story.packs, { period: copy.period, packs: formatInt(o.packs, o.lang), packWord: plural(o.lang, o.packs, t.units.pack) }));
  const slogan = tidy(quote(o.lang, t.share.slogan));

  await ensureFonts([city, subject, hidden, packsLine, slogan, o.url, 'ӨөҮүҢң'].join(' '));

  const canvas = document.createElement('canvas');
  canvas.width = STORY_W;
  canvas.height = STORY_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unavailable');

  const PAD = 110;
  const CW = STORY_W - PAD * 2;
  const CX = STORY_W / 2;
  const tint = severityColor(Math.max(o.severity, params.severity.lungs));

  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = C.canvas;
  ctx.fillRect(0, 0, STORY_W, STORY_H);

  // Location label
  ctx.textAlign = 'center';
  ctx.fillStyle = C.ash;
  ctx.font = `600 34px ${FONT}`;
  spacedCentered(ctx, city, CX, 188, 12);

  // Ambient glow + lung silhouette
  const SCALE = 2.1;
  const lw = LUNGS_W * SCALE;
  const lh = LUNGS_H * SCALE;
  const lx = CX - lw / 2;
  const ly = 290;
  const glow = ctx.createRadialGradient(CX, ly + lh * 0.55, 20, CX, ly + lh * 0.55, 470);
  glow.addColorStop(0, hexA(tint, 0.3));
  glow.addColorStop(1, hexA(tint, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, STORY_W, STORY_H);

  ctx.save();
  ctx.translate(lx, ly);
  ctx.scale(SCALE, SCALE);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const d of [LUNG_RIGHT, LUNG_LEFT]) {
    const p = new Path2D(d);
    ctx.fillStyle = hexA(tint, 0.2);
    ctx.fill(p);
    ctx.strokeStyle = hexA(tint, 0.95);
    ctx.lineWidth = 2.4;
    ctx.stroke(p);
  }
  ctx.strokeStyle = hexA(tint, 0.95);
  ctx.lineWidth = 3.4;
  ctx.stroke(new Path2D(BRONCHI));
  ctx.restore();

  // Persona + preset
  ctx.textAlign = 'center';
  ctx.fillStyle = C.ash;
  const subjFit = fitWrap(ctx, subject, 600, 38, 28, 1, CW);
  ctx.font = `600 ${subjFit.size}px ${FONT}`;
  ctx.fillText(subjFit.lines[0], CX, 1060, CW);

  // Human takeaway
  ctx.fillStyle = C.snow;
  const head = fitWrap(ctx, hidden, 800, 76, 52, 3, CW);
  const headLH = Math.round(head.size * 1.22);
  let y = 1170;
  for (const line of head.lines) {
    ctx.fillText(line, CX, y);
    y += headLH;
  }

  // Packs equivalent
  ctx.fillStyle = C.amber;
  const pk = fitWrap(ctx, packsLine, 700, 46, 36, 2, CW);
  const pkLH = Math.round(pk.size * 1.3);
  y += 28;
  for (const line of pk.lines) {
    ctx.fillText(line, CX, y);
    y += pkLH;
  }

  // Slogan — one sentence per line so a lone "нет.»" never dangles
  ctx.fillStyle = C.ash;
  const sentences = slogan.split(/(?<=\.)\s/);
  let slSize = 40;
  let slLines: string[] = [];
  for (; slSize >= 30; slSize -= 2) {
    ctx.font = `500 ${slSize}px ${FONT}`;
    slLines = sentences.flatMap((x) => wrap(ctx, x, CW));
    if (slLines.length <= sentences.length) break;
  }
  const slLH = Math.round(slSize * 1.4);
  let sy = 1690 - ((slLines.length - 1) * slLH) / 2;
  for (const line of slLines) {
    ctx.fillText(line, CX, sy);
    sy += slLH;
  }

  // Domain only
  ctx.fillStyle = hexA(C.ash, 0.75);
  ctx.font = `500 32px ${FONT}`;
  ctx.fillText(o.url, CX, 1810, CW);

  return canvas;
}

export async function renderStoryBlob(o: StoryOptions): Promise<Blob> {
  const canvas = await renderStoryCanvas(o);
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob failed'))), 'image/png'));
}

export const storyFileName = (lang: Lang) => `bishkek-breathes-story-${lang}.png`;
