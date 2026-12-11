# Bishkek Breathes · Бишкек Дышит · Бишкек Дем Алат

A responsive (phone → desktop), trilingual (Russian · Kyrgyz · English) web app that replaces dry AQI numbers with a
calm, science-grounded picture of the silent damage winter smog does to people in Bishkek, Kyrgyzstan.

> **Project Author:** Aktan Egemberdiev Kubatovich
> (RU: «Автор проекта:» · KG: «Долбоордун автору:»)

*«Мы привыкли к смогу. Наш организм — нет.» · «Биз түтүнгө көнүп калдык. Организмибиз — жок.» · "We got used to the smog. Our bodies didn't."*

## What it does

1. **Hero** — one calm headline («Бишкекский смог не болит. Он разрушает легкие молча.»), a single calm status line
   (`Бишкек, зима • Типичный уровень сейчас: ~X сигарет в день`) and **interactive breathing lungs** with four
   taps — Clean · 1 winter · 3 winters · 5+ winters — that grey, redden and breathe harder, with a two-sentence caption each.
2. **2-tap health simulator** — pick *Child / Adult / Parents 60+*, then one of three presets. The silhouette's brain,
   lungs and heart glow cyan → amber → crimson. The result leads with *what you blame on something else*, then
   *what happens silently inside*, and closes with one line translating the hidden load into packs of cigarettes.
3. **Viral share block** — an *independent* share-language selector (RU | KG | EN), a live text preview, and four actions:
   Instagram Stories (minimal 1080×1920 PNG rendered on Canvas — no author name, just city, lungs, one takeaway, the slogan
   and the site domain; native `navigator.share({ files })` + download fallback), Threads, WhatsApp, Facebook (opens the
   sharer **and** copies the text to the clipboard with a localized toast).
4. **3 Traps of Bishkek** — snap-swipe cards on phones, a 3-column grid from tablet up.
5. **Survival guide** — 2×2 checklist that can be sent to family via WhatsApp / Facebook / Copy in any of the three languages.
6. **Methodology, disclaimer and author credit** in the footer.

Layout: one `max-w-5xl` container; single column on phones, 2-column Hero and simulator from 768 px.

## The math (`src/utils/smogMath.ts`)

| Rule | Value |
| --- | --- |
| Berkeley Earth equivalence | `dailyCigarettes = PM2.5 / 22` (22 µg/m³ over 24 h ≈ 1 cigarette) |
| Heating season | 120 days per winter |
| Seasonal baseline (multi-year totals) | 115 µg/m³ average — *not* the peak |
| Child presets | ×1.35 · toddler 3 winters, schoolkid 8, teenager 13 |
| Adult presets | ×1.1 · 2, 4 and 20 winters |
| Parents 60+ presets | 30 winters · mostly home ×0.75, daily walks ×1.1, blood pressure / heart ×1.25 |
| Packs | `cigarettes / 20`, rounded to the nearest 5 and shown as "~N" |

The status line uses *today's* concentration; the simulator's closing line uses the seasonal baseline, so multi-year
totals reflect winter averages rather than treating every day as a peak. Everything is approximate and educational, see the
in-app disclaimer. Counted nouns go through `pluralizeRu` (1 сигарета / 2–4 сигареты / 5+ сигарет).

## Data

There is **no live air-quality feed**. The status line is a deterministic simulation of a typical Bishkek winter day,
calibrated to seasonal ranges at urban monitoring stations (IQAir, Kyrgyzhydromet) and keyed to Bishkek local time
(`Asia/Bishkek`, fixed UTC+6). It is labelled as "typical level at this hour" and never as live data.

| Local time | PM2.5 (µg/m³) |
| --- | --- |
| 07:00–10:59 morning rush & heating | ~200 |
| 11:00–16:59 midday thermal lift | ~115 |
| 17:00–01:59 evening inversion & stove peak | ~285 |
| 02:00–06:59 late-night settling | ~210 |

The curve lives in `typicalPm25()` in `src/utils/smogMath.ts`; the in-app Methodology accordion explains the same.

## Tech

Vite · React 18 · TypeScript (strict) · Tailwind CSS 3 · `lucide-react`. No 3D libraries, no video, no runtime
dependencies besides React and icons — about 76 kB of JS gzipped. Inter is loaded from Google Fonts with its Cyrillic
and Cyrillic-Extended subsets, so `Ө ө`, `Ү ү`, `Ң ң` render in the same face as the rest of the text (including on the
exported Canvas PNG, which waits for the font before drawing).

```
src/
  i18n/translations.ts      ru (master shape) · ky · en, typed so a missing key is a compile error
  i18n/LanguageContext.tsx  default ru, persisted in localStorage, sets <html lang="ru|ky|en">
  utils/smogMath.ts         formulas, presets and colour ramps
  utils/lungsShape.ts       lung geometry shared by the Hero SVG and the Story canvas
  utils/storyCanvas.ts      1080×1920 Instagram Stories PNG
  utils/share.ts            share text builders + Threads / WhatsApp / Facebook URLs + clipboard
  components/               Hero, Simulator, ShareBlock, StoryModal, TrapsCarousel, SurvivalGuide, Footer, …
  components/LungsIllustration.tsx  the breathing Hero lungs
  components/characters/    Child / Adult / Senior SVG figures + shared Organs layer
  components/TrapIcons.tsx  the three 56×56 duotone icons
scripts/check-i18n.ts       verifies key parity, placeholders, required slogans, Kyrgyz glyphs, zero emoji
```

## Run it

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # type-check + production build into dist/
npm run check:i18n   # translation completeness
```

### Deploying / link previews

WhatsApp and Facebook need an **absolute** `og:image` URL. Build with your public origin:

```bash
VITE_SITE_URL=https://your-domain.example npm run build
```

This fills `og:url` / `og:image` in `index.html` and is also the link inserted into share texts (otherwise the
current page URL is used). `public/og-image.png` (1200×630) is the preview image.

## Design rules followed

Charcoal canvas `#0E1013`, surfaces `#16191F`, ash `#9CA3AF`, white `#F9FAFB`; accents amber `#F59E0B`,
crimson `#EF4444`, alpine cyan `#38BDF8`. Hairline borders instead of shadows, no emoji (icons are `lucide-react` or
inline SVG), 44 px minimum touch targets, `tabular-nums` on every dynamic number, fluid `clamp()` headlines that wrap
cleanly in all three languages at 360 px.

## Disclaimer

The cigarette equivalent follows Berkeley Earth's rule of thumb and the average Bishkek heating season. All data and
risk descriptions are informational and educational only — not a medical diagnosis or clinical recommendation. If you
have symptoms or chronic conditions, consult a doctor.

---

Project Author: **Aktan Egemberdiev Kubatovich**
