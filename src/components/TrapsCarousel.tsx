import { ChevronRight, Quote } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { tidy } from '../i18n/translations';
import { BasinTrapIcon, MaskTrapIcon, WindowTrapIcon } from './TrapIcons';

const ICONS = [
  { Icon: WindowTrapIcon, accent: '#F59E0B' },
  { Icon: MaskTrapIcon, accent: '#38BDF8' },
  { Icon: BasinTrapIcon, accent: '#EF4444' },
];

export function TrapsCarousel() {
  const { t } = useLanguage();
  const scroller = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const onScroll = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    if (!first) return;
    const step = first.offsetWidth + 12;
    setIndex(Math.max(0, Math.min(ICONS.length - 1, Math.round(el.scrollLeft / step))));
  }, []);

  useEffect(() => {
    onScroll();
  }, [onScroll]);

  const goTo = (i: number) => {
    const el = scroller.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 16, behavior: 'smooth' });
  };

  return (
    <section aria-labelledby="traps-title" className="space-y-4">
      <div className="flex items-end justify-between gap-3">
        <h2 id="traps-title" className="text-[clamp(1.35rem,5.4vw,1.6rem)] font-extrabold leading-tight tracking-tight text-snow">
          {t.traps.title}
        </h2>
        <p className="flex shrink-0 items-center gap-0.5 pb-1 text-[12px] font-medium leading-snug text-ash">
          {t.traps.hint}
          <ChevronRight className="h-4 w-4" strokeWidth={1.75} aria-hidden />
        </p>
      </div>

      {/* full-bleed scroller inside the padded column */}
      <ul
        ref={scroller}
        onScroll={onScroll}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-1"
      >
        {t.traps.items.map((item, i) => {
          const { Icon, accent } = ICONS[i];
          return (
            <li key={item.title} className="w-[84%] shrink-0 snap-start">
              <article className="flex h-full flex-col rounded-3xl border border-white/[0.08] bg-surface p-5">
                <div className="flex items-start justify-between gap-3">
                  <Icon accent={accent} className="shrink-0 text-snow" />
                  <span className="tnum rounded-full border border-white/[0.08] px-2.5 py-1.5 text-[12px] font-semibold leading-snug" style={{ color: accent }}>
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-4 text-[18px] font-bold leading-snug text-snow">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ash">{item.body}</p>
                {i === 0 && (
                  <figure className="mt-4 flex gap-2.5 rounded-2xl border border-amber/25 bg-amber/[0.06] p-3.5">
                    <Quote className="mt-0.5 h-4 w-4 shrink-0 text-amber" strokeWidth={1.75} aria-hidden />
                    <blockquote className="text-[14px] font-medium leading-snug text-snow">{tidy(t.traps.windowQuote)}</blockquote>
                  </figure>
                )}
              </article>
            </li>
          );
        })}
      </ul>

      <div className="flex justify-center gap-1" role="group" aria-label={t.traps.title}>
        {ICONS.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`${t.traps.pagination} ${i + 1}`}
            aria-current={i === index}
            className="flex min-h-[44px] min-w-[28px] items-center justify-center"
          >
            <span className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? 'w-5 bg-snow' : 'w-1.5 bg-white/25'}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
