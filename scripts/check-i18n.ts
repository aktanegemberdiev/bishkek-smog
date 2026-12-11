/**
 * Verifies the three dictionaries are structurally identical:
 *  - same key paths, same array lengths, no empty strings
 *  - same {placeholders} per key
 *  - no Unicode emoji anywhere
 *  - Kyrgyz strings actually contain Kyrgyz-specific letters somewhere (ө, ү, ң)
 *  - no emoji in any source file
 *  - the author name never reaches the Story card code
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { translations, LANGS, type Lang } from '../src/i18n/translations';

type Leaf = string;
const flat = (v: unknown, path = ''): Map<string, Leaf> => {
  const out = new Map<string, Leaf>();
  const walk = (x: unknown, p: string) => {
    if (typeof x === 'string') out.set(p, x);
    else if (Array.isArray(x)) x.forEach((y, i) => walk(y, `${p}[${i}]`));
    else if (x && typeof x === 'object') for (const [k, y] of Object.entries(x)) walk(y, p ? `${p}.${k}` : k);
  };
  walk(v, path);
  return out;
};

const maps = Object.fromEntries(LANGS.map((l) => [l, flat(translations[l])])) as Record<Lang, Map<string, string>>;
const errors: string[] = [];
const base = maps.ru;

const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
const emoji = /\p{Extended_Pictographic}|️/u;

// Plural-form arrays legitimately differ in length (en has 2 forms, ru has 3).
const pluralForms = /^units\.(cig|pack)\[/;

for (const l of LANGS) {
  const m = maps[l];
  for (const k of base.keys()) if (!m.has(k) && !pluralForms.test(k)) errors.push(`[${l}] missing key ${k}`);
  for (const [k, v] of m) {
    if (!base.has(k) && !pluralForms.test(k)) errors.push(`[${l}] extra key ${k}`);
    if (!v.trim()) errors.push(`[${l}] empty string at ${k}`);
    if (emoji.test(v)) errors.push(`[${l}] emoji at ${k}: ${v}`);
    const b = base.get(k);
    if (b !== undefined && !pluralForms.test(k) && placeholders(b) !== placeholders(v)) errors.push(`[${l}] placeholder mismatch at ${k}`);
  }
}

// Required exact slogans
const must: Record<Lang, string[]> = {
  ru: ['Бишкекский смог не болит.', 'Он разрушает легкие молча.', 'Мы привыкли к смогу. Наш организм — нет.', 'То, что ты списываешь на другое', 'Что происходит внутри незаметно'],
  ky: ['Бишкектин түтүнү оорутпайт.', 'Ал өпкөнү үнсүз бузат.', 'Биз түтүнгө көнүп калдык. Организмибиз — жок.', 'Башка нерсеге шылтоологон белгилер', 'Ичиңде байкалбай эмне болуп жатат'],
  en: ["Bishkek's smog doesn't hurt.", 'It damages your lungs in silence.', "We got used to the smog. Our bodies didn't.", 'What you blame on something else', 'What happens silently inside'],
};
for (const l of LANGS) {
  const all = [...maps[l].values()].join('\n');
  for (const s of must[l]) if (!all.includes(s)) errors.push(`[${l}] required slogan missing: ${s}`);
}
const kyAll = [...maps.ky.values()].join('');
for (const ch of ['ө', 'ү', 'ң']) if (!kyAll.includes(ch)) errors.push(`[ky] glyph ${ch} never used`);

// Every simulator tab has exactly 3 presets, each with 3 "blame" lines.
for (const l of LANGS) {
  for (const p of ['child', 'adult', 'senior'] as const) {
    const presets = translations[l].sim.presets[p];
    if (presets.length !== 3) errors.push(`[${l}] sim.presets.${p} must have 3 presets`);
    presets.forEach((x, i) => x.blame.length !== 3 && errors.push(`[${l}] sim.presets.${p}[${i}].blame must have 3 lines`));
  }
}

// No emoji in any source file (UI icons are lucide / inline SVG).
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : /\.(tsx?|css|html)$/.test(f) ? [p] : [];
  });
for (const f of [...walk('src'), 'index.html']) {
  const m = readFileSync(f, 'utf8').match(emoji);
  if (m) errors.push(`emoji (U+${m[0].codePointAt(0)!.toString(16)}) in ${f}`);
}

// The author belongs in the website footer only, never on the Story PNG.
const story = readFileSync('src/utils/storyCanvas.ts', 'utf8');
if (/AUTHOR|Aktan|Egemberdiev|Kubatovich/.test(story)) errors.push('Story canvas must not reference the author');
for (const l of LANGS) {
  const st = JSON.stringify(translations[l].story);
  if (/Aktan|Egemberdiev|Kubatovich/.test(st)) errors.push(`[${l}] story strings must not contain the author`);
}

const keyCount = base.size;
if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} i18n problem(s).`);
  process.exit(1);
}
console.log(`i18n OK: ${keyCount} strings x ${LANGS.length} languages, no missing keys, 0 emoji, placeholders match, Kyrgyz ө/ү/ң present, no author on Story.`);
