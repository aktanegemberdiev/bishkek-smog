# Bishkek Breathes · Бишкек Дышит · Бишкек Дем Алат

A mobile-first, trilingual (Russian · Kyrgyz · English) web app that replaces meaningless AQI numbers with a
visceral, science-grounded picture of what winter smog does to people in Bishkek, Kyrgyzstan.

> **Project Author:** Aktan Egemberdiev Kubatovich
> (RU: «Автор проекта:» · KG: «Долбоордун автору:»)

*«Мы привыкли к смогу. Наш организм — нет.» · «Биз түтүнгө көнүп калдык. Организмибиз — жок.» · "We got used to the smog. Our bodies didn't."*

## What it does

1. **Hero** — live PM2.5 for Bishkek converted into *cigarettes passively smoked today*, three district pills
   (Center ×1.0, South ×0.85, Outskirts ×1.3), three scenarios (Live · Winter Eve 260 µg/m³ · Smog Peak 420 µg/m³)
   and an interactive **white HEPA filter** that darkens from 1 day → 1 month → 1 winter.
2. **3-persona health simulator** — Child / Adult / Senior, each with a flat-editorial SVG character whose brain,
   lungs and heart/vessels glow cyan → amber → crimson. Lungs breathe and the heart beats faster/shallower as severity rises.
3. **Viral share block** — an *independent* share-language selector (RU | KG | EN), a live text preview, and four actions:
   Instagram Stories (1080×1920 PNG rendered on Canvas, with native `navigator.share({ files })` + download fallback),
   Threads, WhatsApp, Facebook (opens the sharer **and** copies the text to the clipboard with a localized toast).
4. **3 Traps of Bishkek** — swipeable cards with custom 56×56 duotone SVG icons.
5. **Survival guide** — checklist that can be sent to family via WhatsApp / Facebook / Copy in any of the three languages.
6. **Methodology, disclaimer and author credit** in the footer.

## The math (`src/utils/smogMath.ts`)

| Rule | Value |
| --- | --- |
| Berkeley Earth equivalence | `dailyCigarettes = PM2.5 / 22` (22 µg/m³ over 24 h ≈ 1 cigarette) |
| Heating season | 120 days per winter |
| Seasonal baseline (multi-year totals) | 115 µg/m³ average, × district multiplier — *not* the peak |
| Child (age 1–14, 1–10 winters) | ×1.35; winters can't exceed age |
| Adult (1–10 winters) | Indoors ×0.75 · Walking ×1.1 · Outdoor sports ×2.2 |
| Senior (age 60–85, 1–10 winters) | ×1.0 + acute cardiovascular risk (Low / Elevated / High / Critical) from today's PM2.5 × an age-vulnerability factor (×1.0 at 60 → ×1.5 at 85) |
| Packs | `cigarettes / 20` |

The headline number uses *today's* concentration; the cumulative stat uses the seasonal baseline, so multi-year totals
reflect winter averages rather than treating every day as a peak. Everything is approximate and educational, see the
in-app disclaimer.

## Data

[Open-Meteo Air Quality API](https://open-meteo.com/en/docs/air-quality-api) (free, no key):
`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=42.8746&longitude=74.5698&current=pm2_5,pm10,us_aqi`
— 6-second timeout, refreshed every 10 minutes, falls back to **260 µg/m³** if the request fails (the header dot turns
amber and the hero says so).

## Tech

Vite · React 18 · TypeScript (strict) · Tailwind CSS 3 · `lucide-react`. No 3D libraries, no video, no runtime
dependencies besides React and icons — about 77 kB of JS gzipped. Inter is loaded from Google Fonts with its Cyrillic
and Cyrillic-Extended subsets, so `Ө ө`, `Ү ү`, `Ң ң` render in the same face as the rest of the text (including on the
exported Canvas PNG, which waits for the font before drawing).

```
src/
  i18n/translations.ts      ru (master shape) · ky · en, typed so a missing key is a compile error
  i18n/LanguageContext.tsx  default ru, persisted in localStorage, sets <html lang="ru|ky|en">
  utils/smogMath.ts         all formulas and colour ramps
  utils/storyCanvas.ts      1080×1920 Instagram Stories PNG
  utils/share.ts            share text builders + Threads / WhatsApp / Facebook URLs + clipboard
  services/airQualityApi.ts Open-Meteo client with timeout + fallback
  components/               Hero, Simulator, ShareBlock, StoryModal, TrapsCarousel, SurvivalGuide, Footer, …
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
