import { ChevronDown, Info } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { AUTHOR } from '../i18n/translations';

export function Footer() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <footer className="mx-auto max-w-5xl space-y-6 px-4 pb-12 pt-6 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-surface">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="method-panel"
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-[56px] w-full items-center justify-between gap-3 px-6 py-3 text-left sm:px-8"
        >
          <span className="flex items-center gap-3 text-[15px] font-bold leading-snug text-snow">
            <Info className="h-5 w-5 shrink-0 text-ash" strokeWidth={1.75} aria-hidden />
            {t.footer.methodTitle}
          </span>
          <ChevronDown className={`h-5 w-5 shrink-0 text-ash transition-transform duration-300 ${open ? 'rotate-180' : ''}`} strokeWidth={1.75} aria-hidden />
        </button>
        {open && (
          <ul id="method-panel" className="space-y-3 border-t border-white/[0.08] px-6 py-5 sm:px-8">
            {t.footer.methodItems.map((m) => (
              <li key={m} className="flex gap-3 text-[13.5px] leading-relaxed text-ash">
                <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-ash" aria-hidden />
                <span>{m}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="max-w-3xl px-1">
        <p className="text-[11px] font-semibold uppercase leading-snug tracking-wider text-ash">{t.footer.disclaimerTitle}</p>
        <p className="mt-1.5 text-[11.5px] leading-relaxed text-ash/80">{t.footer.disclaimer}</p>
      </div>

      <p className="border-t border-white/[0.08] px-1 pt-4 text-[13px] leading-snug text-ash">
        {t.footer.authorLabel} <span className="font-semibold text-snow">{AUTHOR}</span>
      </p>
    </footer>
  );
}
