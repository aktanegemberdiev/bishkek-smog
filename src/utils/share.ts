import { fmt, formatInt, plural, quote, translations, type Lang } from '../i18n/translations';
import type { PersonaId } from './smogMath';

export interface ShareStats {
  persona: PersonaId;
  /** Index (0–2) of the selected preset inside the persona. */
  preset: number;
  packs: number;
}

/** Public URL of the site. Set VITE_SITE_URL at build time for a canonical link. */
export function siteUrl(): string {
  const env = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '');
  if (env) return env + '/';
  return window.location.origin + window.location.pathname;
}

/** Bare domain (plus path, if any) for the Story card: no scheme, no trailing slash. */
export function siteLabel(): string {
  return siteUrl().replace(/^https?:\/\//, '').replace(/\/$/, '');
}

/** Personalised share text in an arbitrary language (independent of the UI language). */
export function buildShareText(lang: Lang, stats: ShareStats, opts: { withUrl: boolean } = { withUrl: true }): string {
  const t = translations[lang];
  const stat = fmt(t.share.text, {
    persona: t.persona[stats.persona],
    preset: t.sim.presets[stats.persona][stats.preset].label,
    period: t.sim.presets[stats.persona][stats.preset].period,
    packs: formatInt(stats.packs, lang),
    packWord: plural(lang, stats.packs, t.units.pack),
  });
  const parts = [`${t.hero.headline1} ${t.hero.headline2}`, stat, quote(lang, t.share.slogan)];
  if (opts.withUrl) parts.push(siteUrl());
  return parts.join('\n\n');
}

/** Survival-guide checklist in an arbitrary language. */
export function buildGuideText(lang: Lang, opts: { withUrl: boolean } = { withUrl: true }): string {
  const t = translations[lang];
  const lines = t.guide.items.map((i) => `• ${i.title} (${i.tag}): ${i.body}`);
  const parts = [t.guide.shareHeader, lines.join('\n')];
  if (opts.withUrl) parts.push(siteUrl());
  return parts.join('\n\n');
}

export const threadsUrl = (text: string) => `https://www.threads.net/intent/post?text=${encodeURIComponent(text)}`;
export const whatsappUrl = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;
export const facebookUrl = (url: string, quote: string) =>
  `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(quote)}`;

export function openExternal(url: string): void {
  window.open(url, '_blank', 'noopener,noreferrer');
}

/** Clipboard write with a legacy fallback for in-app browsers (Instagram, Facebook webviews). */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to legacy path */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}
