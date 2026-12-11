import { Clock, Copy, Droplets, ShieldCheck, Wind, type LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import type { Lang } from '../i18n/translations';
import { buildGuideText, copyText, facebookUrl, openExternal, siteUrl, whatsappUrl } from '../utils/share';
import { FacebookIcon, WhatsAppIcon } from './BrandIcons';
import { LangPills } from './LangPills';
import { useToast } from './Toast';

const ICONS: LucideIcon[] = [Clock, Wind, ShieldCheck, Droplets];

export function SurvivalGuide() {
  const { lang, t } = useLanguage();
  const toast = useToast();
  const [guideLang, setGuideLang] = useState<Lang>(lang);
  useEffect(() => setGuideLang(lang), [lang]);

  const text = buildGuideText(guideLang);
  const textNoUrl = buildGuideText(guideLang, { withUrl: false });

  const facebook = () => {
    openExternal(facebookUrl(siteUrl(), textNoUrl));
    void copyText(text).then((ok) => ok && toast(t.share.fbToast));
  };
  const copy = async () => {
    if (await copyText(text)) toast(t.share.copied);
  };

  const btn =
    'flex min-h-[56px] flex-col items-center justify-center gap-1 rounded-2xl bg-white/[0.06] px-2 py-2.5 text-center text-[13px] font-semibold leading-snug text-snow transition-colors hover:bg-white/[0.1]';

  return (
    <section aria-labelledby="guide-title" className="space-y-6">
      <h2 id="guide-title" className="text-[clamp(1.6rem,6vw,2.1rem)] font-extrabold leading-tight tracking-tight text-snow">
        {t.guide.title}
      </h2>

      <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
        {t.guide.items.map((item, i) => {
          const Icon = ICONS[i];
          return (
            <li key={item.title} className="flex h-full gap-4 rounded-3xl bg-surface p-6 sm:p-8">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-alpine/10 text-alpine">
                <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </span>
              <div className="min-w-0">
                <h3 className="text-[17px] font-bold leading-snug text-snow">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ash">{item.body}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="space-y-4 rounded-3xl bg-surface p-6 sm:p-8">
        <p className="text-[17px] font-bold leading-snug text-snow">{t.guide.shareTitle}</p>
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <p className="text-[13px] font-medium leading-snug text-ash">{t.share.langLabel}</p>
          <LangPills value={guideLang} onChange={setGuideLang} label={t.share.langLabel} />
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          <button type="button" className={btn} onClick={() => openExternal(whatsappUrl(text))}>
            <WhatsAppIcon />
            {t.guide.whatsapp}
          </button>
          <button type="button" className={btn} onClick={facebook}>
            <FacebookIcon />
            {t.guide.facebook}
          </button>
          <button type="button" className={`${btn} col-span-2 !flex-row gap-2.5 md:col-span-1`} onClick={copy}>
            <Copy className="h-5 w-5" strokeWidth={1.75} aria-hidden />
            {t.guide.copy}
          </button>
        </div>
      </div>
    </section>
  );
}
