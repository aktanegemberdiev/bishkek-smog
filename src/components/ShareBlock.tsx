import { Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import type { Lang } from '../i18n/translations';
import { buildShareText, copyText, facebookUrl, openExternal, siteUrl, threadsUrl, whatsappUrl, type ShareStats } from '../utils/share';
import { FacebookIcon, InstagramIcon, ThreadsIcon, WhatsAppIcon } from './BrandIcons';
import { LangPills } from './LangPills';
import { StoryModal } from './StoryModal';
import { useToast } from './Toast';

interface Props {
  stats: ShareStats & { severity: number };
}

export function ShareBlock({ stats }: Props) {
  const { lang, t } = useLanguage();
  const toast = useToast();
  const [shareLang, setShareLang] = useState<Lang>(lang);
  const [storyOpen, setStoryOpen] = useState(false);

  // Follow the site language when it changes; stays independent otherwise.
  useEffect(() => setShareLang(lang), [lang]);

  const text = buildShareText(shareLang, stats);
  const textNoUrl = buildShareText(shareLang, stats, { withUrl: false });

  const copy = async () => {
    const ok = await copyText(text);
    if (ok) toast(t.share.copied);
  };

  const facebook = () => {
    // Open first (needs the user gesture), then copy: mobile Facebook strips pre-filled quotes.
    openExternal(facebookUrl(siteUrl(), textNoUrl));
    void copyText(text).then((ok) => ok && toast(t.share.fbToast));
  };

  const actions = [
    { id: 'stories', label: t.share.stories, icon: InstagramIcon, onClick: () => setStoryOpen(true) },
    { id: 'threads', label: t.share.threads, icon: ThreadsIcon, onClick: () => openExternal(threadsUrl(text)) },
    { id: 'whatsapp', label: t.share.whatsapp, icon: WhatsAppIcon, onClick: () => openExternal(whatsappUrl(text)) },
    { id: 'facebook', label: t.share.facebook, icon: FacebookIcon, onClick: facebook },
  ];

  return (
    <section aria-labelledby="share-title" className="space-y-6 rounded-3xl bg-surface p-6 sm:p-8">
      <h2
        id="share-title"
        className="text-[clamp(1.4rem,5.4vw,1.9rem)] font-extrabold leading-tight tracking-tight text-snow [text-wrap:balance]"
      >
        {t.share.title}
      </h2>

      <div className="grid gap-6 md:grid-cols-2 md:gap-10">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <p className="text-[13px] font-medium leading-snug text-ash">{t.share.langLabel}</p>
            <LangPills value={shareLang} onChange={setShareLang} label={t.share.langLabel} />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between gap-3">
              <p className="text-[12px] font-semibold uppercase leading-snug tracking-wider text-ash">{t.share.previewLabel}</p>
              <button
                type="button"
                onClick={copy}
                className="flex min-h-[44px] items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2.5 text-[13px] font-semibold leading-snug text-snow transition-colors hover:bg-white/[0.1]"
              >
                <Copy className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                {t.share.copy}
              </button>
            </div>
            <p
              lang={shareLang === 'ky' ? 'ky' : shareLang}
              className="whitespace-pre-line rounded-2xl bg-canvas p-5 text-[14px] leading-relaxed text-snow"
            >
              {text}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 content-start gap-3">
          {actions.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={a.onClick}
              className="flex min-h-[56px] items-center justify-center gap-2.5 rounded-2xl bg-white/[0.06] px-3 py-2.5 text-center text-[14px] font-semibold leading-snug text-snow transition-colors hover:bg-white/[0.1]"
            >
              <a.icon className="shrink-0" />
              <span className="min-w-0">{a.label}</span>
            </button>
          ))}
        </div>
      </div>

      <StoryModal
        open={storyOpen}
        onClose={() => setStoryOpen(false)}
        initialLang={shareLang}
        stats={{ persona: stats.persona, preset: stats.preset, packs: stats.packs, severity: stats.severity }}
      />
    </section>
  );
}
