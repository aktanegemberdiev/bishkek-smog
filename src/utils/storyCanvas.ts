import { STORY_FOOTER, fmt, formatInt, plural, quote, tidy, translations, type Lang } from '../i18n/translations';
import { SEVERITY_STOPS, clamp01, severityColor, type PersonaId } from './smogMath';

export const STORY_W = 1080;
export const STORY_H = 1920;

export interface StoryOptions {
  lang: Lang;
  persona: PersonaId;
  winters: number;
  cigarettes: number;
  packs: number;
  /** 0..1 — position of the marker on the severity bar. */
  severity: number;
}

const FONT = `Inter, "Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif`;
const C = { canvas: '#0E1013', surface: '#16191F', ash: '#9CA3AF', snow: '#F9FAFB', amber: '#F59E0B', alpine: '#38BDF8', crimson: '#EF4444' };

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

/** Shrinks a font until `text` fits `maxWidth`. */
function fitFont(ctx: CanvasRenderingContext2D, text: string, weight: number, start: number, maxWidth: number): number {
  let size = start;
  ctx.font = `${weight} ${size}px ${FONT}`;
  while (ctx.measureText(text).width > maxWidth && size > 40) {
    size -= 4;
    ctx.font = `${weight} ${size}px ${FONT}`;
  }
  return size;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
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

/** Renders the 1080×1920 (9:16) Instagram Stories card in the requested language. */
export async function renderStoryCanvas(o: StoryOptions): Promise<HTMLCanvasElement> {
  const t = translations[o.lang];
  const winterWord = plural(o.lang, o.winters, t.units.winter);
  const cigWord = plural(o.lang, o.cigarettes, t.units.cig);
  const packWord = plural(o.lang, o.packs, t.units.pack);

  const personaLabel = t.persona[o.persona];
  const pill = `${personaLabel}  ·  ${o.winters} ${winterWord}`;
  const packsText = formatInt(o.packs, o.lang);
  const unitText = `${packWord} ${t.units.ofCigs}`;
  const lead = fmt(t.story.lead, { n: o.winters, winterWord });
  const cigLine = `≈ ${formatInt(o.cigarettes, o.lang)} ${cigWord}`;
  const slogan = tidy(quote(o.lang, t.share.slogan));

  await ensureFonts([t.app.title, pill, unitText, lead, slogan, t.story.note, STORY_FOOTER, 'ӨөҮүҢң'].join(' '));

  const canvas = document.createElement('canvas');
  canvas.width = STORY_W;
  canvas.height = STORY_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unavailable');

  const PAD = 96;
  const CW = STORY_W - PAD * 2;
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  // Background + hairline frame
  ctx.fillStyle = C.canvas;
  ctx.fillRect(0, 0, STORY_W, STORY_H);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 2;
  roundRect(ctx, 40, 40, STORY_W - 80, STORY_H - 80, 48);
  ctx.stroke();

  // Header: live dot + title
  ctx.fillStyle = C.alpine;
  ctx.beginPath();
  ctx.arc(PAD + 12, 318, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = C.snow;
  ctx.font = `700 46px ${FONT}`;
  ctx.fillText(t.app.title, PAD + 44, 334);

  // Persona pill
  ctx.font = `600 38px ${FONT}`;
  const pillW = Math.min(CW, ctx.measureText(pill).width + 72);
  ctx.fillStyle = C.surface;
  roundRect(ctx, PAD, 400, pillW, 84, 42);
  ctx.fill();
  ctx.strokeStyle = 'rgba(245,158,11,0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = C.amber;
  ctx.fillText(pill, PAD + 36, 456, CW - 72);

  // Hero stat: packs
  const size = fitFont(ctx, packsText, 800, 360, CW);
  ctx.fillStyle = C.snow;
  ctx.fillText(packsText, PAD - 8, 800);

  ctx.fillStyle = C.amber;
  const unitSize = fitFont(ctx, unitText, 700, 72, CW);
  ctx.font = `700 ${unitSize}px ${FONT}`;
  ctx.fillText(unitText, PAD, 800 + Math.max(96, size * 0.08 + 56));

  // Lead + cigarette line
  let y = 1010;
  ctx.fillStyle = C.ash;
  ctx.font = `500 44px ${FONT}`;
  for (const line of wrap(ctx, lead, CW)) {
    ctx.fillText(line, PAD, y);
    y += 60;
  }
  ctx.fillStyle = C.snow;
  ctx.font = `700 52px ${FONT}`;
  ctx.fillText(cigLine, PAD, y + 14);

  // Severity bar (cyan → amber → crimson) with marker
  const barY = y + 84;
  const grad = ctx.createLinearGradient(PAD, 0, PAD + CW, 0);
  for (const [o, c] of SEVERITY_STOPS) grad.addColorStop(o, c);
  ctx.fillStyle = grad;
  roundRect(ctx, PAD, barY, CW, 12, 6);
  ctx.fill();
  const mx = PAD + CW * clamp01(o.severity);
  ctx.fillStyle = C.canvas;
  ctx.beginPath();
  ctx.arc(mx, barY + 6, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = severityColor(o.severity);
  ctx.beginPath();
  ctx.arc(mx, barY + 6, 14, 0, Math.PI * 2);
  ctx.fill();

  // Slogan
  let sy = barY + 150;
  ctx.fillStyle = C.snow;
  ctx.font = `800 70px ${FONT}`;
  for (const line of wrap(ctx, slogan, CW)) {
    ctx.fillText(line, PAD, sy);
    sy += 90;
  }

  // Methodology note — anchored to the footer so long KG/RU text can never collide with it
  ctx.fillStyle = C.ash;
  ctx.font = `400 30px ${FONT}`;
  const noteLines = wrap(ctx, t.story.note, CW);
  let ny = 1640 - (noteLines.length - 1) * 42;
  for (const line of noteLines) {
    ctx.fillText(line, PAD, ny);
    ny += 42;
  }

  // Footer
  ctx.strokeStyle = 'rgba(255,255,255,0.1)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(PAD, 1688);
  ctx.lineTo(PAD + CW, 1688);
  ctx.stroke();
  ctx.fillStyle = C.ash;
  ctx.font = `500 32px ${FONT}`;
  ctx.fillText(STORY_FOOTER, PAD, 1744, CW);

  return canvas;
}

export async function renderStoryBlob(o: StoryOptions): Promise<Blob> {
  const canvas = await renderStoryCanvas(o);
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob failed'))), 'image/png'),
  );
}

export const storyFileName = (lang: Lang) => `bishkek-breathes-story-${lang}.png`;
