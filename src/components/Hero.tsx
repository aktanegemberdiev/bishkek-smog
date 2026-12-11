import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { formatInt, fmt, plural, tidy } from '../i18n/translations';
import { airLevel, dailyCigarettes } from '../utils/smogMath';
import { LungsIllustration, type LungStage } from './LungsIllustration';

interface Props {
  /** Current PM2.5 in µg/m³ (live, or the winter fallback). */
  pm25: number;
  usingFallback: boolean;
  loading: boolean;
}

const STAGES: LungStage[] = [0, 1, 2, 3];
const LEVEL_KEY = { ok: 'levelOk', moderate: 'levelModerate', danger: 'levelDanger' } as const;

export function Hero({ pm25, usingFallback, loading }: Props) {
  const { lang, t } = useLanguage();
  const [stage, setStage] = useState<LungStage>(0);

  const cigs = Math.max(1, Math.round(dailyCigarettes(pm25)));
  const pill = fmt(t.hero.pill, {
    level: t.hero[LEVEL_KEY[airLevel(pm25)]],
    cigs: formatInt(cigs, lang),
    cigWord: plural(lang, cigs, t.units.cig),
  });
  const dot = loading ? 'bg-ash' : usingFallback ? 'bg-amber' : 'bg-alpine';

  return (
    <section aria-labelledby="hero-title" className="grid items-center gap-10 md:grid-cols-2 md:gap-10 lg:gap-16">
      <div className="space-y-6 sm:space-y-8">
        <p
          className="tnum inline-flex items-start gap-2.5 rounded-2xl bg-white/[0.05] px-4 py-2.5 text-[13px] font-medium leading-snug text-ash"
          title={usingFallback ? t.hero.pillFallback : undefined}
        >
          <span className="relative mt-[5px] flex h-2 w-2 shrink-0" aria-hidden>
            {!usingFallback && !loading && <span className={`animate-live-ping absolute inline-flex h-full w-full rounded-full ${dot}`} />}
            <span className={`relative inline-flex h-2 w-2 rounded-full ${dot}`} />
          </span>
          <span>{pill}</span>
        </p>

        <h1
          id="hero-title"
          className="text-[clamp(2rem,8.4vw,2.6rem)] font-extrabold leading-[1.1] tracking-tight text-snow md:text-[2.4rem] lg:text-[3.25rem] [text-wrap:balance]"
        >
          {t.hero.headline1} <span className="text-amber">{t.hero.headline2}</span>
        </h1>

        <p className="max-w-xl text-[16px] leading-relaxed text-ash sm:text-[17.5px]">{tidy(t.hero.sub)}</p>
      </div>

      <div className="rounded-3xl bg-surface p-6 sm:p-8">
        <div className="mx-auto aspect-[16/15] w-full max-w-[340px]">
          <LungsIllustration stage={stage} />
        </div>

        <div role="group" aria-label={t.hero.lungsLabel} className="mt-6 grid grid-cols-4 gap-1.5 rounded-2xl bg-canvas p-1">
          {STAGES.map((s) => {
            const active = s === stage;
            return (
              <button
                key={s}
                type="button"
                aria-pressed={active}
                onClick={() => setStage(s)}
                className={`min-h-[44px] rounded-xl px-1 py-2 text-center text-[13px] font-semibold leading-tight transition-colors ${
                  active ? 'bg-snow text-canvas' : 'text-ash hover:text-snow'
                }`}
              >
                {t.hero.stages[s].label}
              </button>
            );
          })}
        </div>

        <p key={stage} aria-live="polite" className="animate-fade mt-6 min-h-[7.5rem] text-[15px] leading-relaxed text-snow sm:min-h-[6.5rem]">
          {tidy(t.hero.stages[stage].caption)}
        </p>
      </div>
    </section>
  );
}
