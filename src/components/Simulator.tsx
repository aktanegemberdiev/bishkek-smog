import type { ReactNode } from 'react';
import { AlertTriangle, Baby, Brain, Glasses, HeartPulse, User, Wind, type LucideIcon } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { formatDecimal, formatInt, fmt, plural, tidy } from '../i18n/translations';
import type { SeasonResult } from '../utils/smogMath';
import {
  ACTIVITY_MULTIPLIER,
  CARDIO_LEVELS,
  PERSONA_RANGES,
  WINTERS_MAX,
  WINTERS_MIN,
  breathing,
  cardioRisk,
  clamp01,
  heartbeat,
  organSeverity,
  severityColor,
  severityGradientCss,
  type ActivityId,
  type CardioLevel,
  type PersonaId,
} from '../utils/smogMath';
import type { SimState } from '../state';
import { PersonaFigure } from './characters/PersonaFigure';
import { RangeField } from './RangeField';

interface Props {
  sim: SimState;
  season: SeasonResult;
  /** District-adjusted PM2.5 of the active scenario, µg/m³. */
  pm25: number;
  onPersona: (p: PersonaId) => void;
  onAge: (n: number) => void;
  onWinters: (n: number) => void;
  onActivity: (a: ActivityId) => void;
}

const PERSONAS: { id: PersonaId; icon: LucideIcon }[] = [
  { id: 'child', icon: Baby },
  { id: 'adult', icon: User },
  { id: 'senior', icon: Glasses },
];
const ACTIVITIES: ActivityId[] = ['indoors', 'walking', 'sports'];
const CARDIO_COLORS: Record<CardioLevel, string> = { low: '#38BDF8', elevated: '#F59E0B', high: '#F97316', critical: '#EF4444' };

