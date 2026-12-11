import { Download, Loader2, Share2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import type { Lang } from '../i18n/translations';
import { renderStoryBlob, storyFileName, type StoryOptions } from '../utils/storyCanvas';
import { LangPills } from './LangPills';
import { useToast } from './Toast';

interface Props {
  open: boolean;
  onClose: () => void;
  initialLang: Lang;
  stats: Omit<StoryOptions, 'lang'>;
}

/** Preview of the 1080×1920 Stories PNG with its own language toggle. */
export function StoryModal({ open, onClose, initialLang, stats }: Props) {
  const { t } = useLanguage();
  const toast = useToast();
  const [lang, setLang] = useState<Lang>(initialLang);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Start from the share language each time the modal opens.
  useEffect(() => {
    if (open) setLang(initialLang);
  }, [open, initialLang]);

  // (Re)generate the card whenever language or stats change while open.
  const { persona, winters, cigarettes, packs, severity } = stats;
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    let objectUrl: string | null = null;
    setBlob(null);
    setFailed(false);
    renderStoryBlob({ lang, persona, winters, cigarettes, packs, severity })
      .then((b) => {
        if (cancelled) return;
        objectUrl = URL.createObjectURL(b);
        setBlob(b);
        setUrl(objectUrl);
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [open, lang, persona, winters, cigarettes, packs, severity]);

  // Escape to close + body scroll lock + initial focus.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  const file = blob ? new File([blob], storyFileName(lang), { type: 'image/png' }) : null;
  const canNativeShare = !!file && typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] });

  const download = () => {
    if (!url) return;
    const a = document.createElement('a');
    a.href = url;
    a.download = storyFileName(lang);
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast(t.story.saved);
  };

  const share = async () => {
    if (!file) return;
    try {
      await navigator.share({ files: [file] });
    } catch (e) {
      if ((e as DOMException).name !== 'AbortError') download();
    }
  };

  return (
    <div role="dialog" aria-modal="true" aria-label={t.story.title} className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 sm:items-center">
      <div className="flex max-h-[100dvh] w-full max-w-md flex-col gap-4 overflow-y-auto rounded-t-3xl border border-white/[0.08] bg-canvas p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:rounded-3xl">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-[17px] font-bold leading-snug text-snow">{t.story.title}</h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.story.close}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/[0.08] bg-surface text-snow"
          >
            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden />
          </button>
        </div>

        <div className="flex justify-center">
          <LangPills value={lang} onChange={setLang} label={t.share.langLabel} />
        </div>

        <div className="mx-auto aspect-[9/16] w-full max-w-[220px] overflow-hidden rounded-2xl border border-white/[0.08] bg-surface">
          {blob && url && !failed ? (
            <img src={url} alt={t.story.previewAlt} width={1080} height={1920} className="h-full w-full object-contain" />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 px-4 text-center text-[13px] leading-snug text-ash">
              {failed ? (
                t.story.error
              ) : (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" strokeWidth={1.75} aria-hidden />
                  {t.story.generating}
                </>
              )}
            </div>
          )}
        </div>

        <div className={`grid gap-2 ${canNativeShare ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {canNativeShare && (
            <button
              type="button"
              onClick={share}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-snow px-3 py-2.5 text-[14px] font-semibold leading-snug text-canvas"
            >
              <Share2 className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
              {t.story.share}
            </button>
          )}
          <button
            type="button"
            onClick={download}
            disabled={!blob}
            className={`flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border px-3 py-2.5 text-[14px] font-semibold leading-snug disabled:opacity-40 ${
              canNativeShare ? 'border-white/[0.12] bg-surface text-snow' : 'border-transparent bg-snow text-canvas'
            }`}
          >
            <Download className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
            {t.story.download}
          </button>
        </div>
      </div>
    </div>
  );
}
