import { LANGS, LANG_CODE, LANG_NAME, type Lang } from '../i18n/translations';

interface Props {
  value: Lang;
  onChange: (lang: Lang) => void;
  label: string;
  /** Visual size: header switcher vs. in-card pill row. */
  className?: string;
}

/** Compact segmented RU | KG | EN control (touch targets >= 44px). */
export function LangPills({ value, onChange, label, className = '' }: Props) {
  return (
    <div role="group" aria-label={label} className={`inline-flex rounded-full border border-white/[0.08] bg-surface p-0.5 ${className}`}>
      {LANGS.map((l) => {
        const active = l === value;
        return (
          <button
            key={l}
            type="button"
            onClick={() => onChange(l)}
            aria-pressed={active}
            title={LANG_NAME[l]}
            className={`min-h-[44px] min-w-[42px] rounded-full px-2.5 py-2.5 text-[13px] font-semibold leading-snug tracking-wide transition-colors ${
              active ? 'bg-snow text-canvas' : 'text-ash hover:text-snow'
            }`}
          >
            {LANG_CODE[l]}
          </button>
        );
      })}
    </div>
  );
}
