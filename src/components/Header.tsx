import { useLanguage } from '../i18n/LanguageContext';
import { LangPills } from './LangPills';

export function Header() {
  const { lang, setLang, t } = useLanguage();
  return (
    <header className="sticky top-0 z-30 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <p className="truncate text-[15px] font-bold leading-snug tracking-tight text-snow">{t.app.title}</p>
        <LangPills value={lang} onChange={setLang} label={t.app.langSwitch} />
      </div>
    </header>
  );
}
