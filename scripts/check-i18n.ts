/**
 * Verifies the three dictionaries are structurally identical:
 *  - same key paths, same array lengths, no empty strings
 *  - same {placeholders} per key
 *  - no Unicode emoji anywhere
 *  - Kyrgyz strings actually contain Kyrgyz-specific letters somewhere (ө, ү, ң)
 */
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
const pluralForms = /^units\.(cig|pack|winter|day)\[/;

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
  ru: ['Цифра "300" ни о чем не говорит.', 'Этот фильтр можно поменять за 2 000 сомов. Легкие — нельзя.', 'Твой ребенок не курит. Но его легкие об этом не знают.', 'Мы привыкли к смогу. Наш организм — нет.'],
  ky: ['"300" деген сан эч нерсени түшүндүрбөйт.', 'Бул чыпканы 2 000 сомго алмаштырса болот. Өпкөнү — алмаштыра албайсың.', 'Балаң тамеки чекпейт. Бирок анын өпкөсү муну билбейт.', 'Биз түтүнгө көнүп калдык. Организмибиз — жок.'],
  en: ["The number '300' means nothing.", "You can replace this filter for 2,000 KGS. You can't replace your lungs.", "Your child doesn't smoke. Their lungs don't know that.", "We got used to the smog. Our bodies didn't."],
};
for (const l of LANGS) {
  const all = [...maps[l].values()].join('\n');
  for (const s of must[l]) if (!all.includes(s)) errors.push(`[${l}] required slogan missing: ${s}`);
}
const kyAll = [...maps.ky.values()].join('');
for (const ch of ['ө', 'ү', 'ң']) if (!kyAll.includes(ch)) errors.push(`[ky] glyph ${ch} never used`);

const keyCount = base.size;
if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} i18n problem(s).`);
  process.exit(1);
}
console.log(`i18n OK: ${keyCount} strings x ${LANGS.length} languages, no missing keys, no emoji, placeholders match.`);
