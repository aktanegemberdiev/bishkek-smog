import { Fragment, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { formatDecimal, formatInt, plural, tidy } from '../i18n/translations';
import {
  DISTRICTS,
  DISTRICT_MULTIPLIER,
  dailyCigarettes,
  filterCigaretteEquivalent,
  sliderToDays,
  sootLevel,
  type DistrictId,
  type ModeId,
} from '../utils/smogMath';
import { HepaFilter } from './HepaFilter';
import { RangeField } from './RangeField';

interface Props {
  district: DistrictId;
  setDistrict: (d: DistrictId) => void;
  mode: ModeId;
  setMode: (m: ModeId) => void;
  /** District-adjusted PM2.5 for the active scenario, µg/m³. */
  pm25: number;
  /** Per-mode PM2.5 shown as the sub-label of each scenario tab. */
  modeValues: Record<ModeId, number>;
  usingFallback: boolean;
}

const MODES: ModeId[] = ['live', 'typical', 'peak'];

export function Hero({ district, setDistrict, mode, setMode, pm25, modeValues, usingFallback }: Props) {
  const { lang, t } = useLanguage();
  const [slider, setSlider] = useState(120);

  const cigsToday = Math.round(dailyCigarettes(pm25));
  const days = sliderToDays(slider);
  const eq = filterCigaretteEquivalent(days, pm25, district);
  const soot = sootLevel(eq);

  // Hero slogan: bold the {X} number, everything else is the exact template.
  const parts = tidy(t.hero.slogan).split('{X}');

  return (
    <section aria-labelledby="hero-count" className="space-y-6">
      {/* District + scenario selectors */}
      <div className="space-y-4">
        <div>
          <p className="mb-2 text-[12px] font-semibold uppercase leading-snug tracking-wider text-ash">{t.district.label}</p>
          <div role="group" aria-label={t.district.label} className="grid grid-cols-3 gap-2">
            {DISTRICTS.map((d) => {
              const active = d === district;
              return (
                <button
                  key={d}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDistrict(d)}
                  className={`flex min-h-[56px] flex-col items-center justify-center rounded-2xl border px-1.5 py-2.5 text-center transition-colors ${
                    active ? 'border-snow bg-snow text-canvas' : 'border-white/[0.08] bg-surface text-snow hover:border-white/20'
                  }`}
                >
                  <span className="text-[13px] font-semibold leading-snug">{t.district[d]}</span>
                  <span className={`tnum text-[11px] font-medium leading-snug ${active ? 'text-canvas/70' : 'text-ash'}`}>
                    ×{formatDecimal(DISTRICT_MULTIPLIER[d], lang, 2, 1)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="mb-2 text-[12px] font-semibold uppercase leading-snug tracking-wider text-ash">{t.mode.label}</p>
          <div role="group" aria-label={t.mode.label} className="grid grid-cols-3 gap-1 rounded-2xl border border-white/[0.08] bg-surface p-1">
            {MODES.map((m) => {
              const active = m === mode;
              return (
                <button
                  key={m}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMode(m)}
                  className={`flex min-h-[52px] flex-col items-center justify-center rounded-xl px-2 py-2 text-center transition-colors ${
                    active ? 'bg-white/[0.12] text-snow' : 'text-ash hover:text-snow'
                  }`}
                >
                  <span className="text-[13px] font-semibold leading-snug">{t.mode[m]}</span>
                  <span className="tnum text-[11px] font-medium leading-snug opacity-80">{formatInt(modeValues[m], lang)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main display */}
      <div className="rounded-3xl border border-white/[0.08] bg-surface p-5">
        <p className="text-[13px] font-medium leading-snug text-ash">{t.hero.todayLabel}</p>
        <div className="mt-1 flex flex-wrap items-end gap-x-3 gap-y-2">
          <p id="hero-count" className="tnum text-[clamp(4.5rem,24vw,6.5rem)] font-extrabold leading-[0.95] tracking-tight text-snow">
            <span className="mr-1 text-[0.5em] font-bold text-ash">≈</span>
            {formatInt(cigsToday, lang)}
          </p>
          <span className="tnum mb-2 inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 text-[12.5px] font-medium leading-snug text-ash">
            {t.hero.pm25}: {formatInt(pm25, lang)} {t.units.pm}
          </span>
        </div>
        {usingFallback && mode === 'live' && (
          <p className="mt-3 text-[12px] leading-snug text-amber">{t.app.liveFallback}</p>
        )}
        <p className="mt-4 text-[clamp(1.2rem,4.8vw,1.45rem)] font-semibold leading-snug text-snow [text-wrap:balance]">
          {parts.map((part, i) => (
            <Fragment key={i}>
              {part}
              {i < parts.length - 1 && <span className="tnum text-amber">{formatInt(cigsToday, lang)}</span>}
            </Fragment>
          ))}
        </p>
      </div>

      {/* White HEPA filter */}
      <div className="rounded-3xl border border-white/[0.08] bg-surface p-5">
        <h2 className="text-[17px] font-bold leading-snug text-snow">{t.hero.filterTitle}</h2>
        <div className="mx-auto mt-4 aspect-square w-[min(72vw,260px)]">
          <HepaFilter soot={soot} />
        </div>
        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="tnum text-[22px] font-bold leading-snug text-snow">
            {days} {plural(lang, days, t.units.day)}
          </p>
          <p className="tnum text-[14px] font-medium leading-snug text-ash">
            ≈ {formatInt(eq, lang)} {plural(lang, Math.round(eq), t.units.cig)} · {t.hero.filterEquiv}
          </p>
        </div>
        <div className="mt-1">
          <RangeField
            label=""
            hint={t.hero.filterSlider}
            valueText=""
            min={0}
            max={1000}
            step={5}
            value={slider}
            onChange={setSlider}
            color={soot < 0.4 ? '#38BDF8' : soot < 0.75 ? '#F59E0B' : '#EF4444'}
          />
          <div className="-mt-2 flex justify-between text-[12px] font-medium leading-snug text-ash">
            <span>{t.hero.filterDay}</span>
            <span>{t.hero.filterMonth}</span>
            <span>{t.hero.filterWinter}</span>
          </div>
        </div>
        <p className="mt-4 border-t border-white/[0.08] pt-4 text-[15px] font-semibold leading-snug text-snow [text-wrap:balance]">
          {tidy(t.hero.filterCaption)}
        </p>
      </div>
    </section>
  );
}
