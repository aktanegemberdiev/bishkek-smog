import { HeartPulse, Hourglass, Wind, type LucideIcon } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { fmt, formatInt, plural, tidy } from '../i18n/translations';
import type { SimState } from '../state';
import { PERSONAS, PRESETS, breathing, heartbeat, presetLoad, type PersonaId } from '../utils/smogMath';
import { PersonaFigure } from './characters/PersonaFigure';

interface Props {
  sim: SimState;
  onPersona: (p: PersonaId) => void;
  onPreset: (i: number) => void;
}

const INSIDE: { key: 'lungs' | 'blood' | 'years'; icon: LucideIcon }[] = [
  { key: 'lungs', icon: Wind },
  { key: 'blood', icon: HeartPulse },
  { key: 'years', icon: Hourglass },
];

export function Simulator({ sim, onPersona, onPreset }: Props) {
  const { lang, t } = useLanguage();
  const { persona, preset } = sim;

  const params = PRESETS[persona][preset];
  const copy = t.sim.presets[persona][preset];
  const { packs } = presetLoad(params);
  const breath = breathing(params.severity.lungs);

  const pill = (active: boolean) =>
    `min-h-[44px] rounded-full px-4 py-2.5 text-[14px] font-semibold leading-snug transition-colors ${
      active ? 'bg-snow text-canvas' : 'bg-white/[0.06] text-snow hover:bg-white/[0.1]'
    }`;

  return (
    <section aria-labelledby="sim-title" className="space-y-8">
      <div className="space-y-3">
        <h2 id="sim-title" className="text-[clamp(1.6rem,6vw,2.1rem)] font-extrabold leading-tight tracking-tight text-snow [text-wrap:balance]">
          {t.sim.title}
        </h2>
        <p className="max-w-xl text-[16px] leading-relaxed text-ash">{t.sim.subtitle}</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 md:gap-10">
        {/* Left: who + which situation + silhouette */}
        <div className="space-y-6">
          <div role="group" aria-label={t.sim.tabsLabel} className="grid grid-cols-3 gap-1.5 rounded-2xl bg-surface p-1.5">
            {PERSONAS.map((p) => {
              const active = p === persona;
              return (
                <button
                  key={p}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onPersona(p)}
                  className={`min-h-[48px] rounded-xl px-1.5 py-2 text-center text-[14px] font-semibold leading-tight transition-colors ${
                    active ? 'bg-snow text-canvas' : 'text-ash hover:text-snow'
                  }`}
                >
                  {t.persona[p]}
                </button>
              );
            })}
          </div>

          <div role="group" aria-label={t.sim.presetsLabel} className="flex flex-wrap gap-2">
            {t.sim.presets[persona].map((p, i) => (
              <button key={p.label} type="button" aria-pressed={i === preset} onClick={() => onPreset(i)} className={pill(i === preset)}>
                {p.label}
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-surface p-6 sm:p-8">
            <div className="mx-auto aspect-[240/270] w-full max-w-[260px]">
              <PersonaFigure
                persona={persona}
                severity={params.severity}
                breathDuration={breath.duration}
                breathScale={breath.scale}
                beatDuration={heartbeat(params.severity.heart)}
              />
            </div>
          </div>
        </div>

        {/* Right: hidden damage first, math last */}
        <div key={`${persona}-${preset}`} className="animate-fade flex flex-col gap-8 rounded-3xl bg-surface p-6 sm:p-8">
          <div>
            <h3 className="text-[18px] font-bold leading-snug text-snow">{t.sim.blameTitle}</h3>
            <ul className="mt-4 space-y-3">
              {copy.blame.map((line) => (
                <li key={line} className="flex gap-3 text-[15px] leading-relaxed text-snow">
                  <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[18px] font-bold leading-snug text-snow">{t.sim.insideTitle}</h3>
            <dl className="mt-4 space-y-4">
              {INSIDE.map(({ key, icon: Icon }) => (
                <div key={key} className="flex gap-3.5">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-alpine" strokeWidth={1.75} aria-hidden />
                  <div className="min-w-0">
                    <dt className="text-[13px] font-semibold leading-snug text-ash">{t.sim[key]}</dt>
                    <dd className="mt-0.5 text-[15px] leading-relaxed text-snow">{copy[key]}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <p className="tnum border-t border-white/[0.08] pt-6 text-[17px] font-semibold leading-snug text-snow [text-wrap:balance]">
            {tidy(
              fmt(t.sim.closing, {
                period: copy.period,
                packs: formatInt(packs, lang),
                packWord: plural(lang, packs, t.units.pack),
              }),
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