function Callout({ icon: Icon, tone, title, children }: { icon: LucideIcon; tone: 'amber' | 'neutral'; title: string; children: ReactNode }) {
  const amber = tone === 'amber';
  return (
    <div className={`flex gap-3 rounded-2xl border p-4 ${amber ? 'border-amber/30 bg-amber/[0.07]' : 'border-white/[0.08] bg-white/[0.03]'}`}>
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${amber ? 'text-amber' : 'text-alpine'}`} strokeWidth={1.75} aria-hidden />
      <div className="min-w-0">
        <p className={`text-[14px] font-semibold leading-snug ${amber ? 'text-amber' : 'text-snow'}`}>{title}</p>
        <div className="mt-1 text-[14px] leading-snug text-ash">{children}</div>
      </div>
    </div>
  );
}

export function Simulator({ sim, season, pm25, onPersona, onAge, onWinters, onActivity }: Props) {
  const { lang, t } = useLanguage();
  const { persona } = sim;
  const age = sim.age[persona];
  const winters = sim.winters[persona];
  const range = PERSONA_RANGES[persona];

  const severity = organSeverity(persona, pm25, season.cigarettes);
  const breath = breathing(severity.lungs);
  const beat = heartbeat(severity.heart);
  const cardio = cardioRisk(pm25, age);

  // Symptoms scale with today's air, long-term risks with accumulated dose.
  const acuteAll = t.sim.acute[persona];
  const longAll = t.sim.long[persona];
  const acuteCount = Math.min(acuteAll.length, 2 + Math.round(clamp01(pm25 / 300) * (acuteAll.length - 2)));
  const longCount = Math.min(longAll.length, 1 + Math.round(clamp01(season.cigarettes / 4500) * (longAll.length - 1)));

  const cardioLabel: Record<CardioLevel, string> = {
    low: t.sim.cardioLow,
    elevated: t.sim.cardioElevated,
    high: t.sim.cardioHigh,
    critical: t.sim.cardioCritical,
  };

  const organRows = [
    { id: 'brain', label: t.sim.brain, icon: Brain, sev: severity.brain },
    { id: 'lungs', label: t.sim.lungs, icon: Wind, sev: severity.lungs },
    { id: 'heart', label: t.sim.heart, icon: HeartPulse, sev: severity.heart },
  ] as const;

  const maxWinters = persona === 'child' ? Math.min(WINTERS_MAX, age) : WINTERS_MAX;
  const shownWinters = season.winters;
  const packWord = plural(lang, season.packs, t.units.pack);

  return (
    <section aria-labelledby="sim-title" className="space-y-4">
      <div>
        <h2 id="sim-title" className="text-[clamp(1.35rem,5.4vw,1.6rem)] font-extrabold leading-tight tracking-tight text-snow">
          {t.sim.title}
        </h2>
        <p className="mt-1.5 text-[14px] leading-snug text-ash">{t.sim.subtitle}</p>
      </div>

      {/* Persona tabs */}
      <div role="tablist" aria-label={t.persona.tabs} className="grid grid-cols-3 gap-2">
        {PERSONAS.map(({ id, icon: Icon }) => {
          const active = id === persona;
          return (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => onPersona(id)}
              className={`flex min-h-[72px] flex-col items-center justify-center gap-1 rounded-2xl border px-2 py-3 text-center transition-colors ${
                active ? 'border-snow bg-snow text-canvas' : 'border-white/[0.08] bg-surface text-snow hover:border-white/20'
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              <span className="text-[14px] font-semibold leading-snug">{t.persona[id]}</span>
              <span className={`tnum text-[11px] font-medium leading-snug ${active ? 'text-canvas/70' : 'text-ash'}`}>
                {t.persona[`${id}Range` as 'childRange']}
              </span>
            </button>
          );
        })}
      </div>

      {/* Figure + organ legend */}
      <div className="rounded-3xl border border-white/[0.08] bg-surface p-5">
        <div className="mx-auto h-[min(66vw,270px)] w-[min(59vw,240px)]">
          <PersonaFigure
            persona={persona}
            severity={severity}
            breathDuration={breath.duration}
            breathScale={breath.scale}
            beatDuration={beat}
          />
        </div>
        <ul className="mt-4 space-y-2.5">
          {organRows.map((o) => (
            <li key={o.id} className="flex items-center gap-3">
              <o.icon className="h-[18px] w-[18px] shrink-0 text-ash" strokeWidth={1.75} aria-hidden />
              <span className="min-w-0 flex-1 text-[14px] font-medium leading-snug text-snow">{o.label}</span>
              <span className="h-2 w-20 shrink-0 overflow-hidden rounded-full bg-white/[0.08]" aria-hidden>
                <span
                  className="block h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.max(6, Math.round(o.sev * 100))}%`, background: severityColor(o.sev) }}
                />
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center justify-between gap-3 text-[11.5px] font-medium leading-snug text-ash">
          <span>{t.sim.legendLow}</span>
          <span className="h-1.5 flex-1 rounded-full" style={{ background: severityGradientCss() }} aria-hidden />
          <span>{t.sim.legendHigh}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-1 rounded-3xl border border-white/[0.08] bg-surface p-5">
        {persona !== 'adult' && (
          <RangeField
            label={t.sim.age}
            valueText={String(age)}
            min={range.ageMin}
            max={range.ageMax}
            value={age}
            onChange={onAge}
          />
        )}
        <RangeField
          label={t.sim.winters}
          valueText={`${shownWinters} ${plural(lang, shownWinters, t.units.winter)}`}
          min={WINTERS_MIN}
          max={maxWinters}
          value={Math.min(winters, maxWinters)}
          onChange={onWinters}
        />
        {persona === 'adult' && (
          <div className="pt-2">
            <p className="text-[14px] font-medium leading-snug text-ash">{t.sim.activity}</p>
            <div role="radiogroup" aria-label={t.sim.activity} className="mt-2 grid grid-cols-3 gap-2">
              {ACTIVITIES.map((a) => {
                const active = a === sim.activity;
                return (
                  <button
                    key={a}
                    role="radio"
                    aria-checked={active}
                    type="button"
                    onClick={() => onActivity(a)}
                    className={`flex min-h-[56px] flex-col items-center justify-center rounded-xl border px-2 py-2.5 text-center transition-colors ${
                      active ? 'border-snow bg-white/[0.1] text-snow' : 'border-white/[0.08] text-ash hover:text-snow'
                    }`}
                  >
                    <span className="text-[13px] font-semibold leading-snug">{t.sim[a]}</span>
                    <span className="tnum text-[11px] font-medium leading-snug opacity-80">×{formatDecimal(ACTIVITY_MULTIPLIER[a], lang, 2, 1)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Persona-specific pain points */}
      {persona === 'child' && (
        <div className="space-y-3">
          <Callout icon={Baby} tone="neutral" title={t.sim.strollerTitle}>
            {t.sim.strollerText}
          </Callout>
          <Callout icon={Wind} tone="neutral" title={t.sim.breathTitle}>
            {t.sim.breathText}
          </Callout>
          <p className="px-1 text-[clamp(1.1rem,4.4vw,1.3rem)] font-bold leading-snug text-snow [text-wrap:balance]">{tidy(t.sim.childSlogan)}</p>
        </div>
      )}
      {persona === 'adult' && sim.activity === 'sports' && (
        <Callout icon={AlertTriangle} tone="amber" title={t.sim.sportsTitle}>
          {t.sim.sportsText}
        </Callout>
      )}
      {persona === 'senior' && (
        <div className="space-y-3">
          <div className="rounded-2xl border border-white/[0.08] bg-surface p-4">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-[14px] font-semibold leading-snug text-snow">{t.sim.cardioTitle}</p>
              <p className="shrink-0 text-[15px] font-bold leading-snug transition-colors duration-500" style={{ color: CARDIO_COLORS[cardio.level] }}>
                {cardioLabel[cardio.level]}
              </p>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-1.5" aria-hidden>
              {CARDIO_LEVELS.map((lvl, i) => (
                <span
                  key={lvl}
                  className="h-2 rounded-full transition-colors duration-500"
                  style={{ background: i <= cardio.index ? CARDIO_COLORS[cardio.level] : 'rgba(255,255,255,0.1)' }}
                />
              ))}
            </div>
          </div>
          <Callout icon={HeartPulse} tone="amber" title={t.sim.seniorTitle}>
            {t.sim.seniorText}
          </Callout>
        </div>
      )}

      {/* Symptoms & long-term risks */}
      <div className="grid gap-4">
        <RiskList title={t.sim.acuteTitle} items={acuteAll} count={acuteCount} />
        <RiskList title={t.sim.longTitle} items={longAll} count={longCount} />
      </div>

      {/* Summary stat */}
      <div className="rounded-3xl border border-white/[0.08] bg-surface p-5">
        <p className="text-[12px] font-semibold uppercase leading-snug tracking-wider text-ash">{t.sim.summaryTitle}</p>
        <p className="tnum mt-2 text-[clamp(3.5rem,19vw,5rem)] font-extrabold leading-none tracking-tight text-snow">
          {formatInt(season.packs, lang)}
        </p>
        <p className="mt-1.5 text-[17px] font-bold leading-snug text-amber">
          {packWord} {t.units.ofCigs}
        </p>
        <p className="tnum mt-2 text-[14px] leading-snug text-ash">
          {fmt(t.sim.summaryLine, {
            cigs: formatInt(season.cigarettes, lang),
            cigWord: plural(lang, season.cigarettes, t.units.cig),
            n: shownWinters,
            winterWord: plural(lang, shownWinters, t.units.winter),
          })}
        </p>
        <p className="tnum mt-3 border-t border-white/[0.08] pt-3 text-[12.5px] leading-snug text-ash">
          {t.sim.multiplier}: ×{formatDecimal(season.multiplier, lang)}
        </p>
      </div>
    </section>
  );
}

function RiskList({ title, items, count }: { title: string; items: string[]; count: number }) {
  return (
    <div className="rounded-3xl border border-white/[0.08] bg-surface p-5">
      <h3 className="text-[15px] font-bold leading-snug text-snow">{title}</h3>
      <ul className="mt-3 space-y-2.5">
        {items.map((item, i) => {
          const on = i < count;
          return (
            <li key={item} className={`flex gap-3 text-[14px] leading-snug transition-opacity duration-500 ${on ? 'text-snow opacity-100' : 'text-ash opacity-35'}`}>
              <span
                className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-500"
                style={{ background: on ? severityColor(Math.min(1, 0.35 + (i / items.length) * 0.65)) : '#4B5563' }}
                aria-hidden
              />
              <span>{item}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
