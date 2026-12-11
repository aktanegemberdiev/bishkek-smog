import { useLanguage } from '../i18n/LanguageContext';
import type { AirReading } from '../services/airQualityApi';
import { LangPills } from './LangPills';

interface Props {
  air: AirReading | null;
}

export function Header({ air }: Props) {
  const { lang, setLang, t } = useLanguage();
  const state = air === null ? 'loading' : air.source;
  const dot = state === 'live' ? 'bg-alpine' : state === 'fallback' ? 'bg-amber' : 'bg-ash';
  const label = state === 'live' ? t.app.liveOk : state === 'fallback' ? t.app.liveFallback : t.app.liveLoading;

  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-md items-center justify-between gap-3 px-4 py-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5 shrink-0" role="img" aria-label={label} title={label}>
            {state === 'live' && <span className={`animate-live-ping absolute inline-flex h-full w-full rounded-full ${dot}`} />}
            <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${dot}`} />
          </span>
          <h1 className="truncate text-[clamp(14px,4.4vw,17px)] font-bold leading-snug tracking-tight text-snow">{t.app.title}</h1>
        </div>
        <LangPills value={lang} onChange={setLang} label={t.app.langSwitch} />
      </div>
    </header>
  );
}
