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
    'flex min-h-[56px] flex-col items-center justify-center gap-1 rounded-2xl border border-white/[0.1] bg-canvas px-2 py-2.5 text-center text-[13px] font-semibold leading-snug text-snow transition-colors hover:border-white/25';

  return (
    <section aria-labelledby="guide-title" className="space-y-4">
      <h2 id="guide-title" className="text-[clamp(1.35rem,5.4vw,1.6rem)] font-extrabold leading-tight tracking-tight text-snow">
        {t.guide.title}
      </h2>

      <ul className="space-y-3">
        {t.guide.items.map((item, i) => {
          const Icon = ICONS[i];
          return (
            <li key={item.title} className="flex gap-4 rounded-3xl border border-white/[0.08] bg-surface p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-alpine/10 text-alpine">
                <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <h3 className="text-[16px] font-bold leading-snug text-snow">{item.title}</h3>
                  <span className="tnum rounded-full border border-white/[0.08] px-2 py-1 text-[11.5px] font-semibold leading-none text-alpine">{item.tag}</span>
                </div>
                <p className="mt-1.5 text-[14px] leading-relaxed text-ash">{item.body}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="space-y-3 rounded-3xl border border-white/[0.08] bg-surface p-5">
        <p className="text-[15px] font-bold leading-snug text-snow">{t.guide.shareTitle}</p>
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <p className="text-[13px] font-medium leading-snug text-ash">{t.share.langLabel}</p>
          <LangPills value={guideLang} onChange={setGuideLang} label={t.share.langLabel} />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <button type="button" className={btn} onClick={() => openExternal(whatsappUrl(text))}>
            <WhatsAppIcon />
            {t.guide.whatsapp}
          </button>
          <button type="button" className={btn} onClick={facebook}>
            <FacebookIcon />
            {t.guide.facebook}
          </button>
          <button type="button" className={`${btn} col-span-2 !flex-row gap-2.5`} onClick={copy}>
            <Copy className="h-5 w-5" strokeWidth={1.75} aria-hidden />
            {t.guide.copy}
          </button>
        </div>
      </div>
    </section>
  );
}
